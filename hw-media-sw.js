/* Hogwarts image cache: cache-first, cross-page and across normal reloads.
 * Only cache immutable PUBLIC pictures, never Auth, API responses, DMs or audio.
 * Uploaded files use unique paths. Replacing a picture must generate a NEW URL.
 * The browser may evict Cache Storage when space is low or site data is cleared.
 */
'use strict';
const HW_IMAGE_CACHE='hw-public-image-cache-v1'; // retain previously cached pictures
const HW_MAX_IMAGE_ENTRIES=1200;
const HW_STORAGE_HOST='jxviljkxbcucytmxqviu.supabase.co';
const HW_IMAGEKIT_HOST='ik.imagekit.io';
const HW_PENDING_IMAGES=new Map();
const HW_IMAGE_EXTENSION=/\.(png|jpe?g|webp|gif|avif)$/i;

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
    const response=await fetch(request);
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
