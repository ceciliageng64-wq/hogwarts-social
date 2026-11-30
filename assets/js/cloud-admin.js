
/* V27 开发者云端发布桥接：保留 V26 编辑器全部功能，受 Supabase RLS 管控。 */
(function(){
'use strict';
const H=window.HWCloud||{client:null,ready:Promise.resolve(null),user:null,escapeHtml:s=>String(s??''),errMsg:e=>e?.message||String(e),onAuth:cb=>cb(null)};const $=id=>document.getElementById(id);
const S=(s)=>H.escapeHtml(s);
const u=()=>H.client;
/* V39: persist every hot-topic change with the developer's real Supabase session. */
window.hwSavePublicTrends=async function(value){
 await H.ready;
 if(!H.client||!H.user)throw Error('请先在开发者端登录云端账号');
 if(!await H.isAdmin())throw Error('当前账号没有开发者写入权限');
 const {error}=await H.client.from('hw_site_settings').upsert({key:'public_trends',value,updated_at:new Date().toISOString()},{onConflict:'key'});
 if(error)throw error;
 const check=await H.client.from('hw_site_settings').select('value').eq('key','public_trends').single();
 if(check.error)throw check.error;
 const normalizeTrends=(items)=>Array.isArray(items)?items.map(item=>({
  context:String(item?.context??''),title:String(item?.title??''),count:String(item?.count??'0')
 })):null;
 const expected=normalizeTrends(value),actual=normalizeTrends(check.data?.value);
 if(!actual||actual.length!==expected.length||actual.some((item,i)=>item.context!==expected[i].context||item.title!==expected[i].title||item.count!==expected[i].count)){
  throw Error('热点保存内容与读取结果不一致，请检查网络后重试');
 }
 return true;
};

let admin=false,busy=false,autoTimer=null,autoEnabled=false,activeConversation=null;
const style=document.createElement('style');style.textContent=`
#hw-cloud-panel{position:fixed;right:14px;top:78px;bottom:auto;width:min(378px,calc(100vw - 28px));z-index:9999;background:#fff;color:#0f1419;border:1px solid #cbd5df;border-radius:17px;box-shadow:0 12px 44px #1233;font:14px system-ui,-apple-system,sans-serif;max-height:calc(100vh - 82px);overflow:auto}
#hw-cloud-panel[hidden],#hwCloudLogin[hidden],#hwCloudOtherAccount[hidden]{display:none!important}#hw-cloud-panel *{box-sizing:border-box}#hw-cloud-panel .hw-head{display:flex;justify-content:space-between;align-items:center;background:#f3f7fb;border-bottom:1px solid #dce3ea;padding:12px 14px;border-radius:17px 17px 0 0}
#hw-cloud-panel .hw-body{padding:13px;display:grid;gap:9px}#hw-cloud-panel h3{font-size:15px;margin:0}#hw-cloud-panel input:not([type=checkbox]),#hw-cloud-panel select,#hw-cloud-panel textarea{background:#fff;color:#0f1419;padding:9px;border:1px solid #cbd5df;border-radius:9px;width:100%;font:inherit}#hw-cloud-panel textarea{min-height:68px}
#hw-cloud-panel button{font:inherit;border-radius:10px;border:1px solid #b9c8d5;background:#fff;padding:7px 10px;color:#0f1419;cursor:pointer}#hw-cloud-panel .hw-primary{background:#1d9bf0;color:white;border-color:#1d9bf0}#hw-cloud-panel button:disabled{opacity:.5}
#hw-cloud-panel .hw-mini{font-size:12px;line-height:1.5;color:#536471}#hw-cloud-panel .hw-row{display:flex;gap:7px;align-items:center}#hw-cloud-panel .hw-row>*{flex:1;min-width:0}#hw-cloud-panel label{font-size:12px}#hw-cloud-panel .hw-messages{max-height:270px;overflow:auto;background:#f5f8fa;border-radius:10px;padding:10px;font-size:12px;line-height:1.5;border:1px solid #dbe6ef}#hw-cloud-panel .hw-status{font-size:12px;padding:7px;background:#f4f7fa;border-radius:8px;white-space:pre-wrap}#hw-cloud-panel .hw-inbox-head{display:flex;align-items:center;justify-content:space-between;gap:8px}#hw-cloud-panel .hw-inbox-meta{font-size:12px;background:#f7fbff;border:1px solid #d7e6f3;border-radius:10px;padding:10px;line-height:1.6}#hw-cloud-panel .hw-msg{padding:8px 10px;border-radius:12px;margin:0 0 8px;max-width:92%;width:fit-content;background:#eef4f8}#hw-cloud-panel .hw-msg.user{margin-right:auto;background:#eef4f8}#hw-cloud-panel .hw-msg.character{margin-left:auto;background:#dff0ff}#hw-cloud-panel .hw-msg em{font-style:normal;color:#7a8894}#hw-cloud-panel .hw-msg small{display:block;color:#5c6b76;margin-top:4px;font-size:11px}#hw-cloud-panel details.hw-manual{border:1px solid #e0e8ef;border-radius:10px;padding:8px 10px;background:#fbfdff}#hw-cloud-panel details.hw-manual summary{cursor:pointer;font-weight:700}
#hw-cloud-panel[data-collapsed=true] .hw-body{display:none}#hw-cloud-panel .hw-inbox{display:grid;gap:9px;border-top:1px solid #e5e9ed;padding-top:10px}
`;document.head.append(style);
const cloudShortcut=document.createElement('button');
cloudShortcut.type='button';cloudShortcut.id='hwCloudShortcut';
cloudShortcut.textContent='☁ V27.9 开发者邮箱登录 / 发布';
cloudShortcut.setAttribute('aria-label','打开 V27 云端管理员面板');
cloudShortcut.style.cssText='position:relative;right:auto;top:auto;z-index:3;background:#1d9bf0;color:#fff;border:1px solid #c5e2f5;border-radius:999px;padding:11px 16px;font:700 14px system-ui,-apple-system,sans-serif;box-shadow:0 5px 25px #083b6633;cursor:pointer;max-width:calc(100vw - 28px);';
(document.querySelector('.toolbar-right')||document.body).append(cloudShortcut);
const panel=document.createElement('section');panel.id='hw-cloud-panel';panel.dataset.collapsed='false';panel.innerHTML=`
<div class="hw-head"><h3>☁ V27.9 · 独立开发者登录</h3><button id="hwCloudCollapse" type="button" aria-label="收起云端面板">收起</button></div>
<div class="hw-body"><div class="hw-mini">保留原版主贴与随机评论编辑器（GitHub V39）。只有点击云端发布，游客才会看到更新。</div><div class="hw-mini" style="padding:9px;border:1px solid #d7e9f7;border-radius:10px;background:#f4faff">🔐 当前是<strong>开发者独立登录</strong>。玩家账号在 user.html 使用另一份会话；切换页面不会替换本后台的登录身份。</div>
<div class="hw-status" id="hwCloudStatus">云端连接中…</div>
<div class="hw-mini" style="border:1px solid #d9e5f0;border-radius:10px;padding:9px;background:#f6faff">
  <div style="color:#12649c;font-weight:650">✓ 当前页面就是 GitHub 正式开发者后台</div>
  <div style="margin-top:4px">第一次在新域名使用，请在下方发送开发者邮箱登录链接。登录链接会验证当前浏览器；不同域名的本地草稿、头像不会自动转移。</div>
  </div>
  <div id="hwCloudLogin" style="display:grid;gap:9px">
   <label for="hwCloudEmail">开发者邮箱</label>
   <input id="hwCloudEmail" type="email" autocomplete="username" value="ceciliageng64@gmail.com" placeholder="输入开发者邮箱" title="仅限已授权的开发者邮箱">
   <button id="hwCloudLoginBtn" class="hw-primary" type="button">📩 发送登录链接</button>
   <div class="hw-mini">邮件链接会登录<b>点击它的那台设备</b>。想在电脑上发布，就用电脑浏览器打开 Gmail 并点击最新邮件；手机点击链接只会登录手机。</div>
  </div>
<div id="hwCloudOtherAccount" hidden style="display:grid;gap:8px"><div class="hw-mini">此开发者登录会话未获得管理员权限。可退出此会话并重新使用指定的管理员邮箱登录；不会影响 user.html 的玩家账号。</div><button id="hwCloudOtherSignOut" type="button">退出当前开发者会话</button></div>
<div id="hwCloudAuthTools" hidden><div class="hw-row"><button id="hwCloudPublish" class="hw-primary">☁ 发布当前编辑草稿</button><button id="hwCloudSignOut">退出</button></div><label class="hw-row" style="justify-content:flex-start"><input id="hwCloudAuto" type="checkbox" style="flex:none;width:auto">修改后自动同步（约 5 秒）</label>
<a href="user.html" target="_blank" rel="noopener" style="display:inline-block;margin-top:9px;color:#1d9bf0">打开联网游客页面 ↗</a>
<div class="hw-row" style="margin-top:8px"><button type="button" id="hwCloudGcStatus">🧹 查看文件清理状态</button><small id="hwCloudGcSummary" aria-live="polite" style="overflow-wrap:anywhere"></small></div>
<div class="hw-inbox"><div class="hw-inbox-head"><b>📩 玩家来信</b><button id="hwCloudRefreshInbox" type="button">↻ 刷新玩家来信</button></div><div class="hw-mini">先从“最近来信”里选择一个会话，系统会自动带出玩家和人物；回复时将以该人物身份发送。</div><label for="hwCloudInbox">最近来信</label><select id="hwCloudInbox" aria-label="玩家来信列表"><option value="">加载来信中…</option></select><div id="hwCloudConversationMeta" class="hw-inbox-meta">当前未选择会话。</div><details class="hw-manual"><summary>手动新建 / 切换会话</summary><div style="display:grid;gap:7px;margin-top:8px"><label for="hwCloudVisitor">玩家</label><select id="hwCloudVisitor"><option>加载中…</option></select><label for="hwCloudCharacter">人物</label><select id="hwCloudCharacter"><option>加载中…</option></select><button id="hwCloudOpenDM">查看 / 新建会话</button></div></details><div id="hwCloudMessageList" class="hw-messages">选择用户与角色后可查看消息。</div><textarea id="hwCloudMessageBody" placeholder="以所选角色的身份发消息…"></textarea><div class="hw-row"><input id="hwCloudDMImage" type="file" accept="image/png,image/jpeg,image/webp,image/gif"><button id="hwCloudSendDM" class="hw-primary">发送私信</button></div></div></div>
</div>`;document.body.append(panel);
// V29: the cloud inbox lives in the existing character DM tab, not in this floating panel.
const cloudInboxPanel=panel.querySelector('.hw-inbox');if(cloudInboxPanel)cloudInboxPanel.remove();
const cloudInboxTip=document.createElement('div');cloudInboxTip.className='hw-mini';cloudInboxTip.textContent='玩家来信已移入左侧「私信」视角。切换截图视角账号（例如安吉丽娜）并打开「私信」，即可看到发给该人物的玩家消息。';
cloudInboxTip.hidden=true; // Historical DM hint kept internally; private-message UI is closed.
// V32 shared cloud timeline: one database row is shown in the public feed, author profile and discussion.
const cloudTimelineBox=document.createElement('section');cloudTimelineBox.id='hwCloudTimelineBox';cloudTimelineBox.className='hw-inbox';
cloudTimelineBox.innerHTML=`<div class="hw-inbox-head"><b>📝 全部帖子 · 统一管理</b><button type="button" id="hwTimelineRefresh">↻ 刷新</button></div><p class="hw-mini">所有人物主贴已移至中间「主贴」视角，玩家发表的主贴不显示在开发端。</p><select id="hwTimelineFilter" aria-label="帖子筛选"><option value="all">所有人的主贴</option><option value="character">人物发布</option><option value="user">玩家发布</option></select><div id="hwTimelineItems">正在读取帖子…</div><div id="hwTimelineDetail"></div>`;
/* Main posts are now managed in the central thread; no extra cloud timeline panel. */
cloudTimelineBox.hidden=true;document.body.append(cloudTimelineBox);
const cloudTimelineStyle=document.createElement('style');cloudTimelineStyle.textContent=`#hwCloudTimelineBox{margin-top:16px;gap:10px}#hwTimelineItems{max-height:340px;overflow:auto;border:1px solid #dbe5ed;border-radius:12px}#hwTimelineItems button{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid #e9edf1;background:#fff;color:#0f1419;padding:10px;cursor:pointer;line-height:1.5}#hwTimelineItems button:hover,#hwTimelineItems button.active{background:#edf7ff}#hwTimelineItems button small{display:block;color:#536471}#hwTimelineDetail{display:grid;gap:9px}#hwTimelineDetail textarea,#hwTimelineDetail input,#hwTimelineDetail select{width:100%;box-sizing:border-box;border:1px solid #d7e1e8;border-radius:9px;padding:9px;background:#fff;color:#0f1419}#hwTimelineDetail .hw-metric-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#hwTimelineDetail label{display:grid;gap:4px}#hwTimelineDetail .hw-cloud-reply{border:1px solid #e9edf1;border-radius:9px;padding:8px;line-height:1.45}#hwTimelineDetail .hw-cloud-reply small{color:#536471}#hwTimelineDetail .hw-actions{display:flex;gap:8px;flex-wrap:wrap}#hwTimelineDetail .hw-actions button{flex:1;min-width:90px}`;document.head.append(cloudTimelineStyle);
const v32={posts:[],people:new Map(),users:new Map(),castIds:new Set(),selected:'',expanded:false};

/* Developer-only audio publishing is cloud-native and does not alter local drafts. */
const hwMusicPanel=document.createElement('details');
hwMusicPanel.id='hwMusicPanel';
hwMusicPanel.className='hw-manual';
hwMusicPanel.innerHTML='<summary>🎼 以人物身份分享歌曲（需选择人物）</summary>'
 +'<div style="display:grid;gap:9px;margin-top:11px">'
 +'<button type="button" id="hwMusicChristmasPreset" style="background:#f9edda;color:#772720;border:1px solid #dcc49c;border-radius:10px;padding:10px;font-weight:750">🎄 人物歌曲帖：预填圣诞歌曲（需发布人物）</button>'
 +'<label>发布人物<select id="hwMusicAuthor" aria-label="歌曲发布人物"></select></label>'
 +'<label>歌名<input id="hwMusicTitle" maxlength="180" placeholder="歌曲名称"></label>'
 +'<label>歌手 / 乐队<input id="hwMusicArtist" maxlength="180" placeholder="歌手名字"></label>'
 +'<label>配文（可选）<textarea id="hwMusicBody" maxlength="12000" rows="3" placeholder="这首歌让我想起……"></textarea></label>'
 +'<label>MP3（不超过 20 MB）<input id="hwMusicFile" type="file" accept=".mp3,audio/mpeg"></label>'
 +'<audio id="hwMusicPreview" controls preload="metadata" style="width:100%" hidden></audio>'
 +'<label>歌曲封面（可选）<input id="hwMusicCover" type="file" accept="image/jpeg,image/png,image/webp,image/gif"></label>'
 +'<div class="hw-mini" id="hwMusicCoverHint">此处才是歌曲卡片封面，和普通主帖的「上传正文配图」互不关联。</div>'
 +'<img id="hwMusicCoverPreview" alt="即将发布的歌曲封面" hidden style="display:block;width:110px;height:110px;object-fit:cover;border-radius:12px;border:1px solid #d1e5f5">'
 +'<button type="button" id="hwMusicPublish" class="hw-primary">🎵 发布歌曲帖</button>'
 +'<div class="hw-mini" role="status" id="hwMusicStatus">发布到玩家首页、人物主页和帖子详情，玩家可以直接播放。</div>'
 +'<details id="hwMusicExistingBox" style="margin-top:12px;border-top:1px solid #d1e5f5;padding-top:12px">'
 +'<summary style="font-weight:700;cursor:pointer">🖼 给已发布的歌曲补充 / 更换封面</summary>'
 +'<div style="display:grid;gap:8px;margin-top:10px">'
 +'<label>选择已发布的歌曲<select id="hwMusicExisting"><option value="">请先选择歌曲</option></select></label>'
 +'<div id="hwMusicExistingCoverInfo" class="hw-mini">选中歌曲后可查看当前封面。</div>'
 +'<img id="hwMusicExistingPreview" alt="当前或新选择的歌曲封面" hidden style="display:block;width:110px;height:110px;object-fit:cover;border-radius:12px;border:1px solid #d1e5f5">'
 +'<label>上传封面图片（不需要重新上传 MP3）<input type="file" id="hwMusicExistingCover" accept="image/jpeg,image/png,image/webp,image/gif"></label>'
 +'<button type="button" id="hwMusicExistingSave" class="hw-primary">保存这首歌曲的封面</button>'
 +'<div id="hwMusicExistingStatus" class="hw-mini" role="status">修改后原歌曲、评论、点赞和音频地址都保持不变。</div>'
 +'</div></details>'
 +'</div>';
$('hwCloudAuthTools')?.prepend(hwMusicPanel);
const hwMusicCSS=document.createElement('style');
hwMusicCSS.textContent='#hwMusicPanel{margin:3px 0 12px;padding:10px;border:1px solid #d1e5f5;border-radius:12px;background:#f5faff}#hwMusicPanel summary{font-weight:750;color:#12649c;cursor:pointer}#hwMusicPanel label{display:grid;gap:5px}#hwMusicPanel audio[hidden],#hwMusicPanel img[hidden]{display:none}';
document.head.append(hwMusicCSS);
let hwMusicPreviewUrl='';
$('hwMusicChristmasPreset').addEventListener('click',()=>{
 $('hwMusicTitle').value='All I Want for Christmas Is You';
 $('hwMusicArtist').value='Mariah Carey';
 hwMusicStatus('已预填圣诞歌曲信息。请选择你提供的 MP3 文件，再点击「发布歌曲帖」。');
 $('hwMusicFile').click();
});

function hwMusicStatus(message,error=false){const el=$('hwMusicStatus');el.textContent=message;el.style.color=error?'#b42335':'#536471';}
function hwMusicRefreshAuthors(){
 const select=$('hwMusicAuthor'),selected=select.value||$('postPersonSelect')?.value||'';
 const people=[...v32.people.values()].filter(p=>v32.castIds.has(String(p.id))&&!/^legacy_commenter_/i.test(String(p.id)))
  .sort((a,b)=>String(a.name).localeCompare(String(b.name),'zh-CN'));
 select.innerHTML=people.length?people.map(p=>'<option value="'+S(p.id)+'">'+S(p.name)+' (@'+S(p.handle||'')+')</option>').join(''):'<option value="">请先发布人物库</option>';
 if(people.some(p=>String(p.id)===selected))select.value=selected;
}

const hwMusicCoverTypes=['image/jpeg','image/png','image/webp','image/gif'];
function hwMusicCoverCheck(file){
 if(!file)throw Error('请选择封面图片');
 if(!hwMusicCoverTypes.includes(file.type)||file.size>10*1024*1024||file.size===0)throw Error('请上传不超过 10 MB 的 JPG、PNG、WebP 或 GIF 图片');
}
let hwMusicNewCoverObject='',hwMusicEditCoverObject='';
function hwMusicReleasePreview(which){
 const key=which==='new'?'hwMusicNewCoverObject':'hwMusicEditCoverObject';
 if(which==='new'&&hwMusicNewCoverObject){URL.revokeObjectURL(hwMusicNewCoverObject);hwMusicNewCoverObject='';}
 if(which==='edit'&&hwMusicEditCoverObject){URL.revokeObjectURL(hwMusicEditCoverObject);hwMusicEditCoverObject='';}
}
$('hwMusicCover').onchange=e=>{
 const image=$('hwMusicCoverPreview'),hint=$('hwMusicCoverHint'),file=e.target.files?.[0];
 hwMusicReleasePreview('new');image.hidden=true;image.removeAttribute('src');
 if(!file){hint.textContent='未选择歌曲封面。歌曲卡片会使用默认音符图案。';return;}
 try{
  hwMusicCoverCheck(file);
  hwMusicNewCoverObject=URL.createObjectURL(file);image.src=hwMusicNewCoverObject;image.hidden=false;
  hint.textContent='已选择歌曲封面：'+file.name+'。点击「发布歌曲帖」才会保存到云端。';
 }catch(error){hint.textContent=error.message;hwMusicStatus(error.message,true);e.target.value='';}
};
function hwMusicRefreshPublished(){
 const select=$('hwMusicExisting'),current=select.value;
 const songs=v32.posts.filter(p=>p.author_kind==='character'&&p.audio_url);
 select.innerHTML='<option value="">请选择要修改封面的歌曲</option>'+songs.map(p=>
  '<option value="'+S(p.id)+'">'+S((p.audio_title||'未命名歌曲')+' · '+(p.audio_artist||'未知歌手')+(p.image_url?' · 已有封面':' · 无封面'))+'</option>'
 ).join('');
 if(songs.some(p=>p.id===current))select.value=current;
 hwMusicExistingRender();
}
function hwMusicExistingRender(){
 const image=$('hwMusicExistingPreview'),note=$('hwMusicExistingCoverInfo'),id=$('hwMusicExisting').value;
 const file=$('hwMusicExistingCover').files?.[0],post=v32.posts.find(p=>p.id===id&&p.audio_url&&p.author_kind==='character');
 image.hidden=true;image.removeAttribute('src');
 if(!post){note.textContent='选择歌曲后，上传封面并点击保存。';return;}
 if(file&&hwMusicEditCoverObject){image.src=hwMusicEditCoverObject;image.hidden=false;note.textContent='待保存的新封面：'+file.name;return;}
 if(post.image_url){image.src=post.image_url;image.hidden=false;note.textContent='当前歌曲已经有封面；可上传新图片进行替换。';return;}
 note.textContent='这首歌曲目前没有保存封面，请在下方选择图片。';
}
$('hwMusicExisting').onchange=()=>{
 hwMusicReleasePreview('edit');$('hwMusicExistingCover').value='';
 hwMusicExistingRender();$('hwMusicExistingStatus').textContent='';
};
$('hwMusicExistingCover').onchange=e=>{
 hwMusicReleasePreview('edit');
 const file=e.target.files?.[0];
 if(file){try{hwMusicCoverCheck(file);hwMusicEditCoverObject=URL.createObjectURL(file);}catch(error){e.target.value='';$('hwMusicExistingStatus').textContent=error.message;}}
 hwMusicExistingRender();
};
$('hwMusicExistingSave').onclick=async()=>{
 const id=$('hwMusicExisting').value,post=v32.posts.find(p=>p.id===id&&p.audio_url&&p.author_kind==='character');
 const file=$('hwMusicExistingCover').files?.[0],message=$('hwMusicExistingStatus');
 if(!admin||!H.user){message.textContent='请先以开发者身份登录。';return;}
 if(!post){message.textContent='请选择一条已发布的歌曲。';return;}
 try{hwMusicCoverCheck(file);}catch(error){message.textContent=error.message;return;}
 const button=$('hwMusicExistingSave');
 if(button.disabled)return;
 button.disabled=true;message.textContent='正在上传新封面并关联歌曲…';
 try{
  const url=await H.uploadPublic(file,'admin');
  const {data,error}=await u().from('hw_posts').update({image_url:url})
   .eq('id',id).eq('author_kind','character').select('id,image_url').maybeSingle();
  if(error)throw error;
  if(!data||data.image_url!==url)throw Error('封面地址未能写入歌曲，请确认开发者权限。');
  // Optimistically show the saved cover; the next cloud refresh also reads it.
  post.image_url=url;
  $('hwMusicExistingCover').value='';hwMusicReleasePreview('edit');
  hwMusicRefreshPublished();
  $('hwMusicExisting').value=id;hwMusicExistingRender();
  message.textContent='✅ 封面已保存。客户端刷新后会显示；音频、点赞和评论均未修改。';
  v32Reload().catch(e=>console.warn('歌曲封面已写入，但列表刷新失败',e));
 }catch(error){message.textContent='封面保存失败：'+H.errMsg(error);}
 finally{button.disabled=false;}
};
$('hwMusicFile').onchange=e=>{
 if(hwMusicPreviewUrl){URL.revokeObjectURL(hwMusicPreviewUrl);hwMusicPreviewUrl='';}
 const player=$('hwMusicPreview'),file=e.target.files?.[0];
 player.pause();player.removeAttribute('src');player.hidden=true;
 if(!file)return;
 if(!$('hwMusicTitle').value.trim())$('hwMusicTitle').value=file.name.replace(/\.mp3$/i,'').slice(0,180);
 if(file.size>20*1024*1024){hwMusicStatus('音频超过 20 MB，请选择更小的文件。',true);return;}
 hwMusicPreviewUrl=URL.createObjectURL(file);player.src=hwMusicPreviewUrl;player.hidden=false;
 hwMusicStatus('已选择 '+file.name+'，可以先试听，发布时才会上传。');
};
$('hwMusicPublish').onclick=async()=>{
 if(!admin||!H.user){hwMusicStatus('请先登录开发者账号。',true);return;}
 const id=$('hwMusicAuthor').value,title=$('hwMusicTitle').value.trim(),artist=$('hwMusicArtist').value.trim(),body=$('hwMusicBody').value.trim();
 const mp3=$('hwMusicFile').files?.[0],cover=$('hwMusicCover').files?.[0];
 if(!v32.castIds.has(String(id))){hwMusicStatus('请选择已公开的人物。',true);return;}
 if(!title||!artist){hwMusicStatus('歌名和歌手都需要填写。',true);return;}
 if(!mp3||!/\.mp3$/i.test(mp3.name)){hwMusicStatus('请选择 .mp3 文件。',true);return;}
 if(!mp3.size||mp3.size>20*1024*1024){hwMusicStatus('MP3 必须小于 20 MB。',true);return;}
 if(cover){try{hwMusicCoverCheck(cover);}catch(e){hwMusicStatus(e.message,true);return;}}
 const button=$('hwMusicPublish');if(button.disabled)return;button.disabled=true;
 const filePath='admin/'+H.user.id+'/'+crypto.randomUUID()+'.mp3';let uploaded=false,published=false,legacyAudio=false;
 try{
  hwMusicStatus('正在上传 MP3，请勿关闭页面…');
  if(!window.HWImageKitMedia?.uploadMusic)throw Error('ImageKit 音乐上传服务未加载');
  const audioUrl=await window.HWImageKitMedia.uploadMusic(u(),mp3);
  if(!audioUrl)throw Error('歌曲未上传完成');
  hwMusicStatus('音频上传完成，正在发布歌曲帖…');
  const coverUrl=cover?await H.uploadPublic(cover,'admin'):null;
  const {error}=await u().from('hw_posts').insert({
   id:'music:'+crypto.randomUUID(),author_kind:'character',character_id:id,user_id:null,parent_id:null,quote_id:null,
   body,language:'zh',image_url:coverUrl,audio_url:audioUrl,audio_title:title,audio_artist:artist,
   metrics:{likes:'0',replies:'0',reposts:'0',views:'0',bookmarks:'0'}
  });
  if(error)throw error;published=true;
  $('hwMusicFile').value='';$('hwMusicCover').value='';hwMusicReleasePreview('new');$('hwMusicCoverPreview').hidden=true;$('hwMusicCoverPreview').removeAttribute('src');$('hwMusicCoverHint').textContent='歌曲封面（可选）：请选择图片。';$('hwMusicTitle').value='';$('hwMusicArtist').value='';$('hwMusicBody').value='';
  $('hwMusicPreview').pause();$('hwMusicPreview').removeAttribute('src');$('hwMusicPreview').hidden=true;
  if(hwMusicPreviewUrl){URL.revokeObjectURL(hwMusicPreviewUrl);hwMusicPreviewUrl='';}
  hwMusicStatus('✅ 发布成功，玩家端可以播放这首歌。');
  await v32Reload().catch(e=>console.warn('歌曲已发布，时间线刷新失败',e));
 }catch(e){
  if(legacyAudio&&uploaded&&!published){try{await u().storage.from('hw-audio').remove([filePath]);}catch(cleanupError){console.warn('音频上传清理失败',cleanupError);}}
  hwMusicStatus('发布失败：'+H.errMsg(e),true);
 }finally{button.disabled=false;}
};
$('hwMusicOpen')?.addEventListener('click',()=>{
 panel.hidden=false;panel.dataset.collapsed='false';$('hwCloudCollapse').textContent='收起';hwMusicPanel.open=true;
 cloudShortcut.textContent='☁ V27.9 开发者邮箱登录 / 发布';
 hwMusicRefreshAuthors();
 const chosen=$('postPersonSelect')?.value;
 if(chosen&&v32.castIds.has(String(chosen)))$('hwMusicAuthor').value=chosen;
 hwMusicPanel.scrollIntoView({behavior:'smooth',block:'nearest'});
});

window.hwCloudStoryForLegacy=id=>v32.posts.find(p=>p.id===id)?.story_at||null;
// Keep direct cloud edits through subsequent local draft publishing, rather than silently reverting them.
let v32Overrides={};try{v32Overrides=JSON.parse(localStorage.getItem('hw-v32-cloud-overrides')||'{}')||{}}catch{}
function v32RememberOverride(id,body,metrics,created_at){if(!/^v26:/.test(id))return;v32Overrides[id]={body,metrics,created_at};try{localStorage.setItem('hw-v32-cloud-overrides',JSON.stringify(v32Overrides))}catch{}}

const cloudPostText=p=>String(p.body||'').slice(0,130);
function v32PostAuthor(p){if(p.author_kind==='character'){const x=v32.people.get(p.character_id);return x?.name||'人物账号'}return v32.users.get(p.user_id)?.display_name||'玩家';}
function v32RenderPostList(){const shown=v32.posts.filter(p=>!p.parent_id&&p.author_kind==='character');const list=$('hwTimelineItems');if(!list)return;list.innerHTML=shown.map(p=>`<button type="button" data-v32-open="${S(p.id)}" class="${p.id===v32.selected?'active':''}"><b>${S(v32PostAuthor(p))}</b> <small>${S(p.author_kind==='user'?'玩家帖子':'人物帖子')} · ${S(new Date(p.story_at||p.created_at).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'}))}</small>${S(cloudPostText(p)||'[图片]')}</button>`).join('')||'<div style="padding:14px;color:#536471">这里还没有帖子。</div>'}
function v32Metrics(p){return ['replies','reposts','likes','views','bookmarks'].map((key,i)=>{const names=['评论','转发','喜欢','浏览','书签'];return `<label>${names[i]}<input data-v32-metric="${key}" value="${S(String(p.metrics?.[key]||'0'))}" maxlength="25"></label>`}).join('')}
function v32RenderDetail(){const box=$('hwTimelineDetail'),p=v32.posts.find(p=>p.id===v32.selected);if(!box)return;if(!p){box.innerHTML='<small class="hw-mini">点击上面的帖子查看评论及编辑选项。</small>';return;}const child=v32.posts.filter(x=>x.parent_id===p.id).sort((a,b)=>new Date(a.created_at)-new Date(b.created_at)),isChar=p.author_kind==='character';const chars=[...v32.people].filter(([id])=>v32.castIds.has(String(id))||/^legacy_commenter_/i.test(String(id))).map(([id,c])=>`<option value="${S(id)}" ${id===p.character_id?'selected':''}>${S(c.name)}</option>`).join('');box.innerHTML=`<div class="hw-inbox-meta"><b>${S(v32PostAuthor(p))}</b> · ${S(p.author_kind==='user'?'玩家帖子（不可代替玩家编辑）':'人物帖子')}<br><small>同一条帖子在首页、作者主页和详情里共享内容。</small></div><label>正文<textarea id="v32Body" rows="4" ${isChar?'':'readonly'}>${S(p.body||'')}</textarea></label>${`<div class="hw-metric-grid">${v32Metrics(p)}</div><div class="hw-actions"><button type="button" id="v32Save" class="hw-primary">${isChar?'保存正文和互动数字':'保存玩家帖互动数字'}</button>${isChar?'<button type="button" id="v32Delete">删除人物帖子</button>':''}</div>`}<b style="font-size:13px">评论 · ${child.length} 条</b><div id="v32Comments">${child.map(x=>`<div class="hw-cloud-reply"><b>${S(v32PostAuthor(x))}</b>：${S(x.body||'[图片]')}<small> ${S(new Date(x.story_at||x.created_at).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'}))}</small></div>`).join('')||'<span class="hw-mini">暂无评论。</span>'}</div><label>选择评论人物<select id="v32ReplyCharacter">${chars}</select></label><label>评论内容<textarea id="v32ReplyText" rows="3" placeholder="输入评论，或点随机生成…"></textarea></label><div class="hw-actions"><button type="button" id="v32RandomReply">🎲 随机评论</button><button type="button" id="v32SendReply" class="hw-primary">发布人物评论</button></div>`;
}

/* Cloud-backed historical time editor. Does not touch author, post body or media. */
const hwTimePanel=document.createElement("details");
hwTimePanel.className="hw-story";
hwTimePanel.innerHTML='<summary>🕰 历史发布时间（云端管理）</summary><p class="hw-mini">现有旧帖及评论已自动安排了历史时间。这里可以修改存疑的时间；随机时间自动遵守回复关系。仅改变时间，不重新发送通知。</p><div id="hwStoryTimeList">读取历史时间中…</div>';
$("hwCloudAuthTools")?.append(hwTimePanel);
const hwStoryCSS=document.createElement("style");
hwStoryCSS.textContent='#hwCloudAuthTools .hw-story{margin-top:12px;padding:10px;border:1px solid #d9e4ef;border-radius:10px;background:#fff}#hwCloudAuthTools .hw-story summary{font-weight:700;cursor:pointer;font-size:13px}#hwStoryTimeList{max-height:390px;overflow:auto;padding-top:5px}#hwStoryTimeList .hw-story-row{border-bottom:1px solid #edf1f5;padding:8px 0}#hwStoryTimeList .hw-story-row small{display:block;line-height:1.45;color:#536471;overflow-wrap:anywhere}#hwStoryTimeList .hw-story-row .hw-story-head{display:flex;align-items:center;justify-content:space-between;gap:7px}#hwStoryTimeList .hw-story-row .hw-story-head b{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#hwStoryTimeList .hw-story-row .hw-story-actions{display:flex;align-items:center;gap:4px;flex:none}#hwStoryTimeList .hw-story-row .hw-story-actions button{padding:4px 6px;font-size:11px}';
document.head.append(hwStoryCSS);
function hwCloudStoryMs(p){const time=Date.parse(p?.story_at||"");if(Number.isFinite(time))return time;
 const legacy=Date.parse(p?.created_at||"");if(!Number.isFinite(legacy))return 0;
 const d=new Date(legacy);d.setFullYear(d.getFullYear()-33);return d.getTime();}
function hwCloudWorldNow(){const d=new Date();d.setFullYear(d.getFullYear()-33);return d.getTime();}
function hwCloudStoryText(p){const ms=hwCloudStoryMs(p);return ms?new Date(ms).toLocaleString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false}):"未安排";}
function hwCloudStoryBounds(p){
 let low=Date.parse("1993-11-01T08:00:00Z"),high=hwCloudWorldNow();
 for(const id of [p.parent_id,p.quote_id]){const target=v32.posts.find(x=>x.id===id);if(target)low=Math.max(low,hwCloudStoryMs(target)+1000);}
 for(const x of v32.posts)if(x.parent_id===p.id||x.quote_id===p.id)high=Math.min(high,hwCloudStoryMs(x)-1000);
 return {low,high};
}
function hwCloudRenderStoryList(){
 const list=$("hwStoryTimeList");if(!list||!admin)return;
 const roots=v32.posts.filter(x=>!x.parent_id).sort((a,b)=>hwCloudStoryMs(b)-hwCloudStoryMs(a));
 const children=new Map();for(const p of v32.posts)if(p.parent_id){const a=children.get(p.parent_id)||[];a.push(p);children.set(p.parent_id,a);}
 const rows=[],seen=new Set();
 function draw(p,level){
  if(!p||seen.has(p.id))return;seen.add(p.id);
  const name=v32PostAuthor(p),canWrite=p.author_kind==="character";
  const time=hwCloudStoryText(p);
  rows.push('<div class="hw-story-row" style="padding-left:'+Math.min(level,4)*7+'px">'
    +'<div class="hw-story-head"><b>'+(level?"↳ ":"")+S(name)+'</b><div class="hw-story-actions"><button type="button" data-hw-story="edit" data-id="'+S(p.id)+'" '+(canWrite?'':'disabled title="玩家帖子受账号权限保护"')+'>✎ 时间</button><button type="button" data-hw-story="random" data-id="'+S(p.id)+'" '+(canWrite?'':'disabled')+'>🎲</button></div></div>'
    +'<small>'+S(time)+' · '+S((p.body||"[图片]").slice(0,75))+'</small></div>');
  const kids=(children.get(p.id)||[]).sort((a,b)=>hwCloudStoryMs(a)-hwCloudStoryMs(b));
  for(const item of kids)draw(item,level+1);
 }
 for(const root of roots)draw(root,0);
 list.innerHTML='<p class="hw-mini">所有云端主帖与回复 · '+v32.posts.length+'条。人物帖及评论可修改；玩家帖只保留自动安排的历史时间。</p>'+rows.join("");
}
async function hwCloudAdjustTime(action,id){
 if(!admin)throw Error("需要开发者权限");
 const p=v32.posts.find(x=>x.id===id);if(!p||p.author_kind!=="character")throw Error("这条内容没有开发者修改权限");
 const {low,high}=hwCloudStoryBounds(p);if(high<low)throw Error("现有父帖与回复时间冲突，无法随机。请先调整有关内容");
 let time;
 if(action==="random"){
  const fraction=p.parent_id?Math.pow(Math.random(),2.1):Math.random();
  time=low+(high-low)*fraction;
 }else{
  const original=hwCloudStoryText(p);
  const input=prompt("填写1993年的故事时间，例如 1993-11-15 19:42\n有效范围："+new Date(low).toLocaleString("zh-CN")+" 至 "+new Date(high).toLocaleString("zh-CN"),original.replace(/[年月]/g,"-").replace("日","").replace(/\//g,"-"));
  if(input===null)return;
  const hit=/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(input.trim());
  if(!hit)throw Error("请输入 1993-11-15 19:42 这样的格式");
  const [,year,month,day,hour,minute,second]=hit.map((x,i)=>i?Number(x):x);
  const d=new Date(year,month-1,day,hour,minute,second||0);
  if(year<1993||d.getFullYear()!==year||d.getMonth()!==month-1||d.getDate()!==day)throw Error("日期无效或早于霍格沃茨起点");
  time=d.getTime();
 }
 if(time<low||time>high)throw Error("时间超出合法范围：不能早于父评论或晚于已存在的回复，也不能超过当前世界时间");
 const iso=new Date(time).toISOString();
 const result=await u().from("hw_posts").update({story_at:iso}).eq("id",id).eq("author_kind","character").select("id,story_at");
 if(result.error)throw result.error;if(!result.data?.length)throw Error("云端没有保存变更，请检查权限");
 await v32Reload();
 status("✅ 历史发布时间已更新，作者、正文和原始公开时间保持不变。");
}
$("hwStoryTimeList").addEventListener("click",e=>{
 const btn=e.target.closest("[data-hw-story]");if(!btn)return;
 btn.disabled=true;
 hwCloudAdjustTime(btn.dataset.hwStory,btn.dataset.id)
  .catch(err=>{status("时间未修改："+(err.message||String(err)));alert(err.message||String(err))})
  .finally(()=>{btn.disabled=false});
});


// A narrow bridge for the EXISTING developer timeline; no second homepage is created.
// Follow the actual cloud parent chain, including rows outside the limited local cache.
async function hwDevCloudRootId(row){
 const visited=new Set();
 let current=row;
 for(let depth=0;current&&depth<100;depth++){
  if(visited.has(current.id))throw Error('评论回复关系存在循环');
  visited.add(current.id);
  if(!current.parent_id)return current.id;
  const nextId=current.parent_id;
  current=v32.posts.find(p=>p.id===nextId);
  if(!current){
   const {data,error}=await u().from('hw_posts').select('id,parent_id').eq('id',nextId).maybeSingle();
   if(error)throw error;
   if(!data)throw Error('回复对象的上级评论不存在');
   current=data;
  }
 }
 throw Error('评论回复关系异常');
}


// Permanent cast and fixed random commenters share the same reply selector.
function hwDevReplyCharacters(){
 const formal=[...v32.people.values()].filter(p=>p.id&&p.name&&v32.castIds.has(String(p.id))&&!/^legacy_commenter_/i.test(String(p.id))).map(p=>({...p,hwRandom:false}));
 const random=new Map();
 for(const p of v32.people.values())if(/^legacy_commenter_/i.test(String(p.id))&&p.name)random.set(String(p.handle||'').toLowerCase(),{...p,hwRandom:true});
 for(const p of window.hwFixedRandomPoolList?.()||[]){
  const handle=String(p.handle||'').replace(/^@/,'').trim().toLowerCase();
  if(!handle||!p.name)continue;
  // Prefer current local profile over a stale previously loaded cloud snapshot.
  random.set(handle,{id:p.id||'legacy_commenter_'+handle.replace(/[^a-z0-9_]/g,'').slice(0,52),handle,name:p.name,avatar_url:p.avatar||'',badge_type:p.verified?'blue':'none',hwRandom:true});
 }
 const sort=(x,y)=>String(x.name).localeCompare(String(y.name),'zh-CN');
 return [...formal.sort(sort),...[...random.values()].sort(sort)];
}
async function hwDevEnsureReplyPerson(id){
 const exists=v32.people.get(id);if(exists){
  // Existing random identities can acquire an avatar after their first comment.
  if(/^legacy_commenter_/i.test(String(id))){
   const saved=(window.hwFixedRandomPoolList?.()||[]).find(p=>String(p.id||('legacy_commenter_'+String(p.handle||'').replace(/[^a-z0-9_]/g,'').slice(0,52)))===id);
   if(saved?.avatar){
    const url=await cloudImage(saved.avatar);
    if(url&&url!==exists.avatar_url){
     const {error}=await u().from('hw_characters').update({avatar_url:url}).eq('id',id);
     if(error)throw Error('同步随机人物头像失败：'+error.message);
     exists.avatar_url=url;
    }
   }
  }
  return exists;
 }
 const selected=hwDevReplyCharacters().find(p=>p.id===id&&p.hwRandom);
 if(!selected)throw Error('请选择有效的评论人物');
 // The database requires every character comment to reference a real character ID.
 // Create only the selected fixed identity once, never republish the entire pool.
 const avatar=selected.avatar_url?await cloudImage(selected.avatar_url):null;
 const row={id:selected.id,handle:selected.handle,name:selected.name,avatar_url:avatar,cover_url:null,bio:'',location:'Hogwarts',joined_label:'1991年9月',badge_type:selected.badge_type||'none',meta:{}};
 const {error}=await u().from('hw_characters').upsert(row,{onConflict:'id'});
 if(error)throw Error('首次使用随机人物失败：'+error.message);
 const person={...selected,avatar_url:avatar};
 v32.people.set(id,person);
 return person;
}
async function hwMusicCleanupDeletedAssets(row){
 const warnings=[];
 function ownedPath(url,bucket){
  if(!url||typeof url!=='string')return '';
  const base=u().storage.from(bucket).getPublicUrl('unique_music_asset_token').data.publicUrl.replace(/unique_music_asset_token$/,'');
  if(!url.startsWith(base))return '';
  let path=url.slice(base.length);
  if(path.includes('?')||path.includes('#'))return '';
  try{path=decodeURIComponent(path);}catch(error){return '';}
  const ext=bucket==='hw-audio'?'mp3':'(?:jpg|jpeg|png|webp|gif)';
  return new RegExp('^admin/[0-9a-f-]{36}/[0-9a-f-]{36}\\.'+ext+'$','i').test(path)?path:'';
 }
 async function clean(url,bucket,references){
  const path=ownedPath(url,bucket);if(!path)return;
  try{
   for(const [table,column] of references){
    const check=await u().from(table).select('id').eq(column,url).limit(1);
    if(check.error)throw check.error;
    if(check.data?.length)return;
   }
   const result=await u().storage.from(bucket).remove([path]);
   if(result.error)throw result.error;
  }catch(error){
   warnings.push(bucket==='hw-audio'?'MP3 文件清理失败':'封面文件清理失败');
   console.warn('音乐帖已删除，但存储文件清理失败',error);
  }
 }
 await clean(row.audio_url,'hw-audio',[['hw_posts','audio_url']]);
 await clean(row.image_url,'hw-public',[
  ['hw_posts','image_url'],['hw_messages','image_url'],
  ['hw_profiles','avatar_url'],['hw_profiles','cover_url'],
  ['hw_characters','avatar_url'],['hw_characters','cover_url']
 ]);
 return warnings;
}

window.hwDevCloudFeed={
 list:()=>{
  // One pass for direct-reply counts; avoid scanning the full post history
  // once per displayed post (quadratic work on developer refresh).
  const counts=new Map(),roots=[];
  for(const p of v32.posts){
   if(p.parent_id){const id=String(p.parent_id);counts.set(id,(counts.get(id)||0)+1)}
   else roots.push(p);
  }
  return roots.map(p=>{
   const person=p.author_kind==='character'?v32.people.get(p.character_id):v32.users.get(p.user_id);
   return {...p,authorName:person?.name||person?.display_name||'玩家',authorHandle:person?.handle||'',authorAvatar:person?.avatar_url||'',
    time:hwCloudStoryText(p),sortTime:hwCloudStoryMs(p),replyCount:counts.get(String(p.id))||0};
  }).sort((a,b)=>b.sortTime-a.sortTime);
 },
 replies:id=>{const result=[],seen=new Set();function walk(parent){for(const p of v32.posts.filter(x=>x.parent_id===parent).sort((a,b)=>hwCloudStoryMs(a)-hwCloudStoryMs(b))){if(seen.has(p.id))continue;seen.add(p.id);const a=p.author_kind==='character'?v32.people.get(p.character_id):v32.users.get(p.user_id);result.push({...p,authorName:v32PostAuthor(p),authorHandle:a?.handle||'',time:hwCloudStoryText(p)});walk(p.id)}}walk(id);return result;},
 reply:id=>{const p=v32.posts.find(x=>x.id===id);if(!p)return null;const a=p.author_kind==='character'?v32.people.get(p.character_id):v32.users.get(p.user_id);return {...p,authorName:v32PostAuthor(p),authorHandle:a?.handle||''};},
 playerReplies:id=>v32.posts.filter(x=>x.user_id===id&&x.parent_id).map(p=>{let root=p,seen=new Set();while(root?.parent_id&&!seen.has(root.id)){seen.add(root.id);root=v32.posts.find(x=>x.id===root.parent_id)}return {...p,authorName:v32PostAuthor(p),authorHandle:v32.users.get(id)?.handle||'',time:hwCloudStoryText(p),sortTime:hwCloudStoryMs(p),rootPostId:root?.id||p.parent_id,replyCount:0}}).sort((a,b)=>b.sortTime-a.sortTime),
 player:id=>v32.users.get(id),
 characters:()=>hwDevReplyCharacters(),
 sendReply:async(id,characterId,body,parentId='',imageFile=null)=>{
  if(!admin)throw Error('请先登录开发者账号');
  const post=v32.posts.find(p=>p.id===id&&!p.parent_id);
  if(!post)throw Error('帖子不存在或已被删除');
  const person=await hwDevEnsureReplyPerson(characterId);
  const text=String(body||'').trim();if(!text&&!imageFile)throw Error('评论不能为空');
  if(parentId){
   let parent=v32.posts.find(p=>p.id===parentId);
   if(!parent){const {data,error}=await u().from('hw_posts').select('id,parent_id').eq('id',parentId).maybeSingle();if(error)throw error;parent=data;}
   if(!parent||await hwDevCloudRootId(parent)!==id)throw Error('回复对象不属于本帖');
  }
  const imageUrl=imageFile?await H.uploadPublic(imageFile,'admin'):null;
  const {error}=await u().from('hw_posts').insert({id:'v32:'+crypto.randomUUID(),author_kind:'character',character_id:person.id,user_id:null,parent_id:parentId||id,quote_id:null,body:text,image_url:imageUrl,language:post.language||'zh',metrics:{likes:'0',replies:'0',reposts:'0',views:'0',bookmarks:'0'}});
  if(error)throw error;
  await v32Reload();
 },
 editReply:async(id,body,characterId,parentId)=>{
  if(!admin)throw Error('需要开发者账号');
  const p=v32.posts.find(x=>x.id===id&&x.parent_id&&x.author_kind==='character');
  if(!p)throw Error('仅能编辑人物评论');
  if(!v32.people.has(characterId))throw Error('请选择有效人物');
  let parent=v32.posts.find(x=>x.id===parentId);
  if(!parent){const {data,error}=await u().from('hw_posts').select('id,parent_id').eq('id',parentId).maybeSingle();if(error)throw error;parent=data;}
  if(!parent||parent.id===id)throw Error('回复对象无效');
  const root=await hwDevCloudRootId(p);
  if(await hwDevCloudRootId(parent)!==root)throw Error('回复对象不属于本帖');
  // A comment cannot become a child of its own descendants.
  let cursor=parent;const seen=new Set();
  while(cursor?.parent_id){
   if(cursor.id===id||seen.has(cursor.id))throw Error('不能回复自己的下级评论');
   seen.add(cursor.id);
   const next=cursor.parent_id;
   cursor=v32.posts.find(x=>x.id===next);
   if(!cursor){const {data,error}=await u().from('hw_posts').select('id,parent_id').eq('id',next).maybeSingle();if(error)throw error;cursor=data;}
  }
  const {data,error}=await u().from('hw_posts').update({body:String(body).trim(),character_id:characterId,parent_id:parentId}).eq('id',id).eq('author_kind','character').select('id');
  if(error)throw error;if(!data?.length)throw Error('没有修改权限');
  await v32Reload();
 },
 deleteReply:async id=>{
  if(!admin)throw Error('需要开发者账号');
  const p=v32.posts.find(x=>x.id===id&&x.parent_id);if(!p)throw Error('这条评论不存在');
  const {data,error}=await u().from('hw_posts').delete().eq('id',id).not('parent_id','is',null).select('id');
  if(error)throw error;if(!data?.length)throw Error('没有删除权限');
  await v32Reload();
 },
 saveMetrics:async(id,metrics)=>{
  if(!admin)throw Error('需要开发者账号');
  const p=v32.posts.find(x=>x.id===id);if(!p)throw Error('找不到帖子');
  const {data,error}=await u().rpc('hw_admin_set_post_metrics',{p_post_id:id,p_metrics:metrics});
  if(error)throw error;if(!data)throw Error('互动数字没有保存');
  await v32Reload();
 },
 updateMusic:async(id,changes={})=>{
  if(!admin||!H.user||!await H.isAdmin())throw Error('请先登录拥有管理权限的开发者账号');
  const post=v32.posts.find(p=>p.id===id&&p.author_kind==='character'&&!p.parent_id&&p.audio_url);
  if(!post)throw Error('这条音乐帖不存在或不属于开发者人物');
  const title=String(changes.title??post.audio_title??'').trim().slice(0,180);
  const artist=String(changes.artist??post.audio_artist??'').trim().slice(0,180);
  const body=String(changes.body??post.body??'').trim();
  const characterId=String(changes.characterId||post.character_id);
  if(!title||!artist)throw Error('请填写歌名和歌手');
  if(body.length>12000)throw Error('分享配文不能超过 12000 字');
  if(!v32.castIds.has(characterId))throw Error('请选择公开人物库中的有效发布者');
  const coverFile=changes.coverFile||null,audioFile=changes.audioFile||null;
  if(coverFile)hwMusicCoverCheck(coverFile);
  if(audioFile&&(!/\.mp3$/i.test(String(audioFile.name||''))||!audioFile.size||audioFile.size>20*1024*1024||audioFile.type&&!['audio/mpeg','audio/mp3'].includes(audioFile.type))){
   throw Error('请上传不超过 20 MB 的 MP3 音频');
  }
  const updates={audio_title:title,audio_artist:artist,body,character_id:characterId};
  let uploadedAudioPath='';
  try{
   if(coverFile)updates.image_url=await H.uploadPublic(coverFile,'admin');
   if(audioFile){
    if(!window.HWImageKitMedia?.uploadMusic)throw Error('ImageKit 音乐上传服务未加载');
    const imageKitAudio=await window.HWImageKitMedia.uploadMusic(u(),audioFile);
    if(!imageKitAudio)throw Error('歌曲未上传完成');
    updates.audio_url=imageKitAudio;
   }
   const {data,error}=await u().from('hw_posts').update(updates)
    .eq('id',id).eq('author_kind','character').is('parent_id',null)
    .select('id,body,image_url,audio_url,audio_title,audio_artist,character_id').maybeSingle();
   if(error)throw error;
   if(!data||data.audio_title!==title||data.audio_artist!==artist)throw Error('音乐帖没有成功保存，请重试');
   uploadedAudioPath=''; // The new file is now referenced by a published post.
   Object.assign(post,updates);
   await v32Reload().catch(e=>console.warn('音乐已保存，但刷新帖子列表失败',e));
   return data;
  }catch(e){
   if(uploadedAudioPath){
    try{await u().storage.from('hw-audio').remove([uploadedAudioPath]);}
    catch(cleanupError){console.warn('清理未发布的音频文件失败',cleanupError);}
   }
   throw e;
  }
 },
 deleteMusic:async id=>{
  if(!admin||!H.user||!await H.isAdmin())throw Error('请先登录开发者管理员账号');
  const post=v32.posts.find(p=>p.id===id&&p.author_kind==='character'&&!p.parent_id&&p.audio_url);
  if(!post)throw Error('这条音乐帖已删除或不存在');
  const {data,error}=await u().from('hw_posts').delete()
   .eq('id',id).eq('author_kind','character').is('parent_id',null)
   .not('audio_url','is',null).select('id,audio_url,image_url');
  if(error)throw error;
  if(!data||data.length!==1||data[0].id!==id)throw Error('云端未删除成功，请刷新后检查管理员权限');
  const removed=new Set([id]);let more=true;
  while(more){
   more=false;
   for(const row of v32.posts)if(row.parent_id&&removed.has(row.parent_id)&&!removed.has(row.id)){
    removed.add(row.id);more=true;
   }
  }
  v32.posts=v32.posts.filter(p=>!removed.has(p.id));
  if(v32.selected===id)v32.selected='';
  const warnings=await hwMusicCleanupDeletedAssets(data[0]);
  await v32Reload().catch(error=>{console.warn('音乐已删除，但列表刷新失败',error);warnings.push('列表刷新失败，请手动刷新');});
  return {deleted:true,warnings};
 },
 select:id=>{v32.selected=id;v32RenderPostList();v32RenderDetail();},
 refresh:()=>v32Reload()
};

let v32ReloadInFlight=null,v32DeltaCursor=null,v32Versions={},v32CachedAdmin='',v32CacheTimer=0;
const v32VersionGroups=['posts','characters','profiles','settings'];
function v32CacheKey(){return H.user?.id&&admin?String(H.user.id):''}
function v32PaintSyncedPosts(){
 hwMusicRefreshAuthors();hwMusicRefreshPublished();v32RenderPostList();v32RenderDetail();
 hwCloudRenderStoryList();window.dispatchEvent(new Event('hw-dev-cloud-refreshed'));
 if(!v33RenderAllPosts()&&!$('v33-feed')?.contains(document.activeElement))v33RefreshView();
}
function v32SaveSnapshot(){
 const key=v32CacheKey();
 if(!key||!v32.posts.length||!Object.keys(v32Versions).length||v32DeltaCursor===null)return;
 clearTimeout(v32CacheTimer);
 v32CacheTimer=setTimeout(()=>{
  if(v32CacheKey()!==key)return;
  window.HWDevCloudSnapshot?.write(key,{
   posts:v32.posts,people:[...v32.people.values()],users:[...v32.users.values()],
   castIds:[...v32.castIds],cursor:v32DeltaCursor,versions:{...v32Versions}
  }).catch(e=>console.warn('开发端本地快照写入失败',e));
 },400);
}
async function v32RestoreSnapshot(){
 const key=v32CacheKey();
 if(!key||v32CachedAdmin===key)return false;
 v32CachedAdmin=key;
 const snap=await window.HWDevCloudSnapshot?.read(key);
 if(!snap||v32CacheKey()!==key||!Array.isArray(snap.posts)||!Array.isArray(snap.people)||
    !Array.isArray(snap.users)||!Array.isArray(snap.castIds)||
    !Number.isSafeInteger(snap.cursor)||!snap.versions?.posts)return false;
 v32.posts=snap.posts;
 v32.people=new Map(snap.people.filter(row=>row?.id).map(row=>[row.id,row]));
 v32.users=new Map(snap.users.filter(row=>row?.id).map(row=>[row.id,row]));
 v32.castIds=new Set(snap.castIds.map(String));
 v32DeltaCursor=snap.cursor;
 v32Versions={...snap.versions};
 window.hwFixedRandomPoolImport?.(snap.people);
 v32PaintSyncedPosts();
 return true;
}
async function v32ReadVersions(){
 const {data,error}=await u().from('hw_public_cache_versions').select('group_name,version');
 if(error)throw error;
 const versions={};
 for(const row of data||[])versions[row.group_name]=String(row.version);
 if(!versions.posts||!versions.characters||!versions.profiles)throw Error('公开版本号暂不可用');
 return versions;
}
async function v32ApplyPostDelta(){
 if(v32DeltaCursor===null)return false;
 const {data:events,error}=await u().from('hw_post_change_log')
  .select('seq,post_id,operation').gt('seq',v32DeltaCursor).order('seq',{ascending:true}).limit(121);
 if(error||!events||!events.length||events.length>120||
    Number(events[0].seq)>v32DeltaCursor+1)return false;
 const ids=[...new Set(events.map(x=>String(x.post_id)).filter(Boolean))];
 const live=[];
 for(let i=0;i<ids.length;i+=50){
  const {data,error:batchError}=await u().from('hw_posts').select('*').in('id',ids.slice(i,i+50));
  if(batchError)throw batchError;
  live.push(...(data||[]));
 }
 const known=new Map(v32.posts.map(p=>[String(p.id),p]));
 for(const id of ids)known.delete(id);
 for(const p of live)known.set(String(p.id),p);
 v32.posts=[...known.values()].sort((a,b)=>Date.parse(b.story_at||b.created_at||0)-Date.parse(a.story_at||a.created_at||0));
 v32DeltaCursor=Number(events.at(-1).seq);
 return true;
}
async function v32Reload({incremental=true}={}){
 if(!admin)return;
 if(v32ReloadInFlight)return v32ReloadInFlight;
 const key=v32CacheKey();
 const task=(async()=>{
  let remote;
  try{remote=await v32ReadVersions()}catch(error){
   // Offline: keep a verified admin's last saved public snapshot visible.
   if(v32.posts.length){console.warn('云端版本号检查失败，展示本地缓存',error);return}
   throw error;
  }
  const canReuse=incremental&&v32DeltaCursor!==null&&v32.posts.length>0&&
   v32Versions.posts&&v32Versions.characters&&v32Versions.profiles;
  if(canReuse){
   const postsChanged=remote.posts!==v32Versions.posts;
   const peopleChanged=remote.characters!==v32Versions.characters;
   const usersChanged=remote.profiles!==v32Versions.profiles;
   const castChanged=remote.settings!==v32Versions.settings;
   if(!postsChanged&&!peopleChanged&&!usersChanged&&!castChanged){
    // No changes: only a tiny revision check, no 3,000-row re-fetch.
    return;
   }
   try{
    const rows=await Promise.all([
     peopleChanged?u().from('hw_characters').select('id,name,handle,avatar_url,badge_type').limit(1000):Promise.resolve(null),
     usersChanged?u().from('hw_profiles').select('id,display_name,handle,avatar_url,cover_url,bio,location,joined_label,badge_type').limit(1000):Promise.resolve(null),
     castChanged?u().from('hw_site_settings').select('value').eq('key','public_cast_ids').maybeSingle():Promise.resolve(null)
    ]);
    for(const x of rows)if(x?.error)throw x.error;
    if(postsChanged&&!await v32ApplyPostDelta())throw Error('帖子变更记录不完整，回退安全全量同步');
    if(rows[0]){v32.people=new Map((rows[0].data||[]).map(x=>[x.id,x]));window.hwFixedRandomPoolImport?.(rows[0].data||[])}
    if(rows[1])v32.users=new Map((rows[1].data||[]).map(x=>[x.id,x]));
    if(rows[2])v32.castIds=new Set(Array.isArray(rows[2].data?.value)?rows[2].data.value.map(String):[]);
    // If a new author is not in the old directory, refresh just that directory.
    if(postsChanged&&v32.posts.some(p=>p.author_kind==='character'&&p.character_id&&!v32.people.has(p.character_id))){
     const rr=await u().from('hw_characters').select('id,name,handle,avatar_url,badge_type').limit(1000);
     if(rr.error)throw rr.error;
     v32.people=new Map((rr.data||[]).map(x=>[x.id,x]));
     window.hwFixedRandomPoolImport?.(rr.data||[]);
    }
    if(postsChanged&&v32.posts.some(p=>p.author_kind==='user'&&p.user_id&&!v32.users.has(p.user_id))){
     const rr=await u().from('hw_profiles').select('id,display_name,handle,avatar_url,cover_url,bio,location,joined_label,badge_type').limit(1000);
     if(rr.error)throw rr.error;v32.users=new Map((rr.data||[]).map(x=>[x.id,x]));
    }
    v32Versions=remote;
    if(v32CacheKey()!==key)return;
    v32PaintSyncedPosts();v32SaveSnapshot();return;
   }catch(error){console.warn('开发端按需增量更新失败，尝试完整同步',error)}
  }
  // A cold browser, expired cache, or a >120-event gap needs one safe full read.
  let cursor=null;
  try{
   const {data,error}=await u().from('hw_post_change_log').select('seq').order('seq',{ascending:false}).limit(1);
   if(!error)cursor=Number(data?.[0]?.seq||0);
  }catch(error){console.warn('开发端游标暂不可用',error)}
  const [posts,people,users,cast]=await Promise.all([
   u().from('hw_posts').select('*').order('story_at',{ascending:false}).limit(3000),
   u().from('hw_characters').select('id,name,handle,avatar_url,badge_type').limit(1000),
   u().from('hw_profiles').select('id,display_name,handle,avatar_url,cover_url,bio,location,joined_label,badge_type').limit(1000),
   u().from('hw_site_settings').select('value').eq('key','public_cast_ids').maybeSingle()
  ]);
  for(const x of [posts,people,users,cast])if(x.error)throw x.error;
  if(v32CacheKey()!==key)return;
  v32.posts=posts.data||[];
  v32.people=new Map((people.data||[]).map(x=>[x.id,x]));
  v32.users=new Map((users.data||[]).map(x=>[x.id,x]));
  v32.castIds=new Set(Array.isArray(cast.data?.value)?cast.data.value.map(String):[]);
  window.hwFixedRandomPoolImport?.(people.data||[]);
  v32DeltaCursor=cursor;
  v32Versions=remote;
  v32PaintSyncedPosts();v32SaveSnapshot();
 })();
 v32ReloadInFlight=task;
 try{return await task}finally{if(v32ReloadInFlight===task)v32ReloadInFlight=null}
}
$('hwTimelineRefresh').onclick=()=>v32Reload().catch(e=>status('读取帖子失败：'+H.errMsg(e)));
$('hwTimelineFilter').onchange=v32RenderPostList;
$('hwTimelineItems').onclick=e=>{const b=e.target.closest('[data-v32-open]');if(!b)return;v32.selected=b.dataset.v32Open;v32RenderPostList();v32RenderDetail();};
$('hwTimelineDetail').onclick=async e=>{const action=e.target.closest('button')?.id;if(!action)return;const p=v32.posts.find(x=>x.id===v32.selected);if(!p)return;const button=e.target.closest('button');button.disabled=true;try{
 if(action==='v32RandomReply'){$('v32ReplyText').value=['我真的笑出声了😭','不是吧，怎么连这里也开始吵起来了💀','等一下，这事我得问问凯蒂。','格兰芬多表示我们有话要说🦁','这个我支持，但训练还是不能迟到🙂','这条得留着，等比赛结束再看。'][Math.floor(Math.random()*6)];return;}
 if(action==='v32Save'){const metrics={...(p.metrics||{})};for(const input of $('hwTimelineDetail').querySelectorAll('[data-v32-metric]'))metrics[input.dataset.v32Metric]=input.value.trim()||'0';if(p.author_kind==='character'){const body=$('v32Body').value.trim();const{error}=await u().from('hw_posts').update({body,metrics}).eq('id',p.id).eq('author_kind','character');if(error)throw error;v32RememberOverride(p.id,body,metrics);status('人物帖子正文和互动数字已更新。');}else{const{error}=await u().rpc('hw_admin_set_post_metrics',{p_post_id:p.id,p_metrics:metrics});if(error)throw error;status('玩家帖互动数字已更新；玩家正文保持不变。');}}
 if(action==='v32Delete'){if(p.author_kind!=='character'||!confirm('确定删除这条人物帖子及其评论吗？此操作无法撤销。'))return;const{data,error}=await u().from('hw_posts').delete().eq('id',p.id).eq('author_kind','character').select('id');if(error)throw error;if(!data?.some(x=>x.id===p.id))throw Error('云端未确认删除帖子，请检查权限');delete v32Overrides[p.id];try{localStorage.setItem('hw-v32-cloud-overrides',JSON.stringify(v32Overrides))}catch{}v32.selected='';status('帖子已从数据库删除；无引用媒体已加入物理清理队列。');}
 if(action==='v32SendReply'){const body=$('v32ReplyText').value.trim(),character_id=$('v32ReplyCharacter').value;if(!body||!character_id)throw Error('请选择角色并输入评论');const {error}=await u().from('hw_posts').insert({id:'v32:'+crypto.randomUUID(),author_kind:'character',character_id,user_id:null,parent_id:p.id,quote_id:null,body,language:p.language||'zh',metrics:{likes:'0',replies:'0',reposts:'0',views:'0',bookmarks:'0'}});if(error)throw error;status('✅ 角色评论已发布，玩家刷新后即可看到。');}
 await v32Reload();
 }catch(err){status('帖子操作失败：'+H.errMsg(err))}finally{button.disabled=false;}};


/* V35: keep the original native post/reply editor. */
function v33RenderAllPosts(){return false;}
function v33RefreshView(){}

let hwCloudLoading=false;
// Private image links have a limited lifetime. Reuse them between polls instead
// of asking Storage for a fresh signed URL every few seconds.
const hwDmSignedImageCache=new Map();
async function hwDmStableImageUrl(path){
 const now=Date.now(),saved=hwDmSignedImageCache.get(path);
 if(saved&&now-saved.at<10*60*1000)return saved.url;
 const url=await H.signedPrivate(path);
 if(url)hwDmSignedImageCache.set(path,{url,at:now});
 return url;
}
async function refreshIntegratedDM(){return;/* Private messaging permanently retired. */}
window.hwCloudIsAdmin=()=>admin;
window.hwCloudDMClear=async(conversationId)=>{
 if(!admin||!await H.isAdmin())throw Error('只有开发者管理员可以清空真实私信');
 const {data:convo,error:lookupError}=await u().from('hw_conversations').select('id,character_id').eq('id',conversationId).maybeSingle();
 if(lookupError||!convo)throw Error('找不到这段会话');
 if(String(window.hwCloudDmViewer?.())!==String(convo.character_id))throw Error('当前人物与收件人不一致，请重新选择会话');
 const {error}=await u().from('hw_messages').delete().eq('conversation_id',conversationId);
 if(error)throw error;
 const {count, error:checkError}=await u().from('hw_messages').select('id',{count:'exact',head:true}).eq('conversation_id',conversationId);
 if(checkError)throw checkError;
 if(count)throw Error('删除后仍有 '+count+' 条消息，请刷新后检查');
 await refreshIntegratedDM();
 status('✅ 当前会话消息已清空，其他人物和玩家会话未改动');
};
window.hwCloudDMDeleteConversation=async(conversationId)=>{
 if(!admin||!await H.isAdmin())throw Error('只有开发者管理员可以删除玩家私信会话');
 const {data:convo,error:lookupError}=await u().from('hw_conversations').select('id,character_id').eq('id',conversationId).maybeSingle();
 if(lookupError)throw lookupError;
 if(!convo)throw Error('这段会话已经不存在，请刷新');
 if(String(window.hwCloudDmViewer?.())!==String(convo.character_id))throw Error('请先切换到该会话所属的人物');
 // Database FK hw_messages_conversation_id_fkey ON DELETE CASCADE ensures messages vanish as well.
 const {data:removed,error:deleteError}=await u().from('hw_conversations').delete().eq('id',conversationId).select('id');
 if(deleteError)throw deleteError;
 if(!removed?.some(x=>x.id===conversationId))throw Error('未获得删除权限，云端会话未更改');
 const {data:left,error:verifyError}=await u().from('hw_conversations').select('id').eq('id',conversationId).maybeSingle();
 if(verifyError)throw verifyError;
 if(left)throw Error('云端仍有这段会话，请刷新页面核对');
 hwCloudView.rows=hwCloudView.rows.filter(row=>row.id!==conversationId);
 hwCloudView.selected='';
 window.hwCloudDMUpdate?.(hwCloudView.rows);
 await refreshIntegratedDM();
 status('✅ 已删除当前整段真实玩家私信');
};
window.hwCloudDMSend=async()=>{throw new Error('私信功能已停用');};
window.hwCloudDMClear=async()=>{throw new Error('私信功能已停用');};
window.hwCloudDMDeleteConversation=async()=>{throw new Error('私信功能已停用');};

cloudShortcut.onclick=()=>{panel.hidden=!panel.hidden;cloudShortcut.textContent=panel.hidden?'☁ 打开 V27 云端管理':'☁ V27.9 开发者邮箱登录 / 发布';};
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){panel.hidden=true;cloudShortcut.textContent='☁ 打开 V27 云端管理';}});
$('hwCloudCollapse').onclick=()=>{panel.dataset.collapsed=panel.dataset.collapsed==='true'?'false':'true';$('hwCloudCollapse').textContent=panel.dataset.collapsed==='true'?'展开':'收起'};
function status(t){$('hwCloudStatus').textContent=t}
function busyState(v){busy=v;if($('hwCloudPublish'))$('hwCloudPublish').disabled=v;if($('hwCloudSendDM'))$('hwCloudSendDM').disabled=v}
function personIdByPost(post,people){const h=String(post.handle||'').toLowerCase();const alias={pucey7:'adrianpucey',blaise:'blaisezabini',flint_7:'marcusflint',ced:'cedricdiggory',rd_01:'rogerdavies',fw_wtf:'fredweasley',notfred:'georgeweasley'};
 return people.find(p=>String(p.handle).toLowerCase()===h)?.id||people.find(p=>String(p.handle).toLowerCase()===(alias[h]||''))?.id||people.find(p=>String(p.name)===String(post.name))?.id||null;}
// Incremental publishing: store only compact fingerprints, not entire images or posts.
const HW_PUBLISH_HASH_KEY='hw-cloud-published-hashes-v1';
const HW_IMAGE_URL_KEY='hw-cloud-uploaded-images-v1';
function hwPublishFingerprint(data){
 const str=typeof data==='string'?data:JSON.stringify(data);
 let h=2166136261;
 for(let i=0;i<str.length;i++)h=Math.imul(h^str.charCodeAt(i),16777619);
 return str.length+':'+(h>>>0).toString(36);
}
function hwLoadPublishCache(key){try{const v=JSON.parse(localStorage.getItem(key)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}}
function hwSavePublishCache(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch(e){console.warn('增量同步缓存无法持久化，下次可能需要完整同步',e)}}
const imageCache=new Map();
const hwCloudImageUrlCache=hwLoadPublishCache(HW_IMAGE_URL_KEY);
async function cloudImage(src){if(!src||typeof src!=='string')return null;if(src.startsWith('https://'))return src;if(imageCache.has(src))return imageCache.get(src);if(!src.startsWith('data:image/'))return null;
 const fingerprint=hwPublishFingerprint(src);
 if(hwCloudImageUrlCache[fingerprint]){imageCache.set(src,hwCloudImageUrlCache[fingerprint]);return hwCloudImageUrlCache[fingerprint]}
 let blob;
 if(src.startsWith('data:image/svg+xml')){
  // Generated media illustrations are SVG data URLs. Convert to JPEG before
  // uploading so Supabase storage and the player feed display the same media.
  const img=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(Error('SVG 素材无法转换，请重新生成'));image.src=src});
  const canvas=document.createElement('canvas');canvas.width=Math.min(1400,img.naturalWidth||900);canvas.height=Math.min(1400,img.naturalHeight||540);
  const context=canvas.getContext('2d');if(!context)throw Error('浏览器不能转换图片');context.fillStyle='#ffffff';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(img,0,0,canvas.width,canvas.height);
  blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('SVG 图片转换失败')),'image/jpeg',.9));
 }else blob=H.imageBlobFromDataUrl(src);
 const url=await H.uploadPublic(blob,'admin');imageCache.set(src,url);
 hwCloudImageUrlCache[fingerprint]=url;hwSavePublishCache(HW_IMAGE_URL_KEY,hwCloudImageUrlCache);
 return url;}
