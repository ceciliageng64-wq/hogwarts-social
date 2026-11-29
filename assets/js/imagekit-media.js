/* Hogwarts ImageKit media adapter. Prepared in migration branch only.
 * Explicitly disabled until (1) backups, (2) ImageKit test, (3) secure backend and quota checks pass.
 * NO ImageKit private/public API keys are needed in this browser file.
 */
(function(){
 'use strict';
 const ENABLED=false;
 const IMAGEKIT_ENDPOINT='https://ik.imagekit.io/hogwartssocial';
 const FUNCTION_NAME='hw-imagekit-upload';
 async function upload(client,file,{role='user',purpose='post'}={}){
  if(!ENABLED)throw Error('ImageKit 媒体迁移尚未启用');
  if(!client||!file)throw Error('上传尚未准备好');
  if(!['avatar','cover','post','music','music-cover'].includes(purpose))throw Error('不支持的文件类型');
  const form=new FormData();
  form.set('file',file,file.name||'hogwarts-media');
  form.set('role',role);
  form.set('purpose',purpose);
  const {data,error}=await client.functions.invoke(FUNCTION_NAME,{body:form});
  if(error)throw Error('ImageKit 上传暂不可用，请稍后重试');
  const result=data&&typeof data==='object'?data:{};
  if(result.provider!=='imagekit'||typeof result.url!=='string'||!result.url.startsWith(IMAGEKIT_ENDPOINT+'/')||!result.fileId||Number(result.size)!==file.size){
   throw Error('ImageKit 文件验证未通过，暂不保存媒体地址');
  }
  return result.url;
 }
 window.HWImageKitMedia=Object.freeze({
  get enabled(){return ENABLED;},
  uploadImage(client,file,role='user',usage='post'){return upload(client,file,{role,purpose:usage==='avatar'?'avatar':usage==='cover'?'cover':'post'})},
  uploadMusic(client,file){return upload(client,file,{role:'admin',purpose:'music'})},
  uploadMusicCover(client,file){return upload(client,file,{role:'admin',purpose:'music-cover'})}
 });
})();
