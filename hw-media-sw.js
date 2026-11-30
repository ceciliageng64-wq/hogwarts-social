/* Hogwarts media cache: persistent public pictures plus explicitly played audio.
 * Audio is fully cached only after a player clicks Play; never cache Auth, APIs or DMs.
 * Uploaded files use unique paths. Replacing media must generate a NEW URL.
 * Browser storage can still be evicted when space is low or site data is cleared.
 */
'use strict';
const HW_IMAGE_CACHE='hw-public-image-cache-v1'; // retain previously cached pictures
const HW_MAX_IMAGE_ENTRIES=1200;
const HW_STORAGE_HOST='jxviljkxbcucytmxqviu.supabase.co';
const HW_IMAGEKIT_HOST='ik.imagekit.io';
const HW_IMAGEKIT_LEGACY='https://ik.imagekit.io/hogwartssocial/hogwarts/legacy/';
// Historical media is validated against the complete 2,338-row copy manifest.
// Keep DB URLs and Supabase originals unchanged for immediate, safe rollback.
const HW_PENDING_IMAGES=new Map();
const HW_AUDIO_CACHE='hw-public-audio-cache-v1';
const HW_PENDING_AUDIO=new Map();
const HW_MAX_AUDIO_ENTRIES=20;
const HW_MAX_AUDIO_BYTES=20*1024*1024;
const HW_MAX_AUDIO_CACHE_BYTES=200*1024*1024;
const HW_AUDIO_EXTENSION=/\.(mp3|m4a|aac|ogg|opus|wav|flac)$/i;
const HW_IMAGE_EXTENSION=/\.(png|jpe?g|webp|gif|avif)$/i;



function hwCopiedMediaMirror(value,bucket){
 let url;try{url=new URL(value)}catch{return null}
 if(url.protocol!=='https:'||url.hostname!==HW_STORAGE_HOST)return null;
 const prefix='/storage/v1/object/public/'+bucket+'/';
 if(!url.pathname.startsWith(prefix))return null;
 const objectPath=url.pathname.slice(prefix.length);
 if(!objectPath||objectPath.startsWith('/')||objectPath.includes('..'))return null;
 const extension=bucket==='hw-audio'?HW_AUDIO_EXTENSION:HW_IMAGE_EXTENSION;
 if(!extension.test(objectPath))return null;
 return HW_IMAGEKIT_LEGACY+bucket+'/'+objectPath;
}
async function hwFetchCopiedMedia(request,bucket,{fullAudio=false}={}){
 const target=hwCopiedMediaMirror(request.url,bucket);
 if(target){
  try{
   const headers=new Headers();
   if(!fullAudio&&request.headers?.has('range'))headers.set('range',request.headers.get('range'));
   const mirror=await fetch(new Request(target,{
    method:'GET',mode:'cors',credentials:'omit',headers,redirect:'follow'
   }));
   // A missing, blocked or unreadable mirror must never break the original post.
   if(mirror.ok&&mirror.type!=='opaque')return mirror;
  }catch{/* Preserve the old working URL as a fail-safe. */}
 }
 return fullAudio
  ?fetch(new Request(request.url,{method:'GET',mode:'cors',credentials:'omit'}))
  :fetch(request);
}

