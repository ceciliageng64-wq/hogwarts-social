/* Hogwarts ImageKit-only upload adapter. Private key stays on the backend.
 * Fail closed when ImageKit is unavailable: never restore retired Supabase media storage.
 * An uploaded URL is returned only after backend verification.
 */
(function(){
 'use strict';
 const ENDPOINT='https://ik.imagekit.io/hogwartssocial/';
 const FUNCTION='hw-imagekit-upload';
 async function invoke(client,file,role,purpose){
  if(!client?.functions?.invoke||!file)throw Error('媒体上传服务暂时不可用');
  const form=new FormData();
  form.set('file',file,file.name||'hogwarts-media');
  form.set('role',role);form.set('purpose',purpose);
  const {data,error}=await client.functions.invoke(FUNCTION,{body:form});
  if(error){
   const networkFailure=error.name==='FunctionsFetchError'||/failed to send a request to the edge function/i.test(String(error.message||''));
   if(networkFailure)throw Error('无法连接到 Supabase 图片上传函数（可能是网络中断或跨域预检失败）。文件未上传，也未写入媒体地址。请刷新后重试；若仍失败，请反馈发生时间。');
   let status=Number(error.context?.status||0),code='';
   try{code=String((await error.context?.clone?.().json())?.error||'')}catch{}
   // Fail closed; a disabled backend must never fall back to retired Storage buckets.
   if(code==='media_migration_disabled'||(status===503&&!code))throw Error('ImageKit 上传尚未启用，已阻止将文件回退上传至 Supabase');
   if(status===429)throw Error('媒体上传频率达到免费额度保护上限，请稍后重试');
   throw Error('ImageKit 上传失败，未写入媒体地址：'+(code||error.message||'网络暂不可用'));
  }
  const row=data&&typeof data==='object'?data:{};
  if(row.provider!=='imagekit'||typeof row.url!=='string'||!row.url.startsWith(ENDPOINT)||!row.fileId||Number(row.size)!==file.size)
   throw Error('ImageKit 文件验证未通过，未写入媒体地址');
  return row.url;
 }
 window.HWImageKitMedia=Object.freeze({
  get enabled(){return true},
  uploadImage(client,file,role='user',usage='post'){
   return invoke(client,file,role,usage==='avatar'?'avatar':usage==='cover'?'cover':'post');
  },
  uploadMusic(client,file){return invoke(client,file,'admin','music')},
  uploadMusicCover(client,file){return invoke(client,file,'admin','music-cover')}
 });
})();