// Admin-only migration controller. Copies public Supabase media to ImageKit;
// never deletes originals or changes player/character/post URLs.
// Depends on private hw_imagekit_media_copy snapshot and IMAGEKIT_PRIVATE_KEY secret.
const ORIGIN="https://ceciliageng64-wq.github.io";
const ENDPOINT="https://ik.imagekit.io/hogwartssocial";
const IK_UPLOAD="https://upload.imagekit.io/api/v1/files/upload";
const IK_FILES="https://api.imagekit.io/v1/files?limit=1";
const supabaseUrl=(Deno.env.get("SUPABASE_URL")||"").replace(/\/+$/,"");
function env(name){return Deno.env.get(name)||""}
function key(kind){
 const raw=env(kind==="admin"?"SUPABASE_SECRET_KEYS":"SUPABASE_PUBLISHABLE_KEYS");
 try{const obj=JSON.parse(raw);if(obj?.default)return String(obj.default)}catch{}
 return env(kind==="admin"?"SUPABASE_SERVICE_ROLE_KEY":"SUPABASE_ANON_KEY");
}
function cors(){
 return {"Access-Control-Allow-Origin":ORIGIN,"Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Vary":"Origin","Cache-Control":"no-store"};
}
function respond(status,data){
 return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8",...cors()}});
}
async function rest(path,{method="GET",body=null,token="",admin=false}={}){
 const k=key(admin?"admin":"public");
 if(!k||!supabaseUrl.startsWith("https://"))throw Error("backend_configuration_missing");
 const headers={apikey:k,Accept:"application/json"};
 if(token)headers.Authorization="Bearer "+token;
 else if(!k.startsWith("sb_secret_"))headers.Authorization="Bearer "+k;
 if(body!==null){headers["Content-Type"]="application/json";headers.Prefer="return=minimal"}
 if(method==="HEAD"){headers.Prefer="count=exact";headers.Range="0-0"}
 const r=await fetch(supabaseUrl+path,{method,headers,body:body===null?undefined:JSON.stringify(body),signal:AbortSignal.timeout(15000)});
 if(!r.ok)throw Error("database_request_"+r.status);
 if(method==="HEAD")return r.headers;
 if(method==="POST"||method==="PATCH"||method==="DELETE")return null;
 return r.json();
}
async function getAdminUser(jwt){
 const u=await rest("/auth/v1/user",{token:jwt});
 if(!/^[0-9a-f-]{36}$/i.test(String(u?.id||"")))throw Error("invalid_session");
 const exists=await rest("/rest/v1/hw_admins?select=user_id&user_id=eq."+encodeURIComponent(u.id)+"&limit=1",{admin:true});
 if(!Array.isArray(exists)||exists.length!==1)throw Error("admin_only");
 return u.id;
}
function oldUrl(row){
 const parts=String(row.object_name||"").split("/");
 if(!["hw-public","hw-audio"].includes(row.bucket_id)||parts.some(x=>!x||x==="."||x===".."||x.includes("\\")||x.includes("\0")))throw Error("unsafe_source_path");
 return supabaseUrl+"/storage/v1/object/public/"+row.bucket_id+"/"+parts.map(encodeURIComponent).join("/");
}
async function countState(state){
 const head=await rest("/rest/v1/hw_imagekit_media_copy?select=bucket_id&state=eq."+state,{admin:true,method:"HEAD"});
 const range=head.get("Content-Range")||"";
 const total=Number(range.split("/").pop());
 if(!Number.isFinite(total))throw Error("missing_count");
 return total;
}
function secretValid(){return env("IMAGEKIT_PRIVATE_KEY").startsWith("private_")}
async function accountCheck(){
 if(!secretValid())return {configured:false,authenticated:false};
 let r;
 try{r=await fetch(IK_FILES,{headers:{Authorization:"Basic "+btoa(env("IMAGEKIT_PRIVATE_KEY")+":")},signal:AbortSignal.timeout(12000)})}
 catch{return {configured:true,authenticated:false}}
 return {configured:true,authenticated:r.ok,status:r.status};
}
async function mark(row,state,extra={}){
 const path="/rest/v1/hw_imagekit_media_copy?bucket_id=eq."+encodeURIComponent(row.bucket_id)+"&object_name=eq."+encodeURIComponent(row.object_name);
 await rest(path,{method:"PATCH",admin:true,body:{state,attempted_at:new Date().toISOString(),...extra}});
}
async function copyOne(row){
 const path=String(row.object_name),fileName=path.split("/").pop();
 const parent=path.split("/").slice(0,-1).join("/");
 const source=oldUrl(row);
 const form=new FormData();
 // ImageKit fetches the ORIGINAL public file from Supabase, not any edited thumbnail.
 form.set("file",source);
 form.set("fileName",fileName);
 form.set("folder","/hogwarts/legacy/"+row.bucket_id+(parent?"/"+parent:""));
 form.set("useUniqueFileName","false");
 form.set("overwriteFile","false");
 form.set("isPrivateFile","false");
 let result,requestStatus=0;
 try{
  const r=await fetch(IK_UPLOAD,{method:"POST",headers:{Authorization:"Basic "+btoa(env("IMAGEKIT_PRIVATE_KEY")+":")},body:form,signal:AbortSignal.timeout(45000)});
  requestStatus=r.status;
  result=await r.json().catch(()=>({}));
  if(!r.ok)throw Error("imagekit_upload_"+r.status);
  if(!result?.fileId||typeof result?.url!=="string"||!result.url.startsWith(ENDPOINT+"/")||Number(result.size)!==Number(row.source_size_bytes))throw Error("destination_size_or_url_mismatch");
  await mark(row,"copied",{imagekit_file_id:result.fileId,imagekit_url:result.url,imagekit_size_bytes:Number(result.size),copied_at:new Date().toISOString(),last_error:null});
  return {ok:true};
 }catch(e){
  try{await mark(row,"error",{last_error:String(e?.message||"copy_failed").slice(0,160)})}catch{}
  return {ok:false,error:String(e?.message||"copy_failed").slice(0,100),http:requestStatus};
 }
}
Deno.serve(async req=>{
 if(req.headers.get("origin")!==ORIGIN)return respond(403,{error:"origin_not_allowed"});
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors()});
 if(req.method!=="POST")return respond(405,{error:"method_not_allowed"});
 const auth=req.headers.get("authorization")||"";
 if(!auth.startsWith("Bearer "))return respond(401,{error:"login_required"});
 try{await getAdminUser(auth.slice(7))}
 catch{return respond(403,{error:"admin_authentication_failed"})}
 let body;
 try{body=await req.json()}catch{return respond(400,{error:"json_required"})}
 const action=String(body?.action||"");
 try{
  if(action==="status"){
   const [pending,copied,errors]=await Promise.all([countState("pending"),countState("copied"),countState("error")]);
   return respond(200,{pending,copied,errors,total:pending+copied+errors,privateKeyPresent:secretValid(),sourcePreserved:true});
  }
  if(action==="check"){
   return respond(200,await accountCheck());
  }
  if(action==="copy"){
   if(!secretValid())return respond(503,{error:"imagekit_secret_missing"});
   const n=Math.max(1,Math.min(3,Number(body?.count)||3));
   const rows=await rest("/rest/v1/hw_imagekit_media_copy?select=bucket_id,object_name,source_size_bytes,source_mime&state=eq.pending&order=bucket_id.asc,object_name.asc&limit="+n,{admin:true});
   if(!Array.isArray(rows))throw Error("invalid_source_inventory");
   const report={attempted:0,copied:0,failed:0};
   for(const row of rows){
    const result=await copyOne(row);
    report.attempted++;
    if(result.ok)report.copied++;
    else report.failed++;
   }
   return respond(200,report);
  }
  return respond(400,{error:"unknown_action"});
 }catch(error){
  return respond(503,{error:"media_migration_not_ready",detail:String(error?.message||"unavailable").slice(0,120)});
 }
});
