/* Hogwarts zero-fee ImageKit upload adapter.
 * Backend has the private key. A disabled backend transparently preserves
 * the legacy Supabase upload path; other failures are surfaced (never hidden).
 * No media URL is recorded until the backend verifies its ImageKit upload.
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
   let status=Number(error.context?.status||0),code='';
   try{code=String((await error.context?.clone?.().json())?.error||'')}catch{}
   // Operator-controlled readiness switch; only this fail-closed state may
   // fall back to the existing Supabase Storage upload.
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