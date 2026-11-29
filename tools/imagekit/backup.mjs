// Read-only Supabase media inventory + binary backup. Node.js 20+; no dependencies.
// NEVER commit .imagekit-backup; never put service_role keys in source code.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile, rename, stat } from 'node:fs/promises';
import { dirname, join, resolve, sep } from 'node:path';

const ROOT=resolve(process.env.HW_MEDIA_BACKUP_DIR||'.imagekit-backup');
const BASE=String(process.env.SUPABASE_URL||'https://jxviljkxbcucytmxqviu.supabase.co').replace(/\/+$/,'');
const KEY=process.env.SUPABASE_SERVICE_ROLE_KEY||'';
const BUCKETS=['hw-public','hw-audio']; // hw-private was intentionally retired
const PAGE=100;
function requireKey(){if(!KEY)throw Error('Set SUPABASE_SERVICE_ROLE_KEY as a local environment variable. Never commit it.')}
function bytesHash(bytes){return createHash('sha256').update(bytes).digest('hex')}
function localFile(bucket,path){
 if(!BUCKETS.includes(bucket)||!path||path.split('/').some(x=>!x||x==='.'||x==='..')||path.includes('\\')||path.includes('\0'))throw Error('Unsafe Storage path');
 const root=join(ROOT,'files'),full=resolve(root,bucket,...path.split('/'));
 if(!full.startsWith(root+sep))throw Error('Storage path escapes backup directory');
 return full;
}
async function saveJson(path,obj){
 await mkdir(dirname(path),{recursive:true});
 const tmp=path+'.tmp';
 await writeFile(tmp,JSON.stringify(obj,null,2)+'\n',{mode:0o600});
 await rename(tmp,path);
}
async function loadJson(path){return JSON.parse(await readFile(path,'utf8'))}
async function request(method,path,body=null){
 requireKey();
 const url=BASE+path;
 const res=await fetch(url,{method,headers:{apikey:KEY,Authorization:'Bearer '+KEY,...(body===null?{}:{'Content-Type':'application/json'})},body:body===null?undefined:JSON.stringify(body),signal:AbortSignal.timeout(90000)});
 if(!res.ok)throw Error('Supabase Storage HTTP '+res.status+' at '+path.split('?')[0]);
 return res;
}
async function listFolder(bucket,prefix='',out=[]){
 let offset=0;
 while(true){
  const res=await request('POST','/storage/v1/object/list/'+encodeURIComponent(bucket),{
   prefix,limit:PAGE,offset,sortBy:{column:'name',order:'asc'}});
  const rows=await res.json();
  if(!Array.isArray(rows))throw Error('Unexpected Storage list response');
  for(const row of rows){
   const full=prefix?prefix+'/'+row.name:row.name;
   if(row.id===null||row.id===undefined){await listFolder(bucket,full,out);continue}
   localFile(bucket,full);
   const meta=row.metadata||{};
   out.push({bucket,path:full,size:Number(meta.size)||0,mime:String(meta.mimetype||'application/octet-stream')});
  }
  if(rows.length<PAGE)break;
  offset+=PAGE;
 }
 return out;
}
async function inventory(){
 const files=[];
 for(const bucket of BUCKETS){await listFolder(bucket,'',files);console.log('Listed '+bucket+': '+files.filter(x=>x.bucket===bucket).length+' files');}
 files.sort((a,b)=>(a.bucket+':'+a.path).localeCompare(b.bucket+':'+b.path));
 const known=new Set();
 for(const row of files){const id=row.bucket+':'+row.path;if(known.has(id))throw Error('Duplicate object '+id);known.add(id);}
 const manifest={format:1,createdAt:new Date().toISOString(),supabaseUrl:BASE,files};
 await saveJson(join(ROOT,'inventory.json'),manifest);
 console.log('Saved local inventory: '+files.length+' files / '+Math.round(files.reduce((n,x)=>n+x.size,0)/1048576)+' MiB');
}
async function backup(){
 const manifest=await loadJson(join(ROOT,'inventory.json'));
 if(manifest.supabaseUrl!==BASE||manifest.format!==1)throw Error('Backup inventory belongs to a different project or format');
 const journalPath=join(ROOT,'backup-checksums.json');
 let journal;
 try{journal=await loadJson(journalPath)}catch{journal={format:1,items:{}}}
 for(let i=0;i<manifest.files.length;i++){
  const row=manifest.files[i],id=row.bucket+':'+row.path,out=localFile(row.bucket,row.path);
  let existing=null;
  try{existing=await readFile(out)}catch{}
  if(existing&&(!row.size||existing.length===row.size)){
   const sha=bytesHash(existing);
   if(!journal.items[id]||journal.items[id].sha256===sha){
    journal.items[id]={sha256:sha,size:existing.length};continue;
   }
  }
  const segments=row.path.split('/').map(encodeURIComponent).join('/');
  const resp=await request('GET','/storage/v1/object/authenticated/'+encodeURIComponent(row.bucket)+'/'+segments);
  const buf=Buffer.from(await resp.arrayBuffer());
  if(row.size&&row.size!==buf.length)throw Error('Size changed during backup: '+id);
  await mkdir(dirname(out),{recursive:true});
  await writeFile(out+'.part',buf,{mode:0o600});
  await rename(out+'.part',out);
  journal.items[id]={sha256:bytesHash(buf),size:buf.length};
  await saveJson(journalPath,journal);
  if((i+1)%50===0)console.log('Backed up '+(i+1)+' / '+manifest.files.length);
 }
 await saveJson(journalPath,journal);
 console.log('Binary backup complete; run verify before using any upload script.');
}
async function verify(){
 const manifest=await loadJson(join(ROOT,'inventory.json'));
 const journal=await loadJson(join(ROOT,'backup-checksums.json'));
 let count=0,bytes=0;
 for(const row of manifest.files){
  const id=row.bucket+':'+row.path,entry=journal.items[id];
  if(!entry)throw Error('Missing checksum '+id);
  const buf=await readFile(localFile(row.bucket,row.path));
  if(buf.length!==entry.size||(row.size&&buf.length!==row.size)||bytesHash(buf)!==entry.sha256)throw Error('Backup verification failed: '+id);
  count++;bytes+=buf.length;
 }
 if(count!==manifest.files.length)throw Error('Backup count mismatch');
 console.log('Verified '+count+' local files, '+(bytes/1048576).toFixed(2)+' MiB. No source files were modified.');
}
const command=process.argv[2];
try{
 if(command==='inventory')await inventory();
 else if(command==='backup')await backup();
 else if(command==='verify')await verify();
 else throw Error('Usage: node backup.mjs inventory | backup | verify');
}catch(error){console.error('STOP: '+error.message);process.exitCode=1}
