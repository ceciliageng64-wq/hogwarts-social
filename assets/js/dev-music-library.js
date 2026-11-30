/* Developer-only music library. Independent of character posts, replies and feeds. */
(function(){
'use strict';
const H=window.HWCloud,$=id=>document.getElementById(id);
const host=$('hwCloudAuthTools');
if(!H||!host)return;
const E=s=>H.escapeHtml(String(s??''));
const el=document.createElement('details');
el.className='hw-manual';
el.id='hwIndependentMusic';
el.open=true;
el.style.cssText='border:1px solid #dbc89e;border-radius:12px;background:#fffaf0;padding:11px;margin-bottom:12px;';
el.innerHTML='<summary style="cursor:pointer;font-weight:800;color:#8b3526">🎵 开发端独立音乐库（无需选择人物）</summary>'
 +'<div style="display:grid;gap:9px;margin-top:11px">'
 +'<div style="font-size:12px;color:#725b45">歌曲归开发端音乐库管理，不以玩家或角色身份发帖。只有开发者可以上传，客户端可以播放。</div>'
 +'<label>歌名 <input id="hwLibraryTitle" maxlength="180" placeholder="All I Want for Christmas Is You"></label>'
 +'<label>歌手 / 乐队 <input id="hwLibraryArtist" maxlength="180" placeholder="Mariah Carey"></label>'
 +'<label>补充说明（可选） <textarea id="hwLibraryDescription" rows="2" maxlength="12000" placeholder="歌曲介绍"></textarea></label>'
 +'<label>歌曲封面（可选） <input id="hwLibraryCover" type="file" accept="image/jpeg,image/png,image/webp,image/gif"></label>'
 +'<div style="display:flex;gap:8px;flex-wrap:wrap">'
 +'<button id="hwLibraryChristmasUpload" type="button" style="flex:1;min-width:145px;background:#f9e7d2;border:1px solid #dda994;color:#812a27;font-weight:800">🎄 上传圣诞主题 MP3</button>'
 +'<button id="hwLibraryGeneralUpload" type="button" style="flex:1;min-width:145px;background:#eaf4ff;border:1px solid #acd4f2;color:#125a8c;font-weight:800">🎵 上传普通 MP3</button>'
 +'</div>'
 +'<input id="hwLibraryAudioFile" type="file" accept=".mp3,audio/mpeg" hidden>'
 +'<audio id="hwLibraryPreview" controls preload="metadata" hidden style="width:100%"></audio>'
 +'<div id="hwLibraryStatus" role="status" style="font-size:12px;line-height:1.5;color:#52616b">填写名称、歌手后点击上传按钮选择 MP3，选中后会直接上传至云端。最大 20 MB。</div>'
 +'<div style="border-top:1px solid #e6d5b4;padding-top:10px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><strong style="font-size:13px">已上传的独立歌曲</strong><button id="hwLibraryReload" type="button">刷新列表</button></div>'
 +'<div id="hwLibraryItems" style="font-size:12px;max-height:260px;overflow:auto;margin-top:7px">登录后显示歌曲列表</div></div></div>';
host.prepend(el);
const styles=document.createElement('style');
styles.textContent='#hwIndependentMusic input:not([type=file]),#hwIndependentMusic textarea{width:100%;box-sizing:border-box}#hwIndependentMusic label{display:grid;gap:4px}#hwIndependentMusic audio[hidden],#hwIndependentMusic input[hidden]{display:none!important}#hwIndependentMusic .hw-library-entry{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid #eadbc4;overflow-wrap:anywhere}#hwIndependentMusic .hw-library-entry small{color:#6a7480;display:block}#hwIndependentMusic button:disabled{opacity:.55;cursor:wait}';
document.head.append(styles);
let category='general',submitting=false,previewUrl='',musicRows=new Map(),coverUpdating=new Set();
function status(text,error=false){const box=$('hwLibraryStatus');box.textContent=text;box.style.color=error?'#b42335':'#52616b';}
function getClient(){if(!H.client)throw Error('云端尚未连接');return H.client;}
async function allowed(){if(!H.user||!await H.isAdmin())throw Error('请先登录有权限的开发者账号');}
async function reload(){
 if(!H.user){$('hwLibraryItems').textContent='登录开发者账号后查看音乐库';return;}
 try{
  await allowed();
  const {data,error}=await getClient().from('hw_music_library')
   .select('id,title,artist,category,cover_url,audio_url,created_at')
   .order('created_at',{ascending:false}).limit(200);
  if(error)throw error;
  musicRows=new Map((data||[]).map(row=>[String(row.id),row]));
  $('hwLibraryItems').innerHTML=(data||[]).length?(data||[]).map(row=>
   '<div class="hw-library-entry">'
    +'<div style="display:flex;align-items:center;gap:9px;min-width:0">'
    +(row.cover_url?'<img src="'+E(row.cover_url)+'" alt="" loading="lazy" style="width:46px;height:46px;object-fit:cover;border-radius:7px;flex:none">':'<span style="width:46px;height:46px;border-radius:7px;background:#f0e6d6;display:grid;place-items:center;flex:none">🎵</span>')
    +'<div style="min-width:0"><strong>'+E(row.category==='christmas'?'🎄 ':'🎵 ')+E(row.title)+'</strong><small>'+E(row.artist)+'</small></div></div>'
    +'<div style="display:flex;gap:6px;align-items:center;flex:none">'
    +'<button type="button" data-hw-library-cover="'+E(row.id)+'" style="font-size:12px">修改封面</button>'
    +'<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" data-hw-library-cover-file="'+E(row.id)+'" hidden>'
    +'<button type="button" data-hw-library-delete="'+E(row.id)+'" data-title="'+E(row.title)+'" style="color:#b42335">删除</button></div></div>'
  ).join(''):'音乐库尚无独立歌曲。';
 }catch(e){$('hwLibraryItems').textContent='音乐库读取失败：'+H.errMsg(e);}
}
async function upload(file){
 if(submitting)return;
 try{await allowed();}catch(e){status(e.message,true);return;}
 const title=$('hwLibraryTitle').value.trim(),artist=$('hwLibraryArtist').value.trim();
 const cover=$('hwLibraryCover').files?.[0]||null;
 if(!title||!artist){status('请先填写歌名和歌手。',true);return;}
 if(!file||!/\.mp3$/i.test(file.name)||!file.size||file.size>20*1024*1024){status('请选择不超过 20 MB 的 MP3 文件。',true);return;}
 if(file.type&&!['audio/mpeg','audio/mp3','application/octet-stream'].includes(file.type)){status('只允许 MP3 音频文件。',true);return;}
 if(cover&&(!['image/jpeg','image/png','image/webp','image/gif'].includes(cover.type)||!cover.size||cover.size>10*1024*1024)){status('封面须为不超过 10 MB 的图片。',true);return;}
 submitting=true;
 for(const id of ['hwLibraryGeneralUpload','hwLibraryChristmasUpload'])$(id).disabled=true;
 const path='admin/'+H.user.id+'/'+crypto.randomUUID()+'.mp3';
 let uploaded=false,committed=false,legacyAudio=false;
 try{
  status('正在上传 '+file.name+'，请勿关闭页面…');
  if(!window.HWImageKitMedia?.uploadMusic)throw Error('ImageKit 音乐上传服务未加载');
  const audioUrl=await window.HWImageKitMedia.uploadMusic(getClient(),file);
  if(!audioUrl)throw Error('歌曲未上传成功，已阻止保存');
  status('MP3 已上传，正在写入独立音乐库…');
  const coverUrl=cover?await H.uploadPublic(cover,'admin'):null;
  const {data,error}=await getClient().from('hw_music_library').insert({
   title,artist,category,description:$('hwLibraryDescription').value.trim(),
   audio_url:audioUrl,cover_url:coverUrl,uploaded_by:H.user.id
  }).select('id,title').single();
  if(error)throw error;
  if(!data?.id)throw Error('歌曲记录没有写入成功');
  committed=true;
  status('✅ '+title+' 已上传至开发端独立音乐库。客户端刷新后即可播放'+(category==='christmas'?'，点击「🎄 装饰」即可开启圣诞音乐。':'。'));
  $('hwLibraryAudioFile').value='';
  await reload();
 }catch(e){
  if(legacyAudio&&uploaded&&!committed){
   try{await getClient().storage.from('hw-audio').remove([path]);}
   catch(cleanupError){console.warn('未发布音频清理失败',cleanupError);}
  }
  status('上传失败：'+H.errMsg(e),true);
 }finally{
  submitting=false;
  for(const id of ['hwLibraryGeneralUpload','hwLibraryChristmasUpload'])$(id).disabled=false;
 }
}
function choose(which){
 if(submitting)return;
 category=which;
 if(which==='christmas'){
  $('hwLibraryTitle').value='All I Want for Christmas Is You';
  $('hwLibraryArtist').value='Mariah Carey';
  status('已预填标准歌名与歌手。现在请选择你提供的圣诞 MP3，选中后立即上传。');
 }else{
  if(!$('hwLibraryTitle').value.trim()||!$('hwLibraryArtist').value.trim()){
   status('普通音乐请先填写歌名和歌手，再点「上传普通 MP3」。',true);
   (!$('hwLibraryTitle').value.trim() ? $('hwLibraryTitle') : $('hwLibraryArtist')).focus();
   return;
  }
  status('选择普通 MP3 后会直接上传至开发端音乐库。');
 }
 $('hwLibraryAudioFile').value='';
 $('hwLibraryAudioFile').click();
}
$('hwLibraryChristmasUpload').onclick=()=>choose('christmas');
$('hwLibraryGeneralUpload').onclick=()=>choose('general');
$('hwLibraryAudioFile').onchange=e=>{
 const file=e.target.files?.[0];
 if(!file)return;
 if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl='';}
 previewUrl=URL.createObjectURL(file);
 const player=$('hwLibraryPreview');player.src=previewUrl;player.hidden=false;
 upload(file);
};
$('hwLibraryReload').onclick=reload;
$('hwLibraryItems').onclick=async e=>{
 const coverButton=e.target.closest('[data-hw-library-cover]');
 if(coverButton){
  const id=coverButton.dataset.hwLibraryCover;
  $('hwLibraryItems').querySelector('[data-hw-library-cover-file="'+CSS.escape(id)+'"]')?.click();
  return;
 }
 const button=e.target.closest('[data-hw-library-delete]');if(!button)return;
 const id=button.dataset.hwLibraryDelete,title=button.dataset.title;
 if(!confirm('确定从开发端独立音乐库永久删除《'+title+'》吗？\n客户端将不再显示这首歌，无法撤销。'))return;
 button.disabled=true;
 try{
  await allowed();
  const {data,error}=await getClient().from('hw_music_library').delete().eq('id',id).select('id');
  if(error)throw error;
  if(!data?.length)throw Error('未能删除音乐库记录，请确认管理员权限');
  status('✅ 已从独立音乐库删除《'+title+'》。');
  await reload();
 }catch(e){
  status('删除失败：'+H.errMsg(e),true);
  button.disabled=false;
 }
};
$('hwLibraryItems').addEventListener('change',async e=>{
 const input=e.target.closest('[data-hw-library-cover-file]');
 if(!input)return;
 const id=input.dataset.hwLibraryCoverFile,file=input.files?.[0];input.value='';
 if(!file)return;
 if(!['image/jpeg','image/png','image/webp','image/gif'].includes(file.type)||!file.size||file.size>10*1024*1024){
  status('封面须为 JPG、PNG、WEBP 或 GIF，且不超过 10 MB。',true);return;
 }
 if(coverUpdating.has(id))return;
 try{
  await allowed();
  const row=musicRows.get(String(id));if(!row)throw Error('找不到这首歌曲，请刷新列表后重试');
  coverUpdating.add(id);status('正在上传《'+row.title+'》的新封面…');
  if(!window.HWImageKitMedia?.uploadMusicCover)throw Error('ImageKit 音乐封面上传服务未加载');
  const url=await window.HWImageKitMedia.uploadMusicCover(getClient(),file);
  if(!url)throw Error('封面上传失败，未修改歌曲记录');
  const {data,error}=await getClient().from('hw_music_library').update({cover_url:url})
   .eq('id',id).select('id,cover_url').maybeSingle();
  if(error)throw error;
  if(!data||data.cover_url!==url)throw Error('新封面未能保存到音乐库');
  row.cover_url=url;
  status('✅《'+row.title+'》封面已更新，歌曲音频和播放记录保持不变。');
  await reload();
 }catch(error){status('封面修改失败：'+H.errMsg(error),true);}
 finally{coverUpdating.delete(id);}
});
$('hwIndependentMusicOpen')?.addEventListener('click',()=>{
 const panel=$('hw-cloud-panel');
 if(panel){panel.hidden=false;panel.dataset.collapsed='false';}
 if($('hwCloudCollapse'))$('hwCloudCollapse').textContent='收起';
 el.open=true;
 el.scrollIntoView({behavior:'smooth',block:'nearest'});
});
// Live music-cover/song updates arrive as tiny version notifications.
let hwLibraryRefreshTimer=0;
window.addEventListener('hw-dev-music-library-changed',()=>{
 if(document.hidden||!H.user)return;
 clearTimeout(hwLibraryRefreshTimer);
 hwLibraryRefreshTimer=setTimeout(()=>reload(),1000);
});
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&H.user)reload();
});
H.onAuth(()=>{if(H.user)reload();else $('hwLibraryItems').textContent='登录开发者账号后查看音乐库';});
if(H.user)reload();
})();
