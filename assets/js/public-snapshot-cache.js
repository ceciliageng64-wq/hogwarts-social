/* Hogwarts public feed IndexedDB cache.
   Only public posts/characters/profiles/relationships/trends/music metadata.
   No login credentials, private messages, bookmarks or tokens are saved here. */
(function(){
 'use strict';
 const DB_NAME='hw-public-feed-snapshots-v1';
 const STORE='pages';
 let opening=null;
 function db(){
  if(!('indexedDB' in window))return Promise.resolve(null);
  if(opening)return opening;
  opening=new Promise(resolve=>{
   try{
    const request=indexedDB.open(DB_NAME,1);
    request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains(STORE))request.result.createObjectStore(STORE)};
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>resolve(null);
    request.onblocked=()=>resolve(null);
   }catch{resolve(null)}
  });
  return opening;
 }
 async function read(scope){
  const connection=await db();if(!connection)return null;
  return new Promise(resolve=>{
   try{
    const req=connection.transaction(STORE,'readonly').objectStore(STORE).get(scope);
    req.onsuccess=()=>{const item=req.result;resolve(item?.format===1&&item?.payload&&item?.versions?item:null)};
    req.onerror=()=>resolve(null);
   }catch{resolve(null)}
  });
 }
 async function write(scope,versions,payload,postDeltaCursor=null,likeDeltaCursor=null,rootOffset=null,rootHasMore=null,rootCursor=null){
  const connection=await db();if(!connection)return false;
  return new Promise(resolve=>{
   try{
    const tx=connection.transaction(STORE,'readwrite');
    tx.objectStore(STORE).put({format:1,versions,payload,postDeltaCursor:Number.isSafeInteger(postDeltaCursor)?postDeltaCursor:null,likeDeltaCursor:Number.isSafeInteger(likeDeltaCursor)?likeDeltaCursor:null,rootOffset:Number.isSafeInteger(rootOffset)?rootOffset:null,rootHasMore:typeof rootHasMore==='boolean'?rootHasMore:null,rootCursor:rootCursor?.story_at&&rootCursor?.created_at&&rootCursor?.id?rootCursor:null,savedAt:Date.now()},scope);
    tx.oncomplete=()=>resolve(true);
    tx.onerror=()=>resolve(false);
    tx.onabort=()=>resolve(false);
   }catch{resolve(false)}
  });
 }
 window.HWPublicSnapshot=Object.freeze({read,write});
})();