function legacyCreatedAt(time,existing){if(existing)return existing;const text=String(time||''),now=Date.now();let mins=180;
 const seconds=/([\d.]+)\s*(?:秒|s(?:ec)?\b)/i.exec(text);const minutes=/([\d.]+)\s*(?:分钟|m\b)/i.exec(text);const hours=/([\d.]+)\s*(?:小时|h\b)/i.exec(text);if(seconds)mins=Number(seconds[1])/60;else if(minutes)mins=Number(minutes[1]);else if(hours)mins=Number(hours[1])*60;else if(/刚刚|now|just now/i.test(text))mins=0;
 return new Date(now-mins*60000).toISOString();}
// Map the editor's display spelling to the canonical PostgreSQL CHECK values.
// The editor uses `gray`; Supabase schema.sql intentionally stores `grey`.
function cloudBadgeType(value,verified=true){
 if(!verified)return 'none';
 const raw=String(value||'blue').toLowerCase();
 const canonical=raw==='gray'?'grey':raw;
 return ['blue','gold','grey','affiliate'].includes(canonical)?canonical:'blue';
}
async function publish(){
 if(busy||!admin)return;if(typeof window.hwLegacySnapshot!=='function'){status('本地草稿未初始化');return;}
 busyState(true);
 try{
  const snapshot=window.hwLegacySnapshot();
  const retiredHandles=new Set((snapshot.deletedPeopleHandles||[]).map(h=>String(h).toLowerCase()));
  const people=(snapshot.people||[]).filter(p=>String(p.handle).toLowerCase()!=='my_account'&&!retiredHandles.has(String(p.handle).toLowerCase()));
  const previous=hwLoadPublishCache(HW_PUBLISH_HASH_KEY);
  const forceFull=localStorage.getItem('hw-gh-migration-first-publish')==='1';
  const previousPosts=previous.posts||{},previousChars=previous.characters||{};
  const nextPostHashes={},nextCharacterHashes={};
  const desiredPostIds=new Set();
  let reusedPosts=0,reusedCharacters=0;
  status('正在准备人物资料…');
  const chars=[];const handles=new Set();const ids=new Set();
  for(const p of people){if(!p.id||!p.handle||!p.name||handles.has(p.handle.toLowerCase())||ids.has(p.id))continue;handles.add(p.handle.toLowerCase());ids.add(p.id);
   const page=snapshot.profilePages?.[p.id]||{};
   const characterFingerprint=hwPublishFingerprint({p,page});
   nextCharacterHashes[p.id]=characterFingerprint;
   if(!forceFull&&previousChars[p.id]===characterFingerprint){reusedCharacters++;continue;}
   chars.push({id:p.id,handle:p.handle,name:p.name,avatar_url:await cloudImage(p.avatar),cover_url:await cloudImage(page.cover),bio:page.bio||'',location:page.location||'Hogwarts',joined_label:page.joined||'1991年9月',badge_type:cloudBadgeType(p.badgeType,p.verified),meta:{following:page.following,followers:page.followers}});
  }
  // Public directory membership: exactly the developer's saved People library,
  // never anonymous/random commenters later added for post author rendering.
  const publishedCastIds=[...ids];
  // Fixed anonymous identity pool: reuse stable names/avatars; no new random cast.
  const randomPoolByHandle=new Map((snapshot.randomCommenterPool||[]).filter(p=>p?.handle).map(p=>[String(p.handle).toLowerCase(),p]));
  // Random IDs remain stable after @handle edits. Only changed/new profiles are uploaded.
  const cloudRandomRows=await u().from('hw_characters').select('id,name,handle,avatar_url').like('id','legacy_commenter_%').limit(2000);
  if(cloudRandomRows.error)throw cloudRandomRows.error;
  const cloudRandomById=new Map((cloudRandomRows.data||[]).map(row=>[row.id,row]));
  for(const randomPerson of snapshot.randomCommenterPool||[]){
   const handle=String(randomPerson?.handle||'').replace(/^@/,'').trim().toLowerCase();
   if(!handle||!randomPerson?.name||(snapshot.randomCommenterExcluded||[]).includes(handle))continue;
   const id=String(randomPerson.id||('legacy_commenter_'+handle.replace(/[^a-z0-9_]/g,'').slice(0,52)));
   if(!/^legacy_commenter_[a-z0-9_]+$/i.test(id)||ids.has(id))continue;
   const person={id,handle,name:randomPerson.name,avatar:randomPerson.avatar||'',verified:!!randomPerson.verified,badgeType:'blue'};
   people.push(person);ids.add(id);handles.add(handle);
   const fingerprint=hwPublishFingerprint(person);nextCharacterHashes[id]=fingerprint;
   const cloud=cloudRandomById.get(id);
   const needsUpload=forceFull||!cloud||previousChars[id]!==fingerprint||(!!person.avatar&&!cloud.avatar_url)||cloud.name!==person.name||cloud.handle!==person.handle;
   if(!needsUpload){reusedCharacters++;continue;}
   chars.push({id,handle,name:person.name,avatar_url:await cloudImage(person.avatar),cover_url:null,bio:'',location:'Hogwarts',joined_label:'1991年9月',badge_type:cloudBadgeType('blue',person.verified),meta:{}});
  }
  // Comments by random visitors may not live in the saved character directory.
  // Preserve their author identities in the cloud without modifying the V26 directory.
  for(const lang of ['zh','en']){
    const doc=snapshot.drafts?.[lang]||{};
    const extras=doc.post?.hwFeedDeleted?[]:[doc.post,...(doc.replies||[]),...(doc.quotes||[])].filter(Boolean);
    for(const bank of [snapshot.profilePosts?.[lang]||{},snapshot.profileReposts?.[lang]||{}])for(const by of Object.values(bank)){extras.push(...(by||[]));for(const post of by||[])extras.push(...(post.hwThread?.replies||[]),...(post.hwThread?.quotes||[]));}
    for(const row of extras){
      if(!row?.handle||personIdByPost(row,people))continue;
      const handle=String(row.handle).replace(/^@/,'').trim().toLowerCase();
      if(!handle||handle==='my_account'||handles.has(handle)||retiredHandles.has(handle))continue;
      const fixed=randomPoolByHandle.get(handle);
      const fallback={id:'legacy_commenter_'+handle.replace(/[^a-z0-9_]/g,'').slice(0,52),name:fixed?.name||row.name||handle,handle,avatar:fixed?.avatar||row.avatar||'',verified:fixed?!!fixed.verified:!!row.verified,badgeType:row.badgeType||'blue'};
      if(!fallback.id||ids.has(fallback.id))continue;
      people.push(fallback);ids.add(fallback.id);handles.add(handle);
      const extraFingerprint=hwPublishFingerprint(fallback);
      nextCharacterHashes[fallback.id]=extraFingerprint;
      const existingRandom=cloudRandomById.get(fallback.id);
      if(!forceFull&&previousChars[fallback.id]===extraFingerprint&&existingRandom?.avatar_url===null&&!fallback.avatar){reusedCharacters++;continue;}
      if(!forceFull&&previousChars[fallback.id]===extraFingerprint&&existingRandom&&(!fallback.avatar||existingRandom.avatar_url)&&existingRandom.name===fallback.name&&existingRandom.handle===fallback.handle){reusedCharacters++;continue;}
      chars.push({id:fallback.id,handle:fallback.handle,name:fallback.name,avatar_url:await cloudImage(fallback.avatar),cover_url:null,bio:'',location:'Hogwarts',joined_label:'1991年9月',badge_type:cloudBadgeType(fallback.badgeType,fallback.verified),meta:{}});
    }
  }
  // Retired cast rows and their history remain as archives, not public contacts.
  const retiredCloudIds=new Set();
  if(retiredHandles.size){
   const removed=await u().from('hw_characters').select('id,handle').in('handle',[...retiredHandles]);
   if(removed.error)throw removed.error;
   for(const row of removed.data||[])retiredCloudIds.add(String(row.id));
  }
  const docPostRows=[];const existingResp=await u().from('hw_posts').select('id,source_key,created_at,story_at,published_at,metrics,character_id,parent_id').like('source_key','v26:%').limit(5000);
  if(existingResp.error)throw existingResp.error;const existing=new Map((existingResp.data||[]).map(row=>[row.id,row]));
  async function createPost(src,lang,key,authorId,parentId=null,quoteId=null){if(!authorId)return;
   const id='v26:'+key,old=existing.get(id);
   desiredPostIds.add(id);
   const fingerprint=hwPublishFingerprint({src,lang,key,authorId,parentId,quoteId});
   nextPostHashes[id]=fingerprint;
   if(old&&!forceFull&&previousPosts[id]===fingerprint){reusedPosts++;return;}
   const metrics={replies:src.replies||'0',reposts:src.reposts||'0',likes:src.likes||'0',views:src.views||'0',bookmarks:src.bookmarks||'0',time_label:src.time||''};
   // Preserve cloud-assigned heat when the local developer draft is republished.
   // The original manually authored numbers remain the editable baseline;
   // old metrics already contain the first heat snapshot.
   const storedHeat=old?.metrics?.hw_heat_v1;
   if(storedHeat&&typeof storedHeat==='object'){
    const numeric=v=>{let raw=String(v??'0').replace(/,/g,'').trim().toUpperCase(),n=parseFloat(raw)||0;
     if(raw.includes('亿'))n*=100000000;else if(raw.includes('万'))n*=10000;
     else if(raw.endsWith('K'))n*=1000;else if(raw.endsWith('M'))n*=1000000;
     return Math.max(0,Math.round(n));};
    for(const field of ['likes','replies','reposts','bookmarks','views']){
     const editedBase=numeric(metrics[field]),original=numeric(storedHeat.original?.[field]);
     metrics[field]=String(editedBase===original?numeric(old.metrics[field]):editedBase+(Number(storedHeat[field])||0));
    }
    metrics.hw_heat_v1=storedHeat;
   }
   // Editor reposts contain an embedded quote (including a picture). Preserve it in
   // the cloud post's metrics so it can be rendered without creating a fake feed post.
   if(src.isRepost&&src.quote&&typeof src.quote==='object'){
    const q=src.quote;
    metrics.quote_snapshot={author_id:String(q.authorId||''),author_name:String(q.authorName||''),author_handle:String(q.authorHandle||''),author_verified:!!q.authorVerified,text:String(q.text||'').slice(0,12000),image_url:await cloudImage(q.media),time_label:String(q.time||'')};
   }
   docPostRows.push({id,source_key:id,author_kind:'character',character_id:authorId,user_id:null,parent_id:parentId,quote_id:quoteId,body:String(src.text||'').slice(0,12000),image_url:await cloudImage(src.media),language:lang,metrics,created_at:legacyCreatedAt(src.time,old?.created_at),story_at:src.hwStoryAt||old?.story_at||null,hwTimeEdited:!!old&&String(src.time||'').trim()!==String(old.metrics?.time_label||'').trim(),published_at:old?.published_at||new Date().toISOString()});
  }
  // main posts first: comment foreign keys rely on them
  for(const lang of ['zh','en']){const doc=snapshot.drafts?.[lang];if(!doc?.post||doc.post.hwFeedDeleted)continue;const charId=personIdByPost(doc.post,people);await createPost(doc.post,lang,lang+':main',charId,null)}
  status('准备主页动态和评论…');
  for(const lang of ['zh','en']){
   for(const [personId,rows] of Object.entries(snapshot.profilePosts?.[lang]||{})){
    if(!ids.has(personId))continue;for(const [idx,post] of (rows||[]).entries()){
     await createPost(post,lang,`${lang}:profile:${personId}:${post.id||idx}`,personId,null);
    }
   }
  }
  for(const lang of ['zh','en']){for(const [personId,rows] of Object.entries(snapshot.profileReposts?.[lang]||{})){
   if(!ids.has(personId))continue;
   for(const [idx,post] of (rows||[]).entries())await createPost(post,lang,`${lang}:repost:${personId}:${post.id||idx}`,personId,null);
  }}
  for(const lang of ['zh','en']){
   const doc=snapshot.drafts?.[lang];if(!doc||doc.post?.hwFeedDeleted)continue;const source=doc.replies||[];
   const byId=new Map(source.map(r=>[String(r.id),r]));const emitted=new Set();
   async function emit(r,stack=new Set()){
    const key=String(r.id);if(emitted.has(key)||stack.has(key))return;stack.add(key);
    if(r.parentId&&byId.has(String(r.parentId)))await emit(byId.get(String(r.parentId)),stack);
    const charId=personIdByPost(r,people);const parent=(r.parentId&&byId.has(String(r.parentId)))?'v26:'+lang+':reply:'+r.parentId:'v26:'+lang+':main';
    await createPost(r,lang,lang+':reply:'+key,charId,parent);emitted.add(key);
   }
   for(const r of source)await emit(r);
   for(const [idx,q] of (doc.quotes||[]).entries())await createPost(q,lang,lang+':quote:'+(q.id||idx),personIdByPost(q,people),null,'v26:'+lang+':main');
   // Original native random commenter generator on each individual profile main post.
   for(const [bankKind,bank] of [['profile',snapshot.profilePosts?.[lang]||{}],['repost',snapshot.profileReposts?.[lang]||{}]])for(const [owner,posts] of Object.entries(bank)){
    if(!ids.has(owner))continue;
    for(const [idx,post] of (posts||[]).entries()){
     const postKey=`${lang}:${bankKind}:${owner}:${post.id||idx}`,rootId='v26:'+postKey;
     const replies=post.hwThread?.replies||[];const all=new Map(replies.map(r=>[String(r.id),r]));const seen=new Set();
     async function emitPostReply(r,stack=new Set()){
      const id=String(r.id);if(seen.has(id)||stack.has(id))return;stack.add(id);
      if(r.parentId&&all.has(String(r.parentId)))await emitPostReply(all.get(String(r.parentId)),stack);
      const who=personIdByPost(r,people);if(!who)return;
      const replyKey=postKey+':reply:'+id;
      const parent=(r.parentId&&all.has(String(r.parentId)))?'v26:'+postKey+':reply:'+r.parentId:rootId;
      await createPost(r,lang,replyKey,who,parent);seen.add(id);
     }
     for(const r of replies)await emitPostReply(r);
     for(const [qi,q] of (post.hwThread?.quotes||[]).entries()){
      await createPost(q,lang,postKey+':quote:'+(q.id||qi),personIdByPost(q,people),null,rootId);
     }
    }
   }
   // Include replies generated on individual profile posts in the same cloud thread.
   const allComments=snapshot.userComments?.[lang]||{};
   for(const [refKey,replies] of Object.entries(allComments)){
     const parts=/^post:([^:]+):(.+)$/.exec(refKey);
     if(!parts||!ids.has(parts[1])||!Array.isArray(replies))continue;
     const owner=parts[1],postId=parts[2],publishedId='v26:'+lang+':profile:'+owner+':'+postId;
     if(!docPostRows.some(row=>row.id===publishedId))continue;
     for(const [idx,reply] of replies.entries()){
       const authorId=personIdByPost(reply,people);if(!authorId)continue;
       await createPost(reply,lang,lang+':profile-comment:'+owner+':'+postId+':'+(reply.id||idx),authorId,publishedId);
     }
   }
  }
  status(`同步 ${chars.length} 位人物、${docPostRows.length} 条内容…`);
  // admin required by RLS even though the key is public
  for(let i=0;i<chars.length;i+=60){const{error}=await u().from('hw_characters').upsert(chars.slice(i,i+60),{onConflict:'id'});if(error)throw error;}
  // Persist the official directory only after all referenced character rows exist.
  const nextCastFingerprint=hwPublishFingerprint(publishedCastIds);
  // Verify the live directory, then write ONLY if membership really changed.
  // Avoid unnecessary settings revision bumps and downstream player refreshes
  // on every ordinary post publish. A remote read also protects interrupted
  // publishes and changes from another admin device.
  const {data:liveCast,error:castReadError}=await u().from('hw_site_settings')
   .select('value').eq('key','public_cast_ids').maybeSingle();
  if(castReadError)throw Error('核对人物搜索名单失败：'+castReadError.message);
  const publishedSet=new Set(publishedCastIds.map(String));
  const remoteCast=Array.isArray(liveCast?.value)?liveCast.value.map(String):null;
  const castUnchanged=remoteCast!==null&&remoteCast.length===publishedSet.size
   &&remoteCast.every(id=>publishedSet.has(id));
  if(!castUnchanged){
   const {error:castError}=await u().from('hw_site_settings').upsert({
    key:'public_cast_ids',value:publishedCastIds,updated_at:new Date().toISOString()
   },{onConflict:'key'});
   if(castError)throw Error('同步人物搜索名单失败：'+castError.message);
  }
  // Character profile likes live in a separate public snapshot. They are not
  // authored timeline posts and must never be inserted into hw_posts.
  const nextLikesFingerprint=hwPublishFingerprint({likes:snapshot.profileLikes,cast:publishedCastIds});
  if(forceFull||previous.likes!==nextLikesFingerprint){
  const publicCharacterLikes={};
  for(const personId of publishedCastIds){
   const rows=snapshot.profileLikes?.zh?.[personId]||[];
   if(!Array.isArray(rows)||!rows.length)continue;
   publicCharacterLikes[personId]=[];
   for(const row of rows){
    if(!row||typeof row!=='object')continue;
    publicCharacterLikes[personId].push({
     id:String(row.id||'').slice(0,120),
     author_name:String(row.authorName||'校园网友').slice(0,100),
     author_handle:String(row.authorHandle||'anonymous').slice(0,100),
     author_avatar:await cloudImage(row.authorAvatar||''),
     author_verified:!!row.authorVerified,
     text:String(row.text||'').slice(0,12000),
     image_url:await cloudImage(row.media||''),
     time_label:String(row.time||'').slice(0,120),
     metrics:{replies:String(row.replies||'0'),reposts:String(row.reposts||'0'),likes:String(row.likes||'0'),views:String(row.views||'0'),bookmarks:String(row.bookmarks||'0')}
    });
   }
  }
  const {error:likesError}=await u().from('hw_site_settings').upsert({key:'public_character_profile_likes',value:publicCharacterLikes,updated_at:new Date().toISOString()},{onConflict:'key'});
  if(likesError)throw Error('同步人物主页喜欢内容失败：'+likesError.message);
  }
  // Postgres FK parent/quote rows must exist first. Sort by ancestor depth.
  const rank=new Map(docPostRows.map(p=>[p.id,p]));const depths=new Map();function depth(p,seen=new Set()){if(!p||seen.has(p.id))return 0;if(depths.has(p.id))return depths.get(p.id);seen.add(p.id);const dep=1+Math.max(depth(rank.get(p.parent_id),seen),depth(rank.get(p.quote_id),seen));depths.set(p.id,dep);seen.delete(p.id);return dep;}
  for(const post of docPostRows){const edited=v32Overrides[post.id];if(edited){post.body=edited.body;post.metrics=edited.metrics;if(edited.created_at)post.created_at=edited.created_at;}
   const heat=existing.get(post.id)?.metrics?.hw_heat_v1;if(heat&&typeof heat==='object')post.metrics.hw_heat_v1=heat;
  }
  docPostRows.sort((a,b)=>depth(a)-depth(b));
  // Re-publications preserve old stories and publication identity. Only new rows need time.
  const hwStoryNow=()=>{const d=new Date();d.setFullYear(d.getFullYear()-33);return d.getTime()};
  // A NEW developer post uses the same 1993-adjusted real clock as a player post.
  // Only interpret relative labels on initial publication; never rewrite an
  // existing story_at or the developer's explicit historical hwStoryAt override.
  function hwInitialPostStoryTime(label){
    const value=String(label||'').trim().toLowerCase();
    const now=hwStoryNow();
    if(/^(?:刚刚|刚才|现在|now|just now|just posted|moments ago)$/.test(value))return now-1000;
    const m=/^(\d+(?:\.\d+)?)\s*(秒前|秒|分钟前|分钟|小时前|小时|天前|天|seconds? ago|minutes? ago|hours? ago|days? ago|sec(?:onds?)?|mins?|hrs?|[smhd])$/i.exec(value);
    if(m){
      const unit=m[2],num=Number(m[1]);
      const scale=/^(秒前|秒|seconds? ago|sec(?:onds?)?|s)$/i.test(unit)?1000:
       /^(分钟前|分钟|minutes? ago|mins?|m)$/i.test(unit)?60000:
       /^(小时前|小时|hours? ago|hrs?|h)$/i.test(unit)?3600000:
       /^(天前|天|days? ago|d)$/i.test(unit)?86400000:0;
      if(scale)return now-Math.max(1000,Math.round(num*scale));
    }
    // Keep the legacy fallback for non-relative labels, which may be manually
    // entered historical display text rather than a newly published "now".
    return now-2*3600000;
  }
  const hwStoryById=new Map();
  for(const row of docPostRows){
    const parent=hwStoryById.get(row.parent_id)||hwStoryById.get(row.quote_id);
    // Explicitly edited relative time wins over the old cloud story timestamp.
    // Keep the old story time for ordinary content/metric edits and for unchanged labels.
    const editedRelative=row.hwTimeEdited&&/^(?:刚刚|刚才|现在|now|just now|just posted|moments ago|\d+(?:\.\d+)?\s*(?:秒前|秒|分钟前|分钟|小时前|小时|天前|天|seconds? ago|minutes? ago|hours? ago|days? ago|sec(?:onds?)?|mins?|hrs?|[smhd]))$/i.test(String(row.metrics?.time_label||'').trim());
    let at=editedRelative?hwInitialPostStoryTime(row.metrics.time_label):Date.parse(row.story_at||'');
    if(!Number.isFinite(at)){
      if(parent){
        const seed=Math.random();
        const delay=seed<0.70?(2+Math.random()*50)*60000:
                    seed<0.95?(60+Math.random()*500)*60000:
                    (600+Math.random()*1800)*60000;
        at=Math.min(hwStoryNow(),parent+delay);
      }else at=hwInitialPostStoryTime(row.metrics?.time_label);
    }
    if(parent&&at<=parent)at=parent+1000;
    if(at>hwStoryNow())at=hwStoryNow();
    row.story_at=new Date(at).toISOString();hwStoryById.set(row.id,at);
    delete row.hwTimeEdited; // local publish bookkeeping, not a database column
  }
  // Batch writes within each ancestor depth; all parents are committed before their children.
  // This preserves FK ordering while avoiding one network request per comment.
  const groups=new Map();
  for(const p of docPostRows){const d=depth(p);if(!groups.has(d))groups.set(d,[]);groups.get(d).push(p)}
  for(const level of [...groups.keys()].sort((a,b)=>a-b)){
   const rows=groups.get(level);
   for(let i=0;i<rows.length;i+=50){
    const batch=rows.slice(i,i+50);
    const {error}=await u().from('hw_posts').upsert(batch,{onConflict:'id'});
    if(error)throw Error('同步 '+batch[0].id+' 等 '+batch.length+' 条内容失败：'+error.message);
   }
  }
  const migrationFirstPublish=localStorage.getItem('hw-gh-migration-first-publish')==='1';
  // Remove only stale V26-mirrored rows; leave real visitors' posts and reactions untouched.
  const isRetiredHistory=row=>{
   const visited=new Set();
   while(row&&!visited.has(row.id)){
    if(retiredCloudIds.has(String(row.character_id||'')))return true;
    visited.add(row.id);
    row=row.parent_id?existing.get(row.parent_id):null;
   }
   return false;
  };
  const stale=migrationFirstPublish?[]:(existingResp.data||[]).filter(p=>!desiredPostIds.has(p.id)&&!isRetiredHistory(p)).map(p=>p.id);
  // Fail closed: a failed cloud deletion must never be presented as a successful publish.
  // Database DELETE triggers enqueue now-unreferenced ImageKit / Storage files for GC.
  for(const id of stale){
   const {error}=await u().from('hw_posts').delete().eq('id',id);
   if(error)throw Error('删除云端旧帖子 '+id+' 失败：'+error.message);
   delete v32Overrides[id];
  }
  try{localStorage.setItem('hw-v32-cloud-overrides',JSON.stringify(v32Overrides))}catch{}
  // Only delete characters explicitly confirmed with the new permanent-delete
  // control. Historical "retired" accounts must not be silently purged.
  const hardDeleteIds=[...new Set((snapshot.pendingHardDeleteCharacterIds||[]).map(String))]
   .filter(id=>id&&!ids.has(id));
  for(const id of hardDeleteIds){
   const {error}=await u().from('hw_characters').delete().eq('id',id);
   if(error)throw Error('永久删除人物 '+id+' 失败：'+error.message);
   const check=await u().from('hw_characters').select('id').eq('id',id).maybeSingle();
   if(check.error||check.data)throw Error('人物 '+id+' 的云端删除未通过验证');
  }
  if(hardDeleteIds.length)window.hwDevMarkCharactersHardDeleted?.(hardDeleteIds);
  status(`✅ 云端发布完成：更新 ${chars.length} 位人物、${docPostRows.length} 条帖子或评论；${hardDeleteIds.length} 位确认删除的人物及关联记录已从数据库移除。无引用的图片/音频已进入物理清理队列，请以后台清理结果为准。`);
  // Fixed random identities are intentionally retained. They must never be
  // garbage-collected merely because no new comment used them this publish.
  if(migrationFirstPublish)localStorage.removeItem('hw-gh-migration-first-publish');
  // Advance the baseline only when all required writes succeeded.
  hwSavePublishCache(HW_PUBLISH_HASH_KEY,{posts:nextPostHashes,characters:nextCharacterHashes,likes:nextLikesFingerprint,cast:nextCastFingerprint});
  // Do not keep the publish button busy while refreshing the admin timeline.
  v32Reload().catch(console.warn);
 }catch(e){console.error(e);const message=H.errMsg(e);if(/permanently_deleted_(post|character)_id/.test(message))status('发布被阻止：草稿中包含已永久删除的帖子或人物，系统不会允许它恢复。请从当前草稿中移除该内容后重新发布。');else if(message.includes('hw_characters_badge_type_check'))status('发布失败：人物标志类型与数据库格式不一致。请更新 V27.9.1 后重试；无需修改 SQL 或管理员权限。');else status('发布失败：'+message+'\n只有遇到权限或表不存在错误时，才需要检查 schema.sql 与 hw_admins。');}
 finally{busyState(false)}
}
async function listOptions(){if(!admin)return;const[profiles,characters,cast]=await Promise.all([u().from('hw_profiles').select('id,display_name,handle').order('created_at',{ascending:false}).limit(200),u().from('hw_characters').select('id,name,handle').order('name').limit(1000),u().from('hw_site_settings').select('value').eq('key','public_cast_ids').maybeSingle()]);
 if(profiles.error||characters.error||cast.error){status('读取云端用户失败：'+H.errMsg(profiles.error||characters.error||cast.error));return;}
 const official=new Set(Array.isArray(cast.data?.value)?cast.data.value.map(String):[]);
 $('hwCloudVisitor').innerHTML=(profiles.data||[]).map(p=>`<option value="${S(p.id)}">${S(p.display_name)} @${S(p.handle)}</option>`).join('')||'<option value="">尚无注册用户</option>';
 $('hwCloudCharacter').innerHTML=(characters.data||[]).filter(p=>official.has(String(p.id))).map(p=>`<option value="${S(p.id)}">${S(p.name)} @${S(p.handle)}</option>`).join('')||'<option value="">请先发布人物库</option>';
}
async function refreshInbox(){
 if(!admin)return;
 const {data:convos,error}=await u().from('hw_conversations').select('id,user_id,character_id,created_at').order('created_at',{ascending:false}).limit(500);
 if(error){status('玩家来信列表读取失败：'+H.errMsg(error));return;}
 const select=$('hwCloudInbox'),remember=select.value;
 const [pr,ch,msg]=await Promise.all([
  u().from('hw_profiles').select('id,display_name,handle').limit(1000),
  u().from('hw_characters').select('id,name,handle').limit(1000),
  u().from('hw_messages').select('conversation_id,created_at,sender_kind,body,recalled').order('created_at',{ascending:false}).limit(2000)
 ]);
 if(pr.error||ch.error||msg.error){status('玩家来信加载失败：'+H.errMsg(pr.error||ch.error||msg.error));return;}
 const users=new Map((pr.data||[]).map(r=>[r.id,r]));const people=new Map((ch.data||[]).map(r=>[r.id,r]));
 const latest=new Map();for(const m of msg.data||[])if(!latest.has(m.conversation_id))latest.set(m.conversation_id,m);
 const sorted=(convos||[]).filter(c=>latest.has(c.id)).sort((a,b)=>new Date(latest.get(b.id)?.created_at||b.created_at)-new Date(latest.get(a.id)?.created_at||a.created_at));
 select.innerHTML='<option value="">选择玩家来信（'+sorted.length+' 个对话）</option>'+sorted.map(c=>{
  const us=users.get(c.user_id),char=people.get(c.character_id),last=latest.get(c.id);
  return `<option value="${S(c.id)}">${last.sender_kind==='user'?'📩 新消息 · ':'↩ 已回复 · '}${S(us?.display_name||us?.handle||'玩家')} → ${S(char?.name||'人物')} · ${S(String(last.body||'[图片]').slice(0,28))}</option>`;
 }).join('');
 if(sorted.some(c=>c.id===remember))select.value=remember;
 if(!activeConversation&&sorted.some(c=>latest.get(c.id)?.sender_kind==='user')){
   const incoming=sorted.find(c=>latest.get(c.id)?.sender_kind==='user');select.value=incoming.id;await selectInboxConversation(incoming.id,sorted);
 }
}
async function selectInboxConversation(id,known){
 if(!admin||!id)return;
 let convo=(known||[]).find(c=>c.id===id);
 if(!convo){const r=await u().from('hw_conversations').select('*').eq('id',id).maybeSingle();if(r.error)throw r.error;convo=r.data;}
 if(!convo)return;
 activeConversation=convo;$('hwCloudVisitor').value=convo.user_id;$('hwCloudCharacter').value=convo.character_id;
 await refreshMsgs();
}
async function openConversation(){if(!admin||!$('hwCloudVisitor').value||!$('hwCloudCharacter').value)return;
 const query={user_id:$('hwCloudVisitor').value,character_id:$('hwCloudCharacter').value};
 const{data,error}=await u().from('hw_conversations').upsert(query,{onConflict:'user_id,character_id'}).select('*').single();if(error)throw error;activeConversation=data;renderConversationMeta();await refreshMsgs();}