function hwIsPublicAudioUrl(value){
 let url;try{url=new URL(value)}catch{return false}
 if(url.protocol!=='https:'||!HW_AUDIO_EXTENSION.test(url.pathname))return false;
 const supabase=url.hostname===HW_STORAGE_HOST&&url.pathname.startsWith('/storage/v1/object/public/hw-audio/');
 const imagekit=url.hostname===HW_IMAGEKIT_HOST&&url.pathname.startsWith('/hogwartssocial/hogwarts/');
 return supabase||imagekit;
}
async function hwTrimAudioCache(cache){
 try{
  const keys=await cache.keys(),entries=[];let total=0;
  for(const request of keys){
   const response=await cache.match(request,{ignoreVary:true});
   const size=Math.max(0,Number(response?.headers.get('x-hw-audio-cache-size')||response?.headers.get('content-length')||0));
   entries.push({request,size});total+=size;
  }
  while(entries.length>HW_MAX_AUDIO_ENTRIES||total>HW_MAX_AUDIO_CACHE_BYTES){
   const oldest=entries.shift();if(!oldest)break;
   await cache.delete(oldest.request);total-=oldest.size;
  }
 }catch{/* Cache eviction is best-effort; playback must remain available. */}
}
async function hwPrefetchPublicAudio(url){
 if(!hwIsPublicAudioUrl(url))return {ok:false,reason:'unsupported'};
 let cache;try{cache=await caches.open(HW_AUDIO_CACHE)}catch{return {ok:false,reason:'storage-unavailable'}}
 const existing=await cache.match(url,{ignoreVary:true}).catch(()=>null);
 if(existing){
  try{await cache.delete(url);await cache.put(url,existing.clone())}catch{}
  return {ok:true,cached:true,bytes:Number(existing.headers.get('x-hw-audio-cache-size')||0)};
 }
 let pending=HW_PENDING_AUDIO.get(url);
 if(!pending){
  pending=(async()=>{
   let response;
   try{response=await hwFetchCopiedMedia(new Request(url,{method:'GET',mode:'cors',credentials:'omit',cache:'no-store'}),'hw-audio',{fullAudio:true})}
   catch(error){return {ok:false,reason:'network',message:String(error)}}
   if(!response?.ok||response.status!==200||response.type==='opaque')return {ok:false,reason:'not-readable'};
   const contentType=response.headers.get('content-type')||'';
   if(contentType&&!/^audio\/|^application\/octet-stream(?:;|$)/i.test(contentType))return {ok:false,reason:'not-audio'};
   let blob;try{blob=await response.blob()}catch{return {ok:false,reason:'read-failed'}}
   if(!blob.size||blob.size>HW_MAX_AUDIO_BYTES)return {ok:false,reason:'too-large'};
   const headers=new Headers(response.headers);
   headers.delete('content-encoding');headers.delete('content-range');
   headers.set('content-length',String(blob.size));headers.set('accept-ranges','bytes');
   headers.set('x-hw-audio-cache-size',String(blob.size));
   const saved=new Response(blob,{status:200,statusText:'OK',headers});
   try{await cache.put(url,saved.clone())}
   catch{
    try{
     const keys=await cache.keys();
     for(const old of keys.slice(0,Math.max(1,Math.ceil(keys.length/4))))await cache.delete(old);
     await cache.put(url,saved.clone());
    }catch{return {ok:false,reason:'quota'}}
   }
   await hwTrimAudioCache(cache);
   return {ok:true,cached:true,bytes:blob.size};
  })().finally(()=>{if(HW_PENDING_AUDIO.get(url)===pending)HW_PENDING_AUDIO.delete(url)});
  HW_PENDING_AUDIO.set(url,pending);
 }
 return pending;
}
async function hwAudioRangeResponse(cached,request){
 const range=request.headers.get('range');if(!range)return cached;
 const match=/^bytes=(\d*)-(\d*)$/i.exec(range.trim());if(!match)return cached;
 const blob=await cached.blob(),size=blob.size;let start,end;
 if(match[1]===''){
  const suffix=Number(match[2]);if(!suffix)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  start=Math.max(0,size-suffix);end=size-1;
 }else{
  start=Number(match[1]);end=match[2]===''?size-1:Math.min(size-1,Number(match[2]));
 }
 if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=size||end<start)
  return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
 const headers=new Headers(cached.headers);
 headers.delete('content-encoding');headers.set('accept-ranges','bytes');
 headers.set('content-range','bytes '+start+'-'+end+'/'+size);
 headers.set('content-length',String(end-start+1));
 return new Response(blob.slice(start,end+1),{status:206,statusText:'Partial Content',headers});
}
self.addEventListener('message',event=>{
 const message=event.data;if(message?.type!=='HW_CACHE_PUBLIC_AUDIO')return;
 const port=event.ports?.[0];
 // Older active workers can ignore this message; the page uses a short ready timeout.
 try{port?.postMessage({ready:true})}catch{}
 const task=hwPrefetchPublicAudio(String(message.url||'')).then(result=>{
  try{port?.postMessage({done:true,result})}catch{}
 },error=>{try{port?.postMessage({done:true,result:{ok:false,reason:'unexpected',message:String(error)}})}catch{}});
 event.waitUntil(task);
});

