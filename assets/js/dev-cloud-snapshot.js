/* GG developer cloud feed snapshot: local, per authenticated administrator. */
(function(){
 'use strict';
 const DB='gg-developer-cloud-snapshot-v1',STORE='snapshots',MAX_AGE=12*86400000;
 let promise;
 function db(){
  if(!('indexedDB' in window))return Promise.resolve(null);
  if(!promise)promise=new Promise(resolve=>{
   try{
    const req=indexedDB.open(DB,1);
    req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE)};
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>resolve(null);
    req.onblocked=()=>resolve(null);
   }catch{resolve(null)}
  });
  return promise;
 }
 async function read(userId){
  if(!userId)return null;
  const database=await db();if(!database)return null;
  return new Promise(resolve=>{
   try{
    const tx=database.transaction(STORE,'readonly');
    const req=tx.objectStore(STORE).get(String(userId));
    req.onsuccess=()=>{
     const value=req.result;
     resolve(value?.format===1&&Date.now()-value.savedAt<MAX_AGE?value:null);
    };
    req.onerror=()=>resolve(null);
   }catch{resolve(null)}
  });
 }
 async function write(userId,record){
  if(!userId||!record)return;
  const database=await db();if(!database)return;
  return new Promise(resolve=>{
   try{
    const tx=database.transaction(STORE,'readwrite');
    tx.objectStore(STORE).put({...record,format:1,savedAt:Date.now()},String(userId));
    tx.oncomplete=()=>resolve();tx.onerror=()=>resolve();tx.onabort=()=>resolve();
   }catch{resolve()}
  });
 }
 window.HWDevCloudSnapshot={read,write};
})();