async function refreshMsgs(){if(!activeConversation)return;const{data,error}=await u().from('hw_messages').select('*').eq('conversation_id',activeConversation.id).order('created_at',{ascending:true}).limit(80);if(error)throw error;
 const chunks=[];for(const msg of (data||[])){
  const text=msg.recalled?'[已撤回]':msg.body||'[图片]';chunks.push((msg.sender_kind==='user'?'用户':'角色')+'：'+text);
 }$('hwCloudMessageList').textContent=chunks.join('\n')||'暂无消息，可以发送第一条。';$('hwCloudMessageList').scrollTop=$('hwCloudMessageList').scrollHeight;}
async function sendDM(){try{if(!activeConversation)await openConversation();if(!activeConversation)throw Error('请先选择用户与角色');const body=$('hwCloudMessageBody').value.trim();const img=$('hwCloudDMImage').files?.[0];if(!body&&!img)throw Error('消息不能为空');busyState(true);
  const image_url=img?await H.uploadPrivate(img,activeConversation.id):null;
  const{error}=await u().from('hw_messages').insert({conversation_id:activeConversation.id,sender_kind:'character',body,image_url});if(error)throw error;
  $('hwCloudMessageBody').value='';$('hwCloudDMImage').value='';await refreshMsgs();await refreshInbox();status('✅ 角色私信已同步到该用户的收件箱。');
 }catch(e){status('发送失败：'+H.errMsg(e))}finally{busyState(false)}}
