/* Hogwarts player media cache. Only immutable public images are cached.
   Never intercept API, auth, private files, music, or other websites. */
'use strict';
const HW_IMAGE_CACHE='hw-public-image-cache-v1';
const HW_MAX_IMAGE_ENTRIES=96;
const HW_STORAGE_HOST='jxviljkxbcucytmxqviu.supabase.co';
self.addEventListener('install',()=>{self.skipWaiting()});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim())});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||request.destination!=='image')return;
 let url;
 try{url=new URL(request.url)}catch{return}
 if(url.hostname!==HW_STORAGE_HOST||
    !url.pathname.startsWith('/storage/v1/object/public/hw-public/')||
    !/\.(png|jpe?g|webp|gif)$/i.test(url.pathname))return;
 event.respondWith((async()=>{
  let cache;
  try{cache=await caches.open(HW_IMAGE_CACHE)}catch{return fetch(request)}
  const hit=await cache.match(request).catch(()=>null);
  if(hit)return hit;
  const response=await fetch(request);
  if(response.ok||response.type==='opaque'){
   const saved=response.clone();
   event.waitUntil((async()=>{
    try{
     await cache.put(request,saved);
     const entries=await cache.keys();
     for(const old of entries.slice(0,Math.max(0,entries.length-HW_MAX_IMAGE_ENTRIES)))await cache.delete(old);
    }catch(error){/* Storage quota reached: browser can fall back to HTTP caching. */}
   })());
  }
  return response;
 })());
});