function hwIsPublicImage(request){
 if(request.method!=='GET'||request.destination!=='image')return false;
 let url;
 try{url=new URL(request.url)}catch{return false}
 if(url.protocol!=='https:')return false;
 const supabase=url.hostname===HW_STORAGE_HOST&&url.pathname.startsWith('/storage/v1/object/public/hw-public/');
 const imagekit=url.hostname===HW_IMAGEKIT_HOST&&url.pathname.startsWith('/hogwartssocial/hogwarts/');
 return (supabase||imagekit)&&HW_IMAGE_EXTENSION.test(url.pathname);
}
async function hwStorePicture(cache,request,response){
 try{
  await cache.put(request,response.clone());
 }catch{
  // Mobile and private browsing may have a small quota. Free old entries and retry.
  try{
   const keys=await cache.keys();
   for(const old of keys.slice(0,Math.max(1,Math.ceil(keys.length/3))))await cache.delete(old);
   await cache.put(request,response.clone());
  }catch{return}
 }
 try{
  const keys=await cache.keys();
  for(const old of keys.slice(0,Math.max(0,keys.length-HW_MAX_IMAGE_ENTRIES)))await cache.delete(old);
 }catch{/* Browser still serves the already downloaded image. */}
}
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 // Legacy cache versions may have stored opaque cross-origin images,
 // which some browsers count as ~7 MB each regardless of actual size.
 try{
  const cache=await caches.open(HW_IMAGE_CACHE);
  for(const request of await cache.keys()){
   const cached=await cache.match(request);
   if(cached?.type==='opaque')await cache.delete(request);
  }
 }catch{/* Never stop the site from loading because of a cache cleanup issue. */}
})()));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(hwIsPublicAudioUrl(request.url)){
  event.respondWith((async()=>{
   let cache;try{cache=await caches.open(HW_AUDIO_CACHE)}catch{return fetch(request)}
   let cached=await cache.match(request.url,{ignoreVary:true}).catch(()=>null);
   if(!cached){
    const pending=HW_PENDING_AUDIO.get(request.url);
    if(pending){await pending;cached=await cache.match(request.url,{ignoreVary:true}).catch(()=>null)}
   }
   if(cached)return hwAudioRangeResponse(cached,request);
   return hwFetchCopiedMedia(request,'hw-audio');
  })());
  return;
 }
 if(!hwIsPublicImage(request))return;
 let cacheComplete=Promise.resolve();
 const responsePromise=(async()=>{
  let cache;
  try{cache=await caches.open(HW_IMAGE_CACHE)}catch{return fetch(request)}
  try{
   const cached=await cache.match(request);
   if(cached)return cached;
  }catch{/* No cache available for this request. */}
  // Reused avatars appear many times on the same page: only download once.
  const key=request.url+'|'+request.mode+'|'+request.credentials;
  let inFlight=HW_PENDING_IMAGES.get(key);
  if(!inFlight){
   inFlight=(async()=>{
    const response=await hwFetchCopiedMedia(request,'hw-public');
    // Opaque cross-origin responses inflate browser quota and can hide 404 errors.
    // CORS-enabled public images still get persistent caching.
    if(response&&response.ok&&response.type!=='opaque'){
     const saving=hwStorePicture(cache,request,response).catch(()=>{});
     cacheComplete=saving;
     saving.then(()=>{if(HW_PENDING_IMAGES.get(key)===inFlight)HW_PENDING_IMAGES.delete(key)});
    }else{
     HW_PENDING_IMAGES.delete(key);
    }
    return response;
   })();
   HW_PENDING_IMAGES.set(key,inFlight);
  }
  try{
   // Always clone the untouched source response: each image element can consume its copy.
   return (await inFlight).clone();
  }catch(error){
   if(HW_PENDING_IMAGES.get(key)===inFlight)HW_PENDING_IMAGES.delete(key);
   throw error;
  }
 })();
 // Extend the event synchronously; some browsers reject late waitUntil calls.
 event.waitUntil(responsePromise.then(()=>cacheComplete,()=>cacheComplete));
 event.respondWith(responsePromise);
});