$('hwCloudLoginBtn').onclick=async()=>{
 const b=$('hwCloudLoginBtn');b.disabled=true;
 try{await H.sendLogin($('hwCloudEmail').value);status('📩 登录链接已发送（如果 Supabase 邮件额度允许）。请到 Gmail 点击最新邮件里的链接。链接只会登录打开它的设备，不要反复点击。');}
 catch(e){const m=H.errMsg(e);status(/email rate limit|over_email_send_rate_limit|429/i.test(m)?'Supabase 默认邮件发送额度已达到上限。请不要连续点击，待邮件服务额度恢复后再试。':'请求登录邮件失败：'+m);}
 finally{b.disabled=false}
};
$('hwCloudPublish').onclick=publish;
$('hwCloudGcStatus').onclick=async()=>{
 const button=$('hwCloudGcStatus'),target=$('hwCloudGcSummary');
 if(!admin){target.textContent='需要管理员账号';return}
 button.disabled=true;target.textContent='正在检查后台清理记录…';
 try{
  const {data,error}=await u().functions.invoke('hw-media-lifecycle-gc',{body:{action:'status'}});
  if(error||data?.error)throw Error(data?.error||H.errMsg(error));
  const info=data?.status||{},pending=Number(info.pending||0),errors=Number(info.error||0);
  target.textContent='已物理清理 '+Number(info.deleted||0)+' 项；等待处理 '+pending+' 项；仍被引用/受保护 '+Number(info.protected||0)+' 项；清理失败待重试 '+errors+' 项。'+(errors?'系统继续自动重试，请检查服务器日志。':'');
 }catch(e){target.textContent='清理状态读取失败：'+H.errMsg(e)}
 finally{button.disabled=false}
};

