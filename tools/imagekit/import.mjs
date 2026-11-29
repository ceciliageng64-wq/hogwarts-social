// Non-destructive ImageKit importer for verified local Supabase backups.
// Requires ImageKit Forever Free and local environment variables. Never deletes any source file.
// Run from repository root. Node.js 20+, zero external packages.
import { createHash } from 'node:crypto';
import { readFile, writeFile, rename } from 'node:fs/promises';
import { basename, dirname, join, resolve, sep } from 'node:path';

const ROOT=resolve(process.env.HW_MEDIA_BACKUP_DIR||'.imagekit-backup');
const KEY=process.env.IMAGEKIT_PRIVATE_KEY||'';
const ENDPOINT=String(process.env.IMAGEKIT_URL_ENDPOINT||'').replace(/\/+$/,'');
const FILE_MAP=join(ROOT,'imagekit-map.json');
const BUCKETS=['hw-public','hw-audio'];
function die(message){throw Error(message)}
function filePath(bucket,path){
 if(!BUCKETS.includes(bucket)||!path||path.split('/').some(x=>!x||x==='.'||x==='..')||path.includes('\\')||path.includes('\0'))die('Unsafe path');
 const root=join(ROOT,'files'),full=resolve(root,bucket,...path.split('/'));
 if(!full.startsWith(root+sep))die('Path escapes backup');
 return full;
}
function sha256(b){return createHash('sha256').update(b).digest('hex')}
async function load(path){return JSON.parse(await readFile(path,'utf8'))}
async function save(path,value){const tmp=path+'.tmp';await writeFile(tmp,JSON.stringify(value,null,2)+'\n',{mode:0o600});await rename(tmp,path)}
function requireCredentials(){
 if(!KEY.startsWith('private_'))die('Set IMAGEKIT_PRIVATE_KEY locally; never commit or paste it.');
 if(!ENDPOINT.startsWith('https://')||!new URL(ENDPOINT).hostname.endsWith('.imagekit.io'))die('Set IMAGEKIT_URL_ENDPOINT to your ImageKit URL endpoint.');
}
async function loadState(){
 const manifest=await load(join(ROOT,'inventory.json'));
 const checksums=await load(join(ROOT,'backup-checksums.json'));
 let map;
 try{map=await load(FILE_MAP)}catch{map={format:1,imagekitEndpoint:ENDPOINT,items:{}}}
 if(map.format!==1||map.imagekitEndpoint!==ENDPOINT)die('ImageKit endpoint mismatch: refusing to mix accounts');
 if(manifest.format!==1||checksums.format!==1)die('Bad local backup format');
 return {manifest,checksums,map};
}
async function upload(){
 requireCredentials();
 const {manifest,checksums,map}=await loadState();
 for(let i=0;i<manifest.files.length;i++){
  const file=manifest.files[i],id=file.bucket+':'+file.path;
  if(map.items[id]?.fileId&&map.items[id]?.url&&map.items[id]?.verifiedSize)continue;
  const buf=await readFile(filePath(file.bucket,file.path));
  const record=checksums.items[id];
  if(!record||sha256(buf)!==record.sha256||buf.length!==record.size||(file.size&&file.size!==buf.length))die('Local checksum mismatch '+id);
  if(buf.length>25*1024*1024)die('ImageKit free-plan per-file size limit: '+id);
  const form=new FormData();
  form.set('file',new Blob([buf],{type:file.mime||'application/octet-stream'}),basename(file.path));
  form.set('fileName',basename(file.path));
  const parent=dirname(file.path).replace(/\\/g,'/');
  form.set('folder','/hogwarts/legacy/'+file.bucket+(parent==='.'?'':'/'+parent));
  form.set('useUniqueFileName','false');
  form.set('overwriteFile','false');
  const response=await fetch('https://upload.imagekit.io/api/v1/files/upload',{
   method:'POST',headers:{Authorization:'Basic '+Buffer.from(KEY+':').toString('base64')},
   body:form,signal:AbortSignal.timeout(120000)});
  const result=await response.json().catch(()=>({}));
  if(!response.ok)die('ImageKit upload stopped on '+id+' (HTTP '+response.status+'). No database changes were made.');
  if(!result.fileId||typeof result.url!=='string'||!result.url.startsWith(ENDPOINT+'/'))die('Unexpected ImageKit response for '+id);
  const verifiedSize=Number(result.size)===buf.length;
  map.items[id]={fileId:result.fileId,url:result.url,size:Number(result.size),sha256:record.sha256,sourceSize:buf.length,verifiedSize};
  await save(FILE_MAP,map); // resume-safe: save every successful upload
  if(!verifiedSize)die('Uploaded file has a different reported size; review '+id+' before continuing');
  if((i+1)%50===0)console.log('Copied '+(i+1)+' / '+manifest.files.length+' entries');
 }
 console.log('Upload phase complete: no Supabase files or database rows were modified.');
}
async function verify(){
 if(!ENDPOINT)die('Set IMAGEKIT_URL_ENDPOINT locally.');
 const {manifest,checksums,map}=await loadState();
 let verified=0,bytes=0;
 for(const file of manifest.files){
  const id=file.bucket+':'+file.path,item=map.items[id],original=checksums.items[id];
  if(!item||!item.verifiedSize||item.sha256!==original?.sha256||item.sourceSize!==original.size||!item.url.startsWith(ENDPOINT+'/'))die('Unverified ImageKit mapping: '+id);
  verified++;bytes+=item.size;
 }
 if(verified!==manifest.files.length)die('Migration incomplete');
 console.log('All '+verified+' assets have ImageKit file IDs and matching original sizes ('+(bytes/1048576).toFixed(2)+' MiB).');
 console.log('Next: check representative CDN URLs manually, then generate the SQL plan. No files are deleted.');
}
async function summary(){
 const {manifest,checksums,map}=await loadState();
 let completed=0;
 for(const f of manifest.files){const item=map.items[f.bucket+':'+f.path];if(item?.verifiedSize)completed++;}
 console.log(JSON.stringify({sourceFiles:manifest.files.length,sourceMiB:(manifest.files.reduce((sum,f)=>sum+f.size,0)/1048576).toFixed(2),uploaded:completed,remaining:manifest.files.length-completed,complete:completed===manifest.files.length},null,2));
}
const action=process.argv[2];
try{
 if(action==='upload')await upload();
 else if(action==='verify')await verify();
 else if(action==='status')await summary();
 else die('Usage: node import.mjs status | upload | verify');
}catch(error){console.error('STOP: '+error.message);process.exitCode=1}
