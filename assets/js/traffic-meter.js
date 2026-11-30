/* GG traffic measurements are local-only. No uploads, tracking IDs or extra API requests. */
(function(){
'use strict';
const KEY='gg-local-traffic-v1',hosts=['github','supabase','imagekit'];
const blank=()=>({since:Date.now(),buckets:{github:{requests:0,bytes:0,cached:0,unknown:0},supabase:{requests:0,bytes:0,cached:0,unknown:0},imagekit:{requests:0,bytes:0,cached:0,unknown:0}}});
function read(){try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d?.since&&Date.now()-d.since<86400000&&d.buckets)return d}catch{}return blank()}
let data=read(),dirty=false;
function classify(name){try{const h=new URL(name).hostname;if(h==='ceciliageng64-wq.github.io')return 'github';if(h==='jxviljkxbcucytmxqviu.supabase.co')return 'supabase';if(h==='ik.imagekit.io')return 'imagekit'}catch{}return ''}
function consume(entry){
 const k=classify(entry.name);if(!k)return;
 const b=data.buckets[k];b.requests++;
 if(entry.transferSize>0)b.bytes+=entry.transferSize;
 else if(entry.decodedBodySize>0)b.cached++;
 else b.unknown++;
 dirty=true;
}
function flush(){if(!dirty)return;dirty=false;try{localStorage.setItem(KEY,JSON.stringify(data))}catch{}}
try{
 if('PerformanceObserver' in window){
  const o=new PerformanceObserver(list=>{for(const e of list.getEntries())consume(e)});
  o.observe({type:'resource',buffered:true});
 }else for(const e of performance.getEntriesByType('resource'))consume(e);
}catch{}
window.addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
setInterval(flush,20000);
window.HWTrafficMeter={flush,read:()=>{flush();return read()},reset:()=>{data=blank();dirty=true;flush()}};
})();