$('hwCloudAuto').onchange=e=>{autoEnabled=e.target.checked;if(autoEnabled){status('已开启自动同步。每次本地修改约 5 秒后自动发布。');}else{clearTimeout(autoTimer);status('自动同步已关闭。')}};




$('hwCloudSignOut').onclick=async()=>{await H.signOut();admin=false;renderAuth()};
$('hwCloudOtherSignOut').onclick=async()=>{try{await H.signOut();admin=false;await renderAuth()}catch(e){status('退出失败：'+H.errMsg(e))}};
window.addEventListener('hw:legacy-changed',()=>{if(!autoEnabled||!admin||busy)return;clearTimeout(autoTimer);autoTimer=setTimeout(publish,5000)});
async function renderAuth(){await H.ready;
 if(!H.client){status('Supabase 组件暂未加载，请检查网络后刷新。编辑器本地功能仍可用。');$('hwCloudAuthTools').hidden=true;return;}
 if(!H.user){admin=false;v32CachedAdmin='';v32DeltaCursor=null;v32Versions={};v32.posts=[];$('hwCloudLogin').hidden=false;$('hwCloudOtherAccount').hidden=true;$('hwCloudAuthTools').hidden=true;status(H.callbackError||'请填写开发者邮箱，点击发送登录链接。');return;}
 try{admin=await H.isAdmin();$('hwCloudLogin').hidden=true;$('hwCloudOtherAccount').hidden=admin;$('hwCloudAuthTools').hidden=!admin;
  if(admin){status('✅ 管理员已登录。优先显示本地已缓存帖子，再按需同步变化。');await v32RestoreSnapshot();await v32Reload({incremental:true}).catch(e=>status('帖子列表同步失败：'+H.errMsg(e)));window.dispatchEvent(new Event('hw:dev-mentions-refresh'));const {data:trendRow}=await u().from('hw_site_settings').select('value').eq('key','public_trends').maybeSingle();if(trendRow?.value&&Array.isArray(trendRow.value)){window.hwApplyPublicTrends?.(trendRow.value);}}
  else status('当前是玩家账号（'+H.user.email+'），没有开发者权限。请点击“退出玩家账号”，再输入开发者邮箱发送登录链接。');
 }catch(e){status('权限校验失败：'+H.errMsg(e)+'。请先执行 supabase_schema.sql。');$('hwCloudAuthTools').hidden=true;}
}
H.onAuth(()=>renderAuth());
// Keep the unified timeline in step with new player posts and comments.
// Realtime bursts are coalesced; a single post should not download 1,000+ rows repeatedly.
let v32AutoReloadTimer=0,v32LastFocusReloadAt=0;
function v32ScheduleAutoReload(){
 if(!admin||document.hidden)return;
 clearTimeout(v32AutoReloadTimer);
 v32AutoReloadTimer=setTimeout(()=>v32Reload({incremental:true}).catch(console.warn),1200);
}
// Listen to revision changes instead of full post payloads; pause long-idle tabs.
let hwDevRevisionChannel=null,hwDevRevisionPauseTimer=0;
function hwDevSubscribeRevisions(){
 if(hwDevRevisionChannel||!H.client)return;
 hwDevRevisionChannel=H.client.channel('hw-v32-revision-monitor')
  .on('postgres_changes',{event:'UPDATE',schema:'public',table:'hw_public_cache_versions'},payload=>{
   const group=payload.new?.group_name;
   if(group==='posts'||group==='characters'||group==='profiles')v32ScheduleAutoReload();
   if(group==='music')window.dispatchEvent(new Event('hw-dev-music-library-changed'));
  }).subscribe();
}
hwDevSubscribeRevisions();
document.addEventListener('visibilitychange',()=>{
 clearTimeout(hwDevRevisionPauseTimer);
 if(document.hidden){
  hwDevRevisionPauseTimer=setTimeout(()=>{
   if(document.hidden&&hwDevRevisionChannel){
    H.client.removeChannel(hwDevRevisionChannel);hwDevRevisionChannel=null;
   }
  },60000);
 }else{
  hwDevSubscribeRevisions();
  v32ScheduleAutoReload();
 }
});
window.addEventListener('focus',()=>{
 if(!admin||Date.now()-v32LastFocusReloadAt<30000)return;
 v32LastFocusReloadAt=Date.now();v32ScheduleAutoReload();
});
})();




