/* GG local-only network diagnostics. No remote reporting or extra requests. */
(function(){
'use strict';
if(window.HWTrafficMeter&&window.HWTrafficMeter.version===2)return;
const KEY='gg-local-traffic-v2',OLD_KEY='gg-local-traffic-v1',DAY=86400000,MAX_ROUTES=90;
const providers=['github','supabase','imagekit'];
const bucket=()=>({requests:0,bytes:0,cached:0,unknown:0});
const fresh=()=>({since:Date.now(),buckets:{github:bucket(),supabase:bucket(),imagekit:bucket()},api:{total:0,failed:0,bytes:0,measured:0,unknown:0,categories:{},routes:{},resourceTotal:0,resourceCategories:{},resourceRoutes:{}},lastAt:0});
function valid(d){return d&&Number.isFinite(d.since)&&Date.now()-d.since<DAY&&d.buckets&&d.api&&d.api.routes}
function store(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch{}}
function restore(){
 try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(valid(d))return d}catch{}
 let d=fresh();
 try{
  const old=JSON.parse(localStorage.getItem(OLD_KEY)||'null');
  if(old&&old.buckets&&Number.isFinite(old.since)&&Date.now()-old.since<DAY){
   d.since=old.since;
   for(const k of providers)Object.assign(d.buckets[k],old.buckets[k]||{});
   d.previousSummaryImported=true;
  }
 }catch{}
 return d;
}
let data=restore(),dirty=false;
function ensure(){if(!valid(data)){data=fresh();dirty=true}return data}
function classify(name){
 try{const h=new URL(name,location.href).hostname;
  if(h==='ceciliageng64-wq.github.io')return 'github';
  if(h==='jxviljkxbcucytmxqviu.supabase.co')return 'supabase';
  if(h==='ik.imagekit.io')return 'imagekit';
 }catch{}
 return '';
}
function resource(e){
 const k=classify(e.name);if(!k)return;
 if(k==='supabase')resourceApi(e);
 const d=ensure(),b=d.buckets[k];b.requests++;
 // A nonzero transferSize is a browser-visible transfer, not billing egress.
 if(e.transferSize>0)b.bytes+=e.transferSize;
 else if(e.decodedBodySize>0&&e.transferSize===0)b.cached++;
 else b.unknown++;
 d.lastAt=Date.now();dirty=true;
}
function details(url,method){
 let u;try{u=new URL(url,location.href)}catch{return null}
 if(classify(u.href)!=='supabase')return null;
 const path=u.pathname.replace(/\/+/g,'/');
 const term=u.searchParams.get('select')||'';
 const rest=path.startsWith('/rest/v1/'),table=rest?path.slice(9):'';
 const category=(!rest&&path.startsWith('/auth/'))?'身份认证':
 (!rest&&path.startsWith('/functions/'))?'边缘函数':
 (!rest&&path.startsWith('/storage/'))?'文件存储':
 (!rest&&path.startsWith('/realtime/'))?'实时连接':
 table==='hw_public_cache_versions'?'版本检查':
 table==='hw_post_change_log'||table==='hw_like_change_log'?'增量事件':
 table==='hw_posts'&&method==='GET'&&(term==='*'||term.includes('*'))&&(Number(u.searchParams.get('limit'))>=300||Number(u.searchParams.get('offset'))>=300)?'帖子全量读取':
 table==='hw_posts'||table==='hw_public_feed_page'||table.startsWith('rpc/hw_public_')?'帖子及分页':
 table==='hw_profiles'||table==='hw_characters'?'人物与玩家资料':
 table==='hw_site_settings'?'网站设置':
 table==='hw_admins'?'后台管理与权限':
 /^(hw_likes|hw_follows|hw_user_follows|hw_mentions|hw_bookmarks|hw_post_reads)$/.test(table)?'互动与通知':
 table.startsWith('hw_imagekit_')||table.includes('cleanup')||table.includes('media_gc')?'媒体维护':
 table.startsWith('rpc/')?'数据库函数':
 table.startsWith('hw_')?'GG 业务数据':rest?'其他数据库':'其他接口';
 // Only endpoint paths, not URLs, tokens, user IDs, query values or response bodies.
 let route=path;
 if(rest&&table.startsWith('rpc/'))route='/rest/v1/'+table;
 if(!rest&&category==='文件存储')route='/storage/v1/'+(path.split('/')[3]||'object');
 if(route.length>100)route=route.slice(0,100);
 return {category,route,method};
}
function count(details,status,bytes){
 const d=ensure(),a=d.api;a.total++;
 if(status===0||status>=400)a.failed++;
 if(bytes!==null&&Number.isFinite(bytes)&&bytes>=0){a.bytes+=bytes;a.measured++}
 else a.unknown++;
 const c=a.categories[details.category]||(a.categories[details.category]={requests:0,failed:0,bytes:0,measured:0,unknown:0});
 c.requests++;if(status===0||status>=400)c.failed++;
 if(bytes!==null&&Number.isFinite(bytes)&&bytes>=0){c.bytes+=bytes;c.measured++}else c.unknown++;
 const key=details.method+' '+details.route;
 if(!a.routes[key]&&Object.keys(a.routes).length>=MAX_ROUTES){
  // Keep aggregates even if unusually many unique routes appear.
  d.lastAt=Date.now();dirty=true;return;
 }
 const r=a.routes[key]||(a.routes[key]={category:details.category,requests:0,failed:0,bytes:0,measured:0,unknown:0});
 r.requests++;if(status===0||status>=400)r.failed++;
 if(bytes!==null&&Number.isFinite(bytes)&&bytes>=0){r.bytes+=bytes;r.measured++}else r.unknown++;
 d.lastAt=Date.now();dirty=true;
}
function resourceApi(e){
 const d=ensure(),a=d.api;a.resourceTotal=(a.resourceTotal||0)+1;
 const info=details(e.name,'RESOURCE');if(!info)return;
 const cat=a.resourceCategories||(a.resourceCategories={});
 const c=cat[info.category]||(cat[info.category]={requests:0,unknownMethod:0});
 c.requests++;c.unknownMethod++;
 const routes=a.resourceRoutes||(a.resourceRoutes={});
 const key=info.route;
 const r=routes[key]||(routes[key]={category:info.category,requests:0,initiatorTypes:{}});
 r.requests++;
 const initiator=e.initiatorType||'unknown';
 r.initiatorTypes[initiator]=(r.initiatorTypes[initiator]||0)+1;
 d.lastAt=Date.now();dirty=true;
}
function responseLength(res){
 // Browser CORS may hide this header; null means unknown, never zero.
 try{const n=res.headers.get('content-length');if(n!==null&&n!==''&&Number.isFinite(+n)&&+n>=0)return +n}catch{}
 return null;
}
if(typeof window.fetch==='function'){
 const nativeFetch=window.fetch;
 window.fetch=function(input,init){
  let u='',method='GET',d=null;
  try{
   u=typeof input==='string'?input:input instanceof URL?input.href:input?.url||'';
   method=String(init?.method||input?.method||'GET').toUpperCase();
   d=details(u,method);
  }catch{}
  let promise;
  try{promise=nativeFetch.apply(this,arguments)}catch(e){if(d)count(d,0,null);throw e}
  if(!d)return promise;
  return Promise.resolve(promise).then(res=>{count(d,res.status,responseLength(res));return res},error=>{count(d,0,null);throw error});
 };
}
try{
 if('PerformanceObserver' in window){
  const observer=new PerformanceObserver(list=>{for(const e of list.getEntries())resource(e)});
  observer.observe({type:'resource',buffered:true});
 }else for(const e of performance.getEntriesByType('resource'))resource(e);
}catch{}
function flush(){ensure();if(!dirty)return;dirty=false;store()}
window.addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
setInterval(flush,15000);
window.HWTrafficMeter={
 version:2,flush,
 read:()=>{flush();return JSON.parse(JSON.stringify(data))},
 reset:()=>{data=fresh();dirty=true;try{localStorage.removeItem(OLD_KEY)}catch{}flush()},
 classify:details
};
})();
