/**
 * Supabase Edge Function: hw-imagekit-upload
 * FAIL-CLOSED BY DEFAULT. Requires all three explicitly configured secrets:
 *  HW_IMAGEKIT_UPLOAD_ENABLED=true and IMAGEKIT_PRIVATE_KEY.
 *  Public media endpoint is pinned; no ImageKit secret is exposed.
 * No browser can see the private key. No anonymous upload. No destructive actions.
 */
const ORIGIN = "https://ceciliageng64-wq.github.io";
const IMAGEKIT_ENDPOINT = "https://ik.imagekit.io/hogwartssocial";
const IMAGEKIT_API = "https://upload.imagekit.io/api/v1/files/upload";
const ALLOWED = new Map([
  ["image/jpeg", { ext:"jpg", max:10*1024*1024 }],
  ["image/png",  { ext:"png", max:10*1024*1024 }],
  ["image/webp", { ext:"webp",max:10*1024*1024 }],
  ["image/gif",  { ext:"gif", max:10*1024*1024 }],
  ["audio/mpeg",{ ext:"mp3", max:20*1024*1024 }],
]);
function output(data:unknown,status=200,origin=""){
 const h=new Headers({"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","Vary":"Origin"});
 if(origin===ORIGIN){h.set("Access-Control-Allow-Origin",ORIGIN);h.set("Access-Control-Allow-Headers","authorization, apikey, content-type, x-client-info");h.set("Access-Control-Allow-Methods","POST, OPTIONS");}
 return new Response(JSON.stringify(data),{status,headers:h});
}
function actualType(blob:File,bytes:Uint8Array){
 if(bytes.length<4)return false;
 const starts=(...v:number[])=>v.every((x,i)=>bytes[i]===x);
 const t=blob.type==="audio/mp3"?"audio/mpeg":blob.type;
 switch(t){
  case "image/jpeg": return starts(0xff,0xd8,0xff);
  case "image/png":return starts(0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a);
  case "image/gif":return starts(0x47,0x49,0x46,0x38);
  case "image/webp":return starts(0x52,0x49,0x46,0x46)&&bytes[8]===0x57&&bytes[9]===0x45&&bytes[10]===0x42&&bytes[11]===0x50;
  case "audio/mpeg":return starts(0x49,0x44,0x33)||(bytes[0]===0xff&&(bytes[1]&0xe0)===0xe0);
  default:return false;
 }
}
function secret(name:string){return Deno.env.get(name)||""}
function apiKey(kind:"publishable"|"secret"){
 const value=secret(kind==="secret"?"SUPABASE_SECRET_KEYS":"SUPABASE_PUBLISHABLE_KEYS");
 try{const selected=JSON.parse(value).default;if(selected)return String(selected)}catch{}
 return secret(kind==="secret"?"SUPABASE_SERVICE_ROLE_KEY":"SUPABASE_ANON_KEY");
}
async function supabaseGet(url:string,key:string,token?:string){
 const headers:Record<string,string>={apikey:key,accept:"application/json"};
 if(token)headers.Authorization="Bearer "+token;
 else if(!key.startsWith("sb_secret_"))headers.Authorization="Bearer "+key;
 const response=await fetch(url,{headers,signal:AbortSignal.timeout(12000)});
 if(!response.ok)throw Error("supabase_authorization_or_audit_unavailable");
 return response.json();
}
async function supabaseInsert(url:string,key:string,row:Record<string,unknown>){
 const headers:Record<string,string>={apikey:key,"Content-Type":"application/json",Prefer:"return=minimal"};
 if(!key.startsWith("sb_secret_"))headers.Authorization="Bearer "+key;
 const response=await fetch(url,{method:"POST",headers,body:JSON.stringify(row),signal:AbortSignal.timeout(12000)});
 if(!response.ok)throw Error("upload_audit_write_unavailable");
}
Deno.serve(async (req:Request)=>{
 const origin=req.headers.get("origin")||"";
 if(origin!==ORIGIN)return output({error:"origin_not_allowed"},403);
 if(req.method==="OPTIONS")return output({ok:true},200,origin);
 if(req.method!=="POST")return output({error:"method_not_allowed"},405,origin);
 if(secret("HW_IMAGEKIT_UPLOAD_ENABLED")!=="true")return output({error:"media_migration_disabled"},503,origin);
 const privateKey=secret("IMAGEKIT_PRIVATE_KEY"),endpoint=IMAGEKIT_ENDPOINT;
 if(!privateKey.startsWith("private_")){
  return output({error:"media_account_not_configured"},503,origin);
 }
 const project=secret("SUPABASE_URL").replace(/\/+$/,""),publishable=apiKey("publishable"),adminKey=apiKey("secret");
 if(!project.startsWith("https://")||!publishable||!adminKey)return output({error:"backend_config_missing"},503,origin);
 const authHeader=req.headers.get("authorization")||"";
 if(!authHeader.startsWith("Bearer "))return output({error:"login_required"},401,origin);
 const jwt=authHeader.slice(7);
 // The Auth server verifies the JWT; user_metadata and browser-supplied user IDs are never trusted.
 let user:any;
 try{user=await supabaseGet(project+"/auth/v1/user",publishable,jwt)}catch{return output({error:"invalid_session"},401,origin)}
 if(!/^[a-f0-9-]{36}$/i.test(String(user?.id||"")))return output({error:"invalid_user"},401,origin);
 const contentLength=Number(req.headers.get("content-length")||0);
 if(contentLength>22*1024*1024)return output({error:"file_too_large"},413,origin);
 const ct=req.headers.get("content-type")||"";
 if(!ct.startsWith("multipart/form-data;"))return output({error:"multipart_required"},415,origin);
 let form:FormData;
 try{form=await req.formData()}catch{return output({error:"bad_upload"},400,origin)}
 const file=form.get("file"),purpose=String(form.get("purpose")||""),role=String(form.get("role")||"user");
 if(!(file instanceof File)||!["avatar","cover","post","music","music-cover"].includes(purpose)||!["user","admin"].includes(role))return output({error:"invalid_upload_request"},400,origin);
 const normalizedType=file.type==="audio/mp3"?"audio/mpeg":file.type;
 const rule=ALLOWED.get(normalizedType);
 if(!rule||!file.size||file.size>rule.max)return output({error:"file_size_or_type_not_allowed"},413,origin);
 if(purpose==="music"&&normalizedType!=="audio/mpeg"||purpose!=="music"&&normalizedType==="audio/mpeg")return output({error:"media_purpose_mismatch"},400,origin);
 if(purpose==="music"&&role!=="admin")return output({error:"admin_only"},403,origin);
 const head=new Uint8Array(await file.slice(0,16).arrayBuffer());
 if(!actualType(file,head))return output({error:"file_content_mismatch"},415,origin);
 try{
  if(role==="admin"||purpose==="music"||purpose==="music-cover"){
   const admin=await supabaseGet(project+"/rest/v1/hw_admins?select=user_id&user_id=eq."+encodeURIComponent(user.id)+"&limit=1",adminKey);
   if(!Array.isArray(admin)||!admin.length)return output({error:"admin_only"},403,origin);
  }
  // Server-side rate gate: fails CLOSED if the audit table/migration is unavailable.
  const hourly=await supabaseGet(project+"/rest/v1/hw_imagekit_upload_audit?select=size_bytes&user_id=eq."+encodeURIComponent(user.id)+"&created_at=gte."+encodeURIComponent(new Date(Date.now()-3600000).toISOString())+"&limit=25",adminKey);
  if(!Array.isArray(hourly))throw Error("invalid_audit");
  const used=hourly.reduce((n:number,row:any)=>n+Number(row.size_bytes||0),0);
  if(hourly.length>=12||used+file.size>64*1024*1024)return output({error:"hourly_upload_limit_reached"},429,origin);
  await supabaseInsert(project+"/rest/v1/hw_imagekit_upload_audit",adminKey,{user_id:user.id,purpose,role,size_bytes:file.size});
 }catch{return output({error:"upload_rate_limit_unavailable"},503,origin)}
 const uid=crypto.randomUUID(),folder="/hogwarts/live/"+purpose+"/"+user.id;
 const payload=new FormData();
 payload.set("file",file,uid+"."+rule.ext);
 payload.set("fileName",uid+"."+rule.ext);
 payload.set("folder",folder);
 payload.set("useUniqueFileName","false");
 payload.set("overwriteFile","false");
 payload.set("isPrivateFile","false");
 let response:Response;
 try{
  response=await fetch(IMAGEKIT_API,{method:"POST",headers:{Authorization:"Basic "+btoa(privateKey+":")},body:payload,signal:AbortSignal.timeout(60000)});
 }catch{return output({error:"media_upload_unavailable"},502,origin)}
 const result=await response.json().catch(()=>null);
 if(!response.ok||!result||!result.fileId||typeof result.url!=="string"||!result.url.startsWith(endpoint+"/")||Number(result.size)!==file.size){
  return output({error:"media_upload_not_verified"},502,origin);
 }
 return output({provider:"imagekit",url:result.url,fileId:result.fileId,size:Number(result.size)},200,origin);
});
