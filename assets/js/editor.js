
'use strict';
(()=>{
const $=id=>document.getElementById(id), clone=o=>JSON.parse(JSON.stringify(o));
const I={zh:{toolName:'帖子编辑台',toolSubtitle:'内容编辑区不会进入图片',light:'浅色',dark:'深色',hideEditor:'收起编辑',showEditor:'展开编辑',backup:'备份',restore:'恢复',export:'导出 PNG',working:'导出中…',brandHide:'一键去标志',brandShow:'恢复标志',editorHeading:'编辑内容',editorHelp:'右边实时预览。图片会保存在浏览器中，换设备可通过 JSON 备份恢复。',mainTab:'主帖',repliesTab:'评论区',nickname:'昵称',username:'用户名',postContent:'正文',postedAt:'发布时间（如 23:16 · 11月22日）',repostCount:'转发数',likeCount:'喜欢数',replyCount:'评论数',viewCount:'浏览次数',verified:'显示蓝色认证勾',uploadPhotos:'上传图片',uploadAvatar:'上传头像',clearAvatar:'移除头像',uploadMedia:'上传正文配图',uploadCommentMedia:'评论配图',clearMedia:'移除配图',imageHelp:'图片自动压缩并保存在浏览器中，导出的 JSON 也包含图片。',resetSample:'重置当前语言的模板',commentText:'评论内容',commentTime:'时间（如 2小时）',replyingTo:'回复谁？（填写 @用户名，可留空）',addReply:'添加评论',saveReply:'保存修改',clearReply:'清空 / 取消',manageReplies:'排列评论',previewNote:'导出范围：中间帖子详情栏（不包含两侧导航和上方编辑工具）',post:'帖子',replying:'回复给',compose:'发布你的回复',reply:'回复',views:'次浏览',reposts:'转帖',likes:'喜欢',quotes:'引用',showMore:'显示更多',search:'搜索',trends:'有什么新鲜事',trend1:'娱乐 · 热门',trend2:'霍格沃茨 · 热门',trend3:'魁地奇 · 热门',posts:'篇帖子',nav:['首页','探索','通知','私信','书签','个人资料','更多'],postButton:'发布',editorNew:'添加新评论。点击右侧已有评论可以编辑。',editorEditing:'正在编辑：',resetConfirm:'重置会覆盖当前中文 / 英文模板内容，建议先备份。继续？',replyBlank:'请填写评论内容或上传评论图片',saved:'已保存',exported:'已导出 PNG',restored:'已恢复文本和图片',badBackup:'备份格式无效',bigImage:'请使用 20MB 以内的图片',badImage:'无法读取该图片',noStorage:'空间不足：建议先导出 JSON 备份',commentAdded:'评论已添加',commentSaved:'评论已修改',deleted:'已删除',noReplies:'还没有评论，添加一条吧。'},
en:{toolName:'Post editor',toolSubtitle:'Editing tools are excluded from exported images',light:'Light',dark:'Dark',hideEditor:'Hide editor',showEditor:'Show editor',backup:'Backup',restore:'Restore',export:'Export PNG',working:'Exporting…',brandHide:'Hide X marks',brandShow:'Show X marks',editorHeading:'Edit content',editorHelp:'Live preview on the right. Photos are saved in your browser. Export a JSON backup to restore on another device.',mainTab:'Main post',repliesTab:'Replies',nickname:'Display name',username:'Username',postContent:'Post text',postedAt:'Date and time (e.g., 11:16 PM · Nov 22)',repostCount:'Reposts',likeCount:'Likes',replyCount:'Replies',viewCount:'Views',verified:'Show blue verified badge',uploadPhotos:'Photos',uploadAvatar:'Upload avatar',clearAvatar:'Remove avatar',uploadMedia:'Add post photo',uploadCommentMedia:'Reply photo',clearMedia:'Remove photo',imageHelp:'Photos are compressed and stored in your browser and in exported JSON backups.',resetSample:'Reset this language template',commentText:'Reply text',commentTime:'Time (e.g., 2h)',replyingTo:'Replying to (@username, optional)',addReply:'Add reply',saveReply:'Save changes',clearReply:'Clear / Cancel',manageReplies:'Arrange replies',previewNote:'PNG export captures the central post thread only, without editing tools or side navigation.',post:'Post',replying:'Replying to',compose:'Post your reply',reply:'Reply',views:'Views',reposts:'Reposts',likes:'Likes',quotes:'Quotes',showMore:'Show more',search:'Search',trends:'What’s happening',trend1:'Entertainment · Trending',trend2:'Hogwarts · Trending',trend3:'Quidditch · Trending',posts:'posts',nav:['Home','Explore','Notifications','Messages','Bookmarks','Profile','More'],postButton:'Post',editorNew:'Add a new reply. Click any existing reply to edit.',editorEditing:'Editing:',resetConfirm:'Reset this language template? Back up your work first.',replyBlank:'Write a reply or upload a photo',saved:'Saved',exported:'PNG exported',restored:'Text and images restored',badBackup:'Invalid backup file',bigImage:'Please select an image under 20MB',badImage:'Could not read this image',noStorage:'Storage full; export a JSON backup',commentAdded:'Reply added',commentSaved:'Reply updated',deleted:'Deleted',noReplies:'No replies yet.'}};
Object.assign(I.zh,{trendsTab:'热点',trendsHelp:'编辑右侧「有什么新鲜事」，文字和发帖数量即时预览；整页导出保持一致。',trendsOnlyFull:'热点显示在宽屏预览与整页 PNG，单独的帖子 PNG 不包含右侧栏。',addTrend:'添加一条热点',removeTrend:'删除',randomTrends:'🎲 随机事件',trendContext:'分类 / 地区',trendTitle:'热点标题',trendCount:'帖子数量',randomViews:'🎲 随机浏览量',randomWesternPerson:'🎲 随机欧美网友并保存',randomPersonDone:'随机网友已存入人物库',randomTrendDone:'已生成随机热点',maxTrends:'最多保留 6 条热点',viewerTitle:'截图视角 · 当前登录账号',viewerHelp:'决定左侧登录账号与回复框头像，不改变主帖作者。',export:'导出帖子 PNG',exportFull:'导出整页 PNG',previewNote:'导出帖子只截中间栏；导出整页包含导航、完整帖子和全部回复（不会包含编辑工具）。',bookmarkCount:'收藏数（主帖底部图标）',liveHelp:'即时预览：每次输入都会更新右侧帖子；点击「保存评论」才正式保存。',loadExamples:'补充小说示例人物',examplesAdded:'示例人物已补充',
 peopleTab:'人物库',importTab:'文本导入',postAuthorTitle:'快速选择发帖人物',replyAuthorTitle:'快速选择评论人物',applyPerson:'使用',saveCurrentPerson:'存入人物库',tapMention:'点选人物，立即插入 @',applyTarget:'设为回复对象',unthread:'取消嵌套',peopleHelp:'人物昵称、@账号、头像与认证标志可以保存并重复使用；人物库在中文和英文模板之间共用。',findPerson:'搜索已存人物',extractPeople:'从当前帖子提取人物',newPerson:'新建人物',editPerson:'编辑人物',savePerson:'保存人物',updatePerson:'更新人物',peopleEmpty:'还没有人物。可以手动添加，或从现有帖子提取。',choosePerson:'选择已保存的人物',chooseTarget:'选择被回复的用户',peopleSaved:'人物已保存',peopleExtracted:'已提取人物',needPerson:'请填写昵称和 @用户名',repeatHandle:'已存在相同的 @账号，将更新原人物',confirmDeletePerson:'确定永久删除这个人物？下一次云端发布时，将删除该人物的云端资料、其发布的帖子和关联回复，并清理不再被引用的图片与音乐。此操作无法撤销。',quickReply:'回复',quickEdit:'编辑',quickCancel:'收起',replyParent:'正在回复',noPeopleToMention:'人物库为空，先保存人物',importHelp:'粘贴按角色分段的文案，一次生成主帖与评论；相同 @用户名会直接读取人物库的昵称、头像和认证。',importText:'粘贴帖子与评论文本',fillExample:'填入示例',importTxt:'读取 TXT 文件',replaceReplies:'替换现有评论（关闭则追加）',autoSavePeople:'把新角色也存入人物库',generateFromText:'一键生成帖子',syntaxTitle:'推荐粘贴格式',syntaxHelp:'每条可以有多行；支持【主帖】【评论】【回复 @账号】。也能识别按“昵称 @账号”开头的简化格式。',importDone:'生成成功',importMissing:'没有识别到帖子或评论，请检查格式',profileApplied:'已使用人物资料',importCount:'条评论',peopleCount:'个人物',parentDisabled:'已取消关联；仍可手动填写 @',replySelectHelp:'点预览中的评论，再选“回复”或“编辑”。',postReset:'主帖内容已更新'
});
Object.assign(I.en,{trendsTab:'Trends',trendsHelp:'Edit the What’s happening panel. Changes appear in the full-page preview and PNG immediately.',trendsOnlyFull:'Trends appear in the wide preview and full-page PNG, not in the post-only PNG.',addTrend:'Add trend',removeTrend:'Remove',randomTrends:'🎲 Random events',trendContext:'Category / region',trendTitle:'Trending topic',trendCount:'Posts',randomViews:'🎲 Random views',randomWesternPerson:'🎲 Random western profile & save',randomPersonDone:'Random profile saved to People',randomTrendDone:'Random trends generated',maxTrends:'Up to six trends',viewerTitle:'Viewing as · Signed-in account',viewerHelp:'Controls the account in the left sidebar and reply composer, without changing the post author.',export:'Export post PNG',exportFull:'Export full-page PNG',previewNote:'Post export saves the center thread. Full-page export includes navigation, the full thread and sidebars, excluding editing tools.',bookmarkCount:'Bookmarks (main post)',liveHelp:'Live preview: edits immediately appear on the right. Save Reply to commit changes.',loadExamples:'Add sample story characters',examplesAdded:'Sample characters added',
 peopleTab:'People',importTab:'Text import',postAuthorTitle:'Quick post author',replyAuthorTitle:'Quick reply author',applyPerson:'Use',saveCurrentPerson:'Save person',tapMention:'Tap a person to insert @mention',applyTarget:'Set reply target',unthread:'Remove nesting',peopleHelp:'Save a name, @handle, avatar and verification once for reuse across both languages.',findPerson:'Find a saved person',extractPeople:'Collect people from this thread',newPerson:'New person',editPerson:'Edit person',savePerson:'Save person',updatePerson:'Update person',peopleEmpty:'No people saved. Add one or collect them from this thread.',choosePerson:'Choose a saved person',chooseTarget:'Choose a person to reply to',peopleSaved:'Person saved',peopleExtracted:'People saved from thread',needPerson:'Enter a display name and @handle',repeatHandle:'This @handle exists and will be updated',confirmDeletePerson:'Permanently delete this character? The next cloud publish will delete their cloud profile, authored posts, related replies and any unreferenced media files. This cannot be undone.',quickReply:'Reply',quickEdit:'Edit',quickCancel:'Close',replyParent:'Replying to',noPeopleToMention:'Save people first to insert mentions',importHelp:'Paste character-labeled text to create the post and replies in one go. Saved people provide matching avatars and details.',importText:'Paste post and reply text',fillExample:'Insert example',importTxt:'Load TXT file',replaceReplies:'Replace existing replies (off = append)',autoSavePeople:'Also save newly imported people',generateFromText:'Generate thread',syntaxTitle:'Suggested format',syntaxHelp:'Each section can span multiple lines. Use 【主帖】【评论】【回复 @handle】; simple “Name @handle” headers also work.',importDone:'Imported',importMissing:'No valid sections found. Check the example format.',profileApplied:'Person applied',importCount:'replies',peopleCount:'people',parentDisabled:'Nesting removed; @handle may still be entered manually',replySelectHelp:'Tap a reply in the preview to choose Reply or Edit.',postReset:'Main post updated'
});
Object.assign(I.zh,{randomAllMetrics:'🎲 一键随机全部数值',randomMetricsDone:'已随机五项互动数据',replyBookmarkCount:'评论收藏数',avatarPresetTitle:'默认头像底图',avatarPresetHelp:'没有专属头像的账号使用此背景，随机网友也会按此风格生成。',avatarModeLabel:'头像类型',avatarSystem:'系统默认',avatarGradient:'渐变字母',avatarSolid:'纯色字母',avatarImage:'自定义图片底图',backgroundColorA:'底色一',backgroundColorB:'底色二',avatarTextColor:'字母颜色',avatarUploadBG:'上传默认底图',avatarClearBG:'移除底图',avatarPresetNote:'设置后立即生效，不覆盖已上传的专属头像。',tapCardHelp:'点击卡片即可原位编辑',applyDefaultAvatar:'采用默认底图',saveInline:'保存修改',cancelInline:'取消',profileSynced:'人物资料及正文 @已同步',duplicatePerson:'该用户名已被其他人物使用',selectAnImage:'请先上传底图',randomAvatarButton:'生成头像'});
Object.assign(I.en,{randomAllMetrics:'🎲 Randomize all counts',randomMetricsDone:'All five metrics randomized',replyBookmarkCount:'Reply bookmarks',avatarPresetTitle:'Default avatar background',avatarPresetHelp:'Used by profiles without custom avatars and newly generated accounts.',avatarModeLabel:'Avatar style',avatarSystem:'Default silhouette',avatarGradient:'Gradient initials',avatarSolid:'Solid initials',avatarImage:'Uploaded image',backgroundColorA:'Color one',backgroundColorB:'Color two',avatarTextColor:'Initial color',avatarUploadBG:'Upload background image',avatarClearBG:'Clear image',avatarPresetNote:'Updates immediately without overwriting existing custom avatars.',tapCardHelp:'Tap a card to edit in place',applyDefaultAvatar:'Apply default background',saveInline:'Save changes',cancelInline:'Cancel',profileSynced:'Profile and mentions updated in both drafts',duplicatePerson:'This handle already belongs to another person',selectAnImage:'Upload a background first',randomAvatarButton:'Generate avatar'});
Object.assign(I.zh,{randomTime:'🎲 随机时间（刚刚 / 秒 / 分钟 / 小时）',randomReplyBookmarks:'🎲 随机评论收藏数',randomCommentsIntro:'快速生成网友评论（自动加入帖子）',randomCommentOne:'🎲 随机评论 +1',randomCommentFive:'🎲 随机评论 +5',randomCommentsHelp:'长短评论随机混合：网络用语、emoji、颜文字与少量霍格沃茨梗。账号可能是真名或搞怪昵称。',randomCommentsDone:'条网友评论已添加'});
Object.assign(I.en,{randomTime:'🎲 Random time (now / s / m / h)',randomReplyBookmarks:'🎲 Random reply bookmarks',randomCommentsIntro:'Add random internet replies',randomCommentOne:'🎲 Random reply +1',randomCommentFive:'🎲 Random replies +5',randomCommentsHelp:'A mix of short and long replies: slang, emoji, kaomoji, house rivalry, House Cup/confession-wall chatter, and some replies attach under existing comments.',randomCommentsDone:'internet replies added'});
Object.assign(I.zh,{clearPostBody:'清空主帖正文和配图',deleteReplyQuick:'删除此楼及其所有下级回复',deletedUndoHint:'已删除内容',undoDelete:'↶ 撤销删除',postBodyCleared:'已清空主帖正文与配图',replyRemoved:'评论已删除',undoRestored:'已恢复删除内容'});
Object.assign(I.en,{clearPostBody:'Clear post text and photo',deleteReplyQuick:'Delete this reply and its descendants',deletedUndoHint:'Content removed',undoDelete:'↶ Undo delete',postBodyCleared:'Post text and photo cleared',replyRemoved:'Reply deleted',undoRestored:'Deletion undone'});

Object.assign(I.zh,{assetsTab:'素材库',assetsHelp:'保存自己的头像、图片表情包与评论文案；可随机用于评论，也可手动用于发帖。不加入人物库。素材会随 JSON 备份。',avatarLibraryTitle:'头像库',mediaLibraryTitle:'图片 / 表情包库',commentLibraryTitle:'评论文案库',uploadAvatarLibrary:'＋ 批量上传头像',uploadMediaLibrary:'＋ 批量上传图片 / 表情包',randomMediaChance:'随机评论配图概率',commentLibraryText:'输入要保存的评论',commentLibraryTopic:'文案类别',saveLibraryComment:'＋ 保存评论',insertLibraryComment:'🎲 随机填入评论',chooseLibraryAvatar:'从头像库选用',chooseLibraryMedia:'从图片库选用',assetsLimit:'图片压缩后保存在本机，请定期备份 JSON。删除素材不会删除已发布帖子中的图片。',uploadCommentTxt:'导入 TXT 文案',useInPost:'主帖',useInReply:'评论',removeAsset:'删除',emptyLibrary:'暂无素材，上传图片或保存文案即可开始使用。',assetSaved:'素材已存入库',assetRemoved:'素材已删除',libraryLimit:'素材库已达到数量上限，请先删除一些素材',libraryEmpty:'该类别尚无文案',assetCopy:'加入输入框',celebHint:'塞德里克 / 秋 / 韦斯莱产品等话题可触发相关围观回复',randomCommentsHelp:'约 55% 概率复用已有网友，其余产生新网友；名人或韦斯莱产品可能引来迷妹与专属回复。素材库中的头像、图片和文案也可能被随机使用。'});
Object.assign(I.en,{assetsTab:'Library',assetsHelp:'Upload and reuse your own avatars, reaction images, and comment texts. Random replies may use them; random users are not added to People. Included in JSON backup.',avatarLibraryTitle:'Avatar library',mediaLibraryTitle:'Images / reactions',commentLibraryTitle:'Comment text library',uploadAvatarLibrary:'+ Upload avatars',uploadMediaLibrary:'+ Upload images / reactions',randomMediaChance:'Chance of random reply image',commentLibraryText:'Comment text to save',commentLibraryTopic:'Comment category',saveLibraryComment:'+ Save comment',insertLibraryComment:'🎲 Insert random comment',chooseLibraryAvatar:'Choose from avatar library',chooseLibraryMedia:'Choose from image library',assetsLimit:'Images are compressed and stored locally. Back up JSON often. Deleting a library asset will not remove it from existing posts.',uploadCommentTxt:'Import TXT comments',useInPost:'Post',useInReply:'Reply',removeAsset:'Delete',emptyLibrary:'Empty library. Upload images or add comment texts.',assetSaved:'Saved to library',assetRemoved:'Removed from library',libraryLimit:'Library limit reached. Delete some assets first.',libraryEmpty:'No comments in this category yet',assetCopy:'Insert into editor',celebHint:'Cedric / Cho / Weasley products may attract themed reactions',randomCommentsHelp:'Existing generated accounts are reused ~55% of the time, otherwise new accounts appear. Celebrity/product chatter can trigger themed replies. Saved avatars, images and texts may also be sampled.'});
const defaultAvatarPreset=()=>({mode:'system',color1:'#6788ad',color2:'#b9a3cd',text:'#ffffff',image:''});
function safeAvatarPreset(a){const fallback=defaultAvatarPreset();if(!a||typeof a!=='object')return fallback;return {mode:['system','solid','gradient','image'].includes(a.mode)?a.mode:'system',color1:/^#[0-9a-f]{6}$/i.test(a.color1||'')?a.color1:fallback.color1,color2:/^#[0-9a-f]{6}$/i.test(a.color2||'')?a.color2:fallback.color2,text:/^#[0-9a-f]{6}$/i.test(a.text||'')?a.text:fallback.text,image:validImg(a.image)?a.image:''}}
const zhExample=`【主帖】阿德里安·普赛 @pucey7
要拿到大结果了朋友们。

【评论】马库斯·弗林特 @flint_7
恭喜。你小子总算有点出息了。

【评论】韦斯莱牌售后 @fw_wtf
招笑

【回复 @fw_wtf】阿德里安·普赛 @pucey7
你能不能对我有点信心。

【评论】巧克力还剩一块 @ced
如果是好消息，那恭喜你。`;
const enExample=`【Post】Adrian Pucey @pucey7
Big news coming, friends.

【Comment】Blaise Zabini @blaise
Congratulations. I hope you actually mean it.

【Reply @blaise】Adrian Pucey @pucey7
Have a little faith in me.

【Comment】Weasley Customer Care @fw_wtf
Embarrassing.`;
const DEFAULT_TOPICS={
 zh:[
  ['娱乐 · 热门','#Hogwarts','1,892'],
  ['霍格沃茨 · 热门','#Quidditch','654'],
  ['魁地奇 · 热门','#Ravenclaw','372']
 ],
 en:[
  ['Entertainment · Trending','#Hogwarts','1,892'],
  ['Hogwarts · Trending','#Quidditch','654'],
  ['Quidditch · Trending','#Ravenclaw','372']
 ]
};
function defaultTrends(lang){return (DEFAULT_TOPICS[lang]||DEFAULT_TOPICS.zh).map(([context,title,count])=>({context,title,count}))}
const RANDOM_TOPICS={
 zh:[
  ['英国 · 热门','#霍格莫德周末'],['体育 · 热门','#格兰芬多对斯莱特林'],['娱乐 · 热门','神秘的旧校刊'],
  ['校园 · 正在热议','今年的黑魔法防御术'],['魔法世界 · 热门','#对角巷'],['魁地奇 · 热门','新赛季守门员排名'],
  ['伦敦 · 热门','国王十字车站'],['校园 · 热门','图书馆的禁书区'],['魔法世界 · 热门','预言家日报头条'],
  ['娱乐 · 热门','#韦斯莱笑话商店'],['体育 · 热门','魁地奇杯夺冠预测'],['霍格沃茨 · 热门','级长今晚都在忙什么'],
  ['游戏 · 热门','巫师棋巅峰对决'],['魔法世界 · 热门','阿兹卡班最新消息'],['校园 · 热门','谁动了公告栏'],
  ['英国 · 热门','本周末天气'],['魔法世界 · 热门','魔法部新通知'],['校园 · 热门','学院杯积分榜'],
  ['社交 · 热门','霍格沃茨表白墙'],['校园 · 热门','斯莱特林战队今晚发不发公告'],['吃瓜 · 热门','有人在礼堂官宣了吗']
 ],
 en:[
  ['Trending in the UK','#HogsmeadeWeekend'],['Sports · Trending','#QuidditchCup'],['Entertainment · Trending','Hogwarts After Dark'],
  ['Hogwarts · Trending','Defence Against the Dark Arts'],['Wizarding World · Trending','#DiagonAlley'],['Sports · Trending','Keeper Rankings'],
  ['Trending in London','King’s Cross Station'],['Campus · Trending','The Restricted Section'],['News · Trending','The Daily Prophet'],
  ['Entertainment · Trending','#WeasleysWizardWheezes'],['Sports · Trending','Quidditch Cup Predictions'],['Hogwarts · Trending','Common Room Rumours'],
  ['Gaming · Trending','Wizard Chess Finals'],['Wizarding World · Trending','Azkaban'],['Campus · Trending','The Notice Board'],
  ['Trending in the UK','Weekend Weather'],['News · Trending','Ministry Announcement'],['Hogwarts · Trending','House Cup Standings'],
  ['Campus · Trending','Hogwarts Confession Wall'],['Sports · Trending','Slytherin Team Statement'],['Campus · Trending','Who said that in the Great Hall']
 ]
};
const WESTERN_FIRST=['Sophie','Amelia','Oliver','Charlotte','Theo','Isabella','Ethan','Maya','Noah','Chloe','Julian','Lily','Lucas','Emily','Nathan','Isla','Ryan','Ella','Alex','Emma','Evelyn','Leo','Hazel','Oscar','Sofia','James','Freya','Clara','Adrian','Ava','Nora','Finn'];
const WESTERN_LAST=['Bennett','Parker','Collins','Ward','Sinclair','Hart','Laurent','Hayes','Walker','Carter','Brooks','Moreau','Williams','Miller','Taylor','Reed','Morgan','Ross','Hughes','Shaw','Fletcher','Keller','Stone','Wright','Turner','Clark','Harper','Martin','Anderson','Evans','Sullivan','Baker'];
const SAMPLE_PEOPLE=[
 ['我的账号','my_account'],
 ['阿德里安·普赛','adrianpucey'],['马库斯·弗林特','marcusflint'],['布雷斯·扎比尼','blaisezabini'],['德拉科·马尔福','dracomalfoy'],['伊索尔德·沙克尔','isoldeshacklebolt'],['西奥多·诺特','theodorenott'],
 ['达芙妮·格林格拉斯','daphnegreengrass'],['潘西·帕金森','pansyparkinson'],['斯莱特林魁地奇队','slytherinteam'],['斯莱特林休息室公告','slytherincommonroom'],
 ['罗杰·戴维斯','rogerdavies'],['塞德里克·迪戈里','cedricdiggory'],['秋·张','chochang'],['佩内洛·克里瓦特','penelopeclearwater'],
 ['卢娜·洛夫古德','lunalovegood'],['奥利弗·伍德','oliverwood'],['莱利','riley'],['珀西·韦斯莱','percyweasley'],
 ['弗雷德·韦斯莱','fredweasley'],['乔治·韦斯莱','georgeweasley'],['安吉丽娜·约翰逊','angelinajohnson'],['哈利·波特','harrypotter'],
 ['霍格沃茨表白墙','hogwartswall'],['格兰芬多公共休息室吃瓜组','gryffindorgrapevine'],['赫奇帕奇夜宵会','badgerbites'],['拉文克劳资料组','ravenclawreceipts'],['礼堂一线目击号','greathallwitness'],['校园匿名吃瓜局','campusmelon'],['霍格莫德天气播报','hogsmeadeweather'],['利奥·斯图尔特','leo']
];
// One-way migration of untouched old example labels. Any personal renaming is kept.
const LEGACY_SAMPLE_LABELS={pucey7:'七号选手',flint_7:'没事别找我',blaise:'懒得起名',dm:'马尔福不回私信',isolde:'别拿我打赌',rd_01:'拉文克劳不加班',penelope:'别再违规了',riley:'别碰我妹妹的东西',percy:'霍格沃茨优秀毕业生',angelinaj:'不要再加训了',harry:'大难不死今天也上学',leo:'某个斯图尔特',snake_only:'禁止红色入内'};
function upgradeLegacySampleNames(){
 const canonical=new Map(SAMPLE_PEOPLE.map(([name,handle])=>[handle,name]));
 const english={pucey7:'Adrian Pucey',flint_7:'Marcus Flint',blaise:'Blaise Zabini',dm:'Draco Malfoy',isolde:'Isolde Shackel',rd_01:'Roger Davies',penelope:'Penelope Clearwater',riley:'Riley',percy:'Percy Weasley',angelinaj:'Angelina Johnson',harry:'Harry Potter',leo:'Leo Stuart'};
 const migrated=new Set();
 for(const p of state.people){const handle=p.handle.toLowerCase(),old=LEGACY_SAMPLE_LABELS[handle],next=canonical.get(handle);if(old&&next&&p.name===old){const prior={...p};p.name=next;migrated.add(handle);syncPersonAcrossDrafts(prior,p)}}
 for(const lang of ['zh','en']){const doc=state.drafts[lang];for(const item of [doc.post,...doc.replies]){
   const handle=item.handle?.toLowerCase(),before=LEGACY_SAMPLE_LABELS[handle],after=canonical.get(handle);
   if(before&&after&&item.name===before){item.name=lang==='en'?(english[handle]||after):after;migrated.add(handle)}
   else if(lang==='en'&&migrated.has(handle)&&item.name===after&&english[handle])item.name=english[handle];
 }}
}
Object.assign(I.zh,{commentTopicLabel:'随机评论主题',topicAuto:'自动识别主帖',topicRomance:'恋爱 / 暧昧',topicQuidditch:'魁地奇 / 学院杯',topicHouses:'学院偏见 / 互怼',topicConfession:'表白墙 / 校园八卦',topicDaily:'宿舍 / 食堂 / 日常',randomCommentsHelp:'根据主帖匹配话题，随机网友可重复出现、回复其他评论，但不会自动存入人物库。',randomReplyPersonOnly:'🎲 生成临时评论网友（不入库）',ephemeralCreated:'已填入临时网友，未存人物库',quoteSection:'引用转发 · Quote posts',randomQuoteOne:'🎲 随机引用 +1',randomQuoteThree:'🎲 随机引用 +3',quoteHelp:'引用转发附有原帖卡片，参与帖子与整页 PNG 导出；不保存账号到人物库。',quoteDeleted:'引用转发已删除',quoteCreated:'条引用转发已生成',quoteBy:'引用了此帖',noQuotes:'暂无引用转发'});
Object.assign(I.en,{commentTopicLabel:'Random reply topic',topicAuto:'Match main post',topicRomance:'Romance / flirting',topicQuidditch:'Quidditch / House Cup',topicHouses:'House rivalry / stereotypes',topicConfession:'Confession wall / gossip',topicDaily:'Dorms / meals / daily life',randomCommentsHelp:'Themes match the main post. Accounts can repeat and reply to other users, without being saved to People.',randomReplyPersonOnly:'🎲 Temporary reply account (not saved)',ephemeralCreated:'Temporary account filled, not saved to People',quoteSection:'Quote reposts',randomQuoteOne:'🎲 Random quote +1',randomQuoteThree:'🎲 Random quotes +3',quoteHelp:'Quote reposts include the original post card and appear in both PNG exports, without saving accounts.',quoteDeleted:'Quote removed',quoteCreated:'quote repost(s) generated',quoteBy:'Quoted this post',noQuotes:'No quote reposts yet'});
Object.assign(I.zh,{loadBuiltInArchive:'＋ 导入内置评论包（200+）',archiveImported:'已导入内置评论',archiveAlreadyPresent:'内置评论已存在，跳过重复文案',quoteEdit:'编辑引用',quoteSave:'保存引用',quoteCancel:'取消修改',quoteEditing:'修改引用转发：输入时实时预览',quoteInvalid:'昵称、@用户名及引用正文不能为空',hotConfessionHint:'热评下会出现借楼表白、颜文字与校园名人粉丝互动',quoteHelp:'引用转发可直接编辑或删除，带原帖卡片并进入帖子及整页 PNG。'});
Object.assign(I.en,{loadBuiltInArchive:'＋ Load built-in reply pack (200+)',archiveImported:'Built-in replies imported',archiveAlreadyPresent:'Duplicate entries skipped',quoteEdit:'Edit quote',quoteSave:'Save quote',quoteCancel:'Cancel',quoteEditing:'Edit quote repost · live preview',quoteInvalid:'Display name, @handle and quote text are required',hotConfessionHint:'Popular replies attract confession-wall posts, fandom jokes and kaomoji',quoteHelp:'Quote reposts can be edited or deleted and appear in both PNG exports.'});
function randInt(min,max){return Math.floor(Math.random()*(max-min+1))+min}
function shufflePick(a){return a[randInt(0,a.length-1)]}
function numFromDisplay(raw){let s=String(raw||'').trim().toUpperCase().replace(/,/g,'');let n=parseFloat(s);if(!isFinite(n))return 0;if(s.includes('万'))return n*10000;if(s.includes('亿'))return n*100000000;if(s.endsWith('K'))return n*1000;if(s.endsWith('M'))return n*1000000;return n}
function compactViews(n){if(n>=1000000)return (n>=10000000?Math.round(n/1000000):+(n/1000000).toFixed(1))+'M';if(n>=1000)return (n>=100000?Math.round(n/1000):+(n/1000).toFixed(1))+'K';return String(Math.round(n))}
function randomMetricPack(type){const views=numFromDisplay(rollViews(type));const likes=Math.max(1,Math.round(views*(type==='post'?.025:.04)*(0.40+Math.random()*1.4)));const reposts=Math.max(0,Math.round(likes*(.04+Math.random()*.24)));const comments=Math.max(0,Math.round(likes*(.06+Math.random()*.25)));const bookmarks=Math.max(0,Math.round(likes*(.02+Math.random()*.32)));return {views:compactViews(views),likes:compactViews(likes),reposts:compactViews(reposts),replies:compactViews(comments),bookmarks:compactViews(bookmarks)}}
function randomRelativeTime(){const choice=Math.random();if(choice<.17)return state.lang==='zh'?'刚刚':'now';if(choice<.40){const n=randInt(2,59);return state.lang==='zh'?n+'秒前':n+'s'}if(choice<.78){const n=randInt(1,59);return state.lang==='zh'?n+'分钟前':n+'m'}const n=randInt(1,23);return state.lang==='zh'?n+'小时前':n+'h'}
// Different comment lengths (including 1-char reactions) and varied social tones.
// Some lines nod to Hogwarts; most sound like ordinary online comments.
const REACTION_BANK={
 zh:{
  micro:['？','？？？','笑死','6','啊？','好家伙','蹲','cy','磕了','尊嘟？','别吧','已老实','逆天','谁懂','离谱','典','招笑','酸q','就这？','我请问呢','绷不住了','🍿','💀','😭','😇','🫠','👀','🤡','(ﾟДﾟ)','(´･ω･`)','(￣▽￣)','(°ー°〃)','(╯°□°）╯︵ ┻━┻','orz','www'],
  short:[
   '不是哥们？？？😭','好好好，祝你成功','建议先别开香槟','本来没笑的，看到评论区绷不住了','斯莱特林今天网速好快','格兰芬多来了，先吵再说','这比学院杯还热闹','表白墙速速搬运','@slytherinteam 你们内部开会了吗','赫奇帕奇路过，先吃饭吧各位','有一说一这个瓜挺新鲜','谁在礼堂偷听到第一手消息了','你们蛇院是不是有群聊啊','Ravenclaw申请看证据链','低情商：想太多；高情商：提前庆祝','笑得我南瓜汁差点喷出来','别光发动态啊你倒是去说','不是，谁又在休息室里造谣','这像极了表白墙匿名投稿','今日霍格沃茨互联网含量超标','尊重祝福，先蹲后续','bro你这话术有点像官宣前摇','you know what… i’m seated','pls this is so unserious','real talk：细说','not the whole school clocking in 😭','麦格教授看了都要扶额','我懂了，斯莱特林战队又有新乐子了','( ´_ゝ`)嗯……','xswl 先留个脚印'],
  medium:[
   '我现在懂为什么有人天天蹲表白墙了，因为这种帖子真的比变形术作业还让人上头。','有些人把学院杯当体育赛事看，有些人把学院杯当恋爱修罗场背景板看，显然评论区是后者。','等一下，斯莱特林和格兰芬多先别互喷，我还没看明白到底是恋爱进展、战队公告还是普通朋友一起去霍格莫德。','我发誓霍格沃茨最不缺的就是知情人士，问题是每个知情人士说出来的版本都不一样。','讲道理，发这种“要有大结果了”的帖子跟在礼堂里咳两声说“我有个秘密”没什么区别。你不可能指望大家不追问。','我喜欢这种生活流八卦：可能是学院杯，可能是魁地奇战术，也可能只是有人被约去图书馆结果全校脑补成求婚。','笑死，楼里已经从“到底发生了什么”讨论到“哪间公共休息室先放烟花”了。','这帖给我的感觉就是：本人只发了一句，围观群众已经自动写好了三千字同人分析。','不是说霍格沃茨没有娱乐吗？这不比校刊好看？而且还是实时连载。','中英夹杂地说一句：this is either true love or a spectacular misunderstanding。'],
  long:[
   '我认真讲，这种帖子之所以精彩，不是因为一定有什么惊天官宣，而是霍格沃茨每个人都会自动带着学院滤镜来理解它。蛇院看见的是“稳了”，狮院看见的是“先别吹”，鹰院会追着你要证据，獾院会问你吃没吃饭。生活气息一下子就有了。','先存档：如果最后只是一起去看学院杯，我会笑；如果最后真的是恋爱进展，我也会笑。总之我今天这趟评论区是来值了，已经在脑内给这条帖配好了 BGM。','说实话我本来只是想看看今天有没有人骂食堂的炸鱼，结果一路刷到这里，突然发现大家已经开始讨论战队声明、学院偏见、公共休息室谣言和表白墙二创。霍格沃茨互联网真是一个生态系统。','家人们，这就是为什么我热爱校园论坛。你永远不知道下一秒刷到的是魔药课作业吐槽、学院杯赛前垃圾话，还是有人在全网宣称自己快有恋爱结果了。人生需要这种毫无意义但非常鲜活的东西。','我只能说，如果这条动态最后演变成“斯莱特林魁地奇队深夜紧急公关”，我一点都不会意外。因为你们评论区现在的氛围，已经很像所有知情人都憋着没把话说完了。'],
  school:[
   '分院帽都没你们会站队','学院杯还没开打，评论区先决赛了','斯莱特林战队要不要发个声明（不是）','格兰芬多和斯莱特林今天的休战协议有效期：三秒','拉文克劳已经开始列时间线了','赫奇帕奇：你们吵，我去拿点小蛋糕','如果这不是恋爱，那就是战队内部通知泄露了','禁书区都没这条动态离谱','有人在礼堂表白墙投稿说早就猜到了','魁地奇训练都没这楼热闹','公共休息室今天又要传疯了','麦格教授看到这楼应该会先关评论区']
 },
 en:{
  micro:['?','???','HELP','SIR','LMAO','NOOO','oop','fr?','real','bye','pls','god','we won?','IJBOL','crying','💀','😭','👀','🍿','🫠','😵‍💫',':3','xD','T_T','(¬_¬)','(╥﹏╥)','ಠ_ಠ','(ノ°ο°)ノ'],
  short:[
   'bro WHAT 💀','THE AUDACITY 😭','this is sending me','no because WHAT','i fear he ate','is this a soft launch??','bro is cooked','need part two IMMEDIATELY','be so fr rn','the plot thickens 👀','hold on a SECOND','we need receipts','the group chat is going to explode','Slytherin twitter is clocked IN','not the confession wall finding out before me','@slytherinteam statement when?','Ravenclaws already opened a spreadsheet','house cup energy in the replies tbh','this feels like random common room gossip and i love it','why is Gryffindor booing from the back 😭','great hall citizens are seated for this one','someone tag the prefects','lowkey this could just be a library meetup','I love meaningless campus lore actually','this thread has more tension than a Quidditch final','respectfully… context??','stoppp this is literally school hallway gossip online','not me learning the lore in real time','okay but who was in Hogsmeade with whom'],
  medium:[
   'This is not just about “the big result” anymore. At this point the replies have become a mix of house bias, sports commentary, vague flirting and random campus gossip, which honestly feels very true to life.','I logged on expecting absolutely nothing and somehow ended up in a thread that includes Slytherin propaganda, Gryffindor heckling, Ravenclaw fact-checking and at least three people treating this like the Hogwarts confession wall.','Need everyone to calm down because this could be a relationship update, a Quidditch team rumour, or literally just someone overreacting to a Hogsmeade invitation. The possibilities are endless and that is exactly why I’m here.','The best threads are the ones where half the people are deeply invested and the other half are just dropping “LMAO” and leaving. This one has both, plus a suspicious amount of insider knowledge.','I’m obsessed with how there are like four separate conversations happening here: romance, the House Cup, who said what in the common room, and whether @slytherinteam needs media training.'],
  long:[
   'Okay but this is the exact kind of school-internet chaos I live for. One person posts something vague, the comments immediately split into supporters, haters, amateur detectives, and random people promoting their own side jokes. By the third scroll you somehow know the current House Cup standings and two completely unrelated crush rumours.','This thread feels less like one specific announcement and more like a live feed of campus life. Somebody is flirting, somebody is spreading Quidditch propaganda, somebody is doing house-war performance art, and somebody else is probably drafting a confession-wall submission as we speak. Peak online behaviour.','I love when the replies get so layered that the original post stops mattering. Now we have nested arguments, people yelling @ each other, and at least one mutual acting like an official spokesperson for the Slytherin team. This is art, actually.','No because the realism here is unmatched. Some accounts are giving serious opinions, some are just dropping a single emoji, some are pretending not to care while replying six times, and a random school account is somehow in the middle of it all. That’s the internet.'],
  school:[
   'House Cup in the quotes again, we cheered','Slytherin team PR department, please report to the front desk','Gryffindor boos are getting louder','Ravenclaw fact-checkers are already awake','Hufflepuff is bringing snacks to this disaster','this has common room rumour energy','someone forward this to the confession wall','Quidditch finals wish they had this tension','not the whole castle subtweeting each other','The Sorting Hat would ask for context first','prefects are typing…','this is the most Hogwarts thing i’ve seen all week']
 }
};
const REACTION_ENDINGS={zh:['',' 😂',' 😭',' 💀',' 🥲',' 🤣',' 👀',' 😇',' (。-`ω´-)',' (´▽｀)ノ',' orz',' www'],en:['',' 😭',' 💀',' 😂',' 🥲',' 👀',' 🤡',' (￣▽￣)',' (╥_╥)',' :3',' lmao']};
const SOCIAL_TOPIC_BANK={
 zh:{
 romance:['请问这算 soft launch 吗？','谁懂，那个看人的眼神比守护神咒都亮','不想打扰但是你俩真的好磕（小声）','let them cook 😭','我天这条根本是表白墙的前传','我朋友说他只是随便问问，嗯，你猜我信吗','你们俩只是普通朋友？be so fr rn','@hogwartswall 这个不收录说不过去','be honest，到底谁先心动的','笑死，纯爱战士请求出列🫡'],
 quidditch:['这个分数是算学院杯还是算心跳速度','@slytherinteam 战术讨论什么时候开直播','格兰芬多替补席：我们也不是一定要知道','比赛还没开打，赛后发布会都吵完了','求你们先把鬼飞球接住再发表高见','This is NOT a drill，学院杯要变天了','斯莱特林防守像一堵墙（褒义），过于嘴硬也是','海报一发我就知道要出事','每年都说稳赢，每年都让我心脏骤停'],
 houses:['斯莱特林：我们只是比较现实。格兰芬多：又在阴阳怪气？','Ravenclaw requires sources 📚','格兰芬多一来这楼就像热锅炸了','赫奇帕奇只是想安心吃完晚餐谢谢','你们是不是在校服里藏了互怼说明书','@gryffindorroom 管管你们的人哈哈哈','蛇院没人说话就是高冷，狮院没人说话就是在憋大招？','学院偏见这事怎么连网络都不放过','we are NOT beating the house stereotypes'],
 confession:['投稿：在礼堂看到有人把自己的布丁推给旁边的人，请问这算官宣吗','@hogwartswall 匿名墙下一期就靠你了','求求不要只写“某学院某人”给点能吃的瓜好吗','我就是来找失物招领的结果刷到这一出','匿名表白墙：求问一个会借我笔记的学长是不是对我有意思','楼上消息来源是画像吗还是皮皮鬼','这届吃瓜群众很忙的不要吊胃口','someone drop the receipts pls','校刊编辑在哪，快记下来'],
 daily:['今天的土豆泥怎么又凉了','我真的不想写这篇论文了 bros 😭','谁把公共休息室的最后一块饼干拿走了','今天的楼梯又开始随机传送本人','霍格莫德下雨了，谁有多余的围巾','我只是想安静读书，why is everyone yelling','图书馆第十三号桌到底谁占了','猫头鹰把我的信投到隔壁学院了我请问呢','我宣布今天最重要的问题是晚饭吃什么']
 },
 en:{
 romance:['not a soft launch in broad daylight 😭','somebody tag the confession wall','this is literally a romcom side quest','bro caught feelings and a screenshot','be so fr, the eye contact is LOUD','let them cook pls','the slow burn is burning','okay who confessed first 👀','respectfully, this is adorable'],
 quidditch:['@slytherinteam we need a statement','House Cup Twitter is undefeated','not the Quidditch group chat leaking again','someone check the score before celebrating','this rivalry is a full-time job','keeper discourse has entered the chat','I am SEATED for the next match','why is the post-match interview happening before the match'],
 houses:['Ravenclaws are typing up a bibliography','Slytherin pride is a lifestyle apparently','Gryffindor entered the chat and chose violence (verbally)','Hufflepuff brought snacks and honestly won','the house stereotypes write themselves','@gryffindorroom come get your mutual','every house is in a different comment section mentally'],
 confession:['@hogwartswall we need details immediately','confession wall admins working overtime','someone anonymously posted about this yesterday','this is great hall hallway gossip at its finest','the person described as “that one student” is SICK of this','I only came for the anonymous crush submissions'],
 daily:['the mashed potatoes were cold again','i have been avoiding my Potions essay all day','not the moving staircase doing side quests','someone took my last biscuit and i have evidence','this is my emotional support common room discourse','I opened this app instead of studying. excellent choice','who has a spare umbrella for Hogsmeade']
 }
};
const QUOTE_BANK={
 zh:{
 romance:['懂了，今晚表白墙不用睡了','姐妹们，这是不是很明显的 soft launch 👀','转发一下，等当事人自己来解释','别在意我，我只是在给这段暧昧存证','不管是谁，求你别再吊胃口了😭'],
 quidditch:['学院杯宣传部申请采用本条作为赛前嘴炮素材','这条发出去以后战队群已经炸了','所以今晚到底训练还是开新闻发布会','有些人的赛前自信值得登上校刊封面','存证，赛后回来挖坟。respectfully'],
 houses:['看看评论区，我说学院偏见从不缺素材吧','这就是四个学院不能共用一个群聊的原因','斯莱特林朋友们今天很有精神（指吵架）','本人宣布这条被判定为校园大型互怼现场','这楼的阴阳怪气够煮一锅魔药'],
 confession:['表白墙想问：有谁愿意补全故事细节','投稿人你在吗？我们有好多问题','我只是匿名转发，什么也不知道（大概）','有没有人把这条编进下一期校刊','这是今日份不署名校园爱情观察报告'],
 daily:['今天最大的新闻其实是礼堂的布丁又没了','转存，以后写《霍格沃茨日常观察》用','这一切和我明天的论文有什么关系','看完我准备去睡了，晚安互联网','这条动态像我们休息室每晚的普通聊天记录']
 },
 en:{
 romance:['soft launch evidence has been archived','the slow burn fandom is clocking in','reposting for the lore, respectfully','somebody alert the confession wall 👀','okay this is kind of cute unfortunately'],
 quidditch:['this belongs in the pre-match press conference','@slytherinteam statement when','saving this for the post-game receipts','the House Cup group chat is in shambles','a documentary about campus sports drama is overdue'],
 houses:['and THAT is why the houses cannot share a group chat','campus rivalry is a full-time sport','four houses, zero chill. iconic','this thread passed the house stereotype test','the prefects need hazard pay for this'],
 confession:['confession wall admin please take notes','the anonymous submissions just got lore','context requested. context not delivered.','reposting because the Great Hall knows something','this is the hallway whisper network at work'],
 daily:['reposting while avoiding my essay','imagine this being the most normal post today','anyway did someone steal the biscuits again','this is my emotional support school nonsense','came here for news, stayed for the comments']
 }
};
function classifySocialTheme(){
 const wanted=d().commentTheme||'auto';if(wanted!=='auto')return wanted;
 const t=String(d().post.text||'').toLowerCase();
 const tests=[['quidditch',/魁地奇|学院杯|比赛|训练|守门员|追球手|飞贼|扫帚|战术|quidditch|house cup|keeper|seeker|match|team|score/],['confession',/表白墙|墙投稿|匿名|告白墙|求捞|求认识|confession|anon|campus gossip/],['romance',/喜欢|亲吻|接吻|暗恋|约会|恋爱|男朋友|女朋友|好感|暧昧|心动|大结果|官宣|crush|kiss|date|love|soft launch|boyfriend|girlfriend|big news|big result/],['houses',/斯莱特林|格兰芬多|赫奇帕奇|拉文克劳|学院偏见|蛇院|狮院|鹰院|獾院|slytherin|gryffindor|hufflepuff|ravenclaw|house rivalry/],['daily',/食堂|布丁|论文|宿舍|睡觉|早餐|上课|天气|晚饭|图书馆|homework|breakfast|dorm|essay|library|lunch|dinner/]];
 for(const [key,re] of tests)if(re.test(t))return key;return 'daily';
}
function commentForTheme(theme,lang=state.lang,quote=false){
 const themeBank=(quote?QUOTE_BANK:SOCIAL_TOPIC_BANK)[lang]||SOCIAL_TOPIC_BANK.zh;
 const general=generateSocialComment(lang);
 let text=Math.random()<.72?shufflePick(themeBank[theme]||themeBank.daily):general;
 if(!quote&&Math.random()<.15)text+=' '+shufflePick(REACTION_ENDINGS[lang]);
 return text;
}
function maybeMentionTarget(base,target){
 if(!target||Math.random()>.22)return base;
 const zh=[`@${target.handle} 你们倒是说句话啊`,`@${target.handle} 所以是真的假的`,`@${target.handle} 速来认领一下`,`@${target.handle} 这楼已经歪到学院杯了`];
 const en=[`@${target.handle} thoughts?`,`@${target.handle} explain please`,`@${target.handle} hello?? context?`,`@${target.handle} this is getting out of hand`];
 const prefix=shufflePick((state.lang==='zh'?zh:en));
 return prefix+(Math.random()<.55?' '+base:'');
}
function generateSocialComment(lang=state.lang,target=null){
 const pool=REACTION_BANK[lang]||REACTION_BANK.zh;
 const chance=Math.random();let tier=chance<.17?'micro':chance<.53?'short':chance<.80?'medium':chance<.93?'long':'school';
 if(tier!=='school'&&Math.random()<.18)tier='school';
 let out=shufflePick(pool[tier]);
 if(tier!=='micro'&&Math.random()<.31)out+=shufflePick(REACTION_ENDINGS[lang]);
 return maybeMentionTarget(out,target);
}
function chooseRandomReplyTarget(){
 if(replyParentId){const chosen=d().replies.find(r=>r.id===replyParentId);if(chosen)return chosen;}
 const replies=d().replies||[];
 if(!replies.length)return null;
 if(Math.random()<.48)return null;
 const roots=replies.filter(r=>!r.parentId);
 let pool=replies;
 if(roots.length&&Math.random()<.62)pool=roots;
 let parent=pool[randInt(0,pool.length-1)];
 if(parent&&parent.parentId&&Math.random()<.33){
   const upper=replies.find(x=>x.id===parent.parentId);
   if(upper)parent=upper;
 }
 return parent||null;
}
const EXTRA_COMMENT_ARCHIVE={"zh": {"all": ["？", "不是，谁让你这么发的", "我请问呢", "这你也信啊", "把手机放下真的", "大脑正在加载中……", "朋友们这是可以免费听的吗", "我被这句话创飞了", "好炸裂的发言我好喜欢", "先别划走让我笑一下", "不想说话了（说了八条）", "能不能给我一个正常的互联网", "我今天就在这蹲后续", "笑成什么样不方便描述", "救命不是哈哈哈哈哈哈", "BRO？？？", "no thoughts just vibes", "不是，this is WILD", "iykyk 👀", "我的沉默震耳欲聋", "已截图，等回旋镖", "我笑得像个笨蛋", "(๑•̀ㅂ•́)و✧", "_(´ཀ`」 ∠)_", "牙白牙白", "？？？你们在背着我演什么"], "romance": ["别吵，先让他们把手牵上", "这是不是传说中的 soft launch", "暗恋这么明显的话要不要本人知道一下", "我请问什么时候轮到我的恋爱", "他俩说话真的像把我们当空气", "好好好就我一个单身", "你们偷偷看什么我也想看", "这个眼神不是普通同学会有的吧", "磕到一点，先不声张（已经转发）", "别的我不知道，这个氛围很有问题", "我不是 CP 粉，但是……", "I’m just a girl trying to get the lore", "家人们这个 slow burn 要烧到毕业了", "我是来上学的不是来吃狗粮的", "请互相喜欢的人原地在一起谢谢", "求问偶遇喜欢的人该怎么假装没看见", "有些人说随便聊聊，结果聊了一整晚", "我太会脑补了谁来阻止我", "你们要亲就亲别让我猜了（开玩笑）"], "quidditch": ["今天有谁看见第三个球门去哪了吗", "那个守门员拦得比我拦作业认真", "每次打完比赛就需要更换一个心脏", "比分落后一球，嘴硬领先三十年", "我宣布观众席赢了", "@slytherinteam 这就是你们的赛前声明吗", "狮院看台真的能不能别唱了", "球还没飞出去你们先吵起来了", "魁地奇什么时候能引进赛后冷静期", "队长的训练表什么时候才会放过我", "把游走球当成情绪管理工具是吧", "赛前先收藏，赛后回来挖坟", "这不是比赛这是七个人的心理素质测试", "my keeper era lasted 11 seconds", "每个找球手背后都有一个熬夜的队长", "学院杯积分比我的钱包还薄", "别骂了至少扫帚没有坏", "整个看台在 loud wrong", "正经问问谁还有多余的护腕"], "houses": ["斯莱特林说自己只是实事求是的时候我就懂了", "格兰芬多从来都不让场面冷掉", "拉文克劳能不能别给八卦建表格", "赫奇帕奇永远是这楼最先说晚安的人", "你们四院到底什么时候停止争吵", "没有任何恶意，但你们蛇院是真的很能阴阳", "我狮院的表示不服", "确实是鹰院会说的话", "獾院正在悄悄把甜点端走", "今天不吵架就是最大的学院奇迹", "又来了，又把学院偏见当人格介绍", "Slytherin PR is working overtime", "这楼的红绿双方已经打到第六回合", "跟学院有啥关系我请问", "格兰芬多不背这个锅", "请不要把宿舍门牌当阵营宣言", "蛇院发声明，狮院转评，鹰院核实，獾院吃饭", "院长们看到这评论区会一起叹气", "斯莱特林确实有很多帅哥，但……"], "confession": ["借个热评表白一下隔壁学院那个每天借书的学长", "不好意思借楼：坐在礼堂左边第三桌的人我喜欢你", "听说热评更容易被看见，所以我来了 (*/ω＼*)", "表白墙为什么把我写成“某位同学”啊救命", "有人认识今天在走廊帮我捡羊皮纸的人吗", "喜欢看热闹，也喜欢那个一起看热闹的人", "借这层许愿下周可以和他坐一起", "这不是表白墙但我真的有话想说", "我喜欢那个给我让座的人，谢谢你", "匿名来一个：赫奇帕奇的学长笑起来太过分了", "不求回复，只求他别把我当成广告", "这楼流量好，我就表白一下我自己吧", "其实我喜欢你很久了，看到的话点个赞就好", "谁在晚宴帮我拿了第二块蛋糕，是你吗", "有位戴蓝色围巾的人，请回头看一眼啊", "在热评底下说的话会不会比较容易被看见", "大声表白这个评论区里最善良的那个陌生人", "今天在天文塔撞见的那个人，你真的很好看", "好喜欢那个每次都说“注意安全”的学姐"], "daily": ["格兰芬多休息室谁又吃完最后一块饼干", "请问猫头鹰会因为睡过头而迟到吗", "图书馆那个位置我坐了三天终于有人来了", "我今天的精神状态：一根被折断的羽毛笔", "三英寸论文让人类失去尊严", "凌晨一点为什么走廊还有人在跑步", "麦格教授今天又是满分压迫感", "今天的布丁比我的未来稳定", "哪里能买到不会乱跑的羽毛笔", "我发誓今天的楼梯是故意躲我的", "斯内普教授能不能有一次用正常音量说话", "有人看见我的围巾了吗我快冻没了", "已经躺在床上但忘记交作业", "lunch was not giving today", "请把早餐时间延迟到中午谢谢", "霍格沃茨最危险的咒语是“明天交论文”", "休息室有蟑螂还是有人在做实验", "长这么大第一次觉得变形术比睡觉重要", "今天是活下来了的一天（鼓掌）"]}, "en": {"all": ["HELP 😭", "not a single brain cell in sight", "the way i sat up", "this app is a free circus", "i fear we have lost the plot", "can someone be normal for 5 minutes", "i’m crying in public", "respectfully, what the hell", "the group chat has been notified", "he really typed that and hit post", "my last brain cell just left", "oh this is going in the archives", "genuinely screaming at my screen", "the vibes are so unserious", "hold my butterbeer", "i will not be elaborating", "we need a documentary", "this is my roman empire apparently", "bro said that with his whole chest", "imagine explaining this to a professor", "(╯°□°)╯︵ ┻━┻", "i have no words only this: 💀", "this comment aged like milk", "the internet is healing (not)", "not me being invested again", "someone give me the lore"], "romance": ["not the accidental soft launch", "the slow burn is SO slow", "please let them be awkward in peace", "they are in their mutual pining era", "i did NOT sign up for these feelings", "not the eye contact allegations", "this is a romance subplot and nobody told me", "one of you has to communicate eventually", "manifesting a confession before graduation", "at this point even the portraits know", "so we are all just third-wheeling? cool", "i’m single and personally attacked", "not them flirting in the comments", "this is giving friends-to-lovers", "oh to be the reason someone checks their phone", "lowkey rooting for them", "i love that for them unfortunately", "they should kiss (consensually) and let us rest", "no one move i’m collecting receipts"], "quidditch": ["keeper carried so hard", "the crowd is the real winner", "not the pre-match press conference in replies", "someone check the actual score", "this is not tactical analysis this is a coping mechanism", "the Snitch did not ask for this drama", "captain needs a nap, respectfully", "Slytherin team PR is already sweating", "the bludger has better aim than half the replies", "Gryffindor fans stay loud", "i need this on a trading card", "the cup is NOT yours yet", "this is peak sports twitter", "why am i emotionally attached to a broom", "someone get the keeper a warm drink", "posting through the pain i see", "the rivalry is a full-time job", "the stands were LOUD loud"], "houses": ["four houses one brain cell", "gryffindor entered and chose chaos", "slytherin twitter is an unpaid job", "ravenclaw has receipts for everything", "hufflepuff is having dinner leave them alone", "this is exactly why the dorm chats are separate", "house stereotypes are writing themselves", "this is a war of vibes", "the prefects are not paid enough", "y’all need a group project to bond", "why is everyone blaming slytherin", "not the gryffindor quote-tweets", "ravenclaws fact checking a joke again", "the badgers are unbothered", "the common room is gonna talk about this for weeks", "we are NEVER beating these allegations", "house points in shambles", "no house is innocent here"], "confession": ["using this viral reply to confess i like the boy from herbology", "hey if you sit by the window in charms, this is for you", "i know this is not the confession wall but hear me out", "shooting my shot in the replies i guess", "if you saw me drop my books today: hi", "i like you. if you see this, blink twice", "this is the most public anonymous confession ever", "please tell me someone else has a hallway crush", "i thought we were just lab partners 😭", "to the person who held the door: i remember you", "dear cute prefect, your smile is illegal (metaphorically)", "tagging my crush would end me", "not me using this comment section as a diary", "this is a confession to the person who lends me notes", "i love the stranger who saved me a seat", "if this gets ten likes i will say hi tomorrow", "why am i confessing under sports discourse", "no because i actually mean this", "the algorithm brought me here for a reason"], "daily": ["where are my socks", "the stairs moved AGAIN", "my essay is staring at me", "the mashed potatoes were not it today", "someone stole my biscuit, i have evidence", "i hate morning classes with passion", "my owl left me on read", "is it socially acceptable to nap in the library", "please let me graduate", "still thinking about the pudding", "my wand has better work-life balance than me", "i should be studying rn", "i am one quiz away from becoming a ghost", "who invented homework and why", "this is the most normal Hogwarts day somehow", "hogsmeade weather is a personal attack", "the dining hall is full of side quests", "i just wanted a peaceful lunch", "where is the lost and found"]}};
const EXTRA_QUOTE_ARCHIVE={"zh": {"romance": ["转发抽一个人替我去问：你们到底在一起没有", "友情提示：眼神交流不是恋爱合同", "这年头官宣居然还需要大家替你确认", "恋爱博主收工了，这楼自己会生长", "本人正式将这段暧昧列入校园观察项目", "别截图给本人看啊我求求了", "不是 CP 粉，但这俩人真的太有梗", "为这个 slow burn 贡献一次转发", "有的人说只是朋友，有的人连心跳都乱了", "这届观众都比主角会谈恋爱"], "quidditch": ["赛前发言已存档，赛后见", "同学们这段发言可以做战队反面教材", "体育版今日最佳：谁还没赢就开始庆祝", "看台比比赛更会制造故事线", "@slytherinteam 需要一个公关声明谢谢", "是谁让队长用账号写战术日记的", "比赛录像不如评论区精彩", "某队今天发了八条自信的帖子，记录在案", "请把这条加进校刊体育版", "This match has lore now"], "houses": ["四院共创互联网灾难现场", "把这条转给你们院的级长试试", "请问学院偏见什么时候能毕业", "斯莱特林公关部今天正式上班", "我宣布人类最难的课题是让狮蛇和平十分钟", "獾院视角：为什么你们又吵", "鹰院正在整理参考文献，暂不加入战场", "今日没有人打架，但每个人都在嘴硬", "这才是霍格沃茨的公共课", "等一下，你们到底谁先开嘲讽的"], "confession": ["代转一条匿名表白，别问我认识谁", "这楼现在已被征用为临时表白墙", "转发祝每个暗恋的人都能勇敢一下", "我帮朋友发的，朋友就是我", "那个把围巾借给我的人，你知道我在说谁", "谁来给这届学生上堂如何正常表白的课", "表白墙管理员是时候涨薪了", "借流量说一句：有人想和我一起去霍格莫德吗", "本人拒绝透露投稿者，但我会继续更新", "这条转发可能是我最勇敢的一次"], "daily": ["只是想记录霍格沃茨的一天，为什么大家这么有戏", "我今天的作业已经阻止不了我吃瓜", "把这条发给所有今天迟到的人", "本校最大的未解之谜是早餐为什么这么早", "一起努力熬过周一吧各位", "凌晨两点转发证明我还没写完论文", "请为我的猫头鹰迟到提供科学解释", "需要一个可以帮我找袜子的魔咒", "这才是我为什么不敢打开校园论坛", "今日推荐：放下手机睡觉"], "all": ["这段互联网文物值得收藏", "没有任何信息量，但我非常喜欢", "转发并宣布我从未认识过这群人", "我就看了一眼，回来已经有八个新说法", "本条评论区已经脱离现实", "你们真的是一群很有趣的人", "我声明，我只是路过并且笑了", "谁能给我做个前情提要", "我在这里留下一个 (╯▽╰ )", "今日份网络精神状态实录"]}, "en": {"romance": ["the slow burn fandom is officially seated", "reposting for the inevitable confession", "somebody is in their yearning era", "the eye contact allegations need witnesses", "this is a soft launch of a soft launch", "not me becoming a relationship historian", "do not show this to the people involved", "mutual pining is a campus sport", "i need the pov from both sides", "the comments are third-wheeling"], "quidditch": ["saving this for the post-match receipts", "this should be in the sports section", "@slytherinteam would you care to comment", "the crowd won this game", "it is not over until the snitch says so", "peak pre-match confidence", "the keeper deserves paid leave", "captain please log off and sleep", "the house cup discourse is eternal", "this broomstick drama has lore"], "houses": ["four houses and zero chill", "i am forwarding this to every prefect", "slytherin PR team please advise", "ravenclaw fact-checkers just clocked in", "this is why the common rooms stay separate", "gryffindor takes nothing quietly", "hufflepuff has left the group chat", "every house has a different version", "this is the house stereotype final exam", "the great hall is gonna be awkward tonight"], "confession": ["turning this viral thread into a confession wall", "my crush is never seeing this hopefully", "this is a message to the person from charms class", "if they reply i will evaporate", "anonymous confession, extremely public location", "using this reach to shoot my shot", "confession wall admin needs a raise", "to the person who held the library door: hi", "what if we simply communicated", "wish me luck tomorrow, internet"], "daily": ["reposting instead of writing my essay", "an incredibly normal school day, obviously", "please stop stealing the biscuits", "the stairs are my biggest enemy", "school life is a series of side quests", "i need a day off from the internet", "a very important pudding-related update", "logging off to find my scarf", "this is campus lore and i love it", "my owl would never approve of this"], "all": ["no context only vibes", "reposting because the comments are funnier", "keeping this for the group chat", "the lore is getting out of hand", "this app remains undefeated", "the internet is in its silly era", "this is why i love being nosy", "i need an explanation in 280 characters", "this belongs in the archives", "(╥_╥) i just got here"]}};
const CELEBRITY_RESPONSE_BANK={
 cedric:{zh:['塞德里克出现了？？我宣布这楼变成赫奇帕奇主场了 😭','不愧是迪戈里学长，他只是路过都有人截图','救命他真的会认真回复陌生人诶 🥹','@cedricdiggory 学长今天训练还顺利吗！','秋：你们先冷静，他只是说了句谢谢。','我是真的只想问学长能不能借我魁地奇笔记（不是）','这楼因为塞德里克自带流量吧，谁懂。'],en:['CEDRIC DIGGORY IS HERE??? hello sir 🥹','not me liking this just because Cedric replied','Cedric can literally say “thanks” and this app loses it','@cedricdiggory respectfully you have a fan club now','Cho is probably reading these replies like 😐','he has no idea this is a whole event apparently']},
 cho:{zh:['秋学姐来了！我可以先激动一下吗','不是你们别乱磕，秋只是正常路过 😭','Cho sighting 👀 我先蹲一个后续','拉文克劳粉丝今日心情良好'],en:['CHO CHANG IN THE REPLIES 👀','Ravenclaw is winning today i fear','she literally just said hi, everyone breathe']},
 weasley:{zh:['韦斯莱产品受害者报到，试吃完我忘了三节课在讲啥','@fredweasley 你们上次卖的糖能退货吗？？','我朋友买了韦斯莱的糖。现在他说自己是南瓜。客服呢','这是什么 new product launch 还是全校人体试验','乔治：免费体验。弗雷德：后果自负。太经典了','正经提问：他们家有退款政策吗？🤣','买过的人说句话好吗，我真的不想再长出第三只耳朵'],en:['Weasley product review: 0/10, entertaining though','@fredweasley can i get a refund or another nose','product launch or an unlicensed school experiment?','George please tell your brother to stop marketing to first-years','no because the candy made me forget WHY i bought it 💀']},
 wood:{zh:['伍德：这跟魁地奇有什么关系？','学长连评论区都在安排训练吗','格兰芬多队长出现了，大家先把扫帚藏好'],en:['Oliver Wood is about to turn this into practice time','why is the captain doing tactical analysis in the replies 😭']},
 harry:{zh:['波特来了，下一步是不是该发生一点大事','哈利只是刷个动态，你们别把他扯进来吧','Great Hall celebrity sighting again'],en:['Harry Potter is here and the replies became a press conference','can Harry have one normal school day please']},
 draco:{zh:['马尔福你到底在谁的评论区里巡逻','这楼含马尔福量已经超标了','难以置信他一出现就有人开始吵架'],en:['Malfoy clocked in just to be a hater','why are we arguing about house points again']}
};
Object.assign(CELEBRITY_RESPONSE_BANK,{"fred": {"zh": ["弗雷德发条动态，半个学校的受害者都上线了", "我先说好上次那包糖不是我自愿吃的", "@fredweasley 今天售后在不在？", "突然想起我还欠这位哥一个投诉信", "格兰芬多的喜剧生涯全靠他了", "你们家的商品说明书能不能写清楚 😭"], "en": ["FRED WEASLEY IN THE REPLIES???", "sir i am still waiting for my refund", "the joke shop has entered the chat", "do NOT let him sell you anything", "the entire campus has product reviews to share"]}, "george": {"zh": ["乔治一上线我就想检查自己的口袋", "救命这俩人谁是谁啊", "这位一看就是来把局面搅得更热闹的", "乔治，店里上次的糖还卖吗（我帮朋友问）", "我真的想知道韦斯莱兄弟有没有正常的一天"], "en": ["George Weasley spotted 👀", "someone check the merchandise", "not another twin-related incident", "why do i trust his smile less than his products"]}, "hermione": {"zh": ["赫敏来了，大家的论文救星出现", "她只说了一个事实，评论区就开始吵", "请问学霸能不能顺便讲一下明天作业", "Hermione with the receipts as always"], "en": ["Hermione brought sources, naturally", "the fact-checking department has arrived", "she is saving the academic integrity of this app"]}, "luna": {"zh": ["卢娜的回复让我突然觉得一切都很合理", "谁懂，这句话像一句预言又像天气预报", "我喜欢她完全不参与吵架的态度"], "en": ["Luna somehow made the thread calmer", "honestly let her speak", "this is now a creature sighting discussion"]}, "ginny": {"zh": ["金妮说一句话直接把你们都堵住了", "我支持她，真的", "格兰芬多女孩发言了！"], "en": ["Ginny came with zero patience", "she said what she said", "respectfully, iconic"]}, "snape": {"zh": ["斯内普教授是不是刷到校园网了", "一股扣分的气息席卷评论区", "这条评论区请立刻降低音量"], "en": ["Professor Snape is online. scatter.", "points have been deducted from this thread", "suddenly everyone remembers homework"]}});
function reactionKind(r){const t=(String(r.name||'')+' '+String(r.handle||'')+' '+String(r.text||'')).toLowerCase();
 if(/fredweasley|弗雷德/.test(t))return 'fred';
 if(/georgeweasley|乔治/.test(t))return 'george';
 if(/hermione|赫敏/.test(t))return 'hermione';
 if(/lunalovegood|卢娜/.test(t))return 'luna';
 if(/ginny|金妮/.test(t))return 'ginny';
 if(/snape|斯内普/.test(t))return 'snape';
 if(/cedric|迪戈里|塞德里克/.test(t))return 'cedric';
 if(/chochang|秋·张|秋学姐|秋张/.test(t))return 'cho';
 if(/韦斯莱|weasley|糖果|笑话商店|产品试吃|恶作剧产品|candy|sweet|joke product/.test(t))return 'weasley';
 if(/伍德|oliverwood|oliver wood/.test(t))return 'wood';
 if(/哈利|波特|harrypotter|harry potter/.test(t))return 'harry';
 if(/马尔福|draco|malfoy/.test(t))return 'draco';
 return ''}
function isPopularReply(r){const likes=numFromDisplay(r.likes||'0'),views=numFromDisplay(r.views||'0'),reposts=numFromDisplay(r.reposts||'0');return likes>=280||views>=25000||reposts>=65}
function hotReply(){const pool=(d().replies||[]).filter(isPopularReply);if(!pool.length)return null;
 const weights=pool.map(r=>Math.sqrt(Math.max(1,numFromDisplay(r.likes||'0')))+Math.sqrt(Math.max(1,numFromDisplay(r.views||'0')))/9);
 let roll=Math.random()*weights.reduce((a,b)=>a+b,0);for(let i=0;i<pool.length;i++){roll-=weights[i];if(roll<=0)return pool[i]}return pool[pool.length-1]}
function hotConfession(lang=state.lang,target=null){const pool=EXTRA_COMMENT_ARCHIVE[lang].confession;
 const r=shufflePick(pool);return (target&&Math.random()<.34?'@'+target.handle+' ':'')+r+(Math.random()<.22?' '+shufflePick(REACTION_ENDINGS[lang]):'')}
function chooseReactiveParent(){
 const list=d().replies||[],postKind=reactionKind(d().post);
 // Replies on highly liked posts attract off-topic confessions and shy admirers.
 const hot=hotReply();if(hot&&Math.random()<.22)return {parent:hot,kind:'hot-confession'};
 if(postKind&&(!list.length||Math.random()<.29))return {parent:null,kind:postKind};
 if(!list.length)return {parent:null,kind:''};
 const interesting=list.filter(r=>reactionKind(r));
 if(interesting.length&&Math.random()<.47){const k=shufflePick(interesting);return {parent:k,kind:reactionKind(k)}};
 const p=chooseRandomReplyTarget();return {parent:p,kind:p&&Math.random()<.65?reactionKind(p):''};
}
// Fixed random-commenter identities, never mixed into the permanent people library.
function hwFixedRandomPool(){
 if(!Array.isArray(state.randomCommenterPool))state.randomCommenterPool=[];
 const pool=state.randomCommenterPool;
 const excluded=new Set(state.randomCommenterExcluded||[]);
 const seen=new Set(pool.map(p=>String(p.handle||'').toLowerCase()));
 const permanent=new Set((state.people||[]).map(p=>String(p.handle||'').toLowerCase()));
 const add=p=>{
  const handle=String(p?.handle||'').replace(/^@/,'').trim();
  const key=handle.toLowerCase();
  if(!handle||!p?.name||excluded.has(key)||permanent.has(key)||seen.has(key))return false;
  pool.push({name:String(p.name),handle,avatar:String(p.avatar||''),verified:!!p.verified});
  seen.add(key);return true;
 };
 // Legacy migration: import old generated commenters across post and profile threads.
 for(const lang of ['zh','en']){
  const sources=[state.drafts?.[lang],...Object.values(state.profilePosts?.[lang]||{}).flatMap(arr=>(arr||[]).map(p=>p.hwThread)),...Object.values(state.profileReposts?.[lang]||{}).flatMap(arr=>(arr||[]).map(p=>p.hwThread))];
  for(const doc of sources)for(const reply of doc?.replies||[])if(reply?.autoGenerated)add(reply);
 }
 return pool.filter(p=>!excluded.has(String(p.handle||'').toLowerCase()));
}
function hwChooseFixedRandomCommenter(){
 const pool=hwFixedRandomPool();
 if(!pool.length){
  // A brand-new installation without old identities seeds one reusable account.
  const first=randomWesternPerson();
  pool.push({name:first.name,handle:first.handle,avatar:first.avatar||'',verified:!!first.verified});
 }
 return shufflePick(pool);
}
function findExistingGeneratedAccount(){
 return hwFixedRandomPool().map(p=>({...p,used:(d().replies||[]).filter(r=>String(r.handle||'').toLowerCase()===p.handle.toLowerCase()).length}));
}
// A stored library image is permanently reserved for the first generated account that receives it.
function canonicalHandle(handle){return String(handle||'').replace(/^@/,'').trim().toLowerCase()}
function assignedOwner(asset){
 const claims=state.avatarClaims||{};const same=(state.avatarLibrary||[]).filter(x=>x.src===asset.src);
 for(const row of same){const who=canonicalHandle(claims[row.id]);if(who)return who}
 return '';
}
function assignLibraryAvatar(asset,handle){
 if(!asset)return false;const owner=assignedOwner(asset),who=canonicalHandle(handle);
 if(owner&&owner!==who)return false;
 if(!state.avatarClaims||typeof state.avatarClaims!=='object')state.avatarClaims={};
 for(const row of (state.avatarLibrary||[]).filter(x=>x.src===asset.src))state.avatarClaims[row.id]=who;
 return true;
}
function randomAvailableAvatar(handle){
 const pool=(state.avatarLibrary||[]).filter(a=>!assignedOwner(a));
 if(!pool.length)return '';
 const pick=shufflePick(pool);
 return assignLibraryAvatar(pick,handle)?pick.src:'';
}
function allAccountOccurrences(handle){
 const who=canonicalHandle(handle),out=[];
 // One user identity can appear in ordinary replies, formerly generated replies,
 // quote posts, the main post, and the saved people library. Release updates all.
 for(const lang of ['zh','en']){
  const draft=state.drafts[lang];
  for(const row of [draft.post,...(draft.replies||[]),...(draft.quotes||[])])
   if(row&&canonicalHandle(row.handle)===who)out.push(row);
 }
 for(const person of state.people||[])if(canonicalHandle(person.handle)===who)out.push(person);
 return out;
}
function resolveAccountAvatar(handle){const items=allAccountOccurrences(handle);return items.length?items[0].avatar||'':''}
function clearImageClaim(src,owner){
 const who=canonicalHandle(owner);
 for(const asset of state.avatarLibrary||[])if(asset.src===src&&canonicalHandle(state.avatarClaims?.[asset.id])===who)delete state.avatarClaims[asset.id];
}
function releaseAvatarAsset(id){
 const asset=(state.avatarLibrary||[]).find(a=>a.id===id);if(!asset)return;
 const who=assignedOwner(asset);if(!who)return;
 // Release all duplicate upload records with the same image and reset all occurrences.
 for(const row of allAccountOccurrences(who))row.avatar='';
 for(const row of state.randomCommenterPool||[])if(canonicalHandle(row.handle)===who)row.avatar='';
 if(editing&&canonicalHandle($('replyHandle').value)===who)replyAvatar='';
 clearImageClaim(asset.src,who);
 if(avatarEditingHandle===who&&$('randomAvatarModal')&&!$('randomAvatarModal').hidden)renderRandomAvatarPicker();
 renderAssetLibraries();persist();render();toast(T('avatarReleased'));
}
function updateTemporaryAccountAvatar(handle,src){
 const who=canonicalHandle(handle),old=resolveAccountAvatar(who),asset=(state.avatarLibrary||[]).find(a=>a.src===src);
 if(asset&&!assignLibraryAvatar(asset,who)){toast(T('randomAvatarConflict'));return false}
 for(const row of allAccountOccurrences(who))row.avatar=src;
 for(const row of state.randomCommenterPool||[])if(canonicalHandle(row.handle)===who)row.avatar=src;
 if(editing&&canonicalHandle($('replyHandle').value)===who)replyAvatar=src;
 // A replaced/reset library image is no longer kept hostage by its former owner.
 if(old&&old!==src)clearImageClaim(old,who);
 renderAssetLibraries();persist();render();return true;
}
function reconcileAvatarClaims(){
 if(!state.avatarClaims||typeof state.avatarClaims!=='object'||Array.isArray(state.avatarClaims))state.avatarClaims={};
 const imageToOwner=new Map();
 for(const asset of state.avatarLibrary||[]){const owner=canonicalHandle(state.avatarClaims[asset.id]);if(owner&&!imageToOwner.has(asset.src))imageToOwner.set(asset.src,owner)}
 const canonicalAvatars=new Map();
 for(const lang of ['zh','en'])for(const r of [...(state.drafts[lang].replies||[]),...(state.drafts[lang].quotes||[])]){
  if(!r.handle||(r.autoGenerated!==true&&!r.id?.startsWith('q')))continue;
  const who=canonicalHandle(r.handle);
  if(canonicalAvatars.has(who)){r.avatar=canonicalAvatars.get(who);continue}
  const asset=(state.avatarLibrary||[]).find(a=>a.src===r.avatar);
  if(asset){const owner=imageToOwner.get(asset.src);
    if(owner&&owner!==who){r.avatar=randomAvatarInitials(r.name||r.handle,r.handle)}
    else{imageToOwner.set(asset.src,who);assignLibraryAvatar(asset,who)}
  }
  canonicalAvatars.set(who,r.avatar||'');
 }
 // If a previous file contains duplicate rows with the same image, all identical uploads share one owner.
 for(const asset of state.avatarLibrary||[])if(imageToOwner.has(asset.src))state.avatarClaims[asset.id]=imageToOwner.get(asset.src);
}
function makeTemporaryCommenter(){
 // All subsequent random comments reuse a fixed existing identity.
 return {...hwChooseFixedRandomCommenter()};
}
function chooseLibraryComment(theme){const eligible=(state.commentLibrary||[]).filter(x=>x.topic==='all'||x.topic===theme);return eligible.length?shufflePick(eligible).text:null}
function themedReaction(kind,lang){const arr=CELEBRITY_RESPONSE_BANK[kind]?.[lang];return arr&&arr.length?shufflePick(arr):null}
function maybeChoCommenter(parent,kind){
 if(kind==='cedric'&&Math.random()<.15){const saved=personByHandle('chochang');return {name:saved?.name||'秋·张',handle:saved?.handle||'chochang',avatar:saved?.avatar||avatarBackground('秋·张',true),verified:!!saved?.verified}}
 return null;
}
function randomCommentMedia(){const lib=state.mediaLibrary||[];const chance=Number(state.mediaChance??.30);return lib.length&&Math.random()<chance?shufflePick(lib).src:''}
function randomCommentAvatar(profile){return profile.avatar||''}

// V14 additive-only language archive: existing V13 corpora remain intact.
EXTRA_COMMENT_ARCHIVE["zh"]["all"].push(...["原来你也在这儿冲浪啊", "怎么连这条也能吵起来", "别吵，我还没看完第一楼", "谁的南瓜汁倒在键盘上了", "今天的互联网需要喝点水", "这个评论区在上演连续剧", "路过的，为什么都在大喊", "我只是想找个课表怎么变成这样", "没人想看我猫头鹰昨天送错信吗", "全世界都睡了只有我在刷新", "还没睡的扣个 1", "这个 app 比作业还会拖时间", "没有一条通知是关于我的作业", "别问，问就是 not my circus", "学姐你电脑还能撑住吗", "我一个路人都快记住你们姓名了", "斯莱特林请保持你们的冷静人设", "Gryffindor you cannot be serious", "我不是来劝架的，我来送瓜子", "谁替我把变形术论文写一下", "莫名其妙刷到但莫名其妙看完", "all this for WHAT 😭", "原博先别删，我还没来得及截图", "这么大热度不借楼寻人可惜了", "这不是推特，这是移动礼堂", "晚安互联网，五分钟后再见", "突然想到明天有魔药课，已崩溃", "发帖不发上下文是某种新型诅咒吗", "对不起打断一下，有人见过我的猫吗", "网友里一半是同学一半是八卦记者", "vibe check：大家都不太正常"]);
EXTRA_COMMENT_ARCHIVE["zh"]["romance"].push(...["我来晚了？这是什么新型官宣方式", "不是我嗑，是他自己要这么说", "凌晨的表白墙都没这么会藏", "@hogwartswall 请不要装作没看见", "他俩到底是恋爱还是研究小组", "如果这都不算 soft launch", "女孩的意思是去图书馆，不是去领证", "bro fell first and fell harder", "被问喜欢什么茶就脸红的能不能坐下", "我能不能申请只看甜的支线", "暂且祝福，保留吃瓜权利", "一段感情靠旁观者做阅读理解真的合理吗"]);
EXTRA_COMMENT_ARCHIVE["zh"]["quidditch"].push(...["斯莱特林的战术板又变成评论区了", "格兰芬多请把球棒放下再发言", "我赌一颗巧克力蛙这球会被拦住", "这届守门员的嘴比手还稳", "魁地奇裁判快来吹一下评论区", "训练时间被限制了，吵架时间倒是无限", "有没有人整理下赛季积分", "你们输一球能吵三天吗", "这回合给鹰院加两分纯粹因为太好笑", "@slytherinteam 发表赛后意见了吗", "哪个找球手又把恋爱当飞贼", "there is NO way that counted as a foul"]);
EXTRA_COMMENT_ARCHIVE["zh"]["houses"].push(...["斯莱特林发言自带赢学分滤镜", "格兰芬多首先想到的是吵架吗", "拉文克劳已经开始引用参考文献了", "赫奇帕奇的情绪稳定是我的精神食粮", "哪个学院能不能派个成熟代表来", "蛇院：早有预谋 狮院：我不同意", "鹰院：证据不足 獾院：先吃饭", "四院统一意见：不可能有统一意见", "我们寝室已经把评论区读给室友听了", "@gryffindorgrapevine 这不比训练好看", "我不带学院偏见，我只带了两斤", "the house rivalry is doing too much"]);
EXTRA_COMMENT_ARCHIVE["zh"]["confession"].push(...["借热评表白我隔壁桌的学长", "今天被帮忙捡书的同学救赎了呜呜", "有人知道在三楼楼梯拐角唱歌的是谁吗", "如果你也看到这条请还我蓝围巾", "那个每天给我留位置的人我想认识你", "我喜欢的人点赞了这条，救命", "匿名问下有谁认识那个红发击球手", "被拒了没关系，至少不会再写小作文", "连表白墙都开始追问后续了吗", "这层评论是不是变相同学录", "求隔壁学院金色头发同学联系方式", "@hogwartswall 我求你先审稿"]);
EXTRA_COMMENT_ARCHIVE["zh"]["daily"].push(...["食堂今天的布丁究竟是谁抢光了", "我给猫头鹰写了三封信都寄错地方", "霍格莫德回来鞋里都是水", "有人愿意用魔药学笔记换一杯热可可吗", "宿舍的窗又被风吹开了 谁修", "礼堂右边长桌有人在吵寝室排班", "我不想写论文，只想围观", "今天的热可可像掺了冰块，sad", "学校楼梯能不能提前告诉我去哪层", "谁把我的围巾挂在盔甲上了", "我需要一个会自己完成作业的羽毛笔", "大晚上还被级长提醒熄灯真的是"]);
EXTRA_COMMENT_ARCHIVE["en"]["all"].push(...["who let the entire castle on this app", "i opened this for five seconds help", "me and my two brain cells are invested", "this is the most unnecessary lore and i love it", "wait till the group chat sees this", "none of you are serious human beings", "why are all my mutuals in the same argument", "imagine explaining this to a professor", "every notification is somehow worse", "respectfully can we have a crumb of context", "I DID NOT CONSENT TO THIS PLOT TWIST", "someone get the popcorn i am sat", "posting through it is a lifestyle", "the internet is a school hallway with wifi", "the way we all collectively lost our minds", "need an emotional support butterbeer", "my owl would NEVER deliver this", "who is running the school fan account", "this is not a drill except it absolutely is", "no one is beating the chronically online allegations", "goodnight to everyone except the reply guys", "the replies are writing an entire screenplay", "me lurking like a very concerned ghost", "I cannot believe this costs zero galleons", "i need to touch grass after this thread", "the plot is plotting a little too hard", "why is the school gossip account verified", "unfollow? no this is premium entertainment", "im about to miss breakfast because of this", "this deserves an academic footnote"]);
EXTRA_COMMENT_ARCHIVE["en"]["romance"].push(...["not me third wheeling a public post", "the soft launch has a body count (metaphorically)", "someone please tell them to communicate", "this slow burn needs a calendar", "he is down horrendous and i respect the hustle", "she said library and he heard honeymoon", "yall are writing wedding vows in the replies", "it is giving accidentally in love", "im here for the subplot not the homework", "NOT the tea question making everyone lose it", "love is blind and apparently also bad at texting", "please do not make me ship classmates again"]);
EXTRA_COMMENT_ARCHIVE["en"]["quidditch"].push(...["quidditch twitter is in absolute shambles", "the goalkeeper did not deserve that shot", "somebody hide the bludgers from the replies", "winning the argument is not winning the cup", "this feels like pre-match propaganda", "the score is less dramatic than this thread", "@slytherinteam where is the statement", "can we get a replay before the accusations", "someone explain the offside rule again wait", "no way that broom move was legal", "the keeper is fighting for their LIFE", "our team group chat just combusted"]);
EXTRA_COMMENT_ARCHIVE["en"]["houses"].push(...["ravenclaw brought receipts again", "gryffindor is allergic to chill", "slytherin wants a press conference so bad", "hufflepuff being nice is the plot twist", "house points for being dramatic? anyone", "the inter-house beef needs a spreadsheet", "four houses one shared brain cell", "the sorting hat did not foresee this", "@gryffindorgrapevine please log off", "everyone arguing but hufflepuff brought snacks", "this is not a debate club babes", "the house cup lives rent free in your minds"]);
EXTRA_COMMENT_ARCHIVE["en"]["confession"].push(...["borrowing this top comment to say hi to my crush", "to the person who held the library door: ily", "if you found a green scarf it is mine and i miss it", "anon confession: i keep going to the same table for a reason", "someone tell the boy in the blue sweater he is cute", "the confession wall must be exhausted", "i liked a post and now my crush knows my username", "not everyone in the replies shooting their shot", "i have lost the plot and also my heart", "why is this the most romantic comment section", "good morning to the person i keep seeing on the stairs", "@hogwartswall i have a totally unrelated confession"]);
EXTRA_COMMENT_ARCHIVE["en"]["daily"].push(...["who ate the last pudding at dinner", "my owl keeps stealing shiny things", "hogsmeade weather is PERSONAL today", "three essays due and i am here instead", "the stairs moved while i was carrying soup", "who borrowed my copy of magical history", "cold pumpkin juice is a crime actually", "anyone willing to trade notes for snacks", "the common room fireplace went out AGAIN", "no thoughts just hot chocolate and rain", "i simply cannot do another early class", "if my quill had feelings it would quit"]);
EXTRA_QUOTE_ARCHIVE["zh"]["all"].push(...["转发一下不是因为我懂了，是因为我更糊涂了", "学校广播都不一定有这条热闹", "本人转发以防明天上课错过后续", "这条帖下面已经产生了三个小型社团", "@hogwartswall 先别急着搬运等当事人说话", "这真的不是魁地奇决赛转播吗", "对不起但这个评论区很适合当论文案例", "这就是我为什么每天不想写作业", "我愿称之为年度最没用但最好看的瓜", "转发给寝室一人省得解释三遍"]);
EXTRA_QUOTE_ARCHIVE["zh"]["houses"].push(...["斯莱特林与格兰芬多又在零成本决赛", "这个学院杯夺冠宣言得保留证据"]);
EXTRA_QUOTE_ARCHIVE["zh"]["daily"].push(...["转给那个昨天把我的南瓜汁打翻的人", "别看了，该睡了（我先转发一下）"]);
EXTRA_QUOTE_ARCHIVE["en"]["all"].push(...["retweeting for archival purposes only", "the group chat deserves to suffer with me", "nobody explained anything but here we are", "this is what school internet was made for", "save this for the inevitable follow-up", "the replies have officially become the main event", "I do not know these people and I am INVESTED", "sending this to my owl as a warning", "an entire castle subtweeting one post is crazy", "proof that the comment section has its own lore"]);
EXTRA_QUOTE_ARCHIVE["en"]["houses"].push(...["the house war has escaped containment", "quidditch players need media training"]);
EXTRA_QUOTE_ARCHIVE["en"]["daily"].push(...["my homework did not make this cut", "turning off notifications after this (lying)"]);


// V16 — strictly additive vocabulary; never replaces earlier built-in or user-created material.
EXTRA_COMMENT_ARCHIVE["zh"]["all"].push(...["这条没什么营养但看得我很快乐", "评论区有人在认真写论文吗我先给个赞", "别人在上课，我在替陌生人担心社交生活", "is this the group chat leak of the century", "我只想看一眼结果一小时没走出去", "有人在吗救命我笑到打嗝", "(￣▽￣)ノ我只是路过", "一觉醒来全校又多了一个都市传说", "请问这是哪个学年的大型连续剧", "该说不说，管理员明天要加班了", "评论前先确认一下这不是考试题吧", "不是你们怎么连标点符号都能吵起来", "I was here. 没别的意思就是占个楼", "本来只是出来找个手机充电的地方", "三分钟前我不认识你们，现在我有点担心你们", "加个书签明天给室友看", "已读，已笑，已转给隔壁寝室", "评论区像一群猫闯进会议室了", "我今天的心情只有一个：？", "👁️👄👁️ 不评价"]);
EXTRA_COMMENT_ARCHIVE["zh"]["romance"].push(...["借热评问一句，黑魔法防御术那位卷发学长单身吗", "I fear I have a crush on someone who has no clue", "你俩到底是普通朋友还是校园爱情悬疑片", "表白墙都没这个账号敢暗示", "不敢表白的我选择点个赞然后迅速退出", "都别说话了这俩人好像快开窍了", "在公共休息室假装路过十七次的那位，看到请私信", "喜欢一个不怎么回信的人是不是已经被判出局了", "bro your crush is literally replying to you", "我替同桌问：可以把误会讲清楚再毕业吗"]);
EXTRA_COMMENT_ARCHIVE["zh"]["quidditch"].push(...["这场比赛的 MVP 是看台的嗓子", "如果没有学院杯，至少我们还有嘴硬杯", "裁判吹哨那一刻我听见七种不同的借口", "our keeper deserves a nap and a medal", "某队赛前发言堪比先把胜利演完", "@slytherinteam 我只想问训练表是谁写的", "扫帚飞得再快也追不上评论区吵架速度", "看完比赛手抖得连南瓜汁都端不稳", "学院杯抽象艺术大赏又来了", "请给一直在喊战术的队长配个扩音咒"]);
EXTRA_COMMENT_ARCHIVE["zh"]["houses"].push(...["本人蛇院但不代表我认同我们院每条阴阳怪气", "狮院的勇敢有时也包含勇敢丢脸", "鹰院有些人连“笑死”都要加脚注", "獾院不是没脾气只是有甜点", "four houses one functioning brain cell", "你们能不能不要在每条动态下面开学院代表大会", "公共休息室的门都比你们会守秘密", "不管站哪边这次都想看后续", "老师：团结；学生：网上重开学院杯", "格兰芬多与斯莱特林互怼是免费公共服务吗"]);
EXTRA_COMMENT_ARCHIVE["zh"]["confession"].push(...["表白墙：谁把匿名信又写在食堂餐巾上了", "那个在图书馆帮我捡书的人，谢谢，是真的有点心动", "借个流量表白一下戴蓝色围巾的学姐", "投稿：有谁认识总坐在窗边看星星的人", "我替朋友问问被拒绝后还能一起吃早饭吗", "如果这条有一万赞我就去约他去霍格莫德（不敢）", "匿名告白但所有室友都已经知道我是谁", "有没有一种魔咒能让我发送消息前不反复删改", "wall admin please stop exposing my situationship", "表白墙也是一种心理咨询机构吧"]);
EXTRA_COMMENT_ARCHIVE["zh"]["daily"].push(...["今天礼堂的布丁为什么比昨天少一半", "作业交了吗？没有。又看了三十分钟八卦", "我又在移动楼梯上迟到了，正常吗", "谁能给图书馆外那个老是打喷嚏的画像送手帕", "凌晨一点还在写论文的人集合", "食堂土豆泥今天状态比我好", "finding my lost scarf is my actual side quest", "霍格莫德回来才发现钱包里只剩收据", "求助：猫头鹰又把信送去了隔壁寝室", "教授说适当休息，我选择适当刷评论"]);
EXTRA_QUOTE_ARCHIVE["zh"]["all"].push(...["转给还在装作没看见的室友", "本日互联网珍贵抽象样本，谨慎保存", "我不认识当事人但我已经开始操心", "别问为什么转，问就是给明天的自己存证", "这种故事就该有个前情提要置顶", "发到寝室群让大家一起迷惑", "校刊如果缺稿可以直接截这条", "这是校园生活不是校园悬疑剧吧", "当代巫师最危险的魔法是转发按钮", "深夜刷到这条的人自动获得一天八卦权"]);
EXTRA_QUOTE_ARCHIVE["zh"]["romance"].push(...["转发抽一位勇士替我问问到底是谁喜欢谁", "学不会守护神咒但学会了替别人心动", "这个眼神交流值得写进预言课反例", "恋爱问题别问我，我只负责转发", "是谁的暗恋已经被全校推送了", "slow burn 能不能别烧到毕业"]);
EXTRA_QUOTE_ARCHIVE["zh"]["quidditch"].push(...["学院杯赛后请把这条放在战术复盘第一页", "今天的战术是让对手先笑到没力气吗", "建议战队管理员先把手机交给级长", "比赛还没结束，公关部先挂了", "是鬼飞球不是互联网炮弹，冷静一点", "转发留档，下次比赛见"]);
EXTRA_QUOTE_ARCHIVE["zh"]["houses"].push(...["四院团结一分钟挑战：失败", "蛇院又在表演赢在评论区", "狮院看到这条已经准备写反驳论文了", "鹰院正在核查有没有原始证据", "獾院表示甜点只有六份先到先得", "你们用同一款手机却能吵出四种观点"]);
EXTRA_QUOTE_ARCHIVE["zh"]["confession"].push(...["表白墙投稿：请把这句话还给那个人", "帮朋友转发，朋友真的不是我", "有人要约去霍格莫德请先报姓名", "给今天不敢说出口的人一点勇气", "匿名投稿但这件围巾实在太显眼", "千万别@当事人，真的不要"]);
EXTRA_QUOTE_ARCHIVE["zh"]["daily"].push(...["今日愿望：明天不上早课", "一条动态证明这学校没人能准时睡觉", "转给每个在楼梯上迷路的学生", "我们的校服能不能自己洗自己", "早餐南瓜汁不够喝也值得上热搜", "放下手机去写作业（这句话是转发的）"]);
EXTRA_COMMENT_ARCHIVE["en"]["all"].push(...["this thread is my unpaid internship", "i checked one notification and now i know everyone’s business", "not a single normal thought in this comment section", "i love being a background character in other people’s drama", "the silence after that reply is LOUD", "please somebody explain it like i’m five", "some of you are typing like your prefect is watching", "the way i immediately sent this to my roommate", "what if we all just logged off (not me though)", "why does this feel like a school assembly gone wrong", "new lore dropped while i was making tea", "i have questions. none of them are academically useful", "i’m here for the nonsense and the plot twists", "this is my emotional support comment section", "please let this be the only chaos before breakfast", "respectfully, who gave you a phone", "i was never here 👀", "LMAOOO the timing is criminal", "i feel like i missed episode four", "(╥﹏╥) relatable unfortunately"]);
EXTRA_COMMENT_ARCHIVE["en"]["romance"].push(...["not the slow burn lasting longer than my entire academic career", "being in love with an oblivious Quidditch player is a full-time job", "someone please tell them flirting is allowed outside the library", "i need the other person’s POV immediately", "they looked at each other for TWO seconds and i am invested", "the confession wall is typing…", "your crush liked this post. do something", "sobbing in the corner of the common room", "the situationship has entered its dissertation era", "a soft launch in the Great Hall is WILD"]);
EXTRA_COMMENT_ARCHIVE["en"]["quidditch"].push(...["Slytherin PR is writing their statement as we speak", "this match had five plot twists and zero chill", "keeper appreciation post when", "my broom and my dignity both need repairs", "the crowd was louder than the actual commentary", "not the House Cup turning into a group therapy session", "can we get a replay before everyone yells", "this was a sports event until the comments arrived", "@slytherinteam did the group chat approve this", "where is the captain when the discourse starts"]);
EXTRA_COMMENT_ARCHIVE["en"]["houses"].push(...["Gryffindor has entered the replies with zero context and maximum volume", "Ravenclaw is fact-checking a joke. again.", "Hufflepuff is the only house with snacks and common sense", "Slytherin said “no offense” and proceeded to offend everyone", "house rivalry but make it a comment-section sport", "how do you people turn weather into a house war", "someone call a prefect before the caps lock starts", "the Sorting Hat should moderate this account", "all four houses shared one brain cell and it left early", "the common room group chat owes us answers"]);
EXTRA_COMMENT_ARCHIVE["en"]["confession"].push(...["anonymous confession: i like the person who keeps borrowing my quill", "please stop posting crush hints during breakfast i cannot focus", "confession wall admin is the true campus celebrity", "if this gets enough likes i’ll ask them out (lying)", "my roommate knows who this is and refuses to tell me", "a crush is just a side quest with terrible odds", "you can’t post “someone knows” and vanish", "i’m pretty sure i’m the person in this confession???", "the Great Hall is not a dating app, apparently", "dear person with the green scarf: hi. that’s the post."]);
EXTRA_COMMENT_ARCHIVE["en"]["daily"].push(...["today my owl delivered three letters and none were mine", "the staircase moved again and so did my motivation", "i survived double potions. barely.", "who stole the good jam from breakfast", "the library chair knows my secrets at this point", "can homework be considered a hostile environment", "Hogsmeade receipts are my financial villain origin story", "i needed a nap not another plot twist", "someone tell the ghosts the corridor is not a concert hall", "my academic comeback has been postponed"]);
EXTRA_QUOTE_ARCHIVE["en"]["all"].push(...["archiving this for future embarrassment", "the group chat is about to be unbearable", "i have absolutely no context and all the opinions", "quoting this before someone deletes it", "campus lore historians please take notes", "this is the kind of unnecessary drama i support", "not even the portraits can keep up", "someone put this in the yearbook", "the comments are doing more than the original post", "this is why we can’t have peaceful mornings"]);
EXTRA_QUOTE_ARCHIVE["en"]["romance"].push(...["romantic progress report: still gathering evidence", "the confession wall is about to have a field day", "i support all of you except the ones refusing to communicate", "you cannot slow-burn your way through seven school years", "my heart says yes my brain says ask them directly", "posting this for my fellow clueless crushes"]);
EXTRA_QUOTE_ARCHIVE["en"]["quidditch"].push(...["Quidditch PR team has left the chat", "the captain needs to log off and hydrate", "preserving these pre-match predictions for the record", "a keeper deserves hazard pay after this", "the House Cup is now a personality test", "this is not a victory speech, it is foreshadowing"]);
EXTRA_QUOTE_ARCHIVE["en"]["houses"].push(...["the houses are arguing in four different fonts", "Ravenclaw citations pending", "Slytherin said this with a straight face?", "Gryffindor’s reply is probably already in all caps", "Hufflepuff brought snacks and chose peace", "this rivalry has more seasons than any TV show"]);
EXTRA_QUOTE_ARCHIVE["en"]["confession"].push(...["quoting for the person too shy to send the letter", "anonymous, except half the dorm already knows", "the confession wall deserves a salary", "please tag the person in the blue scarf (respectfully)", "your crush is probably reading this right now", "we are not beating the hopeless romantic allegations"]);
EXTRA_QUOTE_ARCHIVE["en"]["daily"].push(...["the stairs moved but my deadlines did not", "sending this instead of doing my homework", "breakfast gossip is the only morning motivation", "my owl is late again, on brand", "somebody please return my borrowed quill", "tomorrow i will log off earlier (false)"]);

// Additional editable random-comment materials (append only; keep existing corpus intact).
EXTRA_COMMENT_ARCHIVE["zh"]["all"].push(...["等一下这个评论区怎么还分支剧情","原帖三句话评论区写了一本小说","谁帮我捋一下时间线","说真的我们是不是漏了什么信息","我先不站队，等当事人说话","这层回复比上课点名还紧张","看到这里我默默放下了南瓜汁","不是，楼上你怎么知道的","我来晚了，谁给我划重点","先存个档，等晚点再回来","哈哈哈哈哈我室友问我笑什么","这个问号非常有灵魂","有的人是来看帖的有的人是来续写的","请给不在现场的人一点上下文","我有一种下一秒要反转的预感","大家都先别传未经证实的消息","我本来想认真回答的，结果笑了","现在退出评论区还来得及吗"]);
EXTRA_COMMENT_ARCHIVE["zh"]["romance"].push(...["人家可能只是普通朋友，别乱配对呀","我先不嗑，等本人开口","这个回复怎么有点欲盖弥彰","他们对视那一下谁看到了","先确认双方都愿意再起哄吧","旁观者比当事人还着急","这糖是自己来的，不是我硬嗑的"]);
EXTRA_COMMENT_ARCHIVE["zh"]["quidditch"].push(...["这个走位我愿称之为教科书级","我还没看懂犯规判罚，谁解释一下","守门员今天真的值得掌声","赛后复盘能不能别变成互怼","说到训练我突然想起作业没写","别吵了，下一场球场上见"]);
EXTRA_COMMENT_ARCHIVE["zh"]["houses"].push(...["鹰院能不能先不要做数据分析","蛇院和狮院又开始隔空喊话了","其实四个学院都有好人啊","学院分数不是万能的，别上头","獾院今日份围观席已就位","谁来主持一场跨学院和平讨论"]);
EXTRA_COMMENT_ARCHIVE["zh"]["confession"].push(...["匿名也请尊重一下被提到的人","如果是我我会想先私下问问","这是什么礼堂大型猜谜活动","表白墙管理员今天辛苦了","我怀疑我知道是谁但我不说","这次可以有个完整后续吗"]);
EXTRA_COMMENT_ARCHIVE["zh"]["daily"].push(...["有人知道今天晚餐有没有布丁吗","我的羽毛笔又不见了","图书馆的靠窗位置永远抢不到","周末只想去霍格莫德喝杯热饮","有人想组队复习魔法史吗","我和移动楼梯今天又吵了一架"]);


// V40 cloud/comment editor corpus extension; additive only.
EXTRA_COMMENT_ARCHIVE["zh"]["all"].push(...["这条底下怎么像开了一场辩论赛","我支持有理有据的发言","请问哪里可以补前情","我在寝室笑得床都在抖","等一下这逻辑我得再看一遍","把这条转给室友了，室友比我还激动","热评第一还会有反转吗","我承认我刚才误会了","这个角度是我没想过的","今天评论区的情绪好丰富","这句话我可以理解但不完全同意","发出来之前真的没人劝你吗","在线等一个解释","感觉我漏看了一段剧情","看了三遍才懂这层在说什么","你们真是一天都闲不下来","这条真的需要上下文","建议先喝点南瓜汁冷静一下","我只是路过，结果把整栋楼看完了","一觉醒来又多了这么多回复","这个转折比移动楼梯还突然","先别扣帽子，说说事情本身","别吵，我在认真记笔记","好家伙楼中楼还有楼中楼","这事得慢慢说，不能只看截图"]);
EXTRA_COMMENT_ARCHIVE["zh"]["romance"].push(...["你们要不要试着好好沟通一下","别替人家宣布恋情呀","他回这条的速度是不是太快了","为什么我比当事人还紧张","这么明显的试探真的看不出来吗","这层是不是偷偷在传情","祝福归祝福，也得尊重隐私","恋爱话题怎么又和魁地奇扯上了","有人在嘴硬，有人在认真","我已经开始替他们脸红了"]);
EXTRA_COMMENT_ARCHIVE["zh"]["quidditch"].push(...["我想看完整比赛回放","这个判罚我觉得还有讨论空间","击球手的表现被大家忽略了","赛前别太早立旗啊","赢了也别嘲讽对面吧","这场比赛让我的心脏承受太多","队长看到这条估计要加练","原来你们训练结束还有力气吵","真的没人夸一下找球手吗","下一场我一定提前占座"]);
EXTRA_COMMENT_ARCHIVE["zh"]["houses"].push(...["别拿一个人的行为代表整个学院","拉文克劳也不是每句话都要引用资料","蛇院的冷静人设又去哪了","格兰芬多能不能先看完原帖","赫奇帕奇带着零食来围观了","这事和学院有什么必然关系吗","分院帽看了都要摇头","第一次看到四院在同一条下面","今天竟然有跨院共识了","学院梗可以玩但别当真"]);
EXTRA_COMMENT_ARCHIVE["zh"]["confession"].push(...["这条到底是不是匿名投稿","希望被提到的人不要觉得困扰","这比表白墙投稿还曲折","是谁先把消息传出来的","这次能不能好好保护当事人","我的建议是私下说比公开猜好","先别替别人猜名字","楼主至少要给个后续吧","这段话有点像情书开头","怎么大家都成侦探了"]);
EXTRA_COMMENT_ARCHIVE["zh"]["daily"].push(...["今天图书馆到底开到几点","移动楼梯是不是又换方向了","寝室里有人在熬夜赶论文吗","又是谁拿走了公共休息室的毯子","我就想安静吃顿早饭","谁来救救我的魔药课笔记","霍格莫德有没有推荐的甜点","有人跟我换一下明天的值日吗","今天的猫头鹰又迟到了","谁把课表写在了我门上"]);
function appendRandomComments(count=1){
 const seen=new Set(),theme=classifySocialTheme();
 for(let i=0;i<count;i++){
  const info=chooseReactiveParent(),parent=info?.parent||null,kind=info?.kind||'';
  const profile=maybeChoCommenter(parent,kind)||makeTemporaryCommenter();
  const metrics=randomMetricPack('reply');let comment='',tries=0;
  if(kind==='hot-confession')comment=hotConfession(state.lang,parent);
  else if(kind&&Math.random()<.82)comment=themedReaction(kind,state.lang)||'';
  if(!comment&&state.commentLibrary?.length&&Math.random()<.38)comment=chooseLibraryComment(theme)||'';
  if(!comment&&Math.random()<.69)comment=shufflePick(EXTRA_COMMENT_ARCHIVE[state.lang][theme]||EXTRA_COMMENT_ARCHIVE[state.lang].all);
  if(!comment)comment=commentForTheme(theme);
  while(seen.has(comment)&&tries++<9)comment=shufflePick(EXTRA_COMMENT_ARCHIVE[state.lang][theme]||EXTRA_COMMENT_ARCHIVE[state.lang].all);seen.add(comment);
  if(parent&&kind!== 'cedric'&&Math.random()<.25)comment=maybeMentionTarget(comment,parent);
  const src=randomCommentMedia();
  d().replies.push({id:'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,9),name:profile.name,handle:profile.handle,avatar:profile.avatar?profile.avatar:randomCommentAvatar(profile),verified:!!profile.verified,text:comment,time:v17TimeForParent(parent),...metrics,media:src,replyTo:parent?parent.handle:'',parentId:parent?parent.id:'',autoGenerated:true});
 }
 changed();renderAssetLibraries();toast(count+' '+T('randomCommentsDone'));
}
const COMMUNITY_LABEL_UPGRADES=[
 ['slytherinteam','Slytherin Quidditch Team','斯莱特林魁地奇队'],
 ['greenroom','Slytherin Common Room','斯莱特林公共休息室'],
 ['hogwartswall','Hogwarts Confession Wall','霍格沃茨表白墙'],
 ['gryffindorroom','Gryffindor common room news','格兰芬多公共休息室吃瓜组'],
 ['ravenclawreceipts','Ravenclaw receipts office','拉文克劳资料组'],
 ['badgerbites','Hufflepuff snack committee','赫奇帕奇夜宵会'],
 ['greathallwitness','Great Hall witness','礼堂一线目击号'],
 ['hogsmeadeweather','Hogsmeade weather updates','霍格莫德天气播报']
];
function upgradeOfficialNames(){
 const items=[...(state.people||[]),...['zh','en'].flatMap(l=>[...(state.drafts?.[l]?.replies||[]),...(state.drafts?.[l]?.quotes||[])])];
 for(const item of items){const row=COMMUNITY_LABEL_UPGRADES.find(x=>x[0]===String(item.handle||'').toLowerCase()&&x[1]===item.name);if(row)item.name=row[2]}
}
function quoteList(){if(!Array.isArray(d().quotes))d().quotes=[];return d().quotes}
function addRandomQuotes(count=1){const theme=classifySocialTheme(),items=quoteList();for(let i=0;i<count&&items.length<40;i++){
 const prior=items.length&&Math.random()<.42?shufflePick(items):null;
 const profile=prior?{name:prior.name,handle:prior.handle,avatar:prior.avatar,verified:prior.verified}:makeTemporaryCommenter();
 items.push({id:'q'+Date.now().toString(36)+Math.random().toString(36).slice(2,9),name:profile.name,handle:profile.handle,avatar:profile.avatar||'',verified:!!profile.verified,time:v17TimeForParent(null),text:(Math.random()<.78?shufflePick(EXTRA_QUOTE_ARCHIVE[state.lang][theme]||EXTRA_QUOTE_ARCHIVE[state.lang].all):commentForTheme(theme,state.lang,true)),...v17MetricsPack()});
 }changed();toast(count+' '+T('quoteCreated'))}
function removeQuote(id){if(id===editingQuoteId){editingQuoteId='';quoteDraft=null}d().quotes=quoteList().filter(q=>q.id!==id);changed();toast(T('quoteDeleted'))}
function beginQuoteEdit(id){const quote=quoteList().find(q=>q.id===id);if(!quote)return;editingQuoteId=id;quoteDraft={...quote};openEditorPage('replies');$('quoteManager').innerHTML=quoteManagerHTML();$('quoteManager').scrollIntoView({behavior:'smooth',block:'nearest'});$('quoteManager').querySelector('textarea[data-quote-field="text"]')?.focus({preventScroll:true});renderPreviewOnly()}
function saveQuoteEdit(){if(!editingQuoteId||!quoteDraft)return;
 const p=quoteList().find(q=>q.id===editingQuoteId);if(!p)return;
 const name=String(quoteDraft.name||'').trim(),handle=String(quoteDraft.handle||'').replace(/^@/,'').replace(/[^a-zA-Z0-9_]/g,'').slice(0,50),txt=String(quoteDraft.text||'').trim();
 if(!name||!handle||!txt){toast(T('quoteInvalid'));return}
 Object.assign(p,{...quoteDraft,name,handle,text:txt,time:v17ClampNewTime(quoteDraft.time,null)});editingQuoteId='';quoteDraft=null;changed();toast(T('commentSaved'))}
function cancelQuoteEdit(){editingQuoteId='';quoteDraft=null;render()}
function quotePreview(q){return editingQuoteId===q.id&&quoteDraft?{...q,...quoteDraft}:q}
function quoteManagerHTML(){const rows=quoteList();return rows.length?rows.map(q=>{
 const editingNow=editingQuoteId===q.id&&quoteDraft;
 if(editingNow){const fields=[['name','昵称 / Name'],['handle','@账号 / Handle'],['time','时间 / Time'],['replies','💬'],['reposts','↻'],['likes','❤️'],['views','◉'],['bookmarks','🔖']];
 return `<div class="quote-manage-row is-editing"><strong>${esc(T('quoteEditing'))}</strong><div class="quote-inline-editor"><div class="edit-cols">${fields.map(([k,label])=>`<label>${label}<input data-quote-field="${k}" value="${esc(quoteDraft[k]||'')}"></label>`).join('')}</div><label>${esc(T('postContent'))}<textarea data-quote-field="text">${esc(quoteDraft.text||'')}</textarea></label><div class="reply-actions"><button type="button" class="smallbutton" data-v18-quote-random="all" data-id="${esc(q.id)}">🎲 ${state.lang==='zh'?'随机五项':'Randomize all'}</button><button type="button" class="smallbutton" data-v18-quote-random="time" data-id="${esc(q.id)}">🎲 ${state.lang==='zh'?'随机时间':'Random time'}</button><button type="button" class="smallbutton primary" data-quote-action="save">${esc(T('quoteSave'))}</button><button type="button" class="smallbutton" data-quote-action="cancel">${esc(T('quoteCancel'))}</button></div></div></div>`}
 return `<div class="quote-manage-row"><span>${esc(q.name)}: ${esc(q.text)}</span><div class="quote-row-actions"><button type="button" class="smallbutton" data-v18-quote-random="all" data-id="${esc(q.id)}">🎲</button><button type="button" class="smallbutton" data-quote-action="edit" data-id="${esc(q.id)}">${esc(T('quoteEdit'))}</button><button type="button" class="smallbutton danger" data-quote-action="delete" data-id="${esc(q.id)}">${esc(T('removeTrend'))}</button></div></div>`
 }).join(''):`<small class="muted-hint">${esc(T('noQuotes'))}</small>`}
function rollViews(type){let likes=type==='post'?numFromDisplay(d().post.likes):numFromDisplay($('replyLikes').value);const lower=Math.max(type==='post'?2200:80,Math.ceil(likes*2.4));const upper=Math.max(lower+300,type==='post'?2500000:430000);return compactViews(Math.round(Math.exp(Math.log(lower)+Math.random()*(Math.log(upper)-Math.log(lower)))))}
const avatarCache=new Map();
function avatarInitials(name){const words=String(name||'').trim().split(/\s+/).filter(Boolean);if(!words.length)return 'X';if(words.length>1)return (words[0][0]+words[words.length-1][0]).toUpperCase();return Array.from(words[0]).slice(0,2).join('').toUpperCase()}
function avatarBackground(name,force=false){const setting=safeAvatarPreset(state.avatarPreset),mode=force&&setting.mode==='system'?'gradient':setting.mode;if(mode==='system')return '';if(mode==='image')return setting.image||'';const k=JSON.stringify([name,mode,setting.color1,setting.color2,setting.text]);if(avatarCache.has(k))return avatarCache.get(k);let cv=document.createElement('canvas');cv.width=cv.height=180;let c=cv.getContext('2d');if(mode==='gradient'){const gr=c.createLinearGradient(0,0,180,180);gr.addColorStop(0,setting.color1);gr.addColorStop(1,setting.color2);c.fillStyle=gr}else c.fillStyle=setting.color1;c.fillRect(0,0,180,180);c.fillStyle=setting.text;c.textAlign='center';c.textBaseline='middle';const letters=avatarInitials(name);c.font=(letters.length>2?'700 56px':'700 72px')+' Arial,sans-serif';c.fillText(letters,90,94);let url=cv.toDataURL('image/png');avatarCache.set(k,url);return url}
function avatarSrc(p){if(typeof p==='string')return p;if(p?.avatar)return p.avatar;return avatarBackground(p?.name||p?.handle||'X')}
function randomAvatarInitials(first,last){return avatarBackground(first+' '+last,true)||makeRandomAvatarFallback(first+' '+last)}
function makeRandomAvatarFallback(name){const saved=state.avatarPreset;state.avatarPreset={...defaultAvatarPreset(),mode:'gradient'};const url=avatarBackground(name);state.avatarPreset=saved;return url}
const FUNNY_WESTERN=[['professional yapper','yap_department'],['sleep deprived','caffeineandchaos'],['local menace','yourlocalmenace'],['a suspicious pigeon','pigeonwithwifi'],['certified overthinker','overthinkerclub'],['just here for the lore','hereforthelore'],['probably a raccoon','probablyraccoon'],['mildly concerned','mildlyconcerned'],['tea enthusiast','spillthetea'],['no thoughts just vibes','nothoughtsjustvibes'],['the plot thickens','plottwister'],['not a prefect','notaprefect'],['broomstick enjoyer','broomstickfan'],['full-time lurker','lurkeronline'],['chronically online','chronicallyhere'],['emotionally offline','offlineemotionally'],['side quest NPC','sidequestnpc'],['unpaid intern','unpaidintern'],['frog on the internet','frogwithwifi'],['your mutual’s mutual','mutualsmutual'],['probably not ben','probablynotben'],['the last braincell','lastbraincell'],['ravenclaw dropout','ravenclawmaybe'],['dramatic toast','dramatictoast'],['the friend with receipts','friendwithreceipts'],['hallway witness','sawitintheroom'],['common room menace','commonroommenace'],['shipper on duty','shipperonduty']];
const RANDOM_COMMUNITY_ACCOUNTS=[['斯莱特林魁地奇队','slytherinteam'],['霍格沃茨表白墙','hogwartswall'],['格兰芬多公共休息室吃瓜组','gryffindorgrapevine'],['拉文克劳资料组','ravenclawreceipts'],['赫奇帕奇夜宵会','badgerbites'],['礼堂一线目击号','greathallwitness'],['校园匿名吃瓜局','campusmelon'],['霍格莫德天气播报','hogsmeadeweather']];
function randomWesternPerson(){let first='',last='',name='',handle='';const roll=Math.random();let mode=roll<.34?'funny':roll<.49?'community':'real';let attempts=0;
 do{
  if(mode==='funny'){let f=shufflePick(FUNNY_WESTERN);name=f[0];handle=f[1]+(Math.random()<.42?'_'+randInt(2,99):'');first=f[0].split(' ')[0];last=f[0].split(' ').slice(-1)[0]}
  else if(mode==='community'){let c=shufflePick(RANDOM_COMMUNITY_ACCOUNTS);name=c[0];handle=c[1];first=c[0].split(' ')[0];last=c[0].split(' ').slice(-1)[0]}
  else{first=shufflePick(WESTERN_FIRST);last=shufflePick(WESTERN_LAST);name=first+' '+last;const stems=[first.toLowerCase()+last.toLowerCase(),first.toLowerCase()+'_'+last.toLowerCase(),first.toLowerCase().slice(0,1)+last.toLowerCase(),first.toLowerCase()+randInt(10,98),last.toLowerCase()+'_'+randInt(10,999)];handle=shufflePick(stems)}
  handle=handle.replace(/[^a-z0-9_]/g,'').slice(0,30);attempts++;
 }while(mode!=='community'&&personByHandle(handle)&&attempts<45);
 if(mode!=='community'&&personByHandle(handle))handle=(handle.slice(0,18)+'_'+randInt(1000,99999));
 const existing=mode==='community'?personByHandle(handle):null;
 return{name,handle,avatar:existing?.avatar||randomAvatarInitials(first||name,last||name),verified:!!existing?.verified};
}
function generatePerson(saveToReply){const candidate=saveToReply?{...hwChooseFixedRandomCommenter()}:randomWesternPerson();const p=saveToReply?candidate:upsertPerson(candidate);if(!p)return;if(saveToReply){$('replyName').value=p.name;$('replyHandle').value=p.handle;$('replyVerified').checked=!!p.verified;replyAvatar=p.avatar}else{personEditingId=p.id;personAvatar=p.avatar;$('personName').value=p.name;$('personHandle').value=p.handle;$('personVerified').checked=false}changed();toast(T(saveToReply?'ephemeralCreated':'randomPersonDone'));return p}
function trendItems(){if(!Array.isArray(d().trends))d().trends=defaultTrends(state.lang);return d().trends}
function randomTrendSet(){const pool=[...RANDOM_TOPICS[state.lang]],values=[];while(values.length<3&&pool.length){const i=randInt(0,pool.length-1),p=pool.splice(i,1)[0];values.push({context:p[0],title:p[1],count:randInt(240,35000).toLocaleString('en-US')})}d().trends=values;renderTrendControls();changed();toast(T('randomTrendDone'))}
/* V39: the legacy editor is in its own IIFE; cloud-auth variables live in another IIFE.
   Bridge through a defined window API instead of referencing the inaccessible `admin`, `u`, `H`, `status`. */
window.hwApplyPublicTrends=function(rows){if(!Array.isArray(rows))return;d().trends=rows.map(x=>({context:String(x.context||''),title:String(x.title||''),count:String(x.count||'0')}));renderTrendControls();renderPreviewOnly();persist();};
let trendCloudTimer;
async function syncTrendsToCloud(){
 const save=window.hwSavePublicTrends;
 if(typeof save!=='function')throw Error('云端热点服务尚未加载，请刷新页面');
 const value=trendItems().map(x=>({context:String(x.context||''),title:String(x.title||''),count:String(x.count||'0')}));
 await save(value);
 toast('✅ 热点已同步到游客端');
}
function queueTrendCloudSync(){clearTimeout(trendCloudTimer);trendCloudTimer=setTimeout(()=>syncTrendsToCloud().catch(e=>{const msg=e?.message||String(e);toast('❌ 热点同步失败：'+msg);console.error('热点同步失败',e)}),650)}
function renderTrendControls(){const list=$('trendListEditor');list.innerHTML=trendItems().map((r,i)=>`<div class="trend-edit-card" data-trend-index="${i}"><div class="trend-row-head"><strong>${state.lang==='zh'?'热点':'Trend'} ${i+1}</strong><button type="button" class="smallbutton danger" data-trend-delete="${i}">${esc(T('removeTrend'))}</button></div><div class="field"><label>${esc(T('trendContext'))}</label><input data-trend-field="context" data-index="${i}" maxlength="80" value="${esc(r.context)}"></div><div class="field"><label>${esc(T('trendTitle'))}</label><input data-trend-field="title" data-index="${i}" maxlength="100" value="${esc(r.title)}"></div><div class="field"><label>${esc(T('trendCount'))}</label><input data-trend-field="count" data-index="${i}" maxlength="20" value="${esc(r.count)}"></div></div>`).join('')}
const OFFICIAL_ACCOUNT_HANDLES=new Set(['slytherinteam','slytherincommonroom','hogwartswall','gryffindorgrapevine','gryffindorroom','ravenclawreceipts','badgerbites','greathallwitness','campusmelon','hogsmeadeweather']);
function samplePeople(){return SAMPLE_PEOPLE.map(([name,handle])=>({id:'sample_'+handle,name,handle,avatar:'',verified:OFFICIAL_ACCOUNT_HANDLES.has(handle),badgeType:OFFICIAL_ACCOUNT_HANDLES.has(handle)?'gold':'blue'}))}
function ensureOfficialVerified(){if(state.officialVerifiedV12)return;
 for(const p of state.people||[])if(OFFICIAL_ACCOUNT_HANDLES.has(String(p.handle||'').toLowerCase()))p.verified=true;
 for(const lang of ['zh','en']){const doc=state.drafts[lang];for(const p of [doc.post,...(doc.replies||[]),...(doc.quotes||[])]){if(OFFICIAL_ACCOUNT_HANDLES.has(String(p.handle||'').toLowerCase()))p.verified=true}}
 state.officialVerifiedV12=true;
}
function mergeSamplePeople(){let n=0;const handles=new Set(state.people.map(p=>p.handle.toLowerCase()));const retired=new Set(state.deletedPeopleHandles||[]);for(const p of samplePeople()){if(!handles.has(p.handle.toLowerCase())&&!retired.has(p.handle.toLowerCase())){state.people.push(p);handles.add(p.handle.toLowerCase());n++}}state.samplePeopleLoaded=true;return n}
const zhReplies=[
{name:'马库斯·弗林特',handle:'flint_7',time:'2小时',likes:'83',reposts:'2',replies:'4',views:'76K',text:'恭喜。你小子总算有点出息了。',replyTo:'',verified:false},
{name:'布雷斯·扎比尼',handle:'blaise',time:'2小时',likes:'183',reposts:'8',replies:'5',text:'恭喜。你最好是真的。',replyTo:'',verified:false},
{name:'韦斯莱牌售后',handle:'fw_wtf',time:'1小时',likes:'612',reposts:'21',replies:'45',text:'招笑',replyTo:'',verified:false},
{name:'禁止红色入内',handle:'snake_only',time:'1小时',likes:'203',reposts:'13',replies:'17',text:'红毛来这么快？急了？',replyTo:'fw_wtf',verified:false},
{name:'我不是弗雷德',handle:'notfred',time:'47分钟',likes:'401',reposts:'22',replies:'12',text:'不好意思，我以为斯莱特林拿魁地奇杯了。',replyTo:'',verified:false},
{name:'巧克力还剩一块',handle:'ced',time:'36分钟',likes:'246',reposts:'3',replies:'2',text:'如果是好消息，那恭喜你。',replyTo:'',verified:false},
{name:'罗杰·戴维斯',handle:'rd_01',time:'14分钟',likes:'491',reposts:'7',replies:'28',text:'她答应你什么了？',replyTo:'',verified:false},
{name:'阿德里安·普赛',handle:'pucey7',time:'刚刚',likes:'326',reposts:'9',replies:'31',text:'你们拉文克劳的人都这么扫兴？',replyTo:'rd_01',verified:false}
];
const enReplies=[
{name:'斯莱特林公共休息室',handle:'greenroom',time:'2h',likes:'112',reposts:'4',replies:'8',views:'76K',text:'Congratulations, mate. About time.',replyTo:'',verified:false},
{name:'Blaise Zabini',handle:'blaise',time:'2h',likes:'183',reposts:'8',replies:'5',text:'Congratulations. I hope you actually mean it this time.',replyTo:'',verified:false},
{name:'Weasley Customer Care',handle:'fw_wtf',time:'1h',likes:'612',reposts:'21',replies:'45',text:'Embarrassing.',replyTo:'',verified:false},
{name:'green means go',handle:'snake_only',time:'1h',likes:'203',reposts:'13',replies:'17',text:'The Gryffindors are here already? Interesting.',replyTo:'fw_wtf',verified:false},
{name:'not Fred',handle:'notfred',time:'47m',likes:'401',reposts:'22',replies:'12',text:'Sorry, I thought Slytherin had finally won the Quidditch Cup.',replyTo:'',verified:false},
{name:'one last chocolate',handle:'ced',time:'36m',likes:'246',reposts:'3',replies:'2',text:'If it’s good news, congratulations.',replyTo:'',verified:false},
{name:'Roger Davies',handle:'rd_01',time:'14m',likes:'491',reposts:'7',replies:'28',text:'What exactly did she agree to?',replyTo:'',verified:false},
{name:'Adrian Pucey',handle:'pucey7',time:'now',likes:'326',reposts:'9',replies:'31',text:'Do Ravenclaws always have to ruin the mood?',replyTo:'rd_01',verified:false}
];
function inferReplyParents(list,postHandle){
  const lower=s=>String(s||'').replace(/^@/,'').trim().toLowerCase();
  const known=new Set(list.map(r=>r.id));
  list.forEach((r,i)=>{if(known.has(r.parentId)&&r.parentId!==r.id)return;if(r.unthreaded){r.parentId='';return;}const target=lower(r.replyTo);if(!target||target===lower(postHandle)){r.parentId='';return;}for(let j=i-1;j>=0;j--){if(lower(list[j].handle)===target&&list[j].id!==r.id){r.parentId=list[j].id;break}}});return list;
}
function hwArchivedExampleDraft(lang){let zh=lang==='zh', rs=zh?zhReplies:enReplies;return{trends:defaultTrends(lang),commentTheme:'auto',quotes:[],post:{name:zh?'阿德里安·普赛':'Adrian Pucey',handle:'pucey7',text:zh?'要拿到大结果了朋友们。':'Big news coming, friends.',time:zh?'23:16 · 11月22日':'11:16 PM · Nov 22',reposts:'37',likes:'528',replies:'124',views:'2.8万',bookmarks:'793',avatar:'',media:'',verified:false},replies:inferReplyParents(rs.map((r,i)=>({id:'r'+(i+1),avatar:'',media:'',bookmarks:'0',...r})),zh?'pucey7':'pucey7')}}

// Never generate the retired starter thread on a clean browser/device.
function createDraft(lang){
 const draft=hwArchivedExampleDraft(lang);
 draft.post.hwFeedDeleted=true;
 draft.post.text='';draft.post.media='';
 draft.post.likes='0';draft.post.reposts='0';draft.post.replies='0';draft.post.views='0';draft.post.bookmarks='0';
 draft.replies=[];draft.quotes=[];
 return draft;
}
Object.assign(I.zh,{randomAvatarEditTitle:'编辑路人头像',randomAvatarEditHelp:'点击头像库图片可以更换，点「释放」能解除占用，让原网友恢复默认头像。修改会同步到帖子与另一语言草稿。',randomAvatarReset:'恢复默认头像',randomAvatarAssigned:'专属 @',randomAvatarAvailable:'可分配',randomAvatarEmpty:'头像库为空，可以先上传图片，或者直接在这里上传。',randomAvatarConflict:'这张头像已经属于其他网友，请选择另一张',randomAvatarUpdated:'已同步该网友的头像',randomAvatarEditTip:'点击随机网友头像可编辑'});
Object.assign(I.en,{randomAvatarEditTitle:'Edit commenter avatar',randomAvatarEditHelp:'Choose, upload, or release an assigned avatar. Releasing resets its owner to the default, updates the thread in both drafts, and returns the image to the pool.',randomAvatarReset:'Use default avatar',randomAvatarAssigned:'Reserved for @',randomAvatarAvailable:'Available',randomAvatarEmpty:'No saved avatars. Upload one here or add images to the library.',randomAvatarConflict:'This avatar belongs to another account. Choose a different image.',randomAvatarUpdated:'Avatar updated everywhere',randomAvatarEditTip:'Click a generated account avatar to edit'});
Object.assign(I.zh,{avatarRelease:'释放',avatarReleased:'头像已释放，原账号已恢复默认头像',avatarReleaseNote:'释放后这张图可以重新随机分配；原账号的全部评论与引用同步恢复默认头像。',repeatRateLabel:'重复网友概率（0–30%）',repeatRateHelp:'已分配图库头像的网友，在少量重复中出现的权重更高。',inlineEditHint:'点击文字即可就地修改',inlineEditConfirm:'确认修改',inlineEditCancel:'取消',inlineEditTip:'按 Ctrl + Enter 保存，Esc 取消',inlineEditEmpty:'评论不能清空（附带图片时允许）'});
Object.assign(I.en,{avatarRelease:'Release',avatarReleased:'Avatar released; all posts from its former owner now use the default',avatarReleaseNote:'Releasing makes the image available again and resets the former account’s avatars throughout the thread.',repeatRateLabel:'Repeat accounts (0–30%)',repeatRateHelp:'Accounts with a reserved uploaded avatar receive higher priority among the few repeats.',inlineEditHint:'Click reply text to edit here',inlineEditConfirm:'Save edit',inlineEditCancel:'Cancel',inlineEditTip:'Ctrl + Enter saves · Esc cancels',inlineEditEmpty:'A reply cannot be blank unless it has an image'});
let state={lang:'zh',theme:'light',hideBrand:false,avatarPreset:defaultAvatarPreset(),samplePeopleLoaded:true,officialVerifiedV12:false,viewerId:'sample_my_account',people:samplePeople(),avatarLibrary:[],avatarClaims:{},mediaLibrary:[],commentLibrary:[],mediaChance:.30,repeatChance:.20,randomCommenterPool:[],drafts:{zh:createDraft('zh'),en:createDraft('en')}};
let lastDeleted=null, avatarEditingHandle="", inlineReplyEditId="", inlineReplyEditText="";
let editing=null,replyAvatar='',replyMedia='',replyParentId='',focusedReplyId='',personEditingId='',personAvatar='',personInlineDraft=null,editingQuoteId='',quoteDraft=null,database=null,saveTimer=null;
function hwEditorTarget(){
 const key=state.hwSelectedPost;if(!key||key.lang!==state.lang)return null;
 const collection=key.kind==='repost'?state.profileReposts:state.profilePosts;const posts=collection?.[key.lang]?.[key.owner];return Array.isArray(posts)?posts.find(p=>String(p.id)===String(key.id))||null:null;
}
function hwActualDraft(){return state.drafts[state.lang];}
function hwEditorDoc(){const post=hwEditorTarget();if(!post)return hwActualDraft();
 if(!post.hwThread||typeof post.hwThread!=='object')post.hwThread={replies:[],quotes:[],commentTheme:'auto'};
 if(!Array.isArray(post.hwThread.replies))post.hwThread.replies=[];
 if(!Array.isArray(post.hwThread.quotes))post.hwThread.quotes=[];
 const owner=state.people.find(p=>p.id===state.hwSelectedPost.owner);
 if(owner){post.name=owner.name;post.handle=owner.handle;post.avatar=owner.avatar||'';post.verified=!!owner.verified;post.badgeType=owner.badgeType||'blue';}
 // Use a non-stored proxy: prevents a circular reference between the post and its comments.
 const thread=post.hwThread,base=hwActualDraft();
 return new Proxy(thread,{get(target,key){if(key==='post')return post;if(key==='trends')return base.trends;return key in target?target[key]:base[key];},
  set(target,key,value){if(key==='post'){Object.assign(post,value||{});return true;}if(key==='trends'){base.trends=value;return true;}target[key]=value;return true;}});
}
const d=()=>hwEditorDoc(), T=k=>(I[state.lang][k]??k),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iconPaths={back:'<path d="m12 19-7-7 7-7M5 12h14"/>',home:'<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',bookmark:'<path d="M5 4h14v18l-7-5-7 5z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-7 16-7 16 0"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',comment:'<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5A8.5 8.5 0 1 1 21 11.5z"/>',repeat:'<path d="m17 2 4 4-4 4M3 10V8a2 2 0 0 1 2-2h16M7 22l-4-4 4-4M21 14v2a2 2 0 0 1-2 2H3"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',views:'<path d="M4 20V12M9 20V7M14 20V14M19 20V3"/>',trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15M10 10v8M14 10v8"/>',share:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/>',verified:'<path d="M12 1.5 14.4 3l2.8-.1 1.2 2.6 2.5 1.4-.2 2.8L22.5 12l-1.8 2.3.2 2.8-2.5 1.4-1.2 2.6-2.8-.1-2.4 1.5-2.4-1.5-2.8.1-1.2-2.6-2.5-1.4.2-2.8L1.5 12l1.8-2.3-.2-2.8 2.5-1.4 1.2-2.6L9.6 3Z" fill="#1d9bf0" stroke="#1d9bf0" stroke-width="1"/><path d="M7.8 12.2 10.7 15l5.6-6" stroke="white" stroke-width="2.35" fill="none"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>'};
function icon(name,cls='',sz=22){let content=iconPaths[name]||iconPaths.more;return `<svg class="${cls}" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${content}</svg>`}
function av(src,sz='lg'){src=avatarSrc(src);return src?`<img class="x-avatar ${sz}" src="${esc(src)}" alt="">`:`<span class="x-avatar ${sz}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 15.5c4.2 0 7.2-3 7.2-7.2S20.2 1 16 1 8.8 4.1 8.8 8.3s3 7.2 7.2 7.2ZM3.7 31c0-7 5.5-12 12.3-12s12.3 5 12.3 12" fill="#fff"/></svg></span>`}
function tag(x){let s=String(x||'').replace(/^@/,'');return '@'+s}
function verified(v,type='blue'){if(!v)return '';const kind=['blue','gold','gray','affiliate'].includes(type)?type:'blue',fill={blue:'#1d9bf0',gold:'#e8ae31',gray:'#7a838d',affiliate:'#5d8bca'}[kind],title={blue:'Verified',gold:'Verified organization',gray:'Government / official',affiliate:'Affiliated account'}[kind];return `<span class="verified v23-badge" title="${title}" aria-label="${title}"><svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path fill="${fill}" d="M12 1.5 14.4 3l2.8-.1 1.2 2.6 2.5 1.4-.2 2.8L22.5 12l-1.8 2.3.2 2.8-2.5 1.4-1.2 2.6-2.8-.1-2.4 1.5-2.4-1.5-2.8.1-1.2-2.6-2.5-1.4.2-2.8L1.5 12l1.8-2.3-.2-2.8 2.5-1.4 1.2-2.6L9.6 3Z"/><path stroke="#fff" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M7.8 12.2 10.7 15l5.6-6"/></svg></span>`}
function safeMedia(src,cls){return src?`<img class="${cls}" src="${esc(src)}" alt="">`:''}
function findReplyTargetId(handle,except=''){const h=String(handle||'').replace(/^@/,'').trim().toLowerCase();if(!h||h===d().post.handle.toLowerCase())return '';const list=d().replies;for(let i=list.length-1;i>=0;i--)if(list[i].handle.toLowerCase()===h&&list[i].id!==except)return list[i].id;return ''}
function draftReplyFromForm(){
 const get=x=>$(x).value.trim();
 const active=!!editing||!!replyParentId||!!(get('replyName')||get('replyHandle')||get('replyText')||get('replyTime')||get('replyLikes')||get('replyReplies')||get('replyReposts')||get('replyViews')||get('replyBookmarks')||get('replyTo')||replyAvatar||replyMedia);
 if(!active)return null;
 return {id:editing||'__live_reply_preview__',name:get('replyName')||(state.lang==='zh'?'匿名用户':'Anonymous'),handle:get('replyHandle').replace(/^@/,'')||'unknown',text:get('replyText')||(state.lang==='zh'?'正在输入…':'Typing…'),time:get('replyTime')||(state.lang==='zh'?'刚刚':'now'),likes:get('replyLikes')||'0',replies:get('replyReplies')||'0',reposts:get('replyReposts')||'0',views:get('replyViews')||'',bookmarks:get('replyBookmarks')||'0',replyTo:get('replyTo').replace(/^@/,'')||'',parentId:replyParentId&&replyParentId!==editing?replyParentId:findReplyTargetId(get('replyTo'),editing),verified:$('replyVerified').checked,avatar:replyAvatar,media:replyMedia};
}
function effectiveReplies(){const all=d().replies.map(x=>({...x})),draft=draftReplyFromForm();if(draft){let i=all.findIndex(x=>x.id===draft.id);if(i>=0)all[i]=draft;else all.push(draft)}return all}
function orderedReplies(){
 const all=effectiveReplies(), byParent=new Map(), known=new Set(all.map(x=>x.id)),done=new Set(),out=[];
 for(const r of all){const pid=r.parentId&&r.parentId!==r.id&&known.has(r.parentId)?r.parentId:'';if(!byParent.has(pid))byParent.set(pid,[]);byParent.get(pid).push(r)}
 function visit(parent,depth){for(const r of byParent.get(parent)||[]){if(done.has(r.id))continue;done.add(r.id);out.push({r,depth:Math.min(depth,2)});visit(r.id,depth+1)}}
 visit('',0);for(const r of all)if(!done.has(r.id)){done.add(r.id);out.push({r,depth:0});visit(r.id,1)}return out;
}
function personByHandle(handle){const h=String(handle||'').replace(/^@/,'').toLowerCase();return state.people.find(x=>x.handle.toLowerCase()===h)}
function personById(id){return state.people.find(x=>x.id===id)}
function inlinePersonOverlay(){if(!personEditingId||!personInlineDraft)return null;const old=personById(personEditingId);if(!old)return null;const updated={...personInlineDraft};updated.name=String(updated.name||'').trim()||old.name;updated.handle=String(updated.handle||'').replace(/^@/,'').replace(/[^A-Za-z0-9_]/g,'')||old.handle;updated.verified=!!updated.verified;return{old,updated}}
function previewProfile(p){const live=inlinePersonOverlay();if(!live||!p)return p;const same=String(p.id||'')===live.old.id||String(p.handle||'').toLowerCase()===live.old.handle.toLowerCase();return same?{...p,name:live.updated.name,handle:live.updated.handle,avatar:live.updated.avatar||'',verified:live.updated.verified}:p}
function previewMentionText(text){const live=inlinePersonOverlay();if(!live||live.old.handle.toLowerCase()===live.updated.handle.toLowerCase())return text;const escaped=live.old.handle.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const re=new RegExp('(^|[^A-Za-z0-9_])@'+escaped+'(?![A-Za-z0-9_])','gi');return String(text||'').replace(re,(_,prefix)=>prefix+'@'+live.updated.handle)}
function previewTarget(handle){const live=inlinePersonOverlay();return live&&String(handle||'').replace(/^@/,'').toLowerCase()===live.old.handle.toLowerCase()?live.updated.handle:handle}
function previewReplyModel(r){return {...previewProfile(r),text:previewMentionText(r.text),replyTo:previewTarget(r.replyTo)}}
function viewerPerson(){return previewProfile(personById(state.viewerId)||personByHandle('my_account')||state.people[0]||d().post)}
function savedPeople(){return [...state.people].sort((a,b)=>a.name.localeCompare(b.name,state.lang==='zh'?'zh-CN':'en'))}
function peopleOpts(placeholder){return `<option value="">${esc(placeholder)}</option>`+savedPeople().map(p=>`<option value="${esc(p.id)}">${esc(p.name)} @${esc(p.handle)}</option>`).join('')}
function inlineMentions(target){let found;return esc(target).replace(/(^|[^\w])@([A-Za-z0-9_]{1,35})/g,(m,p,h)=>p+`<span style="color:var(--accent)">@${h}</span>`)}
function mainPost(){let p=previewProfile(d().post);p={...p,text:previewMentionText(p.text)};return `<article class="x-post-detail"><div class="x-person">${av(p)}<div class="x-name-wrap"><div class="x-display-name"><span class="ellipsis-name">${esc(p.name)}</span>${verified(p.verified,p.badgeType)}</div><div class="x-handle">${esc(tag(p.handle))}</div></div><div class="x-head-tools"><button class="x-delete-preview" type="button" data-quick-action="clearpost" title="${esc(T('clearPostBody'))}" aria-label="${esc(T('clearPostBody'))}">${icon('trash','',16)}</button><span class="x-more">···</span></div></div><div class="x-post-text">${inlineMentions(p.text)}</div>${safeMedia(p.media,'x-media')}<div class="x-date">${esc(p.time)} <span>·</span> <b style="color:var(--ink);font-weight:650">${esc(p.views||'0')}</b> ${esc(T('views'))}</div><div class="x-stats"><span><strong>${esc(p.reposts||'0')}</strong> ${esc(T('reposts'))}</span><span><strong>${esc(p.likes||'0')}</strong> ${esc(T('likes'))}</span></div><div class="x-actions">${[['comment',p.replies],['repeat',p.reposts],['heart',p.likes],['bookmark',p.bookmarks],['share','']].map(([k,n])=>`<span class="group">${icon(k)}${n?`<span>${esc(n)}</span>`:''}</span>`).join('')}</div></article>`}
function replyHTML(r,depth=0){r=previewReplyModel(r);return `<article class="x-reply ${editing===r.id?'selected-edit':''} ${r.id==='__live_reply_preview__'?'live-draft':''} ${depth?'is-child':''}" style="--depth:${depth}" data-reply-id="${esc(r.id)}" tabindex="0" aria-label="${esc(T('quickReply'))} / ${esc(T('quickEdit'))}: ${esc(r.name)}">${r.autoGenerated&&r.id!=='__live_reply_preview__'?`<button type="button" class="random-reply-avatar" data-quick-action="avatar" data-id="${esc(r.id)}" title="${esc(T('randomAvatarEditTip'))}" aria-label="${esc(T('randomAvatarEditTip'))}: @${esc(r.handle)}">${av(r,'sm')}</button>`:av(r,'sm')}<div class="x-reply-body"><div class="x-reply-head"><strong>${esc(r.name)}</strong>${verified(r.verified,r.badgeType)}<span class="time">${esc(tag(r.handle))} · ${esc(r.time)}</span><button class="x-delete-preview" type="button" data-quick-action="delete" data-id="${esc(r.id)}" title="${esc(T('deleteReplyQuick'))}" aria-label="${esc(T('deleteReplyQuick'))}">${icon('trash','',15)}</button><span class="x-more">···</span></div>${r.replyTo?`<div class="x-reply-to">${esc(T('replying'))} <b>${esc(tag(r.replyTo))}</b></div>`:''}${inlineReplyEditId===r.id?`<div class="inline-reply-editor" data-inline-editor="${esc(r.id)}"><textarea class="inline-reply-textarea" aria-label="${esc(T('quickEdit'))}" rows="3">${esc(inlineReplyEditText)}</textarea><div class="inline-reply-toolbar"><small>${esc(T('inlineEditTip'))}</small><div><button type="button" data-quick-action="inlinecancel" data-id="${esc(r.id)}">${esc(T('inlineEditCancel'))}</button><button type="button" class="confirm" data-quick-action="inlineconfirm" data-id="${esc(r.id)}">${esc(T('inlineEditConfirm'))}</button></div></div></div>`:`<div class="x-reply-text"><button type="button" class="inline-reply-trigger" data-quick-action="inlineedit" data-id="${esc(r.id)}" title="${esc(T('inlineEditHint'))}">${inlineMentions(r.text||'　')}</button></div>`}${safeMedia(r.media,'x-reply-image')}<div class="x-reply-actions"><button type="button" class="reply-icon-btn" data-quick-action="reply" data-id="${esc(r.id)}" aria-label="${esc(T('quickReply'))}">${icon('comment')} ${esc(r.replies||'0')}</button><span class="group">${icon('repeat')} ${esc(r.reposts||'0')}</span><span class="group">${icon('heart')} ${esc(r.likes||'0')}</span><span class="group">${icon('views')} ${esc(r.views||'')}</span><span class="end">${icon('bookmark')}<span class="reply-bookmark-count">${esc(r.bookmarks??'0')}</span>${icon('share')}</span></div>${focusedReplyId===r.id?`<div class="reply-quick-actions"><button type="button" class="primary" data-quick-action="reply" data-id="${esc(r.id)}">${esc(T('quickReply'))} @${esc(r.handle)}</button><button type="button" data-quick-action="edit" data-id="${esc(r.id)}">${esc(T('quickEdit'))}</button><button type="button" data-quick-action="close" data-id="${esc(r.id)}">${esc(T('quickCancel'))}</button></div>`:''}</div></article>`}
function renderShell(){let ico=['home','search','bell','mail','bookmark','user','more'];$('xNavLinks').innerHTML=I[state.lang].nav.map((x,i)=>`<div class="x-nav-link ${i===0?'active':''}">${icon(ico[i])}<span class="nav-label">${esc(x)}</span></div>`).join('');$('fakeNavPost').textContent=T('postButton');let p=viewerPerson();$('navUser').innerHTML=av(p,'sm')+`<div class="nav-user-lines"><strong>${esc(p.name)}</strong><span>${esc(tag(p.handle))}</span></div>${icon('more','more',18)}`;
$('rightAside').innerHTML=`<div class="x-search">${icon('search')}${esc(T('search'))}</div><div class="x-widget"><h3>${esc(T('trends'))}</h3>${trendItems().map(t=>`<div class="trending-item"><small>${esc(t.context||'')}</small><strong>${esc(t.title||'')}</strong><small>${esc(t.count||'0')} ${esc(T('posts'))}</small></div>`).join('')}</div>`;
}
function v16QuoteEditorHTML(q){
 const fields=[['name',state.lang==='zh'?'昵称':'Name'],['handle','@'+(state.lang==='zh'?'用户名':'Handle')],['time',state.lang==='zh'?'时间':'Time'],['replies',state.lang==='zh'?'评论数':'Replies'],['reposts',state.lang==='zh'?'转发数':'Reposts'],['likes',state.lang==='zh'?'喜欢数':'Likes'],['views',state.lang==='zh'?'浏览数':'Views'],['bookmarks',state.lang==='zh'?'收藏数':'Bookmarks']];
 const edits=fields.map(([k,label])=>`<label>${esc(label)}<span class="v18-input-dice"><input data-v16-quote-field="${k}" maxlength="80" value="${esc(q[k]||'')}">${['time','replies','reposts','likes','views','bookmarks'].includes(k)?`<button type="button" class="v18-dice" data-v18-quote-random="${k}" data-id="${esc(q.id)}" title="${state.lang==='zh'?'随机该项':'Randomize this value'}">🎲</button>`:''}</span></label>`).join('');
 return `<div class="v16-quote-editor" data-v16-quote-editor="${esc(q.id)}"><div class="v16-quote-caption">${state.lang==='zh'?'正在编辑这条引用转发 · 即时预览':'Editing quote repost · Live preview'}</div><div class="v16-quote-grid">${edits}</div><label>${state.lang==='zh'?'引用转发正文':'Quote text'}<textarea data-v16-quote-field="text" rows="4">${esc(q.text||'')}</textarea></label><div class="v16-quote-actions"><button type="button" data-v18-quote-random="all" data-id="${esc(q.id)}">${state.lang==='zh'?'🎲 随机全部五项':'🎲 Randomize all five'}</button><button type="button" data-v16-quote-action="cancel">${state.lang==='zh'?'取消':'Cancel'}</button><button type="button" data-v16-quote-action="save" class="primary">${state.lang==='zh'?'确认修改':'Save changes'}</button></div></div>`;
}
function quoteHTML(q){q=quotePreview(q);const v16Editing=editingQuoteId===q.id&&!!quoteDraft;const original={...previewProfile(d().post),text:previewMentionText(d().post.text)};return `<article class="x-quote" data-quote-id="${esc(q.id)}">${av(q,'sm')}<div class="x-reply-body"><div class="x-reply-head"><strong>${esc(q.name)}</strong>${verified(q.verified,q.badgeType)}<span class="time">${esc(tag(q.handle))} · ${esc(q.time)}</span><button type="button" class="quote-edit-preview" data-v18-quote-random="all" data-id="${esc(q.id)}" title="${state.lang==='zh'?'随机五项数值':'Randomize counts'}" aria-label="${state.lang==='zh'?'随机五项数值':'Randomize counts'}">🎲</button><button type="button" class="quote-edit-preview" data-quick-action="editquote" data-id="${esc(q.id)}" aria-label="${esc(T('quoteEdit'))}" title="${esc(T('quoteEdit'))}">✎</button><button type="button" class="x-delete-preview" data-quick-action="deletequote" data-id="${esc(q.id)}" aria-label="${esc(T('removeTrend'))}">${icon('trash','',15)}</button><span class="x-more">···</span></div><div class="quote-repost-label">${icon('repeat','',14)} ${esc(T('quoteBy'))}</div><div class="x-quote-main-text" data-v16-quote-edit="${esc(q.id)}" title="${state.lang==='zh'?'点击编辑引用转发':'Click to edit quote repost'}" tabindex="0" role="button">${inlineMentions(q.text)}</div>${v16Editing?v16QuoteEditorHTML(q):''}<div class="quote-inner"><div class="quote-inner-head">${esc(original.name)} <span>${esc(tag(original.handle))}</span></div><div class="quote-inner-text">${inlineMentions(original.text)}</div></div><div class="quote-actions"><span>${icon('comment')} ${esc(q.replies||'0')}</span><span>${icon('repeat')} ${esc(q.reposts||'0')}</span><span>${icon('heart')} ${esc(q.likes||'0')}</span><span>${icon('views')} ${esc(q.views||'0')}</span><span>${icon('bookmark')} ${esc(q.bookmarks||'0')}</span></div></div></article>`}
function quoteSectionHTML(){return quoteList().length?`<div class="quote-section-heading">${esc(T('quoteSection'))} · ${quoteList().length}</div>`+quoteList().map(q=>quoteHTML(q)).join(''):''}
function renderPreviewOnly(){
 if(hwActualDraft().post.hwFeedDeleted&&!state.hwSelectedPost){
  renderShell();
  // The retired sample is never a developer screen: render the actual timeline
  // even when an old navigation handler tries to reopen the legacy workbench.
  if(state.clientMode==='developer'&&state.viewMode!=='profile'&&typeof window.hwDevPermanentHomeHTML==='function'){
   hwDevFeedPage='home';hwDevFeedFocus='';hwDevFeedExpanded='';
   $('postHeader').textContent='首页';
   $('backArrow').innerHTML='';
   $('feedContent').innerHTML=window.hwDevPermanentHomeHTML();
  }else $('feedContent').innerHTML='';
  return;
 }
 renderShell();$('feedContent').innerHTML=mainPost()+`<div class="x-compose">${av(viewerPerson(),'sm')}<span class="placeholder">${esc(T('compose'))}</span><button class="compose-post-button" type="button">${esc(T('reply'))}</button></div>`+orderedReplies().map(({r,depth})=>replyHTML(r,depth)).join('')+quoteSectionHTML()+`<div class="x-bottom">${esc(T('showMore'))}</div>`+(lastDeleted&&lastDeleted.lang===state.lang?`<div class="x-undo-delete"><span>${esc(T('deletedUndoHint'))}</span><button type="button" data-quick-action="undoDelete">${esc(T('undoDelete'))}</button></div>`:'')}
function render(){if(state.viewMode==='dm')state.viewMode='thread';if(state.userNav==='messages')state.userNav='home';let p=d().post;document.body.classList.toggle('theme-dark',state.theme==='dark');document.body.classList.toggle('brand-hidden',state.hideBrand);document.documentElement.lang=state.lang==='zh'?'zh-CN':'en';document.querySelector('meta[name="theme-color"]').content=state.theme==='dark'?'#000000':'#ffffff';document.querySelectorAll('[data-i18n]').forEach(n=>n.textContent=T(n.dataset.i18n));document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===state.lang));document.querySelectorAll('[data-theme]').forEach(b=>b.classList.toggle('active',b.dataset.theme===state.theme));$('brandToggleText').textContent=T(state.hideBrand?'brandShow':'brandHide');$('brandToggle').classList.toggle('on',state.hideBrand);$('editorToggle').textContent=T($('workspace').classList.contains('editor-closed')?'showEditor':'hideEditor');$('postHeader').textContent=T('post');$('backArrow').innerHTML=icon('back','backicon');renderPreviewOnly();
 $('postAvatarThumb').hidden=!p.avatar;if(p.avatar)$('postAvatarThumb').src=p.avatar;$('postMediaThumb').hidden=!p.media;if(p.media)$('postMediaThumb').src=p.media;
 $('replyAvatarThumb').hidden=!replyAvatar;if(replyAvatar)$('replyAvatarThumb').src=replyAvatar;$('replyMediaThumb').hidden=!replyMedia;if(replyMedia)$('replyMediaThumb').src=replyMedia;
 $('personAvatarThumb').hidden=!personAvatar;if(personAvatar)$('personAvatarThumb').src=personAvatar;
 $('replyModeText').textContent=editing?T('editorEditing')+' '+(d().replies.find(r=>r.id===editing)?.name||''):T('replySelectHelp');$('saveReply').textContent=T(editing?'saveReply':'addReply');
 const parent=d().replies.find(r=>r.id===replyParentId);$('replyParentInfo').classList.toggle('show',!!parent);$('replyParentLabel').textContent=parent?`${T('replyParent')} ${parent.name} (@${parent.handle})`:'';
 $('replyManager').innerHTML=d().replies.length?d().replies.map((r,i)=>`<div class="reply-row-edit ${r.id===editing?'active':''}"><div class="title">${esc(r.name)}${r.parentId?' ↳':''}<div class="subtitle">${esc(r.text||'[Image]')}</div></div><div class="tiny-actions"><button type="button" title="${esc(T('quickReply'))}" data-action="reply" data-id="${esc(r.id)}">↳</button><button type="button" title="${esc(T('quickEdit'))}" data-action="edit" data-id="${esc(r.id)}">✎</button><button type="button" title="Up" data-action="up" data-id="${esc(r.id)}" ${i===0?'disabled':''}>↑</button><button type="button" title="Down" data-action="down" data-id="${esc(r.id)}" ${i===d().replies.length-1?'disabled':''}>↓</button><button type="button" title="Delete" data-action="delete" data-id="${esc(r.id)}">×</button></div></div>`).join(''):`<p class="muted-hint">${esc(T('noReplies'))}</p>`;
 {const sel=$('viewerSelect');sel.innerHTML=peopleOpts(T('choosePerson'));sel.value=state.viewerId||'';}
 for(const sel of ['postPersonSelect','replyPersonSelect','replyToPersonSelect']){const v=$(sel).value;$(sel).innerHTML=peopleOpts(sel==='replyToPersonSelect'?T('chooseTarget'):T('choosePerson'));if([...$(sel).options].some(o=>o.value===v))$(sel).value=v}
 for(const target of ['post','reply']){$(target+'MentionChips').innerHTML=savedPeople().map(p=>`<button type="button" class="mention-chip" data-mention="${esc(p.id)}" data-mention-target="${target}">${p.avatar?`<img src="${esc(p.avatar)}" alt="">`:'@'}<span>@${esc(p.handle)}</span></button>`).join('');$(target+'MentionChips').dataset.empty=T('noPeopleToMention')}
 $('commentTopicSelect').value=d().commentTheme||'auto';$('quoteManager').innerHTML=quoteManagerHTML();renderPeopleList();refreshAvatarPreset();$('bulkExample').textContent=state.lang==='zh'?zhExample:enExample;
}
function syncFields(){renderTrendControls();let p=d().post;for(let k of ['name','handle','text','time','reposts','likes','replies','views','bookmarks'])$('post'+k[0].toUpperCase()+k.slice(1)).value=p[k]??'';$('postVerified').checked=!!p.verified;render()}
function toast(msg){let n=$('toast');n.textContent=msg;n.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(()=>n.classList.remove('show'),2800)}
async function connectDB(){return await new Promise(resolve=>{if(!indexedDB)return resolve(null);try{let req=indexedDB.open('x-post-template-editor-v2',1);req.onupgradeneeded=()=>req.result.createObjectStore('draft');req.onsuccess=()=>resolve(req.result);req.onerror=()=>resolve(null)}catch{resolve(null)}})}
function loadDB(){return new Promise(resolve=>{if(!database)return resolve(null);try{let tr=database.transaction('draft','readonly');let req=tr.objectStore('draft').get('state');req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>resolve(null)}catch{resolve(null)}})}
function persist(){window.dispatchEvent(new Event('hw:legacy-changed'));clearTimeout(saveTimer);saveTimer=setTimeout(()=>{if(database){try{let tr=database.transaction('draft','readwrite');tr.objectStore('draft').put(state,'state');tr.onerror=()=>toast(T('noStorage'))}catch{toast(T('noStorage'))}}else{try{localStorage.setItem('x-post-template-editor-v2',JSON.stringify(state))}catch{toast(T('noStorage'))}}},250)}
function changed(){render();persist()}
function tab(t){if(t==='dm')t='post';document.querySelectorAll('[data-tab]').forEach(e=>e.classList.toggle('active',e.dataset.tab===t));document.querySelectorAll('[data-page]').forEach(e=>e.classList.toggle('active',e.dataset.page===t))}
function removeReplyQuick(id){
 const list=d().replies,idx=list.findIndex(x=>x.id===id);if(idx<0)return;
 // Delete this comment and ALL of its descendants, no matter how deeply nested.
 // Removing a child affects only that child's branch; ancestors and siblings stay put.
 const removedIds=new Set([id]);let changedSet=true;
 while(changedSet){changedSet=false;for(const r of list){if(!removedIds.has(r.id)&&removedIds.has(r.parentId)){removedIds.add(r.id);changedSet=true}}}
 const removedRows=[];list.forEach((r,i)=>{if(removedIds.has(r.id))removedRows.push({index:i,row:{...r}})});
 lastDeleted={kind:'replyTree',lang:state.lang,rows:removedRows};
 d().replies=list.filter(r=>!removedIds.has(r.id));
 if(removedIds.has(inlineReplyEditId)){inlineReplyEditId='';inlineReplyEditText=''}
 if(removedIds.has(editing)){editing=null;replyParentId=''}
 if(removedIds.has(replyParentId))replyParentId='';
 if(removedIds.has(focusedReplyId))focusedReplyId='';
 if(removedIds.has(v17SelectedReplyId))v17SelectedReplyId='';
 if(typeof v15Compose!=='undefined'&&v15Compose?.parentId&&removedIds.has(v15Compose.parentId))v15Compose=null;
 changed();toast(state.lang==='zh'?`已删除该楼及 ${removedRows.length-1} 条下级回复，可撤销`:`Thread removed (${removedRows.length} posts). Undo available`);
}
function clearPostQuick(){lastDeleted={kind:'post',lang:state.lang,text:d().post.text,media:d().post.media};d().post.text='';d().post.media='';syncFields();persist();toast(T('postBodyCleared'))}
function undoLastDelete(){if(!lastDeleted||lastDeleted.lang!==state.lang)return;const previous=lastDeleted;lastDeleted=null;
 if(previous.kind==='replyTree'){
  const list=d().replies,existing=new Set(list.map(r=>r.id));
  for(const {index,row} of previous.rows.slice().sort((a,b)=>a.index-b.index)){
   if(!existing.has(row.id)){list.splice(Math.min(index,list.length),0,{...row});existing.add(row.id)}
  }
 }else if(previous.kind==='reply'){const list=d().replies;if(!list.some(x=>x.id===previous.removed.id)){list.splice(Math.min(previous.index,list.length),0,previous.removed);for(const r of list)if(previous.childIds.includes(r.id))r.parentId=previous.removed.id}}
 else if(previous.kind==='post'){d().post.text=previous.text;d().post.media=previous.media;syncFields()}
 changed();toast(T('undoRestored'));
}
function clearReplyForm(){editing=null;replyParentId='';replyAvatar='';replyMedia='';for(let k of ['Name','Handle','Text','Time','Likes','Replies','Reposts','Views','Bookmarks','To'])$('reply'+k).value='';$('replyVerified').checked=false;render()}
function beginInlineReplyEdit(id){
 const r=d().replies.find(x=>x.id===id);if(!r)return;
 inlineReplyEditId=id;inlineReplyEditText=r.text||'';focusedReplyId='';render();
 const textarea=$('feedContent').querySelector('.inline-reply-textarea');if(textarea){textarea.focus({preventScroll:true});textarea.setSelectionRange(textarea.value.length,textarea.value.length)}
}
function cancelInlineReplyEdit(){inlineReplyEditId='';inlineReplyEditText='';render()}
function confirmInlineReplyEdit(id){
 if(inlineReplyEditId!==id)return;
 const r=d().replies.find(x=>x.id===id);if(!r){cancelInlineReplyEdit();return}
 const area=$('feedContent').querySelector('.inline-reply-textarea');const val=(area?area.value:inlineReplyEditText).trim();
 if(!val&&!r.media){toast(T('inlineEditEmpty'));return}
 r.text=val;inlineReplyEditId='';inlineReplyEditText='';changed();toast(T('commentSaved'));
}
function editReply(id){inlineReplyEditId='';inlineReplyEditText='';let r=d().replies.find(q=>q.id===id);if(!r)return;focusedReplyId='';editing=id;replyParentId=r.parentId||'';for(let k of ['name','handle','text','time','likes','replies','reposts','views','bookmarks'])$('reply'+k[0].toUpperCase()+k.slice(1)).value=r[k]||'';$('replyTo').value=r.replyTo||'';$('replyVerified').checked=!!r.verified;replyAvatar=r.avatar||'';replyMedia=r.media||'';openEditorPage('replies');if(innerWidth<870)$('replyName').scrollIntoView({behavior:'smooth',block:'center'})}
function startReplyTo(id){let r=d().replies.find(q=>q.id===id);if(!r)return;clearReplyForm();replyParentId=r.id;$('replyTo').value=r.handle;focusedReplyId='';openEditorPage('replies');$('replyText').focus({preventScroll:true})}
function saveReply(){let r={id:editing||('r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)),name:$('replyName').value.trim()||(state.lang==='zh'?'匿名用户':'Anonymous'),handle:$('replyHandle').value.trim().replace(/^@/,'')||'unknown',text:$('replyText').value.trim(),time:$('replyTime').value.trim()||(state.lang==='zh'?'刚刚':'now'),likes:$('replyLikes').value.trim()||'0',replies:$('replyReplies').value.trim()||'0',reposts:$('replyReposts').value.trim()||'0',views:$('replyViews').value.trim(),bookmarks:$('replyBookmarks').value.trim()||'0',replyTo:$('replyTo').value.trim().replace(/^@/,'')||'',parentId:replyParentId&&replyParentId!==editing?replyParentId:findReplyTargetId($('replyTo').value,editing),verified:$('replyVerified').checked,avatar:replyAvatar,media:replyMedia};if(!r.text&&!r.media){toast(T('replyBlank'));return}if(editing){let i=d().replies.findIndex(x=>x.id===editing);if(i>=0){const before=d().replies[i];r.autoGenerated=!!before.autoGenerated;const candidate=state.avatarLibrary.find(x=>x.src===r.avatar);if(r.autoGenerated&&candidate&&assignedOwner(candidate)&&assignedOwner(candidate)!==canonicalHandle(r.handle)){toast(T('randomAvatarConflict'));return}d().replies[i]=r;if(r.autoGenerated&&canonicalHandle(before.handle)===canonicalHandle(r.handle)&&before.avatar!==r.avatar)updateTemporaryAccountAvatar(r.handle,r.avatar)}toast(T('commentSaved'))}else{d().replies.push(r);toast(T('commentAdded'))}clearReplyForm();persist()}
function safePerson(p){let name=String(p.name||'').trim().slice(0,80),handle=String(p.handle||'').trim().replace(/^@/,'').replace(/[^a-zA-Z0-9_]/g,'').slice(0,50);if(!name||!handle)return null;return{id:String(p.id||('p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6))),name,handle,avatar:validImg(p.avatar)?p.avatar:'',verified:!!p.verified,badgeType:['blue','gold','gray','affiliate'].includes(p.badgeType)?p.badgeType:(p.verified&&typeof OFFICIAL_ACCOUNT_HANDLES!=='undefined'&&OFFICIAL_ACCOUNT_HANDLES.has(handle)?'gold':'blue')}}
function upsertPerson(p){let cleaned=safePerson(p);if(!cleaned)return null;
 // Explicit re-creation via the People editor is allowed.
 state.deletedPeopleHandles=(state.deletedPeopleHandles||[]).filter(h=>h!==cleaned.handle.toLowerCase());
 let idx=state.people.findIndex(x=>x.id===cleaned.id);if(idx<0)idx=state.people.findIndex(x=>x.handle.toLowerCase()===cleaned.handle.toLowerCase());if(idx>=0){let another=state.people.findIndex((x,i)=>i!==idx&&x.handle.toLowerCase()===cleaned.handle.toLowerCase());if(another>=0){toast(T('repeatHandle'));return null}const before={...state.people[idx]};state.people[idx]={...cleaned,id:before.id};if(before.name!==cleaned.name||before.handle!==cleaned.handle||before.avatar!==cleaned.avatar||before.verified!==cleaned.verified||before.badgeType!==cleaned.badgeType)syncPersonAcrossDrafts(before,state.people[idx]);return state.people[idx]}state.people.push(cleaned);return cleaned}
function clearPersonForm(){personEditingId='';personInlineDraft=null;personAvatar='';$('personName').value='';$('personHandle').value='';$('personVerified').checked=false;render()}
function editPerson(id){openInlinePerson(id);openEditorPage('people')}
function openInlinePerson(id){const p=personById(id);if(!p)return;personEditingId=id;personInlineDraft={...p};renderPeopleList();renderPreviewOnly()}
function renderPeopleList(){
 const needle=$('personSearch').value.trim().toLowerCase();const list=savedPeople().filter(p=>p.name.toLowerCase().includes(needle)||p.handle.toLowerCase().includes(needle));
 $('peopleList').innerHTML=list.map(p=>{
  if(personEditingId===p.id&&personInlineDraft){const draft=personInlineDraft;return `<div class="person-entry is-editing" data-person-id="${esc(p.id)}"><div class="person-edit-head">${av(draft,'sm')}<div><strong class="name">${esc(T('editPerson'))}</strong><small>${esc(p.name)} @${esc(p.handle)}</small></div></div><div class="person-edit-grid"><div class="field"><label>${esc(T('nickname'))}</label><input data-inline-field="name" maxlength="80" value="${esc(draft.name)}"></div><div class="field"><label>@${esc(T('username'))}</label><input data-inline-field="handle" maxlength="50" value="${esc(draft.handle)}"></div></div><label class="checklabel person-edit-check"><input type="checkbox" data-inline-field="verified" ${draft.verified?'checked':''}>${esc(T('verified'))}</label><div class="field"><label>${state.lang==='zh'?'认证标记':'Verification badge'}</label><select data-inline-field="badgeType"><option value="blue" ${draft.badgeType==='blue'||!draft.badgeType?'selected':''}>${state.lang==='zh'?'蓝色 · 认证账号':'Blue · Verified'}</option><option value="gold" ${draft.badgeType==='gold'?'selected':''}>${state.lang==='zh'?'金色 · 组织':'Gold · Organization'}</option><option value="gray" ${draft.badgeType==='gray'?'selected':''}>${state.lang==='zh'?'灰色 · 官方机构':'Gray · Government'}</option><option value="affiliate" ${draft.badgeType==='affiliate'?'selected':''}>${state.lang==='zh'?'附属机构标记':'Affiliated'}</option></select></div><div class="person-edit-buttons"><label class="smallbutton upload-button" for="inlineAvatarFile_${esc(p.id)}">${esc(T('uploadAvatar'))}</label><input class="inline-avatar-file" id="inlineAvatarFile_${esc(p.id)}" type="file" accept="image/*" data-inline-upload="${esc(p.id)}"><button type="button" class="smallbutton" data-person-action="defaultAvatar" data-id="${esc(p.id)}">${esc(T('applyDefaultAvatar'))}</button><button type="button" class="smallbutton" data-person-action="removeAvatar" data-id="${esc(p.id)}">${esc(T('clearAvatar'))}</button></div><div class="person-edit-buttons"><button type="button" class="smallbutton primary" data-person-action="save" data-id="${esc(p.id)}">${esc(T('saveInline'))}</button><button type="button" class="smallbutton" data-person-action="cancel" data-id="${esc(p.id)}">${esc(T('cancelInline'))}</button><button type="button" class="smallbutton danger" data-person-action="delete" data-id="${esc(p.id)}">${esc(T('removeTrend'))}</button></div></div>`}
  return `<div class="person-entry" data-person-id="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(T('quickEdit'))} ${esc(p.name)}">${av(p,'sm')}<div><strong>${esc(p.name)}${p.verified?' ✓':''}</strong><small>@${esc(p.handle)}</small></div><span class="muted-hint">✎</span><button type="button" class="smallbutton danger" data-person-action="delete" data-id="${esc(p.id)}">×</button></div>`;
 }).join('')||`<p class="muted-hint">${esc(T('peopleEmpty'))}</p>`;
 const temporary=$('temporaryPeopleList');
 if(temporary){
  const pool=hwFixedRandomPool();
  temporary.innerHTML=pool.length?pool.slice(0,200).map(p=>'<div style="display:flex;align-items:center;flex-wrap:wrap;gap:7px;padding:9px 0;border-bottom:1px solid var(--stroke)">'+av(p,'sm')+'<span style="flex:1;min-width:130px;overflow-wrap:anywhere"><input type="text" maxlength="80" data-random-name="'+esc(p.handle)+'" value="'+esc(p.name)+'" aria-label="修改昵称" placeholder="显示昵称" style="width:100%;min-width:0;padding:6px;border:1px solid var(--stroke);border-radius:7px"><input type="text" maxlength="50" data-random-handle="'+esc(p.handle)+'" value="'+esc(p.handle)+'" aria-label="修改@用户名" placeholder="@用户名" style="width:100%;min-width:0;margin-top:4px;padding:6px;border:1px solid var(--stroke);border-radius:7px"></span><label class="smallbutton" style="cursor:pointer">换头像<input type="file" accept="image/*" data-random-avatar="'+esc(p.handle)+'" style="display:none"></label><button type="button" class="smallbutton primary" data-random-save="'+esc(p.handle)+'">保存修改</button><button type="button" class="smallbutton danger" data-random-remove="'+esc(p.handle)+'" title="移出账号池，不删除旧评论">移出</button></div>').join(''):'<p class="muted-hint">账号池为空，可在上方手动新增或随机生成。</p>';
  if(pool.length>200)temporary.innerHTML+='<small>共 '+pool.length+' 位，当前显示前 200 位。</small>';
 }
 $('personFormTitle').textContent=T('newPerson');$('personSave').textContent=T('savePerson');
}
function syncPersonAcrossDrafts(oldP,newP){
 const oldHandle=oldP.handle.toLowerCase();const rx=new RegExp('(^|[^A-Za-z0-9_])@'+oldP.handle.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![A-Za-z0-9_])','gi');
 const replaceMentions=s=>String(s||'').replace(rx,(_,before)=>before+'@'+newP.handle);
 for(const lang of ['zh','en']){
  const doc=state.drafts[lang];const post=doc.post;
  if(post.handle.toLowerCase()===oldHandle){Object.assign(post,{name:newP.name,handle:newP.handle,avatar:newP.avatar,verified:newP.verified,badgeType:newP.badgeType})}
  post.text=replaceMentions(post.text);
  doc.replies.forEach(r=>{
   if(r.handle.toLowerCase()===oldHandle)Object.assign(r,{name:newP.name,handle:newP.handle,avatar:newP.avatar,verified:newP.verified,badgeType:newP.badgeType});
   if(String(r.replyTo||'').replace(/^@/,'').toLowerCase()===oldHandle)r.replyTo=newP.handle;
   r.text=replaceMentions(r.text);
  });
 }
 if($('replyHandle').value.replace(/^@/,'').toLowerCase()===oldHandle){$('replyName').value=newP.name;$('replyHandle').value=newP.handle;replyAvatar=newP.avatar;$('replyVerified').checked=newP.verified}
 if($('replyTo').value.replace(/^@/,'').toLowerCase()===oldHandle)$('replyTo').value=newP.handle;
 $('replyText').value=replaceMentions($('replyText').value);
 $('bulkText').value=replaceMentions($('bulkText').value);
}
function saveInlinePerson(){if(!personEditingId||!personInlineDraft)return;const p=personById(personEditingId);if(!p)return;const f=$('peopleList');const name=f.querySelector('[data-inline-field="name"]')?.value.trim().slice(0,80);const handle=f.querySelector('[data-inline-field="handle"]')?.value.trim().replace(/^@/,'').replace(/[^A-Za-z0-9_]/g,'').slice(0,50);if(!name||!handle){toast(T('needPerson'));return}if(state.people.some(x=>x.id!==p.id&&x.handle.toLowerCase()===handle.toLowerCase())){toast(T('duplicatePerson'));return}const old={...p};Object.assign(p,{name,handle,verified:!!f.querySelector('[data-inline-field="verified"]')?.checked,badgeType:f.querySelector('[data-inline-field="badgeType"]')?.value||'blue',avatar:personInlineDraft.avatar||''});syncPersonAcrossDrafts(old,p);personEditingId='';personInlineDraft=null;syncFields();persist();toast(T('profileSynced'))}
function applyPerson(id,target){
 let p=personById(id);if(!p)return;
 if(target==='post'){
  // The original Adrian post is not the new-character composer.
  // Route other authors to their independent profile publisher.
  const handle=canonicalHandle(p.handle);
  if(!hwEditorTarget()&&handle!=='pucey7'&&handle!=='adrianpucey'){
   state.profileSelected=p.id;state.profileTab='posts';state.viewMode='profile';
   render();persist();
   toast('已切换到'+p.name+'的独立发帖页，阿德里安原帖不受影响');
   $('pvComposeInput')?.focus({preventScroll:true});
   return;
  }
  Object.assign(d().post,{name:p.name,handle:p.handle,avatar:p.avatar,verified:p.verified});
  syncFields();
 }else{
  $('replyName').value=p.name;$('replyHandle').value=p.handle;
  $('replyVerified').checked=p.verified;replyAvatar=p.avatar;render();
 }
 persist();toast(T('profileApplied'));
}
function saveCurrentPerson(target){let p=target==='post'?d().post:{name:$('replyName').value,handle:$('replyHandle').value,avatar:replyAvatar,verified:$('replyVerified').checked};let result=upsertPerson(p);if(!result){toast(T('needPerson'));return}changed();toast(T('peopleSaved'))}
function insertMention(id,target){let p=personById(id);if(!p)return;let input=$(target==='post'?'postText':'replyText');let start=input.selectionStart??input.value.length,end=input.selectionEnd??start;let before=input.value.slice(0,start),after=input.value.slice(end),mention='@'+p.handle;let value=before+(before&&!/[\s(　]$/.test(before)?' ':'')+mention+' '+after;let caret=value.length-after.length;input.value=value;if(target==='post')d().post.text=value;input.focus({preventScroll:true});input.setSelectionRange(caret,caret);changed()}
function validImg(src){return typeof src==='string'&&/^data:image\/(png|jpeg|webp);base64,[a-zA-Z0-9+/=]+$/.test(src)}
function loadImage(src){return new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(new Error(T('badImage')));im.src=src})}
async function imageFile(file,dimension){if(!file)return null;if(file.size>20*1024*1024)throw Error(T('bigImage'));if(!/^image\//.test(file.type))throw Error(T('badImage'));let data=await new Promise((resolve,reject)=>{let f=new FileReader();f.onload=()=>resolve(f.result);f.onerror=()=>reject(Error(T('badImage')));f.readAsDataURL(file)});let im=await loadImage(data),scale=Math.min(1,dimension/Math.max(im.naturalWidth,im.naturalHeight));let cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(im.naturalWidth*scale));cv.height=Math.max(1,Math.round(im.naturalHeight*scale));let c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.drawImage(im,0,0,cv.width,cv.height);return cv.toDataURL('image/jpeg',.85)}
const HW_LIBRARY_IMAGE_LIMIT=10000;
const HW_LIBRARY_TEXT_LIMIT=5000;
function safeAssetList(a,limit){return Array.isArray(a)?a.slice(0,limit).filter(x=>x&&validImg(x.src)).map(x=>({id:String(x.id||('asset'+Math.random())).slice(0,60),name:String(x.name||'image').slice(0,80),src:x.src})):[]}
function safeTextList(a){return Array.isArray(a)?a.slice(0,HW_LIBRARY_TEXT_LIMIT).filter(x=>x&&String(x.text||'').trim()).map(x=>({id:String(x.id||('txt'+Math.random())).slice(0,60),text:String(x.text).slice(0,3000),topic:['all','romance','quidditch','houses','confession','daily'].includes(x.topic)?x.topic:'all'})):[]}
function ensureLibraries(){if(!Array.isArray(state.avatarLibrary))state.avatarLibrary=[];if(!Array.isArray(state.mediaLibrary))state.mediaLibrary=[];if(!Array.isArray(state.commentLibrary))state.commentLibrary=[];if(!Number.isFinite(Number(state.mediaChance)))state.mediaChance=.30}
let avatarLibraryPage=0;
const AVATAR_LIBRARY_PAGE_SIZE=60;
function renderAssetLibraries(){ensureLibraries();

 for(const [kind,target] of [['avatar','avatarLibraryGrid'],['media','mediaLibraryGrid']]){
  const items=kind==='avatar'?state.avatarLibrary:state.mediaLibrary;
  const visibleItems=kind==='avatar'?items.slice(avatarLibraryPage*AVATAR_LIBRARY_PAGE_SIZE,(avatarLibraryPage+1)*AVATAR_LIBRARY_PAGE_SIZE):items;
  $(target).innerHTML=items.length?visibleItems.map(asset=>`<div class="asset-tile ${kind==='media'?'media':''}"><img loading="lazy" src="${esc(asset.src)}" alt=""><small title="${esc(asset.name)}">${esc(asset.name)}</small>${kind==='avatar'?`<span class="avatar-library-owned">${esc(assignedOwner(asset)?T('randomAvatarAssigned')+assignedOwner(asset):T('randomAvatarAvailable'))}</span>`:''}<div class="asset-actions">${kind==='avatar'&&assignedOwner(asset)?`<button type="button" class="release-avatar" data-asset-action="release" data-kind="${kind}" data-id="${esc(asset.id)}" title="${esc(T('avatarReleaseNote'))}">${esc(T('avatarRelease'))}</button>`:''}<button type="button" data-asset-action="post" data-kind="${kind}" data-id="${esc(asset.id)}">${esc(T('useInPost'))}</button><button type="button" data-asset-action="reply" data-kind="${kind}" data-id="${esc(asset.id)}">${esc(T('useInReply'))}</button><button type="button" class="danger" data-asset-action="delete" data-kind="${kind}" data-id="${esc(asset.id)}">×</button></div></div>`).join(''):`<p class="asset-empty">${esc(T('emptyLibrary'))}</p>`;
 }
 const pageInfo=$('avatarLibraryPageInfo');if(pageInfo){const pages=Math.max(1,Math.ceil(state.avatarLibrary.length/AVATAR_LIBRARY_PAGE_SIZE));avatarLibraryPage=Math.min(avatarLibraryPage,pages-1);pageInfo.textContent='第 '+(avatarLibraryPage+1)+' / '+pages+' 页 · 共 '+state.avatarLibrary.length+' / '+HW_LIBRARY_IMAGE_LIMIT+' 个位置';$('avatarLibraryPrev').disabled=avatarLibraryPage===0;$('avatarLibraryNext').disabled=avatarLibraryPage>=pages-1;}
 $('commentLibraryList').innerHTML=state.commentLibrary.length?state.commentLibrary.map(item=>`<div class="comment-library-row"><div>${esc(item.text)}</div><small>${esc(item.topic)}</small><div class="asset-actions"><button type="button" data-text-action="post" data-id="${esc(item.id)}">${esc(T('useInPost'))}</button><button type="button" data-text-action="reply" data-id="${esc(item.id)}">${esc(T('useInReply'))}</button><button class="danger" type="button" data-text-action="delete" data-id="${esc(item.id)}">${esc(T('removeAsset'))}</button></div></div>`).join(''):`<p class="asset-empty">${esc(T('emptyLibrary'))}</p>`;
 $('randomMediaChance').value=String(state.mediaChance??.30);$('repeatChanceRange').value=String(Math.round(100*(state.repeatChance??.20)));$('repeatChanceValue').textContent=Math.round(100*(state.repeatChance??.20))+'%';
}
$('avatarLibraryPrev').onclick=()=>{avatarLibraryPage=Math.max(0,avatarLibraryPage-1);renderAssetLibraries()};
$('avatarLibraryNext').onclick=()=>{avatarLibraryPage++;renderAssetLibraries()};
async function addLibraryImages(files,kind){ensureLibraries();const list=kind==='avatar'?state.avatarLibrary:state.mediaLibrary;let successes=0;
 for(const file of Array.from(files||[]).slice(0,200)){
  if(list.length>=HW_LIBRARY_IMAGE_LIMIT){toast(T('libraryLimit'));break}
  try{const src=await imageFile(file,kind==='avatar'?360:960);if(src){list.push({id:'asset'+Date.now().toString(36)+Math.random().toString(36).slice(2,9),name:file.name,src});successes++}}
  catch(e){toast(e.message||T('badImage'))}
 }
 renderAssetLibraries();if(successes){persist();toast(T('assetSaved')+' · '+successes)}
}
function useAsset(kind,id,target){const lib=kind==='avatar'?state.avatarLibrary:state.mediaLibrary;const item=(lib||[]).find(x=>x.id===id);if(!item)return;
 if(kind==='avatar'){if(target==='post')d().post.avatar=item.src;else replyAvatar=item.src}
 else{if(target==='post')d().post.media=item.src;else replyMedia=item.src}
 changed();
}
function deleteLibraryAsset(kind,id){const key=kind==='avatar'?'avatarLibrary':'mediaLibrary';if(kind==='avatar'&&assignedOwner((state.avatarLibrary||[]).find(x=>x.id===id)||{}))releaseAvatarAsset(id);state[key]=state[key].filter(x=>x.id!==id);if(kind==='avatar'&&state.avatarClaims)delete state.avatarClaims[id];renderAssetLibraries();persist();toast(T('assetRemoved'))}
for(const [id,kind] of [['avatarLibraryFiles','avatar'],['mediaLibraryFiles','media']]){$(id).addEventListener('change',async e=>{const files=[...(e.target.files||[])];e.target.value='';await addLibraryImages(files,kind)})}
for(const [id,kind] of [['avatarLibraryGrid','avatar'],['mediaLibraryGrid','media']])$(id).onclick=e=>{const b=e.target.closest('button[data-asset-action]');if(!b)return;if(b.dataset.assetAction==='delete')deleteLibraryAsset(kind,b.dataset.id);else if(b.dataset.assetAction==='release'&&kind==='avatar')releaseAvatarAsset(b.dataset.id);else useAsset(kind,b.dataset.id,b.dataset.assetAction)};
$('randomMediaChance').onchange=e=>{state.mediaChance=Number(e.target.value);persist()};
$('repeatChanceRange').oninput=e=>{state.repeatChance=Math.max(0,Math.min(.30,Number(e.target.value)/100));$('repeatChanceValue').textContent=Math.round(state.repeatChance*100)+'%';persist()};
$('loadBuiltInArchive').onclick=()=>{ensureLibraries();const existing=new Set(state.commentLibrary.map(x=>x.topic+'|'+x.text));let added=0;
 for(const lang of ['zh','en'])for(const [topic,arr] of Object.entries(EXTRA_COMMENT_ARCHIVE[lang]))for(const text of arr){if(state.commentLibrary.length>=HW_LIBRARY_TEXT_LIMIT)break;const key=topic+'|'+text;if(existing.has(key))continue;state.commentLibrary.push({id:'builtin'+Date.now().toString(36)+Math.random().toString(36).slice(2,9),text,topic});existing.add(key);added++}
 renderAssetLibraries();persist();toast(T('archiveImported')+' · '+added+(added===0?' · '+T('archiveAlreadyPresent'):''))};
$('saveLibraryComment').onclick=()=>{ensureLibraries();const txt=$('commentLibraryText').value.trim();if(!txt)return;if(state.commentLibrary.length>=HW_LIBRARY_TEXT_LIMIT){toast(T('libraryLimit'));return}state.commentLibrary.push({id:'txt'+Date.now().toString(36)+Math.random().toString(36).slice(2,9),text:txt.slice(0,3000),topic:$('commentLibraryTopic').value});$('commentLibraryText').value='';renderAssetLibraries();persist();toast(T('assetSaved'))};
$('commentLibraryTxtFile').onchange=async e=>{
 const file=e.target.files?.[0];e.target.value='';if(!file)return;
 if(file.size>1024*1024){toast(T('bigImage'));return}
 try{
  const text=await file.text();const input=text.replace(/\r\n?/g,'\n').trim();
  const chunks=(/\n\s*\n/.test(input)?input.split(/\n\s*\n+/):input.split('\n')).map(t=>t.trim()).filter(Boolean);
  const topic=$('commentLibraryTopic').value;let added=0;
  for(const chunk of chunks){if(state.commentLibrary.length>=HW_LIBRARY_TEXT_LIMIT)break;
   state.commentLibrary.push({id:'txt'+Date.now().toString(36)+Math.random().toString(36).slice(2,9),text:chunk.slice(0,3000),topic});added++}
  renderAssetLibraries();persist();toast(T('assetSaved')+' · '+added)
 }catch(err){toast(String(err))}
};
$('commentLibraryList').onclick=e=>{const b=e.target.closest('button[data-text-action]');if(!b)return;const item=state.commentLibrary.find(x=>x.id===b.dataset.id);if(!item)return;if(b.dataset.textAction==='delete'){state.commentLibrary=state.commentLibrary.filter(x=>x.id!==item.id);renderAssetLibraries();persist();return}const id=b.dataset.textAction==='post'?'postText':'replyText';$(id).value=($(id).value?$(id).value+'\n':'')+item.text;if(id==='postText')d().post.text=$(id).value;changed();openEditorPage(b.dataset.textAction==='post'?'post':'replies')};
$('libraryRandomInsert').onclick=()=>{const text=chooseLibraryComment(classifySocialTheme());if(!text){toast(T('libraryEmpty'));return}$('replyText').value=($('replyText').value?$('replyText').value+'\n':'')+text;render();openEditorPage('replies')};
for(const [id,kind,target] of [['openAvatarLibraryFromPost','avatar','post'],['openMediaLibraryFromPost','media','post'],['openAvatarLibraryFromReply','avatar','reply'],['openMediaLibraryFromReply','media','reply']])$(id).onclick=()=>{openEditorPage('assets');toast(target==='post'?T('useInPost'):T('useInReply'))};
async function upload(file,to,sz){if(!file)return;try{let src=await imageFile(file,sz);if(to==='postAvatar')d().post.avatar=src;if(to==='postMedia')d().post.media=src;if(to==='replyAvatar')replyAvatar=src;if(to==='replyMedia')replyMedia=src;if(to==='personAvatar')personAvatar=src;changed();toast(T('saved'))}catch(err){toast(err.message)}}
const fieldMap={postName:'name',postHandle:'handle',postText:'text',postTime:'time',postReposts:'reposts',postLikes:'likes',postReplies:'replies',postViews:'views',postBookmarks:'bookmarks'};Object.entries(fieldMap).forEach(([id,key])=>$(id).addEventListener('input',e=>{d().post[key]=e.target.value;changed()}));$('postVerified').onchange=e=>{d().post.verified=e.target.checked;changed()};
for(let [id,to,sz] of [['postAvatarFile','postAvatar',320],['postMediaFile','postMedia',1500],['replyAvatarFile','replyAvatar',320],['replyMediaFile','replyMedia',1400],['personAvatarFile','personAvatar',320]]){$(id).addEventListener('change',e=>{upload(e.target.files?.[0],to,sz);e.target.value=''})}
$('postClearAvatar').onclick=()=>{d().post.avatar='';changed()};$('postClearMedia').onclick=()=>{d().post.media='';changed()};$('replyClearAvatar').onclick=()=>{replyAvatar='';changed()};$('replyClearMedia').onclick=()=>{replyMedia='';changed()};
$('saveReply').onclick=saveReply;$('cancelReply').onclick=clearReplyForm;
$('viewerSelect').onchange=e=>{state.viewerId=e.target.value;changed()};
$('randomPostAll').onclick=()=>{const metrics=randomMetricPack('post');Object.assign(d().post,metrics);syncFields();persist();toast(T('randomMetricsDone'))};
$('randomReplyAll').onclick=()=>{const metrics=randomMetricPack('reply');for(const [k,v] of Object.entries(metrics))$('reply'+k[0].toUpperCase()+k.slice(1)).value=v;render();toast(T('randomMetricsDone'))};
$('randomPostViews').onclick=()=>{$('postViews').value=d().post.views=rollViews('post');changed()};
$('randomPostTime').onclick=()=>{$('postTime').value=d().post.time=randomRelativeTime();v17EnforceTimes();changed()};
$('randomReplyTime').onclick=()=>{$('replyTime').value=v17TimeForParent(replyParentId?d().replies.find(x=>x.id===replyParentId):null);render()};
$('randomReplyBookmarks').onclick=()=>{$('replyBookmarks').value=compactViews(randInt(1,9999));render()};
$('commentTopicSelect').onchange=e=>{d().commentTheme=e.target.value;changed()};$('randomQuoteOne').onclick=()=>addRandomQuotes(1);$('randomQuoteThree').onclick=()=>addRandomQuotes(3);$('quoteManager').onclick=e=>{const dice=e.target.closest('[data-v18-quote-random]');if(dice){v18RandomizeQuote(dice.dataset.id,dice.dataset.v18QuoteRandom);return}const b=e.target.closest('[data-quote-action]');if(!b)return;const action=b.dataset.quoteAction;if(action==='edit')beginQuoteEdit(b.dataset.id);else if(action==='delete')removeQuote(b.dataset.id);else if(action==='save')saveQuoteEdit();else if(action==='cancel')cancelQuoteEdit()};
$('quoteManager').addEventListener('input',e=>{const el=e.target.closest('[data-quote-field]');if(!el||!quoteDraft)return;quoteDraft[el.dataset.quoteField]=el.value;renderPreviewOnly()});
$('randomCommentOne').onclick=()=>appendRandomComments(1);
$('randomCommentFive').onclick=()=>appendRandomComments(5);
$('randomReplyViews').onclick=()=>{$('replyViews').value=rollViews('reply');render()};
$('randomReplyPerson').onclick=()=>generatePerson(true);
// Random commenter identities are created in the reply editor, not the permanent library.
function refreshAvatarPreset(){let set=safeAvatarPreset(state.avatarPreset);$('avatarPresetMode').value=set.mode;$('avatarColor1').value=set.color1;$('avatarColor2').value=set.color2;$('avatarTextColor').value=set.text;$('avatarPresetDemo').innerHTML=av({name:'Nora Harper'},'sm');}
for(let [id,k] of [['avatarPresetMode','mode'],['avatarColor1','color1'],['avatarColor2','color2'],['avatarTextColor','text']]){$(id).addEventListener('input',e=>{state.avatarPreset[k]=e.target.value;avatarCache.clear();changed()})}
$('avatarPresetFile').onchange=async e=>{try{let src=await imageFile(e.target.files?.[0],500);if(src){state.avatarPreset.image=src;state.avatarPreset.mode='image';avatarCache.clear();changed()}}catch(err){toast(err.message)}e.target.value=''};
$('avatarClearBG').onclick=()=>{state.avatarPreset.image='';if(state.avatarPreset.mode==='image')state.avatarPreset.mode='system';avatarCache.clear();changed()};
$('randomTrends').onclick=()=>{randomTrendSet();queueTrendCloudSync()};
$('addTrend').onclick=()=>{if(trendItems().length>=6){toast(T('maxTrends'));return}trendItems().push({context:'',title:'',count:'0'});renderTrendControls();changed();queueTrendCloudSync()};
$('trendListEditor').addEventListener('input',e=>{let input=e.target.closest('[data-trend-field]');if(!input)return;let r=trendItems()[Number(input.dataset.index)];if(r){r[input.dataset.trendField]=input.value;changed();queueTrendCloudSync()}});
$('trendListEditor').addEventListener('click',e=>{let button=e.target.closest('[data-trend-delete]');if(!button)return;trendItems().splice(Number(button.dataset.trendDelete),1);renderTrendControls();changed();queueTrendCloudSync()});
$('postUsePerson').onclick=()=>applyPerson($('postPersonSelect').value,'post');$('replyUsePerson').onclick=()=>applyPerson($('replyPersonSelect').value,'reply');$('postSavePerson').onclick=()=>saveCurrentPerson('post');$('replySavePerson').onclick=()=>saveCurrentPerson('reply');
$('postMentionChips').onclick=$('replyMentionChips').onclick=e=>{let b=e.target.closest('[data-mention]');if(b)insertMention(b.dataset.mention,b.dataset.mentionTarget)};
for(const id of ['replyName','replyHandle','replyText','replyTime','replyLikes','replyReplies','replyReposts','replyViews','replyBookmarks'])$(id).addEventListener('input',render);$('replyVerified').addEventListener('change',render);
$('replyUseTarget').onclick=()=>{let p=personById($('replyToPersonSelect').value);if(!p)return;$('replyTo').value=p.handle;replyParentId='';render()};$('replyTo').addEventListener('input',()=>{if(replyParentId&&$('replyTo').value.replace(/^@/,'')!==(d().replies.find(x=>x.id===replyParentId)?.handle||''))replyParentId='';render()});$('clearReplyParent').onclick=()=>{replyParentId='';$('replyTo').value='';render();toast(T('parentDisabled'))};
$('personSave').onclick=()=>{let p=upsertPerson({id:'',name:$('personName').value,handle:$('personHandle').value,avatar:personAvatar,verified:$('personVerified').checked});if(!p){toast(T('needPerson'));return}clearPersonForm();persist();toast(T('peopleSaved'))};$('personCancel').onclick=clearPersonForm;$('personClearAvatar').onclick=()=>{personAvatar='';render()};
$('personSearch').addEventListener('input',renderPeopleList);
$('peopleList').addEventListener('input',e=>{const el=e.target.closest('[data-inline-field]');if(!el||!personInlineDraft)return;const k=el.dataset.inlineField;personInlineDraft[k]=el.type==='checkbox'?el.checked:el.value;renderPreviewOnly()});
$('peopleList').addEventListener('change',async e=>{const file=e.target.closest('[data-inline-upload]');if(!file||!personInlineDraft)return;try{personInlineDraft.avatar=await imageFile(file.files?.[0],320);renderPeopleList();renderPreviewOnly()}catch(err){toast(err.message)}file.value=''});
// Random identities are independent of the permanent character library.
$('randomPoolAdd').onclick=async()=>{
 const name=$('randomPoolName').value.trim().slice(0,80);
 const handle=$('randomPoolHandle').value.trim().replace(/^@/,'').toLowerCase();
 if(!name||!/^[a-z0-9_]{3,50}$/.test(handle)){toast('请输入昵称及3–50位英文、数字或下划线用户名');return}
 if(hwFixedRandomPool().some(p=>canonicalHandle(p.handle)===handle)||(state.people||[]).some(p=>canonicalHandle(p.handle)===handle)){toast('用户名已存在');return}
 const file=$('randomPoolAvatar').files?.[0];
 let avatar='';
 try{if(file)avatar=await imageFile(file,320)}catch(err){toast(err.message||'头像读取失败');return}
 if(!avatar)avatar=randomAvatarInitials(name,handle);
 state.randomCommenterPool.push({id:'legacy_commenter_'+handle,name,handle,avatar,verified:false});
 state.randomCommenterExcluded=(state.randomCommenterExcluded||[]).filter(h=>h!==handle);
 $('randomPoolName').value='';$('randomPoolHandle').value='';$('randomPoolAvatar').value='';
 changed();toast('已加入随机人物池；云端发布后同步客户端');
};
$('randomPoolGenerate').onclick=()=>{
 let candidate=null;for(let j=0;j<30;j++){const p=randomWesternPerson();if(!hwFixedRandomPool().some(q=>canonicalHandle(q.handle)===canonicalHandle(p.handle))&&!(state.people||[]).some(q=>canonicalHandle(q.handle)===canonicalHandle(p.handle))){candidate=p;break}}
 if(!candidate){toast('暂时无法生成不重复的用户名');return}
 state.randomCommenterPool=state.randomCommenterPool||[];
 state.randomCommenterPool.push({id:'legacy_commenter_'+canonicalHandle(candidate.handle),name:candidate.name,handle:candidate.handle,avatar:candidate.avatar||'',verified:!!candidate.verified});
 state.randomCommenterExcluded=(state.randomCommenterExcluded||[]).filter(h=>h!==canonicalHandle(candidate.handle));
 changed();toast('已新增随机人物');
};
// Fixed random commenters have editable nicknames, @handles and avatars, but retain
// their original cloud ID so all historical replies continue pointing to them.
$('temporaryPeopleList').onchange=async event=>{
 const input=event.target.closest('[data-random-avatar]');if(!input)return;
 const handle=canonicalHandle(input.dataset.randomAvatar);
 const person=(state.randomCommenterPool||[]).find(p=>canonicalHandle(p.handle)===handle);
 const file=input.files?.[0];if(!person||!file)return;
 try{
  const avatar=await imageFile(file,320);
  if(updateTemporaryAccountAvatar(handle,avatar)){changed();toast('头像已保存；下次云端发布只同步修改的账号')}
 }catch(err){toast(err.message||'头像读取失败')}
};
$('temporaryPeopleList').onclick=event=>{
 const save=event.target.closest('[data-random-save]');
 if(save){
  const oldHandle=canonicalHandle(save.dataset.randomSave);
  const root=$('temporaryPeopleList');
  const name=String(root.querySelector('[data-random-name="'+CSS.escape(oldHandle)+'"]')?.value||'').trim().slice(0,80);
  const handle=canonicalHandle(root.querySelector('[data-random-handle="'+CSS.escape(oldHandle)+'"]')?.value||'');
  if(!name||!/^[a-z0-9_]{3,50}$/.test(handle)){toast('请输入昵称及3–50位英文、数字或下划线用户名');return}
  const person=(state.randomCommenterPool||[]).find(p=>canonicalHandle(p.handle)===oldHandle);
  if(!person){toast('随机人物不存在');return}
  if(handle!==oldHandle&&(hwFixedRandomPool().some(p=>canonicalHandle(p.handle)===handle)||(state.people||[]).some(p=>canonicalHandle(p.handle)===handle))){toast('该@用户名已存在');return}
  const oldName=person.name;
  // Keep the existing cloud identity stable when the @handle changes.
  if(!person.id)person.id='legacy_commenter_'+oldHandle.replace(/[^a-z0-9_]/g,'').slice(0,52);
  person.name=name;person.handle=handle;
  const update=row=>{
   if(!row)return;
   if(canonicalHandle(row.handle)===oldHandle){row.name=name;row.handle=handle}
   if(handle!==oldHandle&&canonicalHandle(row.replyTo)===oldHandle)row.replyTo=handle;
  };
  for(const lang of ['zh','en']){
   const doc=state.drafts?.[lang];if(doc){update(doc.post);for(const row of [...(doc.replies||[]),...(doc.quotes||[])])update(row)}
   for(const bank of [state.profilePosts?.[lang]||{},state.profileReposts?.[lang]||{}])for(const rows of Object.values(bank))for(const post of rows||[]){update(post);for(const row of [...(post.hwThread?.replies||[]),...(post.hwThread?.quotes||[])])update(row)}
  }
  if(handle!==oldHandle){
   state.randomCommenterExcluded=Array.isArray(state.randomCommenterExcluded)?state.randomCommenterExcluded:[];
   if(!state.randomCommenterExcluded.includes(oldHandle))state.randomCommenterExcluded.push(oldHandle);
   for(const asset of state.avatarLibrary||[])if(canonicalHandle(state.avatarClaims?.[asset.id])===oldHandle)state.avatarClaims[asset.id]=handle;
  }
  changed();toast('已保存 '+oldName+' 的资料；云端发布时仅同步更改的人物');return;
 }
 const btn=event.target.closest('[data-random-remove]');if(!btn)return;
 const handle=canonicalHandle(btn.dataset.randomRemove);
 state.randomCommenterPool=(state.randomCommenterPool||[]).filter(p=>canonicalHandle(p.handle)!==handle);
 if(!Array.isArray(state.randomCommenterExcluded))state.randomCommenterExcluded=[];
 if(!state.randomCommenterExcluded.includes(handle))state.randomCommenterExcluded.push(handle);
 changed();toast('已移出随机人物池，历史评论不受影响');
};
$('peopleList').onclick=e=>{let b=e.target.closest('[data-person-action]');if(b){let a=b.dataset.personAction,id=b.dataset.id;if(a==='save')return saveInlinePerson();if(a==='cancel'){personEditingId='';personInlineDraft=null;renderPeopleList();renderPreviewOnly();return}if(a==='defaultAvatar'&&personInlineDraft){personInlineDraft.avatar=avatarBackground(personInlineDraft.name||'User',true)||makeRandomAvatarFallback(personInlineDraft.name||'User');renderPeopleList();renderPreviewOnly();return}if(a==='removeAvatar'&&personInlineDraft){personInlineDraft.avatar='';renderPeopleList();renderPreviewOnly();return}if(a==='delete'&&confirm(T('confirmDeletePerson'))){
 const removed=state.people.find(p=>p.id===id);if(!removed)return;
 state.deletedPeopleHandles=[...new Set([...(state.deletedPeopleHandles||[]),String(removed.handle||'').toLowerCase()])];
 // Only explicit user-confirmed deletions are physically removed; past retirements stay untouched.
 state.pendingHardDeleteCharacterIds=[...new Set([...(state.pendingHardDeleteCharacterIds||[]),String(removed.id)])];
 state.people=state.people.filter(p=>p.id!==id);
 if(state.viewerId===id)state.viewerId='sample_my_account';
 if(state.profileSelected===id)state.profileSelected='sample_my_account';
 if(state.userAccountId===id)state.userAccountId='sample_my_account';
 if(personEditingId===id){personEditingId='';personInlineDraft=null}
 changed();toast('已标记永久删除 '+removed.name+'；云端发布后删除人物及关联内容，实际文件由后台清理');return
}return}if(e.target.closest('input,label,select'))return;let card=e.target.closest('.person-entry[data-person-id]');if(card&&!card.classList.contains('is-editing'))openInlinePerson(card.dataset.personId)};
$('peopleList').onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.person-entry[role="button"]')){e.preventDefault();openInlinePerson(e.target.dataset.personId)}};
$('quickNewPerson').onclick=()=>{personEditingId='';personInlineDraft=null;renderPeopleList();$('personFormTitle').scrollIntoView({behavior:'smooth',block:'center'});$('personName').focus({preventScroll:true})};
$('loadExamples').onclick=()=>{let n=mergeSamplePeople();changed();toast(T('examplesAdded')+' · '+n)};
$('extractPeople').onclick=()=>{let count=0;for(const p of [d().post,...d().replies]){if(!personByHandle(p.handle)){if(upsertPerson(p))count++}else{let saved=personByHandle(p.handle);if(!saved.avatar&&p.avatar){saved.avatar=p.avatar;count++}}}changed();toast(T('peopleExtracted')+': '+count)};
function openEditorPage(which){$('workspace').classList.remove('editor-closed');tab(which);render();if(innerWidth<870)$('controls').scrollIntoView({behavior:'smooth',block:'start'})}$('fakeNavPost').onclick=()=>openEditorPage('post');$('feedContent').addEventListener('change',e=>{
 if(state.clientMode!=='developer'||!e.target.matches('[data-cloud-reply-image]'))return;
 const input=e.target,file=input.files?.[0],form=input.closest('[data-cloud-composer]'),id=form?.dataset.cloudComposer;
 if(!id||!file)return;
 if(!['image/jpeg','image/png','image/webp','image/gif'].includes(file.type)||file.size>10*1024*1024){toast('仅支持 JPG / PNG / WEBP / GIF，最大 10 MB');input.value='';return;}
 const saved=hwDevCloudReplyDrafts.get(id)||{};
 saved.body=form.querySelector('[data-cloud-reply-field="body"]')?.value||'';
 saved.characterId=form.querySelector('[data-cloud-reply-field="character"]')?.value||'';
 saved.parentId=form.querySelector('[data-cloud-reply-field="parent"]')?.value||'';
 hwDevCloudReplyDrafts.set(id,saved);
 const prev=hwDevCloudReplyImages.get(id);if(prev?.preview)URL.revokeObjectURL(prev.preview);
 hwDevCloudReplyImages.set(id,{file,preview:URL.createObjectURL(file)});
 render();
});
$('feedContent').addEventListener('click',e=>{if(e.target.closest('.compose-post-button')){clearReplyForm();openEditorPage('replies')}});
$('replyManager').onclick=e=>{let b=e.target.closest('button[data-action]');if(!b)return;let i=d().replies.findIndex(r=>r.id===b.dataset.id);if(i<0)return;let act=b.dataset.action;if(act==='reply')return startReplyTo(b.dataset.id);if(act==='edit')return editReply(b.dataset.id);if(act==='delete')return removeReplyQuick(b.dataset.id);if(act==='up'&&i>0)[d().replies[i-1],d().replies[i]]=[d().replies[i],d().replies[i-1]];if(act==='down'&&i<d().replies.length-1)[d().replies[i+1],d().replies[i]]=[d().replies[i],d().replies[i+1]];changed()};
function renderRandomAvatarPicker(){
 const who=avatarEditingHandle,row=allAccountOccurrences(who)[0];
 if(!row){closeRandomAvatarEditor();return}
 $('randomAvatarUser').innerHTML=av(row,'sm')+`<div><strong>${esc(row.name)}</strong><small>@${esc(row.handle)}</small></div>`;
 const library=state.avatarLibrary||[];
 $('randomAvatarAvailability').textContent=library.length?`${library.filter(a=>!assignedOwner(a)).length} ${T('randomAvatarAvailable')} / ${library.length}`:T('randomAvatarEmpty');
 const mine=library.find(a=>assignedOwner(a)===who&&a.src===row.avatar);
 const releaseButton=$('randomAvatarRelease');releaseButton.hidden=!mine;
 releaseButton.dataset.assetId=mine?.id||'';
 $('randomAvatarPicker').innerHTML=library.map(a=>{
  const owner=assignedOwner(a),locked=!!owner&&owner!==who;
  const note=owner?T('randomAvatarAssigned')+owner:T('randomAvatarAvailable');
  return `<div class="avatar-picker-tile"><button type="button" class="avatar-picker-option" data-avatar-choice="${esc(a.id)}" ${locked?'disabled':''} title="${esc(note)}"><img src="${esc(a.src)}" alt=""><small>${esc(a.name)}</small><small>${esc(note)}</small></button>${owner?`<button type="button" class="avatar-picker-release" data-avatar-popup-release="${esc(a.id)}" title="${esc(T('avatarReleaseHelp'))}">${esc(T('avatarReleaseShort'))}</button>`:''}</div>`;
 }).join('');
}
function openRandomAvatarEditor(id){
 const r=d().replies.find(x=>x.id===id&&x.autoGenerated);if(!r)return;
 avatarEditingHandle=canonicalHandle(r.handle);
 $('randomAvatarModal').hidden=false;renderRandomAvatarPicker();
 $('randomAvatarClose').focus({preventScroll:true});
}
function closeRandomAvatarEditor(){avatarEditingHandle='';$('randomAvatarModal').hidden=true;}
$('randomAvatarClose').onclick=closeRandomAvatarEditor;
$('randomAvatarModal').onclick=e=>{if(e.target===$('randomAvatarModal'))closeRandomAvatarEditor()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('randomAvatarModal').hidden)closeRandomAvatarEditor()});
$('randomAvatarPicker').onclick=e=>{
 const release=e.target.closest('[data-avatar-popup-release]');
 if(release){e.stopPropagation();releaseAvatarAsset(release.dataset.avatarPopupRelease);renderRandomAvatarPicker();return}
 const b=e.target.closest('[data-avatar-choice]');if(!b||!avatarEditingHandle)return;
 const item=state.avatarLibrary.find(a=>a.id===b.dataset.avatarChoice);if(!item)return;
 if(updateTemporaryAccountAvatar(avatarEditingHandle,item.src)){closeRandomAvatarEditor();toast(T('randomAvatarUpdated'))}
};
$('randomAvatarRelease').onclick=()=>{
 const id=$('randomAvatarRelease').dataset.assetId;
 if(!id)return;
 releaseAvatarAsset(id);renderRandomAvatarPicker();
};
$('randomAvatarReset').onclick=()=>{if(!avatarEditingHandle)return;
 if(updateTemporaryAccountAvatar(avatarEditingHandle,'')){closeRandomAvatarEditor();toast(T('randomAvatarUpdated'))}
};
$('randomAvatarUpload').onchange=async e=>{
 const file=e.target.files?.[0];e.target.value='';if(!file||!avatarEditingHandle)return;
 try{const src=await imageFile(file,360);
  if(updateTemporaryAccountAvatar(avatarEditingHandle,src)){closeRandomAvatarEditor();toast(T('randomAvatarUpdated'))}
 }catch(err){toast(err.message||T('badImage'))}
};
$('feedContent').onclick=e=>{let action=e.target.closest('[data-quick-action]');if(action){e.stopPropagation();let a=action.dataset.quickAction,id=action.dataset.id;if(a==='inlineedit')beginInlineReplyEdit(id);else if(a==='inlineconfirm')confirmInlineReplyEdit(id);else if(a==='inlinecancel')cancelInlineReplyEdit();else if(a==='avatar')openRandomAvatarEditor(id);else if(a==='reply')startReplyTo(id);else if(a==='edit')editReply(id);else if(a==='delete')removeReplyQuick(id);else if(a==='deletequote')removeQuote(id);else if(a==='editquote')beginQuoteEdit(id);else if(a==='clearpost')clearPostQuick();else if(a==='undoDelete')undoLastDelete();else{focusedReplyId='';render()}return}let row=e.target.closest('[data-reply-id]');if(row&&row.dataset.replyId!=='__live_reply_preview__'){focusedReplyId=focusedReplyId===row.dataset.replyId?'':row.dataset.replyId;render()}};
$('feedContent').oninput=e=>{if(e.target.matches('.inline-reply-textarea'))inlineReplyEditText=e.target.value};
$('feedContent').onkeydown=e=>{if(e.target.matches('.inline-reply-textarea')){if(e.key==='Escape'){e.preventDefault();cancelInlineReplyEdit()}else if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();confirmInlineReplyEdit(inlineReplyEditId)}return} if((e.key==='Enter'||e.key===' ')&&e.target.dataset.replyId&&e.target.dataset.replyId!=='__live_reply_preview__'){e.preventDefault();focusedReplyId=e.target.dataset.replyId;render()}};
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab(b.dataset.tab);if(b.dataset.tab==='trends')renderTrendControls();if(b.dataset.tab==='assets')renderAssetLibraries()});document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{inlineReplyEditId='';inlineReplyEditText='';closeRandomAvatarEditor();lastDeleted=null;state.lang=b.dataset.lang;editingQuoteId='';quoteDraft=null;clearReplyForm();syncFields();persist()});document.querySelectorAll('[data-theme]').forEach(b=>b.onclick=()=>{state.theme=b.dataset.theme;changed()});$('brandToggle').onclick=()=>{state.hideBrand=!state.hideBrand;changed()};$('editorToggle').onclick=()=>{let nowClosed=$('workspace').classList.toggle('editor-closed');render();if(innerWidth<870)(nowClosed?$('previewZone'):$('controls')).scrollIntoView({behavior:'smooth',block:'start'})};$('resetBtn').onclick=()=>{if(!confirm(T('resetConfirm')))return;lastDeleted=null;editingQuoteId='';quoteDraft=null;state.drafts[state.lang]=createDraft(state.lang);clearReplyForm();syncFields();persist()};
function downloadBlob(blob,name){let a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}
function parseBulk(text){
 const lines=String(text||'').replace(/\r\n?/g,'\n').split('\n');const items=[];let current=null;
 function start(kind,header,parent=''){if(current)items.push(current);const fields=header.split(/\s*\|\s*/);const head=fields.shift().trim();let name='',handle='';
 let m=head.match(/^(.+?)\s*[@＠]([a-zA-Z0-9_]+)\s*$/)||head.match(/^(.+?)\s*[（(][@＠]([a-zA-Z0-9_]+)[）)]\s*$/);
 if(m){name=m[1].trim();handle=m[2]}else{m=head.match(/^[@＠]([a-zA-Z0-9_]+)\s*(?:[|：:,-]\s*)?(.*)$/);if(m){handle=m[1];name=m[2].trim()}else{name=head}}
 if(!handle){let p=state.people.find(q=>q.name===name);if(p)handle=p.handle}
 const props={};for(let f of fields){let v=f.match(/^(.+?)\s*[=:：]\s*(.*)$/);if(v){let key=v[1].toLowerCase(),val=v[2];if(/时间|time/.test(key))props.time=val;if(/点赞|喜欢|like/.test(key))props.likes=val;if(/转发|转帖|repost/.test(key))props.reposts=val;if(/浏览|view/.test(key))props.views=val;if(/收藏|bookmark/.test(key))props.bookmarks=val;if(/回复|评论|reply/.test(key))props.replies=val}}
 current={kind,header,handle,name,parent,props,lines:[]}}
 for(let raw of lines){let line=raw.trim(),m=line.match(/^[【\[]\s*(主帖|帖子|Post|Main|评论|Comment|Reply|回复)(?:\s*(?:给|to)?\s*[@＠]([a-zA-Z0-9_]+))?\s*[】\]]\s*(.*)$/i);
 if(m){start(/^(主帖|帖子|post|main)$/i.test(m[1])?'post':'reply',m[3],m[2]||'');continue}
 // Untagged lines of the form 'Name @handle' start a new section.
 let h=line.match(/^(?:[↳>＞]\s*)?(.{1,70}?)\s+[@＠]([a-zA-Z0-9_]{2,35})(?:\s+(?:回复|to|->|→)\s*[@＠]([a-zA-Z0-9_]+))?\s*$/);
 if(h&&(!current||current.lines.length>0)&&!line.startsWith('@')){start(current?'reply':'post',h[1]+' @'+h[2],h[3]||'');continue}
 if(!current){if(!line)continue;start('post','', '');}
 current.lines.push(raw);
 }
 if(current)items.push(current);
 return items.map(x=>({...x,text:x.lines.join('\n').trim()})).filter(x=>x.text||x.handle);
}
function importFromText(){let items=parseBulk($('bulkText').value);if(!items.length){toast(T('importMissing'));return}let replacing=$('importReplace').checked, newPeople=$('importAutoPeople').checked, existing=d().replies, postItem=items.find(x=>x.kind==='post'), n=0, addedPeople=0;
 if(postItem){let profile=personByHandle(postItem.handle);const pp={...d().post,name:postItem.name||profile?.name||d().post.name,handle:postItem.handle||d().post.handle,text:postItem.text,verified:profile?.verified||false,avatar:profile?.avatar||d().post.avatar,...postItem.props};d().post=pp;if(newPeople&&postItem.handle&&!personByHandle(postItem.handle)){if(upsertPerson(pp))addedPeople++}}
 if(replacing)d().replies=[];
 let latest=new Map();if(!replacing)for(let r of existing)latest.set(r.handle.toLowerCase(),r.id);
 for(let it of items.filter(x=>x.kind!=='post').slice(0,300)){ let profile=personByHandle(it.handle),handle=it.handle||profile?.handle||'unknown',name=it.name||profile?.name||handle;const parent=it.parent.replace(/^@/,'').toLowerCase();let parentId=parent?latest.get(parent)||'':'';if(parent===d().post.handle.toLowerCase())parentId='';
 let r={id:'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,10),name,handle,text:it.text,time:it.props.time||(state.lang==='zh'?'刚刚':'now'),likes:it.props.likes||'0',replies:it.props.replies||'0',reposts:it.props.reposts||'0',views:it.props.views||'',bookmarks:it.props.bookmarks||'0',replyTo:it.parent||'',parentId,verified:profile?.verified||false,avatar:profile?.avatar||'',media:''};d().replies.push(r);latest.set(handle.toLowerCase(),r.id);n++;if(newPeople&&handle!=='unknown'&&!personByHandle(handle)){if(upsertPerson(r))addedPeople++}}
 clearReplyForm();syncFields();persist();$('bulkStatus').textContent=`${T('importDone')}: ${n} ${T('importCount')}, ${addedPeople} ${T('peopleCount')}`;toast(T('importDone')+' · '+n+' '+T('importCount'));openEditorPage('replies');
}
$('bulkImport').onclick=importFromText;$('fillExample').onclick=()=>{$('bulkText').value=state.lang==='zh'?zhExample:enExample};$('bulkFile').onchange=async e=>{let file=e.target.files?.[0];if(file){$('bulkText').value=await file.text();toast(file.name)}e.target.value=''};
$('backupBtn').onclick=()=>downloadBlob(new Blob([JSON.stringify({format:'x-post-template-editor-v14',createdAt:new Date().toISOString(),state},null,2)],{type:'application/json;charset=UTF-8'}),state.lang==='zh'?'X帖子_含图片备份.json':'X_post_with_images.json');
$('restoreBtn').onclick=()=>$('restoreInput').click();$('restoreInput').onchange=async e=>{let file=e.target.files?.[0];if(!file)return;try{let obj=JSON.parse(await file.text());let s=obj.state||obj; if(!s.drafts||!s.drafts.zh||!s.drafts.en)throw Error(T('badBackup'));for(let lang of ['zh','en']){if(!s.drafts[lang].post||!Array.isArray(s.drafts[lang].replies))throw Error(T('badBackup'));s.drafts[lang].commentTheme=['auto','romance','quidditch','houses','confession','daily'].includes(s.drafts[lang].commentTheme)?s.drafts[lang].commentTheme:'auto';s.drafts[lang].quotes=Array.isArray(s.drafts[lang].quotes)?s.drafts[lang].quotes.slice(0,40).map(q=>({id:String(q.id||'q'+Math.random()),name:String(q.name||''),handle:String(q.handle||''),time:String(q.time||''),text:String(q.text||''),likes:String(q.likes||'0'),reposts:String(q.reposts||'0'),replies:String(q.replies||'0'),views:String(q.views||'0'),bookmarks:String(q.bookmarks||'0'),avatar:validImg(q.avatar)?q.avatar:'',verified:!!q.verified})):[];s.drafts[lang].post={...createDraft(lang).post,...s.drafts[lang].post};s.drafts[lang].replies=s.drafts[lang].replies.slice(0,300).map((r,i)=>({id:String(r.id||('r'+i)),name:String(r.name||''),handle:String(r.handle||''),text:String(r.text||''),time:String(r.time||''),likes:String(r.likes||'0'),replies:String(r.replies||'0'),reposts:String(r.reposts||'0'),views:String(r.views||''),bookmarks:String(r.bookmarks||'0'),replyTo:String(r.replyTo||''),parentId:String(r.parentId||''),verified:!!r.verified,avatar:validImg(r.avatar)?r.avatar:'',media:validImg(r.media)?r.media:'',autoGenerated:!!r.autoGenerated}));for(let key of ['avatar','media'])if(!validImg(s.drafts[lang].post[key]))s.drafts[lang].post[key]='';inferReplyParents(s.drafts[lang].replies,s.drafts[lang].post.handle)}lastDeleted=null;editingQuoteId='';quoteDraft=null;state={lang:s.lang==='en'?'en':'zh',theme:s.theme==='dark'?'dark':'light',hideBrand:!!s.hideBrand,avatarPreset:safeAvatarPreset(s.avatarPreset),people:Array.isArray(s.people)?s.people.slice(0,500).map(safePerson).filter(Boolean):[],avatarLibrary:safeAssetList(s.avatarLibrary,80),avatarClaims:s.avatarClaims&&typeof s.avatarClaims==='object'&&!Array.isArray(s.avatarClaims)?{...s.avatarClaims}:{},mediaLibrary:safeAssetList(s.mediaLibrary,80),commentLibrary:safeTextList(s.commentLibrary),mediaChance:[0,.15,.30,.50,.75].includes(Number(s.mediaChance))?Number(s.mediaChance):.30,repeatChance:Number.isFinite(Number(s.repeatChance))?Math.max(0,Math.min(.30,Number(s.repeatChance))):.20,viewerId:String(s.viewerId||'sample_my_account'),samplePeopleLoaded:!!s.samplePeopleLoaded,officialVerifiedV12:!!s.officialVerifiedV12,drafts:s.drafts,viewMode:s.viewMode,profileSelected:s.profileSelected,profilePages:s.profilePages||{},profilePosts:s.profilePosts||{zh:{},en:{}},profileLikes:s.profileLikes||{zh:{},en:{}},profileReposts:s.profileReposts||{zh:{},en:{}},userComments:s.userComments||{zh:{},en:{}},userBookmarks:s.userBookmarks||{zh:[],en:[]},userReplyLikes:s.userReplyLikes||{zh:[],en:[]},userAccountId:s.userAccountId||'sample_my_account',userLocalAvatar:s.userLocalAvatar??null,userLocalAvatarBase:s.userLocalAvatarBase||'',userFollowing:Array.isArray(s.userFollowing)?s.userFollowing:[],u26Notice:!!s.u26Notice,clientMode:s.clientMode||'developer',userNav:s.userNav||'home',userViewedId:s.userViewedId||'',userFocus:s.userFocus||'',userProfileTab:s.userProfileTab||'posts',u23DmOwnerMigrated:!!s.u23DmOwnerMigrated,pendingHardDeleteCharacterIds:Array.isArray(s.pendingHardDeleteCharacterIds)?s.pendingHardDeleteCharacterIds:[],deletedPeopleHandles:Array.isArray(s.deletedPeopleHandles)?s.deletedPeopleHandles:[],hwV40WeasleyRetirementDone:!!s.hwV40WeasleyRetirementDone,profileTab:s.profileTab,viewMode:s.viewMode||'thread',dmThreads:Array.isArray(s.dmThreads)?s.dmThreads:[],dmSelected:s.dmSelected||"",dmFilter:s.dmFilter||"all",dmSeeded:!!s.dmSeeded};if(!state.samplePeopleLoaded)mergeSamplePeople();hwV40ApplyRetiredCast();upgradeLegacySampleNames();upgradeOfficialNames();ensureOfficialVerified();for(const lg of ['zh','en'])inferReplyParents(state.drafts[lg].replies,state.drafts[lg].post.handle);avatarCache.clear();reconcileAvatarClaims();clearReplyForm();syncFields();renderAssetLibraries();if(typeof pvFillControls==='function')pvFillControls(true);persist();toast(T('restored'))}catch(err){toast(err.message||T('badBackup'))}e.target.value=''};
/* Safe, local-only migration. The uploaded JSON is never stored in the public GitHub repository. */
(function(){
 const restoreInput=$('restoreInput'),originalRestore=restoreInput.onchange;
 const restoreButton=$('restoreBtn');if(!restoreButton||!originalRestore)return;
 const btn=document.createElement('button');btn.type='button';btn.className='toolbtn';btn.textContent='🧳 安全迁移旧站备份';
 btn.title='自动保存 GitHub 本地草稿后，非破坏性合并旧站 JSON';restoreButton.insertAdjacentElement('afterend',btn);
 const picker=document.createElement('input');picker.type='file';picker.accept='.json,application/json';picker.hidden=true;document.body.appendChild(picker);
 const union=(a,b,key)=>{const used=new Set(),out=[];for(const item of [...(Array.isArray(a)?a:[]),...(Array.isArray(b)?b:[])]){if(!item)continue;const id=String(key(item)||'');if(id&&used.has(id))continue;if(id)used.add(id);out.push(item);}return out};
 const mergeBank=(a,b)=>{const out={zh:{},en:{}};for(const lang of ['zh','en'])for(const key of new Set([...Object.keys(a?.[lang]||{}),...Object.keys(b?.[lang]||{})])){const x=a?.[lang]?.[key],y=b?.[lang]?.[key];out[lang][key]=(Array.isArray(x)||Array.isArray(y))?union(x,y,z=>z.id||JSON.stringify([z.text,z.time,z.authorId]).slice(0,250)):x??y;}return out;};
 btn.onclick=()=>picker.click();
 picker.onchange=async()=>{
  const file=picker.files?.[0];if(!file)return;btn.disabled=true;
  try{
   const obj=JSON.parse(await file.text()),old=obj.state||obj;
   if(!Array.isArray(old.people)||!old.drafts?.zh?.post||!old.drafts?.en?.post)throw Error('请选择完整的旧网站 JSON 备份');
   const cur=window.hwLegacySnapshot?.()||state;
   if(!cur?.drafts)throw Error('当前编辑器尚未准备好');
   downloadBlob(new Blob([JSON.stringify({format:'x-post-template-editor-v14',createdAt:new Date().toISOString(),state:cur})],{type:'application/json;charset=utf-8'}),'GitHub迁移前自动备份.json');
   const merged={...cur,...old,
    people:union(old.people,cur.people,x=>x.id||x.handle),
    avatarLibrary:union(old.avatarLibrary,cur.avatarLibrary,x=>x.id||x.src),
    mediaLibrary:union(old.mediaLibrary,cur.mediaLibrary,x=>x.id||x.src),
    commentLibrary:union(old.commentLibrary,cur.commentLibrary,x=>x.id||x.text),
    avatarClaims:{...(cur.avatarClaims||{}),...(old.avatarClaims||{})},
    profilePages:{...(cur.profilePages||{}),...(old.profilePages||{})},
    profilePosts:mergeBank(old.profilePosts,cur.profilePosts),
    profileLikes:mergeBank(old.profileLikes,cur.profileLikes),
    profileReposts:mergeBank(old.profileReposts,cur.profileReposts),
    userComments:mergeBank(old.userComments,cur.userComments),
    userBookmarks:old.userBookmarks||cur.userBookmarks,
    userReplyLikes:old.userReplyLikes||cur.userReplyLikes,
    dmThreads:union(old.dmThreads,cur.dmThreads,x=>x.id||x.ownerId+':'+x.contactId),
    clientMode:'developer',viewMode:'thread',lang:'zh'
   };
   const synthetic={target:{files:[new File([JSON.stringify({format:'x-post-template-editor-v14',state:merged})],'merged-hogwarts.json',{type:'application/json'})],value:''}};
   localStorage.setItem('hw-gh-migration-first-publish','1');
   const auto=document.getElementById('hwCloudAuto');if(auto?.checked){auto.checked=false;auto.dispatchEvent(new Event('change',{bubbles:true}));}
   await originalRestore(synthetic);
   if((window.hwLegacySnapshot?.().people||[]).length<old.people.length)throw Error('恢复后人物数量异常，请使用自动备份恢复');
   alert('✅ 旧版人物、图片、帖子、私信草稿已合并到本浏览器。当前 GitHub 草稿也已自动下载备份。检查无误后再点云端发布；首次发布不会删除云端旧内容。');
  }catch(e){alert('迁移未完成：'+(e?.message||e));}finally{btn.disabled=false;picker.value='';}
 };
})();
// Native Canvas PNG export. No CDN, screenshot permission, or external assets required.
function font(n,weight=400){return `${weight} ${n}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", Arial, sans-serif`}
function splitLine(ctx,text,max,size,weight=400){ctx.font=font(size,weight);const out=[];for(const raw of String(text??'').split('\n')){if(raw===''){out.push('');continue}let word='';for(const ch of Array.from(raw)){let trial=word+ch;if(word&&ctx.measureText(trial).width>max){out.push(word);word=ch}else word=trial}out.push(word)}return out}
function rounded(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function write(ctx,text,x,y,n=15,color='#0f1419',weight=400,maxWidth){ctx.fillStyle=color;ctx.font=font(n,weight);ctx.textBaseline='top';ctx.fillText(String(text??''),x,y,maxWidth??10000)}
const canvasIcon={};
function loadedSvg(iconName,color){let key=iconName+'|'+color;if(canvasIcon[key])return canvasIcon[key];const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${iconPaths[iconName]}</svg>`;
canvasIcon[key]=loadImage('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)).catch(()=>null);return canvasIcon[key]}
function drawIcon(ctx,imgs,k,x,y,sz=20){let obj=imgs[k];if(obj)ctx.drawImage(obj,x,y,sz,sz)}
function drawVerified(ctx,x,y,sz=16,badgeType='blue'){ctx.save();ctx.translate(x+sz/2,y+sz/2);ctx.beginPath();const spikes=12;for(let i=0;i<spikes*2;i++){let a=-Math.PI/2+i*Math.PI/spikes,r=sz*(i%2===0?.50:.424);if(i===0)ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);else ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath();ctx.fillStyle=({blue:'#1d9bf0',gold:'#e8ae31',gray:'#7a838d',affiliate:'#5d8bca'})[badgeType]||'#1d9bf0';ctx.fill();ctx.beginPath();ctx.moveTo(-sz*.24,0);ctx.lineTo(-sz*.065,sz*.18);ctx.lineTo(sz*.28,-sz*.22);ctx.strokeStyle='#ffffff';ctx.lineWidth=sz*.135;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();ctx.restore()}
function drawAvatar(ctx,images,src,x,y,diam){ctx.save();rounded(ctx,x,y,diam,diam,diam/2);ctx.clip();let im=images[src];if(im){let ratio=Math.max(diam/im.naturalWidth,diam/im.naturalHeight),w=im.naturalWidth*ratio,h=im.naturalHeight*ratio;ctx.drawImage(im,x+(diam-w)/2,y+(diam-h)/2,w,h)}else{ctx.fillStyle='#cfd9de';ctx.fillRect(x,y,diam,diam);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x+diam*.5,y+diam*.31,diam*.20,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(x+diam*.5,y+diam*.94,diam*.35,diam*.31,0,0,Math.PI*2);ctx.fill()}ctx.restore()}
function imageHeight(images,src,width,maxH){let im=images[src];if(!im)return 0;return Math.max(105,Math.min(maxH,Math.round(width*im.naturalHeight/im.naturalWidth)))}
function drawMedia(ctx,images,src,x,y,w,h,border){let im=images[src];if(!im)return;ctx.save();rounded(ctx,x,y,w,h,15);ctx.clip();let ratio=Math.max(w/im.naturalWidth,h/im.naturalHeight),dw=im.naturalWidth*ratio,dh=im.naturalHeight*ratio;ctx.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh);ctx.restore();ctx.strokeStyle=border;ctx.lineWidth=1;rounded(ctx,x+.5,y+.5,w-1,h-1,15);ctx.stroke()}
function horLine(ctx,y,border){ctx.strokeStyle=border;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,y+.5);ctx.lineTo(600,y+.5);ctx.stroke()}
function textLines(ctx,lines,x,y,size,lh,color,weight=400){lines.forEach((line,index)=>write(ctx,line,x,y+index*lh,size,color,weight))}
function mentionLines(ctx,lines,x,y,size,lh,color,accent){for(let i=0;i<lines.length;i++){let cursor=x;for(let chunk of String(lines[i]).split(/(@[A-Za-z0-9_]+)/g)){if(!chunk)continue;const isMention=/^@[A-Za-z0-9_]+$/.test(chunk);write(ctx,chunk,cursor,y+i*lh,size,isMention?accent:color);ctx.font=font(size);cursor+=ctx.measureText(chunk).width}}}
function renderFullPageCanvas(center,centerHeight,icons,images,theme){
  const {bg,ink,sub,border,accent,dark}=theme, scale=1.5;
  if(centerHeight>12000)throw Error(state.lang==='zh'?'整页图片过长，请减少部分内容后重试':'The full page is too long to export');
  const out=document.createElement('canvas');out.width=Math.round(1150*scale);out.height=Math.ceil(centerHeight*scale);
  const c=out.getContext('2d');c.scale(scale,scale);c.fillStyle=bg;c.fillRect(0,0,1150,centerHeight);
  c.drawImage(center,240,0,600,centerHeight);
  c.strokeStyle=border;c.lineWidth=1;
  c.beginPath();c.moveTo(239.5,0);c.lineTo(239.5,centerHeight);c.moveTo(840.5,0);c.lineTo(840.5,centerHeight);c.stroke();
  if(!state.hideBrand)write(c,'𝕏',28,14,30,ink);
  const navIcon=['home','search','bell','mail','bookmark','user','more'], navList=I[state.lang].nav;
  navList.forEach((name,i)=>{let yy=76+i*59;drawIcon(c,icons,navIcon[i],21,yy,25);write(c,name,65,yy+1,19,ink,i===(state.viewMode==='profile'?5:0)?750:450,163)});
  c.fillStyle=accent;rounded(c,17,552,192,49,25);c.fill();write(c,T('postButton'),93,566,16,'#fff',750,105);
  // Logged-in user profile in left sidebar: first-person account view
  let userY=Math.max(652,Math.min(centerHeight-74,790));const p=viewerPerson();
  drawAvatar(c,images,avatarSrc(p),17,userY,41);write(c,p.name,68,userY+2,14,ink,750,124);write(c,tag(p.handle),68,userY+23,13,sub,400,124);drawIcon(c,icons,'more',203,userY+13,17);
  // Right sidebar is laid out as the live page, not as a separate promotional template
  c.fillStyle=dark?'#202327':'#eff3f4';rounded(c,864,9,269,43,22);c.fill();drawIcon(c,icons,'search',881,20,19);write(c,T('search'),909,23,14,sub);
  function widget(x,y,w,h){c.fillStyle=dark?'#16181c':'#f7f9f9';rounded(c,x,y,w,h,16);c.fill()}
   const trends=trendItems(),cardHeight=Math.max(89,64+trends.length*78);widget(864,70,270,cardHeight);write(c,T('trends'),879,88,19,ink,750,238);
  trends.forEach((trend,i)=>{let yy=137+i*78;write(c,trend.context||'',879,yy,12,sub,400,235);write(c,trend.title||'',879,yy+22,14,ink,750,238);write(c,(trend.count||'0')+' '+T('posts'),879,yy+44,12,sub,400,238)});
  return out;
}
async function exportPng(mode='post'){const btn=$(mode==='all'?'exportFullBtn':'exportBtn'),old=btn.textContent;btn.disabled=true;btn.textContent=T('working');try{
const p={...previewProfile(d().post),text:previewMentionText(d().post.text)},replies=orderedReplies().map(({r,depth})=>({r:previewReplyModel(r),depth})),quotes=quoteList().map(quotePreview);const images={},sourceImages=[avatarSrc(p),p.media,avatarSrc(viewerPerson()),...replies.flatMap(({r})=>[avatarSrc(r),r.media]),...quotes.map(q=>avatarSrc(q))].filter(validImg);await Promise.all([...new Set(sourceImages)].map(async src=>{try{images[src]=await loadImage(src)}catch{}}));
const dark=state.theme==='dark',bg=dark?'#000000':'#ffffff',ink=dark?'#e7e9ea':'#0f1419',sub=dark?'#71767b':'#536471',border=dark?'#2f3336':'#eff3f4',accent='#1d9bf0';
const icons={};await Promise.all(['back','comment','repeat','heart','views','bookmark','share','home','search','bell','mail','user','more','map-pin','link','calendar-days'].map(async k=>icons[k]=await loadedSvg(k,sub)));
const m=document.createElement('canvas').getContext('2d');m.font=font(22);const postLines=splitLine(m,p.text,568,22),postTextH=postLines.length*30;
let y=54+14+45+15+postTextH+15;const postMediaH=imageHeight(images,p.media,568,440);if(postMediaH)y+=postMediaH+12;y+=43+46+49;const mainEnd=y; y+=83;
const replyLayouts=replies.map(({r,depth})=>{let indent=Math.min(depth,2)*22;let replyLines=splitLine(m,r.text,498-indent,15);let replyToH=r.replyTo?23:0;let mediaH=imageHeight(images,r.media,498-indent,310);let bottom=20+20+replyToH+(replyLines.length||1)*21+Math.max(7,mediaH?mediaH+14:7)+28+10;let h=Math.max(108,bottom);y+=h;return{r,depth,replyLines,replyToH,mediaH,h}});
 const originalPreview=splitLine(m,p.text,490,13).slice(0,3);
 const quoteLayouts=quotes.map(q=>{const lines=splitLine(m,q.text,495,15),h=66+lines.length*22+18+40+originalPreview.length*18+24+40; y+=h;return{q,lines,h}});
 if(quotes.length)y+=49;
 y+=51;
if(y>17000)throw Error(state.lang==='zh'?'内容太长，请减少评论或图片后再导出':'Thread too long: please shorten it before export');
const scale=2;let cv=document.createElement('canvas');cv.width=1200;cv.height=Math.ceil(y*scale);let c=cv.getContext('2d');c.scale(scale,scale);c.fillStyle=bg;c.fillRect(0,0,600,y);
// Post detail header
c.fillStyle=bg;c.fillRect(0,0,600,54);drawIcon(c,icons,'back',20,17,20);write(c,T('post'),72,16,20,ink,750);if(!state.hideBrand)write(c,'𝕏',550,12,24,ink,400);horLine(c,53,border);
let cy=68;drawAvatar(c,images,avatarSrc(p),16,cy,45);write(c,p.name,71,cy+5,15,ink,750,435);if(p.verified){c.font=font(15,750);drawVerified(c,76+Math.min(410,c.measureText(p.name).width),cy+6,16,p.badgeType)}write(c,tag(p.handle),71,cy+25,14,sub);write(c,'···',557,cy+2,21,sub,600);cy+=60;
mentionLines(c,postLines,16,cy,22,30,ink,accent);cy+=postTextH+15;if(postMediaH){drawMedia(c,images,p.media,16,cy,568,postMediaH,border);cy+=postMediaH+12}
write(c,p.time,16,cy+9,14,sub);c.font=font(14);const dateWidth=Math.min(390,c.measureText(p.time).width);write(c,'·',16+dateWidth+5,cy+9,14,sub);write(c,p.views||'0',33+dateWidth,cy+9,14,ink,700);let viewWidth=c.measureText(p.views||'0').width;write(c,T('views'),38+dateWidth+viewWidth,cy+9,14,sub);cy+=43;
horLine(c,cy,border);write(c,p.reposts||'0',16,cy+13,14,ink,750);c.font=font(14,750);let ww=c.measureText(p.reposts||'0').width;write(c,T('reposts'),21+ww,cy+13,14,sub);let a=21+ww+c.measureText(T('reposts')).width+23;write(c,p.likes||'0',a,cy+13,14,ink,750);c.font=font(14,750);let likeWW=c.measureText(p.likes||'0').width;write(c,T('likes'),a+likeWW+5,cy+13,14,sub);cy+=46;
horLine(c,cy,border);const iconRow=[['comment',16,p.replies],['repeat',139,p.reposts],['heart',260,p.likes],['bookmark',393,p.bookmarks],['share',552,'']];iconRow.forEach(([ic,x,num])=>{drawIcon(c,icons,ic,x,cy+14,20);if(num)write(c,num,x+25,cy+18,12,sub)});cy+=49;horLine(c,cy,border);
// Reply composer
let cm=cy;drawAvatar(c,images,avatarSrc(viewerPerson()),16,cm+17,40);write(c,T('compose'),68,cm+30,17,sub);c.fillStyle=accent;rounded(c,518,cm+22,65,33,18);c.fill();write(c,T('reply'),538,cm+29,13,'#fff',750,45);cy+=83;horLine(c,cy,border);
// Replies
for(const l of replyLayouts){let r=l.r,rrY=cy,indent=Math.min(l.depth,2)*22;if(indent){c.strokeStyle=border;c.lineWidth=2;c.beginPath();c.moveTo(15+indent,rrY);c.lineTo(15+indent,rrY+l.h);c.stroke()}drawAvatar(c,images,avatarSrc(r),16+indent,rrY+13,40);let xx=66+indent;write(c,r.name,xx,rrY+13,15,ink,750,210);c.font=font(15,750);let nameW=Math.min(210,c.measureText(r.name).width);if(r.verified)drawVerified(c,xx+nameW+3,rrY+14,15,r.badgeType);let handleX=xx+nameW+(r.verified?22:7);write(c,tag(r.handle)+' · '+r.time,handleX,rrY+14,13,sub,400,600-handleX-29);write(c,'···',558,rrY+11,17,sub);let yy=rrY+35;if(r.replyTo){write(c,T('replying'),xx,yy,13,sub);c.font=font(13);let repW=c.measureText(T('replying')).width;write(c,tag(r.replyTo),xx+repW+5,yy,13,accent);yy+=l.replyToH}mentionLines(c,l.replyLines,xx,yy,15,21,ink,accent);yy+=l.replyLines.length*21+8;if(l.mediaH){drawMedia(c,images,r.media,xx,yy,498-indent,l.mediaH,border);yy+=l.mediaH+13}const iconY=rrY+l.h-28;[['comment',xx,r.replies],['repeat',xx+109,r.reposts],['heart',xx+224,r.likes],['views',xx+334,r.views],['bookmark',xx+432,r.bookmarks],['share',xx+486,'']].forEach(([ic,ix,num])=>{drawIcon(c,icons,ic,ix,iconY,16);if(num)write(c,num,ix+20,iconY+1,11,sub)});cy+=l.h;horLine(c,cy,border)}
if(quotes.length){
 horLine(c,cy,border);write(c,T('quoteSection')+' · '+quotes.length,18,cy+15,16,ink,750);cy+=49;
 for(const l of quoteLayouts){const q=l.q,yy=cy;
 drawAvatar(c,images,avatarSrc(q),17,yy+13,42);
 write(c,q.name,70,yy+14,15,ink,750,230);c.font=font(15,750);
 let nm=Math.min(230,c.measureText(q.name).width);
 write(c,tag(q.handle)+' · '+q.time,77+nm,yy+15,12,sub,400,590-77-nm);
 drawIcon(c,icons,'repeat',70,yy+42,14);write(c,T('quoteBy'),91,yy+44,12,sub);
 mentionLines(c,l.lines,70,yy+66,15,22,ink,accent);
 const by=yy+66+l.lines.length*22+12;
 c.strokeStyle=border;c.lineWidth=1;rounded(c,70,by,504,44+originalPreview.length*18+13,13);c.stroke();
 write(c,p.name,82,by+10,13,ink,750,230);c.font=font(13,750);let mn=Math.min(230,c.measureText(p.name).width);write(c,tag(p.handle),90+mn,by+10,12,sub,400,475-mn);
 mentionLines(c,originalPreview,82,by+35,13,18,ink,accent);
 const actionY=yy+l.h-25;[['comment',70,q.replies],['repeat',166,q.reposts],['heart',268,q.likes],['views',376,q.views||'0'],['bookmark',483,q.bookmarks||'0']].forEach(([k,x,num])=>{drawIcon(c,icons,k,x,actionY,16);write(c,num,x+22,actionY+1,11,sub)});
 cy+=l.h;horLine(c,cy,border)
 }
}
write(c,T('showMore'),16,cy+17,14,accent);
if(mode==='all')cv=renderFullPageCanvas(cv,y,icons,images,{bg,ink,sub,border,accent,dark});
await new Promise((resolve,reject)=>cv.toBlob(blob=>{if(!blob)reject(Error('PNG rendering failed'));else{downloadBlob(blob,mode==='all'?(state.lang==='zh'?'X整页_第一视角.png':'X-full-page.png'):(state.lang==='zh'?'X帖子截图.png':'X-post-screenshot.png'));resolve()}},'image/png'));
toast(T('exported'))}catch(err){console.error(err);toast((state.lang==='zh'?'导出失败：':'Export failed: ')+(err.message||String(err)))}finally{btn.disabled=false;btn.textContent=T('export')}}
$('exportBtn').onclick=()=>exportPng('post');$('exportFullBtn').onclick=()=>exportPng('all');

// V15 — in-page composer, profile/media editors and clickable metrics.
let v15Compose=null, v15PostEditing=false, v15MetricPopover=null, v15MediaTarget=null, v15ProfileTarget=null, v15ProfileDraft=null;
const v15I={zh:{newMessage:'＋ 新建评论',reply:'回复',post:'发布评论',cancel:'取消',confirm:'确认',addImage:'＋ 添加图片',changeImage:'更换图片',chooseMedia:'选择 / 上传图片',removeMedia:'移除图片',type:'写下评论…',editProfile:'编辑人物信息',save:'保存并同步',name:'昵称',handle:'@用户名',verified:'认证标记',usePerson:'选用已保存人物',savePerson:'加入人物库',avatar:'头像',changeAvatar:'上传头像',noImg:'没有可选图库图片，可以直接上传',value:'修改数值',now:'刚刚',imageHint:'点击图片即可更换；上传后会保存到帖子。',help:'点姓名编辑人物、点数字修改数据、点图片添加或替换；点击引用转发正文就地修改。',empty:'请填写评论或添加图片。',duplicate:'该 @用户名已被其他人物占用。',editPost:'点击修改主帖正文',add:'添加',time:'时间'},en:{newMessage:'+ New reply',reply:'Reply',post:'Post reply',cancel:'Cancel',confirm:'Save',addImage:'+ Add photo',changeImage:'Change photo',chooseMedia:'Choose or upload image',removeMedia:'Remove image',type:'Write a reply…',editProfile:'Edit profile',save:'Save and sync',name:'Display name',handle:'@handle',verified:'Verified',usePerson:'Use saved profile',savePerson:'Add to People',avatar:'Avatar',changeAvatar:'Upload avatar',noImg:'Upload an image to get started',value:'Edit count',now:'now',imageHint:'Click to replace an image.',help:'Click names, counts, images, comments or quote reposts to edit.',empty:'Write a reply or add an image.',duplicate:'Handle already in use.',editPost:'Click to edit post',add:'Add',time:'Time'}};
const v15t=k=>v15I[state.lang][k]||k;
function v15Id(){return 'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,9)}
function v15Stop(e){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation()}
function v15ReplaceNode(a,b){if(a&&a.parentNode)a.parentNode.replaceChild(b,a)}
function v15PersonOptions(selected){return savedPeople().map(p=>`<option value="${esc(p.id)}" ${p.handle===selected?'selected':''}>${esc(p.name)} @${esc(p.handle)}</option>`).join('')}
function v15NewCompose(parentId=''){
 const viewer=viewerPerson();v15Compose={parentId,name:viewer.name||'',handle:viewer.handle||'',avatar:viewer.avatar||'',verified:!!viewer.verified,text:'',media:'',selectedId:personByHandle(viewer.handle)?.id||'',time:state.lang==='zh'?'刚刚':'now'};
 renderPreviewOnly();const box=$('feedContent').querySelector('.v15-compose-body textarea');if(box)box.focus({preventScroll:true});
}
function v15ComposerHTML(){if(!v15Compose)return `<div class="v15-compose-empty" data-v15="new"><span>${esc(v15t('type'))}</span><button type="button" data-v15="new">${esc(v15t('newMessage'))}</button></div>`;
 const q=v15Compose;
 return `<div class="v15-compose ${q.parentId?'nested':''}" data-v15-compose="1">${av(q,'sm')}<div class="v15-compose-body"><div class="v15-compose-row"><select data-v15-compose-field="person"><option value="">${esc(v15t('usePerson'))}</option>${'<optgroup label="正式人物库">'+savedPeople().map(p=>`<option value="${esc(p.id)}" ${q.selectedId===p.id?'selected':''}>${esc(p.name)} @${esc(p.handle)}</option>`).join('')+'</optgroup>'}${'<optgroup label="🎲 随机人物库">'+hwFixedRandomPool().map(p=>`<option value="${esc(p.id||'legacy_commenter_'+canonicalHandle(p.handle))}" ${q.selectedId===(p.id||'legacy_commenter_'+canonicalHandle(p.handle))?'selected':''}>${esc(p.name)} @${esc(p.handle)}</option>`).join('')+'</optgroup>'}</select><input data-v15-compose-field="name" aria-label="${esc(v15t('name'))}" value="${esc(q.name)}"><input data-v15-compose-field="handle" aria-label="${esc(v15t('handle'))}" value="${esc(q.handle)}"></div><div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:6px 0"><label style="font-size:12px">＠ 提及人物 <select data-v15-compose-field="mention" aria-label="选择要@的人物" style="padding:6px;border:1px solid var(--stroke);border-radius:8px"><option value="">选择 @ 对象</option>${[...new Map([d().post,...d().replies,...savedPeople(),...hwFixedRandomPool()].filter(p=>p?.handle).map(p=>[canonicalHandle(p.handle),p])).values()].map(p=>`<option value="${esc(canonicalHandle(p.handle))}">@${esc(canonicalHandle(p.handle))} · ${esc(p.name||'')}</option>`).join('')}</select></label><small style="color:var(--muted)">选择后插入评论文字，不改变楼层</small></div>${q.parentId?`<small style="color:var(--accent)">${esc(T('replying'))} @${esc(d().replies.find(x=>x.id===q.parentId)?.handle||d().post.handle)}</small>`:''}<textarea data-v15-compose-field="text" placeholder="${esc(v15t('type'))}">${esc(q.text)}</textarea>${q.media?`<img class="preview-img" src="${esc(q.media)}" data-v15="image" data-scope="compose" alt=""/>`:''}<div class="v15-compose-ctl"><div class="v15-media-controls"><button data-v15="image" data-scope="compose" type="button">${esc(q.media?v15t('changeImage'):v15t('addImage'))}</button></div><div><button data-v15="cancel-compose" type="button">${esc(v15t('cancel'))}</button> <button data-v15="save-compose" type="button" class="primary">${esc(v15t('post'))}</button></div></div></div></div>`;
}
function v15SaveCompose(){if(!v15Compose)return;const q=v15Compose;if(!q.text.trim()&&!q.media){toast(v15t('empty'));return}const handle=String(q.handle||'').replace(/^@/,'').replace(/[^A-Za-z0-9_]/g,'').slice(0,50)||'anonymous';const parent=d().replies.find(x=>x.id===q.parentId);d().replies.push({id:v15Id(),name:q.name.trim()||(state.lang==='zh'?'匿名用户':'Anonymous'),handle,text:q.text.trim(),time:v17ClampNewTime(q.time,parent),likes:'0',replies:'0',reposts:'0',views:'0',bookmarks:'0',replyTo:parent?parent.handle:'',parentId:parent?parent.id:'',verified:q.verified,avatar:q.avatar,media:q.media,autoGenerated:false});v15Compose=null;changed();toast(T('commentAdded'))}
function v15Modal(content){v15RemovePopover();document.querySelector('#v15ModalLayer')?.remove();const el=document.createElement('div');el.id='v15ModalLayer';el.className='v15-modal-backdrop';el.innerHTML=`<section class="v15-modal" role="dialog" aria-modal="true">${content}</section>`;document.body.appendChild(el);el.addEventListener('click',e=>{if(e.target===el)v15CloseModal()});return el}
function v15CloseModal(){document.querySelector('#v15ModalLayer')?.remove();v15ProfileTarget=null;v15ProfileDraft=null;if(personEditingId&&personInlineDraft){personEditingId='';personInlineDraft=null}renderPreviewOnly()}
function v15OpenMedia(scope,id=''){
 v15MediaTarget={scope,id};const libs=state.mediaLibrary||[];
 const layer=v15Modal(`<h3>${esc(v15t('chooseMedia'))}</h3><p>${esc(v15t('imageHint'))}</p><div><label class="smallbutton primary" for="v15UploadMedia" style="display:inline-block;cursor:pointer;color:var(--ink)">＋ ${esc(T('uploadMedia'))}</label><input id="v15UploadMedia" type="file" accept="image/*" hidden><button type="button" id="v15RemoveMedia">${esc(v15t('removeMedia'))}</button></div><div class="v15-library-grid">${libs.map(x=>`<button type="button" data-v15-media-src="${esc(x.id)}" title="${esc(x.name)}"><img src="${esc(x.src)}" alt="${esc(x.name)}"></button>`).join('')}</div>${!libs.length?`<p>${esc(v15t('noImg'))}</p>`:''}<div class="v15-modal-actions"><button type="button" id="v15MediaCancel">${esc(v15t('cancel'))}</button></div>`);
 layer.querySelector('#v15MediaCancel').onclick=v15CloseModal;
 layer.querySelector('#v15RemoveMedia').onclick=()=>v15ApplyMedia('');
 layer.querySelectorAll('[data-v15-media-src]').forEach(b=>b.onclick=()=>{const asset=state.mediaLibrary.find(a=>a.id===b.dataset.v15MediaSrc);if(asset)v15ApplyMedia(asset.src)});
 layer.querySelector('#v15UploadMedia').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{const src=await imageFile(file,1500);v15ApplyMedia(src)}catch(err){toast(err.message)}};
}
function v15ApplyMedia(src){if(!v15MediaTarget)return;const {scope,id}=v15MediaTarget;if(scope==='post'){d().post.media=src;$('postMediaThumb').hidden=!src;}else if(scope==='compose'){if(v15Compose)v15Compose.media=src}else if(scope==='reply'){const r=d().replies.find(x=>x.id===id);if(r)r.media=src}v15CloseModal();changed()}
function v15ProfileItem(scope,id){if(scope==='post')return d().post;if(scope==='quote')return quoteList().find(x=>x.id===id);return d().replies.find(x=>x.id===id)}
function v15OpenProfile(scope,id=''){
 const item=v15ProfileItem(scope,id);if(!item)return;const saved=personByHandle(item.handle)||(String(item.handle||'').toLowerCase()==='pucey7'?personByHandle('adrianpucey'):null);v15ProfileTarget={scope,id,old:{...item},savedId:saved?.id||''};v15ProfileDraft={name:item.name,handle:item.handle,avatar:item.avatar||'',verified:!!item.verified,badgeType:saved?.badgeType||item.badgeType||'blue',saveToPeople:!!saved||scope==='post'||(scope==='reply'&&!item.autoGenerated)};
 const layer=v15Modal(`<h3>${esc(v15t('editProfile'))}</h3><div style="display:flex;align-items:center;gap:12px">${av(item,'sm')}<small style="color:var(--muted)">@${esc(item.handle)}</small></div><div class="v15-two"><div><label>${esc(v15t('name'))}</label><input id="v15ProfileName" value="${esc(item.name)}" maxlength="80"></div><div><label>${esc(v15t('handle'))}</label><input id="v15ProfileHandle" value="${esc(item.handle)}" maxlength="50"></div></div><label><input id="v15ProfileVerified" type="checkbox" ${item.verified?'checked':''}> ${esc(v15t('verified'))}</label><label>${state.lang==='zh'?'标记类型':'Badge type'} <select id="v23BadgeType"><option value="blue" ${v15ProfileDraft.badgeType==='blue'?'selected':''}>${state.lang==='zh'?'蓝色认证':'Blue verified'}</option><option value="gold" ${v15ProfileDraft.badgeType==='gold'?'selected':''}>${state.lang==='zh'?'金色组织认证':'Gold organization'}</option><option value="gray" ${v15ProfileDraft.badgeType==='gray'?'selected':''}>${state.lang==='zh'?'灰色机构认证':'Gray government'}</option><option value="affiliate" ${v15ProfileDraft.badgeType==='affiliate'?'selected':''}>${state.lang==='zh'?'关联机构':'Affiliated'}</option></select></label>${!saved?`<label><input id="v15ProfileSavePeople" type="checkbox" ${v15ProfileDraft.saveToPeople?'checked':''}> ${esc(v15t('savePerson'))}</label>`:''}<div><label for="v15ProfileAvatarFile" class="smallbutton" style="display:inline-block;cursor:pointer">${esc(v15t('changeAvatar'))}</label><input id="v15ProfileAvatarFile" type="file" accept="image/*" hidden><button id="v15ProfileClearAvatar" type="button">${esc(T('clearAvatar'))}</button></div><div class="v15-library-grid">${(state.avatarLibrary||[]).filter(a=>{const owner=assignedOwner(a);return !owner||owner===canonicalHandle(item.handle)}).map(a=>`<button type="button" data-v15-avatar-id="${esc(a.id)}"><img src="${esc(a.src)}" alt="${esc(a.name)}"></button>`).join('')}</div><div class="v15-modal-actions"><button id="v15ProfileCancel" type="button">${esc(v15t('cancel'))}</button><button id="v15ProfileSave" type="button" class="primary">${esc(v15t('save'))}</button></div>`);
 layer.querySelector('#v15ProfileCancel').onclick=v15CloseModal;
 layer.querySelector('#v15ProfileSave').onclick=v15SaveProfile;
 layer.querySelector('#v15ProfileClearAvatar').onclick=()=>{v15ProfileDraft.avatar='';v15ProfileLivePreview()};
 layer.querySelectorAll('[data-v15-avatar-id]').forEach(b=>b.onclick=()=>{const a=state.avatarLibrary.find(x=>x.id===b.dataset.v15AvatarId);if(a){v15ProfileDraft.avatar=a.src;v15ProfileLivePreview()}});
 layer.querySelector('#v15ProfileAvatarFile').onchange=async e=>{if(!e.target.files?.[0])return;try{v15ProfileDraft.avatar=await imageFile(e.target.files[0],320);v15ProfileLivePreview()}catch(err){toast(err.message)}};
 for(const [id,key] of [['v15ProfileName','name'],['v15ProfileHandle','handle']])layer.querySelector('#'+id).addEventListener('input',e=>{v15ProfileDraft[key]=e.target.value;v15ProfileLivePreview()});
 layer.querySelector('#v15ProfileVerified').onchange=e=>{v15ProfileDraft.verified=e.target.checked;v15ProfileLivePreview()};layer.querySelector('#v23BadgeType').onchange=e=>{v15ProfileDraft.badgeType=e.target.value;v15ProfileLivePreview()};
 layer.querySelector('#v15ProfileSavePeople')?.addEventListener('change',e=>{v15ProfileDraft.saveToPeople=e.target.checked});
 v15ProfileLivePreview();
}
function v15ProfileLivePreview(){if(!v15ProfileTarget||!v15ProfileDraft)return;if(v15ProfileTarget.savedId){personEditingId=v15ProfileTarget.savedId;personInlineDraft={...v15ProfileDraft}}renderPreviewOnly();const layer=document.querySelector('#v15ModalLayer');if(layer){const img=layer.querySelector('.x-avatar');if(img&&img.tagName==='IMG'&&v15ProfileDraft.avatar)img.src=v15ProfileDraft.avatar}}
function v15UpdateTemporaryProfile(oldp,newp){const oldHandle=canonicalHandle(oldp.handle);const re=new RegExp('(^|[^A-Za-z0-9_])@'+oldp.handle.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![A-Za-z0-9_])','gi');const repl=s=>String(s||'').replace(re,(_,prefix)=>prefix+'@'+newp.handle);
 for(const lang of ['zh','en']){const draft=state.drafts[lang];const all=[draft.post,...draft.replies,...(draft.quotes||[])];for(const x of all){if(canonicalHandle(x.handle)===oldHandle)Object.assign(x,{name:newp.name,handle:newp.handle,avatar:newp.avatar,verified:newp.verified,badgeType:newp.badgeType});if(String(x.replyTo||'').replace(/^@/,'').toLowerCase()===oldHandle)x.replyTo=newp.handle;x.text=repl(x.text)}}}
function v15SaveProfile(){if(!v15ProfileTarget||!v15ProfileDraft)return;const old=v15ProfileTarget.old;const clean=safePerson({...v15ProfileDraft,id:v15ProfileTarget.savedId||undefined});if(!clean){toast(T('needPerson'));return}if(state.people.some(p=>p.id!==v15ProfileTarget.savedId&&p.handle.toLowerCase()===clean.handle.toLowerCase())){toast(v15t('duplicate'));return}const savedId=v15ProfileTarget.savedId;if(savedId){upsertPerson({...clean,id:savedId});const item=v15ProfileItem(v15ProfileTarget.scope,v15ProfileTarget.id);if(item&&canonicalHandle(item.handle)!==canonicalHandle(clean.handle))Object.assign(item,{name:clean.name,handle:clean.handle,avatar:clean.avatar,verified:clean.verified})}
 else{v15UpdateTemporaryProfile(old,clean);if(v15ProfileDraft.saveToPeople)upsertPerson(clean)}
 v15CloseModal();reconcileAvatarClaims();syncFields();persist();toast(T('profileSynced'));
}
// Temporary accounts show their changes live without being saved into People.
const v15OriginalPreviewProfile=previewProfile;
previewProfile=function(p){const value=v15OriginalPreviewProfile(p);if(!p||!v15ProfileTarget||!v15ProfileDraft)return value;return canonicalHandle(p.handle)===canonicalHandle(v15ProfileTarget.old.handle)?{...value,name:v15ProfileDraft.name,handle:v15ProfileDraft.handle,avatar:v15ProfileDraft.avatar,verified:v15ProfileDraft.verified,badgeType:v15ProfileDraft.badgeType}:value};
const v15OriginalMentionText=previewMentionText;
previewMentionText=function(t){const orig=v15OriginalMentionText(t);if(!v15ProfileTarget||!v15ProfileDraft)return orig;const from=v15ProfileTarget.old.handle,to=v15ProfileDraft.handle;if(!from||!to)return orig;const re=new RegExp('(^|[^A-Za-z0-9_])@'+from.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![A-Za-z0-9_])','gi');return String(orig).replace(re,(_,pre)=>pre+'@'+to)};
// Original profile-library saves must also update quote-post authors and mentions.
const v15PreviousSyncPerson=syncPersonAcrossDrafts;
syncPersonAcrossDrafts=function(before,after){v15PreviousSyncPerson(before,after);const old=canonicalHandle(before.handle);const needle='@'+before.handle;for(const lang of ['zh','en']){const draft=state.drafts[lang];if(old==='adrianpucey'){const alias='pucey7';const applyAlias=x=>{if(canonicalHandle(x.handle)===alias)Object.assign(x,{name:after.name,handle:after.handle,avatar:after.avatar,verified:after.verified,badgeType:after.badgeType});if(String(x.replyTo||'').replace(/^@/,'').toLowerCase()===alias)x.replyTo=after.handle;x.text=String(x.text||'').replace(/(^|[^A-Za-z0-9_])@pucey7(?![A-Za-z0-9_])/gi,(_,pre)=>pre+'@'+after.handle)};[draft.post,...draft.replies].forEach(applyAlias)}const quotes=draft.quotes||[];for(const q of quotes){if(canonicalHandle(q.handle)===old)Object.assign(q,{name:after.name,handle:after.handle,avatar:after.avatar,verified:after.verified,badgeType:after.badgeType});q.text=String(q.text||'').replace(new RegExp('(^|[^A-Za-z0-9_])'+needle.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![A-Za-z0-9_])','gi'),(_,p)=>p+'@'+after.handle)}}};
function v15OpenMetric(scope,id,key,anchor){v15RemovePopover();const item=scope==='post'?d().post:scope==='quote'?quoteList().find(x=>x.id===id):d().replies.find(x=>x.id===id);if(!item)return;
 const pop=document.createElement('div');pop.id='v15MetricPopover';pop.className='v15-floating-metric';const label=({likes:T('likeCount'),reposts:T('repostCount'),replies:T('replyCount'),views:T('viewCount'),bookmarks:T('bookmarkCount'),time:v15t('time')})[key]||v15t('value');pop.innerHTML=`<label>${esc(label)}</label><input id="v15MetricInput" value="${esc(item[key]??'')}" maxlength="80"><div class="v15-pop-row"><button type="button" id="v15MetricCancel">${esc(v15t('cancel'))}</button><button type="button" class="primary" id="v15MetricSave">${esc(v15t('confirm'))}</button></div>`;document.body.appendChild(pop);const rect=anchor.getBoundingClientRect();pop.style.top=Math.min(innerHeight-160,Math.max(12,rect.bottom+8))+'px';pop.style.left=Math.min(innerWidth-232,Math.max(8,rect.left))+'px';
 pop.querySelector('#v15MetricCancel').onclick=v15RemovePopover;pop.querySelector('#v15MetricSave').onclick=()=>{item[key]=pop.querySelector('input').value.trim().slice(0,80);if(scope==='quote'&&key==='time')item.time=v17ClampNewTime(item.time,null);v15RemovePopover();if(scope==='post'){const input=$('post'+key[0].toUpperCase()+key.slice(1));if(input)input.value=item[key]}if(key==='time')v17EnforceTimes();changed()};pop.querySelector('input').onkeydown=e=>{if(e.key==='Enter')pop.querySelector('#v15MetricSave').click();if(e.key==='Escape')v15RemovePopover()};pop.querySelector('input').focus();pop.querySelector('input').select();v15MetricPopover=pop;
}
function v15RemovePopover(){document.querySelector('#v15MetricPopover')?.remove();v15MetricPopover=null}
function v15RenderEnhancements(){document.querySelectorAll('.v15-editor-tip').forEach(t=>{const strong=t.querySelector('strong'),detail=t.querySelector('span');if(strong)strong.textContent=state.lang==='zh'?'直接在右侧编辑':'Edit directly in the thread';if(detail)detail.textContent=v15t('help')});const feed=$('feedContent');if(!feed)return;
 const post=feed.querySelector('.x-post-detail');if(post){
  const name=post.querySelector('.ellipsis-name');if(name){name.dataset.v15Profile='post';name.classList.add('v15-clickable')}
  const handle=post.querySelector('.x-person .x-handle');if(handle){handle.dataset.v15Profile='post';handle.classList.add('v15-clickable')}
  post.querySelector('.x-person .x-avatar')?.setAttribute('data-v15-profile','post');
  const body=post.querySelector('.x-post-text');if(body){body.dataset.v15='post-text';body.classList.add('v15-clickable');if(!v15PostEditing&&!d().post.text)body.innerHTML=`<span style="color:var(--muted)">${esc(v15t('editPost'))}</span>`;if(v15PostEditing){body.innerHTML=`<div class="v15-post-inline"><textarea aria-label="${esc(v15t('editPost'))}" id="v15PostTextarea">${esc(d().post.text)}</textarea><div class="v15-inpost-actions"><button type="button" data-v15="post-cancel">${esc(v15t('cancel'))}</button><button type="button" class="primary" data-v15="post-save">${esc(v15t('confirm'))}</button></div></div>`;delete body.dataset.v15}}
  const m=post.querySelector('.x-media');if(m){m.dataset.v15='image';m.dataset.scope='post';m.classList.add('v15-media-hover')}
  const date=post.querySelector('.x-date');if(date){date.dataset.v15Metric='time';date.dataset.scope='post';date.classList.add('v15-metric-badge');const v=date.querySelector('b');if(v){v.dataset.v15Metric='views';v.dataset.scope='post'}}
  post.querySelectorAll('.x-stats span').forEach((n,i)=>{n.dataset.v15Metric=i===0?'reposts':'likes';n.dataset.scope='post';n.classList.add('v15-metric-badge')});
  post.querySelectorAll('.x-actions .group').forEach((n,i)=>{if(i<4){n.dataset.v15Metric=['replies','reposts','likes','bookmarks'][i];n.dataset.scope='post';n.classList.add('v15-metric-badge')}});
  const btn=document.createElement('button');btn.type='button';btn.className='v15-small-add';btn.dataset.v15='image';btn.dataset.scope='post';btn.textContent=d().post.media?v15t('changeImage'):v15t('addImage');post.querySelector('.x-date')?.before(btn);
 }
 const existing=feed.querySelector('.x-compose');if(existing){const place=document.createElement('div');place.innerHTML=v15Compose&&!v15Compose.parentId? v15ComposerHTML():`<div class="v15-compose-empty" data-v15="new"><span>${esc(v15t('type'))}</span><button type="button" data-v15="new">${esc(v15t('newMessage'))}</button></div>`;v15ReplaceNode(existing,place.firstElementChild)}
 for(const row of feed.querySelectorAll('.x-reply[data-reply-id]')){const id=row.dataset.replyId;if(id==='__live_reply_preview__')continue;
  row.querySelector('.x-reply-head strong')?.setAttribute('data-v15-profile','reply');row.querySelector('.x-reply-head strong')?.setAttribute('data-id',id);
  row.querySelector('.x-reply-head .time')?.setAttribute('data-v15-metric','time');row.querySelector('.x-reply-head .time')?.setAttribute('data-scope','reply');row.querySelector('.x-reply-head .time')?.setAttribute('data-id',id);
  row.querySelector('.x-reply-head strong')?.classList.add('v15-clickable');
  const avatar=row.querySelector(':scope > .x-avatar');if(avatar){avatar.dataset.v15Profile='reply';avatar.dataset.id=id;avatar.classList.add('v15-clickable')}
  const pic=row.querySelector('.x-reply-image');if(pic){pic.dataset.v15='image';pic.dataset.scope='reply';pic.dataset.id=id;pic.classList.add('v15-media-hover')}
  const add=document.createElement('button');add.className='v15-small-add';add.type='button';add.dataset.v15='image';add.dataset.scope='reply';add.dataset.id=id;add.textContent=pic?v15t('changeImage'):v15t('addImage');row.querySelector('.x-reply-actions')?.before(add);
  const actions=row.querySelector('.x-reply-actions');if(actions){const replyNum=actions.querySelector('.reply-icon-btn');if(replyNum){const textNode=[...replyNum.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(textNode){const span=document.createElement('span');span.textContent=textNode.textContent.trim();span.dataset.v15Metric='replies';span.dataset.scope='reply';span.dataset.id=id;span.className='v15-metric-badge';replyNum.replaceChild(span,textNode)}}
   actions.querySelectorAll(':scope > .group').forEach((n,i)=>{n.dataset.v15Metric=['reposts','likes','views'][i];n.dataset.scope='reply';n.dataset.id=id;n.classList.add('v15-metric-badge')});const bm=actions.querySelector('.reply-bookmark-count');if(bm){bm.dataset.v15Metric='bookmarks';bm.dataset.scope='reply';bm.dataset.id=id;bm.classList.add('v15-metric-badge')}}
  if(v15Compose?.parentId===id){const t=document.createElement('div');t.innerHTML=v15ComposerHTML();row.querySelector('.x-reply-body')?.append(t.firstElementChild)}
 }
 for(const row of feed.querySelectorAll('.x-quote')){const quoteIndex=[...feed.querySelectorAll('.x-quote')].indexOf(row);const quote=quoteList()[quoteIndex];if(!quote)continue;const name=row.querySelector('.x-reply-head strong');if(name){name.dataset.v15Profile='quote';name.dataset.id=quote.id;name.classList.add('v15-clickable')}const time=row.querySelector('.x-reply-head .time');if(time){time.dataset.v15Metric='time';time.dataset.scope='quote';time.dataset.id=quote.id;time.classList.add('v15-metric-badge')};row.querySelectorAll('.quote-actions span').forEach((el,i)=>{el.dataset.v15Metric=['replies','reposts','likes','views','bookmarks'][i];el.dataset.scope='quote';el.dataset.id=quote.id;el.classList.add('v15-metric-badge')})}
}
const v15BaseRenderPreview=renderPreviewOnly;renderPreviewOnly=function(){v15BaseRenderPreview();v15RenderEnhancements()};
function v15HideDuplicatePanels(){const hiddenIds=['postName','postHandle','postText','postTime','postReposts','postLikes','postReplies','postViews','postBookmarks','postVerified','replyName','replyHandle','replyText','replyTime','replyLikes','replyReposts','replyReplies','replyViews','replyBookmarks','replyTo','replyVerified'];for(const id of hiddenIds){const el=$(id);if(el){let box=el.closest('.field,.checklabel');if(box)box.classList.add('v15-hide')}}for(const id of ['postPersonSelect','replyPersonSelect'])$(id)?.closest('.profile-pick')?.classList.add('v15-hide');for(const id of ['postAvatarFile','postMediaFile','replyAvatarFile','replyMediaFile'])$(id)?.closest('.upload-group')?.classList.add('v15-hide');for(const id of ['postMentionChips','replyMentionChips'])$(id)?.classList.add('v15-hide');for(const id of ['replyParentInfo','replyModeText','replyManager','saveReply','cancelReply','replyToPersonSelect'])$(id)?.closest('.reply-actions,.manage-replies,.field,.reply-parent-info')?.classList.add('v15-hide');for(const id of ['replyUseTarget','randomReplyPerson','randomReplyBookmarks','randomReplyViews','randomReplyAll','randomReplyTime'])$(id)?.closest('.inline-generator')?.classList.add('v15-hide');
 for(const pg of ['post','replies']){const page=document.querySelector(`.edit-page[data-page="${pg}"]`);if(!page)continue;page.querySelectorAll('.two-cols').forEach(e=>{if([...e.querySelectorAll('.field')].every(c=>c.classList.contains('v15-hide')))e.classList.add('v15-hide')});page.querySelectorAll('.upload-group').forEach(e=>{if(e.querySelector('input[type=file]'))e.classList.add('v15-hide')});page.querySelectorAll('h3').forEach(h=>{if(h.dataset.i18n==='postAuthorTitle'||h.dataset.i18n==='replyAuthorTitle'||h.dataset.i18n==='uploadPhotos')h.classList.add('v15-hide')});page.querySelectorAll('.mention-label,.live-hint').forEach(e=>e.classList.add('v15-hide'));
 const tip=document.createElement('div');tip.className='v15-editor-tip';tip.innerHTML=`<strong>${state.lang==='zh'?'直接在右侧编辑':'Edit directly in the thread'}</strong><span>${esc(v15t('help'))}</span>`;page.insertBefore(tip,page.children[0]);}
}

function v16StartQuote(id){
 const item=quoteList().find(x=>x.id===id);if(!item)return;
 editingQuoteId=id;quoteDraft={...item};renderPreviewOnly();
 $('feedContent').querySelector(`[data-v16-quote-editor="${id}"] textarea`)?.focus({preventScroll:true});
}
function v16RefreshQuotePreview(el){
 const row=el.closest('.x-quote');if(!row)return;
 const q=quoteDraft;if(!q)return;
 const text=row.querySelector('.x-quote-main-text');if(text)text.textContent=String(q.text||'');
 const title=row.querySelector('.x-reply-head strong');if(title)title.textContent=String(q.name||'');
 const time=row.querySelector('.x-reply-head .time');if(time)time.textContent=tag(String(q.handle||''))+' · '+String(v17ClampNewTime(q.time,null)||'');
 const actions=row.querySelectorAll('.quote-actions span');for(const [i,key] of ['replies','reposts','likes','views','bookmarks'].entries()){
  const span=actions[i];if(!span)continue;for(const node of span.childNodes){if(node.nodeType===3){node.textContent=' '+String(q[key]||'0');break}}
 }
}
function v16SaveQuote(){
 if(!editingQuoteId||!quoteDraft)return;
 const item=quoteList().find(x=>x.id===editingQuoteId);if(!item)return;
 const name=String(quoteDraft.name||'').trim(),handle=String(quoteDraft.handle||'').trim().replace(/^@/,'').replace(/[^A-Za-z0-9_]/g,'').slice(0,50),body=String(quoteDraft.text||'').trim();
 if(!name||!handle||!body){toast(T('quoteInvalid'));return}
 const before={...item};
 const matched=personByHandle(before.handle)||(canonicalHandle(before.handle)==='pucey7'?personByHandle('adrianpucey'):null);
 if(matched&&state.people.some(p=>p.id!==matched.id&&canonicalHandle(p.handle)===canonicalHandle(handle))){toast(v15t('duplicate'));return}
 if(matched){
  const saved=upsertPerson({...matched,name,handle});if(!saved)return;
 }else if(canonicalHandle(before.handle)!==canonicalHandle(handle)||before.name!==name){
  // Temporary quote author stays temporary, but all existing appearances are synchronized.
  v15UpdateTemporaryProfile(before,{...before,name,handle});
 }
 Object.assign(item,{...quoteDraft,name,handle,text:body,time:v17ClampNewTime(quoteDraft.time,null)});
 editingQuoteId='';quoteDraft=null;syncFields();persist();toast(T('commentSaved'));
}

// Capture clicks before the original left-panel navigation handlers.
$('feedContent').addEventListener('click',e=>{
  const randomQuoteButton=e.target.closest('[data-v18-quote-random]');
  if(randomQuoteButton){v15Stop(e);v18RandomizeQuote(randomQuoteButton.dataset.id,randomQuoteButton.dataset.v18QuoteRandom);return}
  let quoteAction=e.target.closest('[data-v16-quote-action]');
  if(quoteAction){v15Stop(e);if(quoteAction.dataset.v16QuoteAction==='save')v16SaveQuote();else cancelQuoteEdit();return}
  let quoteTarget=e.target.closest('[data-v16-quote-edit],.x-quote [data-quick-action="editquote"]');
  if(quoteTarget){v15Stop(e);v16StartQuote(quoteTarget.dataset.v16QuoteEdit||quoteTarget.dataset.id);return}
  let node=e.target.closest('[data-v15-metric]');if(node){if(node.dataset.scope==='reply'){v17SelectedReplyId=node.dataset.id;v17FillMetricPanel()}v15Stop(e);v15OpenMetric(node.dataset.scope,node.dataset.id,node.dataset.v15Metric,node);return}
 node=e.target.closest('[data-v15-profile]');if(node){v15Stop(e);v15OpenProfile(node.dataset.v15Profile,node.dataset.id||'');return}
 node=e.target.closest('[data-v15]');if(node){const action=node.dataset.v15;v15Stop(e);
  if(action==='new'){v15NewCompose();return}
  if(action==='image'){v15OpenMedia(node.dataset.scope||'post',node.dataset.id||'');return}
  if(action==='cancel-compose'){v15Compose=null;renderPreviewOnly();return}
  if(action==='save-compose'){v15SaveCompose();return}
  if(action==='post-text'){v15PostEditing=true;renderPreviewOnly();$('v15PostTextarea')?.focus();return}
  if(action==='post-cancel'){v15PostEditing=false;renderPreviewOnly();return}
  if(action==='post-save'){const val=$('v15PostTextarea')?.value??'';d().post.text=val;$('postText').value=val;v15PostEditing=false;changed();return}
  return;
 }
 if(e.target.closest('.v15-compose,.inline-reply-editor')&&!e.target.closest('[data-quick-action]')){e.stopImmediatePropagation();return}
 // Reply icons should open a composer next to the original message.
 node=e.target.closest('[data-quick-action="reply"]');if(node){v15Stop(e);v15NewCompose(node.dataset.id);return}
 node=e.target.closest('[data-quick-action="edit"]');if(node){v15Stop(e);beginInlineReplyEdit(node.dataset.id);return}
 node=e.target.closest('.compose-post-button');if(node){v15Stop(e);v15NewCompose();return}
},true);
$('feedContent').addEventListener('input',e=>{
  const f=e.target.closest('[data-v16-quote-field]');
  if(f&&quoteDraft){quoteDraft[f.dataset.v16QuoteField]=f.value;v16RefreshQuotePreview(f);return}
  const n=e.target.closest('[data-v15-compose-field]');if(!n||!v15Compose)return;const k=n.dataset.v15ComposeField;if(k==='name'||k==='handle'||k==='text')v15Compose[k]=n.value});
$('feedContent').addEventListener('change',e=>{
 const personSelect=e.target.closest('[data-v15-compose-field="person"]');
 if(personSelect&&v15Compose){
  const p=personById(personSelect.value)||hwFixedRandomPool().find(x=>(x.id||'legacy_commenter_'+canonicalHandle(x.handle))===personSelect.value);
  if(p){Object.assign(v15Compose,{name:p.name,handle:p.handle,avatar:p.avatar||'',verified:!!p.verified,selectedId:p.id||'legacy_commenter_'+canonicalHandle(p.handle)});renderPreviewOnly()}
  return;
 }
 const mention=e.target.closest('[data-v15-compose-field="mention"]');
 if(mention&&v15Compose&&mention.value){
  const token='@'+mention.value;
  v15Compose.text=(v15Compose.text&& !/\s$/.test(v15Compose.text)?v15Compose.text+' ':'')+token+' ';
  renderPreviewOnly();
  const area=$('feedContent').querySelector('[data-v15-compose-field="text"]');
  if(area){area.focus({preventScroll:true});area.setSelectionRange(area.value.length,area.value.length)}
 }
});
$('feedContent').addEventListener('keydown',e=>{
  if(e.target.closest('[data-v16-quote-editor]')){
    if(e.key==='Escape'){e.preventDefault();cancelQuoteEdit();return}
    if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();v16SaveQuote();return}
  }
  if(e.target.matches('[data-v16-quote-edit]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();v16StartQuote(e.target.dataset.v16QuoteEdit);return}
  if(e.target.matches('#v15PostTextarea')&&e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();$('feedContent').querySelector('[data-v15="post-save"]')?.click()}if(e.target.matches('[data-v15-compose-field="text"]')&&e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();v15SaveCompose()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(document.querySelector('#v15ModalLayer'))v15CloseModal();else v15RemovePopover()}});
v15HideDuplicatePanels();



// V17 additive language pack: no previous comments or quote prompts removed.
EXTRA_COMMENT_ARCHIVE.zh.all.push(...['这层时间线都排好了，理智倒是一点没剩','救命，连回复时间都能吵，我先做个时间转换','我去拿杯热可可，回来楼已经盖到三层了','这条回复来得太及时了吧，像在门口蹲着','有人计算过我们今晚刷了多久吗？不想知道','这楼下面的人到底什么时候睡觉','别急，我先给上一楼的猫头鹰回个信','不是谁把评论区当作宿舍聊天记录了','回头一看作者也在在线吃瓜，好家伙','i was here before the prefects noticed','不管发生什么，明天的课表还是要照常','救命，我就刷了几分钟，你们怎么吵成连续剧了']);
EXTRA_COMMENT_ARCHIVE.zh.daily.push(...['求问图书馆最靠窗那个座位谁占了','别说了，魔药课作业还没补完','我现在的睡眠状态比会移动的楼梯还混乱','南瓜汁洒到羊皮纸上算不算合法请假','在礼堂吃布丁听到旁边有人喊我的网名']);
EXTRA_COMMENT_ARCHIVE.en.all.push(...['the timeline is timelining and none of us are normal','how did i get here from one harmless notification','replying three floors down like it is a full-time job','my owl is judging my screen time','i need sleep but the comment section needs witnesses','the timing of this is actually sending me','the prefects are asleep, post the receipts','no one in this thread has done their homework','this reply showed up FAST 😭','we are all unpaid lore historians now','did everyone else just refresh at the exact same time','i fear the group chat is already discussing this']);
EXTRA_COMMENT_ARCHIVE.en.daily.push(...['my timetable is a personal attack','i have three deadlines and one working braincell','stop distracting me from pretending to revise','the Great Hall tea is hotter than the actual tea','the moving stairs owe me an apology']);
EXTRA_QUOTE_ARCHIVE.zh.all.push(...['给未来的自己留个时间戳，证明我来过','转发并祝福每个还在熬夜看评论的人','今日互联网的进度比我的论文快','我发誓这楼比礼堂的钟还准时']);
EXTRA_QUOTE_ARCHIVE.en.all.push(...['timestamping this for future lore historians','this thread is moving faster than my homework','quote posting so my friends can also lose sleep','the replies arrived before my tea went cold']);

// V17 — chronology-aware relative timestamps and complete reply metrics panel.


/* V19: avatar picker release localized labels. */
Object.assign(I.zh,{avatarReleaseInPicker:'释放当前专属头像',avatarReleaseShort:'释放',avatarReleaseHelp:'释放此头像：原网友所有出现处恢复默认头像；图片重新可分配'});
Object.assign(I.en,{avatarReleaseInPicker:'Release assigned avatar',avatarReleaseShort:'Release',avatarReleaseHelp:'Release this avatar, reset its previous owner to the default, and return it to the pool'});
/* V18 extra archive. Additions only; all V17 strings remain intact. */
const V18_ADDED_REPLIES={
 zh:{
 all:['笑死，原楼没了你们还在楼中楼开会','借楼问一句，今晚礼堂还有布丁吗','这个账号到底是谁在管，给我一个准话','救命我已经在评论区迷路了😭','无关但求推荐霍格莫德的甜点店','这条看了三遍感觉每遍都在增加新剧情','不是好像有点道理又好像没有','有人知道下次魁地奇比赛几点吗','互联网的尽头是同学们的无效争论','我从热评一路点进来，迷路三次了','楼主先别删楼，我还没截完图','推荐把这楼放到城堡公共休息室的公告板'],
 romance:['笑死有的人表白像写课堂论文还要引用参考文献','borrowed this hot reply to say i have a crush on someone here','我只是来问一下表白墙收不收英文投稿','给那个借我围巾的人一个机会私信我好不好','我靠这个帖子怎么变成情书投递区了','拜托某个级长别再装作看不见我 😭'],
 quidditch:['别争了，今天守门员的扑救比评论区稳定','谁在赛前预测贴里下了这么离谱的判断','魁地奇队长是不是都喜欢半夜发公告','可恶为什么我的扫帚没有评论区飞得快'],
 houses:['学院偏见讲完了吗我来给赫奇帕奇举个手','斯莱特林这楼是开了隐形斗篷来占座吗','狮蛇吵到一半鹰院已经把证据整理好了','作为獾院我只负责点赞和带饭'],
 confession:['借热评找今天图书馆戴蓝色围巾的同学','你看见这个 @ 了吗？我假装不是在说你','匿名墙发稿速度比我写作业快十倍','楼中楼表白成功的话可以回来报喜吗'],
 daily:['放过我吧为什么早餐的吐司每天都那么硬','昨晚公共休息室是谁把我的墨水借走了','谁把校服挂进了猫头鹰棚？','期末周别再让我看到你们谈恋爱了']
 },
 en:{
 all:['this thread has developed its own postal code','i clicked one reply and ended up in a different century','not me losing the original plot in the replies','this is a completely normal amount of chaos (lie)','the replies are a whole side quest 😭','my mutual said this was a quiet school','who is running this account pls be serious','unrelated but did anyone find my scarf','I keep coming back and it keeps getting worse','somebody needs to study the anthropology of this thread','the way everyone thinks they are the main character','the castle group chat cannot be trusted'],
 romance:['using this viral reply to confess to my hallway crush','I am once again asking the confession wall to do its job','whoever lent me a quill in the library please marry me','this was supposed to be about a match and now we are shipping','someone tell my crush that subtlety is overrated','not my situationship seeing this before I do'],
 quidditch:['quiddich fans will turn anything into a score prediction','keeper discourse at 2am was NOT on my bingo card','can someone explain the offside rules oh wait','the captain has entered the group chat and now im scared'],
 houses:['house rivalry is a full-time unpaid internship','Ravenclaw brought spreadsheets to a feelings fight','Slytherin PR is fighting for their life in this thread','Hufflepuff is just trying to have a peaceful breakfast'],
 confession:['free advertising for the confession wall i fear','tag the person whose hand you wanted to hold in Hogsmeade','this is my sign to shoot my shot (tomorrow)','pls stop making anonymous posts about my corridor crush'],
 daily:['why does the Great Hall toast taste like cardboard','stayed up all night for homework and this is my reward','i left one sock in the common room has anyone seen it','campus life is just stress with occasional pumpkin juice']
 }
};
const V18_ADDED_QUOTES={
 zh:{all:['转给那个半夜还在评论区盖楼的朋友','这楼已经成为当代霍格沃茨互联网标本','我本来没兴趣的直到看见楼中楼','这句话让我今天第三次关掉社交平台又重新打开'],romance:['转发借热度：有人想约我去霍格莫德吗','原本以为是恋爱瓜，结果评论区变表白墙'],quidditch:['比赛还没开始，赛后采访已经写好了','赛后复盘：球场输了，评论区没输'],houses:['不建议四个学院在同一评论区进行辩论','各院同学统一先喝口南瓜汁冷静一下'],confession:['匿名征友贴居然搭上了这个热度','提醒大家表白请先确认当事人同意'],daily:['转发问：今晚公共休息室还有位置吗','大家好我只是路过偷看了一下评论']},
 en:{all:['Reposting this because the replies have lore now','I logged off and the replies evolved without me','Someone archive this before the prefects wake up','The internet at this school deserves an award'],romance:['This post became a confession wall in real time','reposting to manifest my own meet-cute'],quidditch:['Quidditch fans have a comment-section problem','Match day discourse starts a week too early'],houses:['House rivalry is the unofficial fifth subject','please schedule this argument after breakfast'],confession:['confession wall content migration confirmed','Reminder: vaguebooking is not a love language'],daily:['Who took my quill and why is everyone online','Sharing for the people who missed this at breakfast']}
};
for(const lang of ['zh','en']){
 for(const [kind,items] of Object.entries(V18_ADDED_REPLIES[lang])){
  if(!EXTRA_COMMENT_ARCHIVE[lang][kind])EXTRA_COMMENT_ARCHIVE[lang][kind]=[];
  EXTRA_COMMENT_ARCHIVE[lang][kind].push(...items);
 }
 for(const [kind,items] of Object.entries(V18_ADDED_QUOTES[lang])){
  if(!EXTRA_QUOTE_ARCHIVE[lang][kind])EXTRA_QUOTE_ARCHIVE[lang][kind]=[];
  EXTRA_QUOTE_ARCHIVE[lang][kind].push(...items);
 }
}


/* V19 additive campus meme pack — no older phrases removed. */
EXTRA_COMMENT_ARCHIVE["zh"]["all"].push(...["BRO WHO LET YOU COOK 😭 霍格沃茨有人管管吗", "bestie 你这不是爆料这是直接召唤全校 👁️👄👁️", "not me 刷一条帖子刷出半个学院的家谱", "我宣布这个楼是 Hogwarts cinematic universe 第四阶段", "本来想做作业的，结果被这条拉进 side quest（╯‵□′）╯︵┻━┻", "this is so unserious 请问你们几个毕业了没", "NO BECAUSE??? 我现在真的要尖叫了😭😭", "我请问你在礼堂也这么 loud wrong 吗", "not the prefect checking the replies like a full-time detective", "it’s giving 预言课老师又押错题的味道", "HELP 💀 隔着屏幕都能听见皮皮鬼在狂笑", "我可以不参加讨论但我一定要当 witness 🍿", "你俩打字打得像在用游走球对砸", "sorry but the lore is LORE-ING", "我真是服了，你们的 group chat 没人做保密培训吗", "this aged like pumpkin juice in the sun", "我室友：你怎么笑成这样；我：bro read the comments", "someone call Madam Pomfrey 我笑到肋骨疼", "霍格沃茨的 Wi-Fi 唯一用途：把八卦扩大到全校", "不是你们能不能 stop being iconic for five seconds", "my honest reaction: 🧍‍♀️🧍‍♀️🧍‍♀️", "这是我今日份的 emotional support drama，感谢各位", "麦格教授：五分扣除；网友：worth it", "imagine 被你的级长发现你在这里发癫 🫠", "大学不大学不知道，但巫师学校的 internet is WILD", "被评论区打出一套 Petrificus Totalus 连招了", "PLS 😭 这不是聊天，这是围观大型社会实验", "我不过离线去吃了一口布丁，what happened here", "你们吵架的速度是不是开了时间转换器啊", "THIS IS CINEMA 但预算只有两杯南瓜汁", "笑死，没人 @ 我但我确实被冒犯到了", "T_T 今天的脑细胞被一楼到九楼榨干了", "I fear we're all cooked，尤其是明早要早课的人", "有人截图了吗我需要 receipts 🧾👀", "不是我说，this is giving group project gone wrong", "这个楼就是 digital Great Hall，一点没夸张", "womp womp（附赠一只无辜的猫头鹰）🦉", "别再给我推了我真的要去写变形术作业了 😭📚", "不是有谁能帮我翻译一下这条的 sarcasm level", "no thoughts head empty 只有斯莱特林和格兰芬多吵架声", "ᕕ( ᐛ )ᕗ 溜了溜了，下节课见"]);
EXTRA_COMMENT_ARCHIVE["zh"]["romance"].push(...["not the soft launch happening next to the potions classroom 😭", "这是什么 slow burn 需要我给你们添柴火吗", "he fell first / she fell harder / 全校先吃到了瓜", "我嗑 CP 不犯法吧，教授来抓我也没用 (≧▽≦)", "bestie 这不是 eye contact 这是十秒钟的宇宙大爆炸", "他们说是朋友，我说 YOUR HONOR I OBJECT", "NOOO 别在楼梯间对视了我会开始写同人", "刚刚看见两个人分享一根巧克力棒，it's giving married", "situationship 怎么能在霍格沃茨演出十七个学年", "发个 @ 就是官宣吗，那我和图书管理员已经结婚了", "bro is flirting in 4K，求求了收敛点", "恋爱脑入院申请表在哪领，asking for a friend", "这都不算喜欢？then what are we doing here", "我请问你的守护神咒是不是对方的名字", "they're just friends（摄像机缓缓推近）💀", "预言课都没猜中你俩这段 one-sided yearning", "（小声）我嗑到了，我退出，我再进来嗑一下", "我到底是在刷帖子还是 Hogwarts Love Island", "借个楼表白那个总在魁地奇看台帮我占座的人 🥺", "是我不配吗 why is everyone getting a meet-cute except me", "你们俩的 tension 快把活点地图烧坏了", "flirting 失败案例，但是 somehow adorable", "学长回了一个「嗯」，本楼立刻分析出十二种潜台词", "大家有没有考虑过 actually asking them out???", "不可以不可以，my delulu is now officially the solulu", "我愿意相信这个眼神比任何恋爱魔药都有效", "谁懂，当事人没亲，评论区先 collectively passed out", "女孩子说「随便」的时候某队长真的信了，send help", "恋爱进度 2%，围观群众热情 8000% 📈", "哥哥你别装你回帖的速度比金色飞贼还快", "soft-launch 级别：手指入镜；全校推断：订婚", "如果这算 friend zone，那我已经在阿兹卡班了", "他一句「注意安全」我脑补了十章，am I okay", "crying screaming throwing my quill across the room", "(〃▽〃) 我只是路过，不是来嗑的，真的"]);
EXTRA_COMMENT_ARCHIVE["zh"]["quidditch"].push(...["Slytherin PR department has left the chat 💀", "not the keeper catching feelings faster than the Quaffle", "主裁判还没吹哨，评论区 already has a verdict", "格兰芬多球迷的 confidence 应该能拿去当飞行燃料", "@斯莱特林魁地奇队 bro explain that defense 😭", "你们比赛打不过就来刷 tag，it's giving coping", "this match was a fever dream，别问我比分", "找球手在找飞贼，我在找谁偷走了我的理智", "BLUDGER JUMPSCARE 😭😭 我手机差点飞出去", "今天的 MVP：观众席那个会唱损歌的", "你们说是 tactical genius，我看是 panic on a broom", "谁给守门员发个奖状吧，that was personal", "红绿双方现在像两只争最后一块薯条的猫", "NO WAY 那个扫帚转弯不是 physics violation 吗", "格兰芬多：we're so back；斯莱特林：be so fr", "我的心脏比那个鬼飞球被传的次数还多", "coach said trust the process，然后全校开始吵架", "这场比赛唯一的 winner 是卖南瓜汁的老板", "请问学院杯有回放吗我刚才在和隔壁同学吵", "POV：你只是来看球，结果成为群架调解员", "我知道你很急 but the snitch literally exists", "teams are beefing，赫奇帕奇在旁边认真吃薯条", "球还在天上，热搜已经落地了", "某队开赛前 mood：😎；终场 mood：🫥", "this is not a drill，队长开始发十页训练计划了", "不怪你们，连鬼飞球都想从评论区逃走", "救命 @slytherinteam 怎么连官号都在这楼", "一点小小的 scoreboard trauma（＾_＾）", "今天是 Quidditch Cup 还是 Hogwarts Roast Battle", "先给受伤的观众席耳膜道歉好吗", "你们拿球棒打互联网了吗，声音这么大", "this is my villain origin story：第七次加训", "fly fast talk faster，某学院的队训是吧", "守门员说别怕，但他的脸写着 send help", "(ง •̀_•́)ง 下场还来，我真的嘴硬"]);
EXTRA_COMMENT_ARCHIVE["zh"]["houses"].push(...["Slytherin be like「我只是实话实说」and then choose violence", "格兰芬多的 bravery 为什么总落实在评论区 battle", "拉文克劳：source? source?? SOURCE??? 😭", "赫奇帕奇此刻：let's get snacks and be civil 🍰", "four houses one brain cell and Peeves borrowed it", "不是你们狮蛇互掐怎么每天都像 season finale", "蛇院今天的 side quest：阴阳狮院二十次", "Gryffindor entered the chat，peace left the chat", "Ravenclaw has entered spreadsheet mode again 📊", "我的学院滤镜在此时发出了 Windows error 音效", "赫奇帕奇回复一声「哈哈」都比你们有建设性", "guys it's literally a scarf color PLEASE", "格兰芬多：don't care；同时连发八条反驳", "you can take the student out of Slytherin but not the sass", "别代表整个学院了，代表你自己吧 bestie", "this house war is not beating the allegations", "狮院赢在冲得快，蛇院赢在嘴不饶人", "鹰院的辩论证据已经装订成册了，bless them", "獾院不要再给双方送甜点了，they're beyond saving", "this is why the Sorting Hat needs a customer service line", "这条评论区里狮蛇关系 be like 🦁⚔️🐍🔥", "作为蛇院我选择 no comment（正在写第四条评论）", "house cup is temporary, internet receipts are forever", "我只是赫奇帕奇的一名普通小蛋糕，leave me alone", "别人：宿舍归宿；你们：online military campaign", "你们在吵什么？我还以为今天只是下雨", "why is every house beef somehow about Quidditch", "no offense but…（发言后造成三院联合声讨）", "(￣へ￣) 等你们四院达成共识我再来", "格兰芬多深呼吸挑战：failed in 0.2 seconds", "Slytherin squad posting vague threats again? classic", "拉文克劳建议大家先定义「赢」这个词，笑死", "赫奇帕奇能不能开个「别吵了」直播间", "McGonagall watching this like 👁️👄👁️", "院长们：请友爱；学生：respectfully, no"]);
EXTRA_COMMENT_ARCHIVE["zh"]["confession"].push(...["借个热评：to the boy with the green scarf, hi 🥹", "not me shooting my shot under a Quidditch post", "表白墙今天又在 speedrunning 情感纠纷", "那个礼堂每次坐我斜对面的女孩，you are so pretty 😭", "crush 如果看到这条 please pretend you didn't", "@霍格沃茨表白墙 可以匿名投稿一只猫头鹰吗", "借楼表白图书馆第五排窗边的那位，thanks bye", "bestie 这个热帖底下表白能提高成功率吗", "confession: 我每天绕远路只是想在楼梯口偶遇你", "求求你别再对我笑了，我的 brain is not braining", "你们能不能用飞路粉传递一下我的心动（*/∇＼*）", "my crush liked this. I am deceased 💀💀", "很难说是勇敢还是 delulu but here we go", "匿名表白其实最不匿名，因为我室友已经在点赞", "本人在此借热度诚招一起去霍格莫德喝热巧的人", "to the girl who dropped her books: I wanted to help but panicked", "该怎么把「我喜欢你」写成安全的魔法部公文", "i fear he knows，but he keeps replying like nothing happened", "谁能帮我打听一下塞德里克还收不收情书 😭", "秋学姐要是出现我会 pretend to be chill（做不到）", "不是谁在这里 @ 自己喜欢的人啊，brave queen", "send this to your crush without context challenge", "这届表白墙像 battle royale，每天都有新人掉线", "我只是试图留一个 emoji，他就给我回了个 ❤ 啊啊啊", "my delulu era started at the library door", "借楼找今天把伞借给我的蛇院同学，谢谢你", "真的好喜欢你（打完这句差点把手机丢湖里）", "这条点赞破百我就表白，if not we never speak of this", "亲爱的未来男友，希望你会看完这层楼", "你们都在嗑别人的 CP，我在努力挽救自己的 crush", "(⁄ ⁄•⁄ω⁄•⁄ ⁄) 文字框好小，心事好大", "i'm just a girl standing in front of a comment thread", "bro please notice me just ONCE（没有别的意思）", "为什么借楼表白的人这么多，热评是婚介中心吗", "my type: emotionally available and knows the library hours"]);
EXTRA_COMMENT_ARCHIVE["zh"]["daily"].push(...["POV：你起床后发现今天第一节是魔药课 💀", "not me trying to finish an essay at 2am with one brain cell", "南瓜汁洒了一身，it's giving bad omen", "my owl ghosted me for three days, am I the problem", "这移动楼梯怎么天天 gaslighting me 😭", "今天的食堂布丁 10/10，其他人生 2/10", "what's in my bag：三根羽毛笔，两张罚写，一个小蛋糕", "我的猫头鹰投递进度：delivered but emotionally unavailable", "我是不是唯一一个还在等魔法史教授点名结束的人", "professor said revise，i said respectfully no", "求一个能让羊皮纸自动写完的 spell pls", "我去霍格莫德买糖，回来的时候钱包直接 vanished", "不是吧，今晚公共休息室又有人放大声的魁地奇回放", "bad hair day + flying lessons = cinematic disaster", "今天的目标：study；实际完成：doomscroll", "(╥_╥) 早八课为什么不受魔法约束", "this castle has more stairs than my emotional baggage", "在礼堂排队排出了 survival game 的感觉", "朋友们我真的只是想安静读个书 NOT start a side quest", "有没有人告诉麦格教授周末也算 human rights", "每天都在给自己施睡眠不足咒，send help", "no thoughts just hot chocolate ☕️🪄", "我现在的社交状态：🧍‍♀️📚🦉😵‍💫", "生存报告：书没读完，八卦倒是全看完了", "Hogwarts weather: rain, fog, and unsolicited drama", "我的守护神如果能代写作业就好了", "今天猫头鹰带来了账单，I don't claim this energy", "i'm literally just a tired little wizard, pls", "昨天听见皮皮鬼唱歌，今天我还在 mental recovery", "🦉💌➡️💥 这就是我和室友的邮件传递系统", "在礼堂看到熟人但不想社交：invisibility cloak NOW", "我上周借给你的围巾呢 bestie", "random thought：会动的画像是不是也会发动态", "考试倒计时：7天；我准备程度：🫠", "(つд⊂) 真的有人能在魁地奇季专心学习吗"]);
EXTRA_COMMENT_ARCHIVE["en"]["all"].push(...["Hogwarts twitter is a social experiment and I am a volunteer 😭", "not the entire castle acting like one messy group chat", "I opened this to procrastinate and now I am the lore historian", "someone check on the poor prefect moderating this disaster", "this thread has the energy of a cursed group project", "is the Great Hall taking applications for a drama-free table", "this is such a side quest and i am so seated 🍿", "why do owls have better communication skills than us", "one functioning brain cell left and Peeves stole it", "IJBOL the house rivalry made it into the replies again"]);
EXTRA_COMMENT_ARCHIVE["en"]["romance"].push(...["their slow burn has its own academic calendar", "this is a soft launch but the whole castle is investigating", "not the library having better romance than the common room", "I fear I am shipping two people who said exactly four words", "someone tell them to stop making eye contact in 4K"]);
EXTRA_COMMENT_ARCHIVE["en"]["quidditch"].push(...["the match isn't even over and the receipts are already out", "Slytherin's PR team needs a long weekend", "the keeper deserves hazard pay and a nap", "this is a quidditch match not a courtroom drama", "we need VAR but with a Pensieve"]);
EXTRA_COMMENT_ARCHIVE["en"]["houses"].push(...["four houses one shared brain cell please be serious", "Ravenclaw is fact-checking the meme again", "Hufflepuff brought snacks and emotional stability", "Gryffindor entered the replies with zero chill", "Slytherin's sarcasm should count as a school subject"]);
EXTRA_COMMENT_ARCHIVE["en"]["confession"].push(...["to the person sitting by the library window: hi :3", "confession wall admins deserve compensation", "shooting my shot from a comment thread is a choice", "if my crush sees this I was hacked (I wasn't)", "please let this be a meet cute and not another misunderstanding"]);
EXTRA_COMMENT_ARCHIVE["en"]["daily"].push(...["my owl delivered someone else's homework again", "moving staircases are my personal villain origin story", "I came for the pudding and stayed for the drama", "can someone invent a spell for eight hours of sleep", "another day another unfinished potions essay"]);
EXTRA_QUOTE_ARCHIVE["zh"]["all"].push(...["转发记录一下 Hogwarts internet at its finest 👁️👄👁️", "这真的不是群聊泄露吗 bestie pls 😭", "someone save the receipts，我明天还要拿去给室友看", "今天的互联网配得上一个 10/10 的 drama 奖", "不是我转得快，是这楼更新得比金色飞贼还快"]);
EXTRA_QUOTE_ARCHIVE["zh"]["romance"].push(...["转发祈祷 my delulu becomes true 🙏💗", "这段 slow burn 是否能申请加速咒（真的等不及）", "soft launch 藏得太差了但我嗑得很开心", "@霍格沃茨表白墙 你们素材够了吧救命"]);
EXTRA_QUOTE_ARCHIVE["zh"]["quidditch"].push(...["Slytherin PR is fighting for their life，转给战队看", "学院杯没拿到也没关系，你们拿下了评论区", "本日最佳球员：拿着南瓜汁全程吃瓜的人"]);
EXTRA_QUOTE_ARCHIVE["zh"]["houses"].push(...["霍格沃茨的四院关系 be like 🦁🔥🐍📚🦡", "转发留证：今天又发生一次 house war speedrun", "Ravenclaw pls fact-check this chaos"]);
EXTRA_QUOTE_ARCHIVE["zh"]["confession"].push(...["这条转发是给那个可能看见我的 crush 的", "投稿热评一条：I JUST THINK THEY'RE NEAT 😭💌", "我转发了，但我没有在暗示谁（在暗示）"]);
EXTRA_QUOTE_ARCHIVE["zh"]["daily"].push(...["转发给今天因为移动楼梯迟到的每个人", "if you see me doomscrolling please take my phone", "我有作业要交，但 this lore needs witnesses"]);
EXTRA_QUOTE_ARCHIVE["en"]["all"].push(...["archiving this before the prefects wake up 💀", "not me reposting for the lore instead of doing homework", "this entire castle needs to log off for five minutes"]);
EXTRA_QUOTE_ARCHIVE["en"]["romance"].push(...["soft-launch detectives are working overtime", "this slow burn is going to outlive our O.W.L.s"]);
EXTRA_QUOTE_ARCHIVE["en"]["quidditch"].push(...["Slytherin PR, your statement is overdue", "Quidditch commentary wishes it had this engagement"]);
EXTRA_QUOTE_ARCHIVE["en"]["houses"].push(...["house rivalry season has renewed itself for another year", "sorting hat should moderate the replies"]);
EXTRA_QUOTE_ARCHIVE["en"]["confession"].push(...["reposting because anonymous confessions are my downfall", "someone tag the confession wall already"]);
EXTRA_QUOTE_ARCHIVE["en"]["daily"].push(...["my eight-hour sleep schedule died for this", "just another day at this deeply unserious castle"]);

/* V18: quote-level dice, consistent chronology and complete five metrics. */
function v18RandomizeQuote(id,key){
 const item=quoteList().find(q=>q.id===id);if(!item)return;
 const draft=editingQuoteId===id&&quoteDraft?quoteDraft:item;
 if(key==='time')draft.time=v17TimeForParent(null);
 else{
  const metrics=v17MetricsPack();
  if(key==='all')Object.assign(draft,metrics);
  else if(Object.prototype.hasOwnProperty.call(metrics,key))draft[key]=metrics[key];
 }
 if(editingQuoteId===id&&quoteDraft){
  $('quoteManager').innerHTML=quoteManagerHTML();renderPreviewOnly();
 }else changed();
}
const V17_TEXT={zh:{v17PanelTitle:'评论互动数据',v17PanelHelp:'选择一条评论，手动调整五项互动数字；每项可单独随机，也可一键随机全部。',v17RandomTime:'🎲 随机',v17TimeNote:'时间自动校验：回复不能早于原帖或上一楼；修改上级时间后，后续楼层会自动调整。',v17SelectReply:'选择要编辑的评论',v17NoReply:'还没有评论，请先新建或随机生成。'},en:{v17PanelTitle:'Reply engagement metrics',v17PanelHelp:'Choose a reply to edit all five metrics. Use each dice button or randomize all at once.',v17RandomTime:'🎲 Random',v17TimeNote:'Time order is enforced: a reply cannot predate its parent or the original post.',v17SelectReply:'Choose a reply to edit',v17NoReply:'No replies yet. Add one to edit its metrics.'}};
for(const lang of ['zh','en'])Object.assign(I[lang],V17_TEXT[lang]);
// Convert a displayed time to its approximate age in seconds. Unknown free-form values remain untouched.
function v17Age(value){
 const t=String(value||'').trim();if(!t)return null;
 if(/^(刚刚|现在|now|just now|right now|now\.)$/i.test(t))return 0;
 const candidates=[
  [/^(\d+)\s*(?:秒前|秒|s|secs?|seconds?(?: ago)?)$/i,1],
  [/^(\d+)\s*(?:分钟前|分钟|分前|分|min|mins?|minutes?(?: ago)?|m)$/i,60],
  [/^(\d+)\s*(?:小时前|小时|时前|hours?(?: ago)?|hrs?|h)$/i,3600],
  [/^(\d+)\s*(?:天前|天|days?(?: ago)?|d)$/i,86400],
 ];
 for(const [pattern,scale] of candidates){const m=t.match(pattern);if(m)return Number(m[1])*scale}
 // Post stamps such as 23:16 · 11月22日 or 23:16 · 22 Nov.
 const chinese=t.match(/\b(\d{1,2}):(\d{2})\s*(?:·|•|\||,)?\s*(\d{1,2})月(\d{1,2})日(?:\s*(\d{4})年?)?/);
 // Accept both "11:16 PM · Nov 22" and "23:16 · 22 Nov" in the English template.
 const englishDayFirst=t.match(/\b(\d{1,2}):(\d{2})\s*(AM|PM)?\s*(?:·|•|\||,)?\s*(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*(?:\s+(\d{4}))?/i);
 const englishMonthFirst=t.match(/\b(\d{1,2}):(\d{2})\s*(AM|PM)?\s*(?:·|•|\||,)?\s*(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2})(?:,?\s+(\d{4}))?/i);
 const english=englishDayFirst||englishMonthFirst;
 let mm,day,h,minute,yr,explicitYear=false;
 if(chinese){h=Number(chinese[1]);minute=Number(chinese[2]);mm=Number(chinese[3]);day=Number(chinese[4]);yr=Number(chinese[5])||new Date().getFullYear();explicitYear=!!chinese[5]}
 if(english){h=Number(english[1]);minute=Number(english[2]);const ampm=english[3]?.toUpperCase();if(ampm==='PM'&&h<12)h+=12;if(ampm==='AM'&&h===12)h=0;day=Number(englishDayFirst?english[4]:english[5]);const mon=englishDayFirst?english[5]:english[4];mm=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'].indexOf(mon.slice(0,3).toLowerCase())+1;yr=Number(english[6])||new Date().getFullYear();explicitYear=!!english[6]}
 if(mm&&mm<=12&&day>0&&day<=31&&h<=23&&minute<=59){let date=new Date(yr,mm-1,day,h,minute);if(!explicitYear&&date.getTime()>Date.now()+86400000)date=new Date(yr-1,mm-1,day,h,minute);return Math.max(0,Math.floor((Date.now()-date.getTime())/1000))}
 return null;
}
function v17TimeFromAge(seconds){
 const n=Math.max(0,Math.floor(Number(seconds)||0));const zh=state.lang==='zh';
 if(n<2)return zh?'刚刚':'now';
 if(n<60)return zh?n+'秒前':n+'s';
 if(n<3600){const x=Math.floor(n/60);return zh?x+'分钟前':x+'m'}
 if(n<86400){const x=Math.floor(n/3600);return zh?x+'小时前':x+'h'}
 const x=Math.floor(n/86400);return zh?x+'天前':x+'d';
}
function v17RandomTimeWithLimit(limit){
 if(limit===null||limit===undefined||!Number.isFinite(limit))return randomRelativeTime();
 const cap=Math.max(0,Math.min(86399,Math.floor(limit)));
 if(cap<=1)return v17TimeFromAge(0);
 // Uniform enough for variety; recent responses appear more often.
 const value=Math.floor(cap*Math.pow(Math.random(),.72));
 return v17TimeFromAge(value);
}
function v17TimeForParent(parent){
 const parentAge=parent?v17Age(parent.time):v17Age(d().post.time);
 const postAge=v17Age(d().post.time);
 const limit=parentAge===null?postAge:postAge===null?parentAge:Math.min(parentAge,postAge);
 return v17RandomTimeWithLimit(limit);
}
function v17ClampNewTime(time,parent){
 const age=v17Age(time),limitParent=parent?v17Age(parent.time):null,limitPost=v17Age(d().post.time);
 const limit=limitParent===null?limitPost:limitPost===null?limitParent:Math.min(limitParent,limitPost);
 if(age!==null&&limit!==null&&age>limit)return v17TimeFromAge(limit);
 return time||v17RandomTimeWithLimit(limit);
}
function v17EnforceTimes(draft=d()){
 if(!draft||!Array.isArray(draft.replies))return false;
 const map=new Map(draft.replies.map(r=>[r.id,r]));const postAge=v17Age(draft.post?.time),seen=new Map();let updated=false;
 function walk(item,trail=new Set()){
  if(seen.has(item.id))return seen.get(item.id);
  if(trail.has(item.id))return postAge;
  trail.add(item.id);
  let limit=postAge,upper=map.get(item.parentId);
  if(upper&&upper!==item){const parentAge=walk(upper,trail);if(parentAge!==null)limit=limit===null?parentAge:Math.min(limit,parentAge)}
  const age=v17Age(item.time);
  if(age!==null&&limit!==null&&age>limit){item.time=v17TimeFromAge(limit);updated=true}
  const resolved=v17Age(item.time);
  seen.set(item.id,resolved===null?limit:resolved);
  trail.delete(item.id);
  return seen.get(item.id);
 }
 for(const r of draft.replies)walk(r);
 for(const q of draft.quotes||[]){const age=v17Age(q.time);if(postAge!==null&&age!==null&&age>postAge){q.time=v17TimeFromAge(postAge);updated=true}}
 return updated;
}
let v17SelectedReplyId='';
function v17CurrentReply(){return d().replies.find(x=>x.id===v17SelectedReplyId)||null}
function v17FillMetricPanel(){
 const sel=$('v17MetricReplySelect');if(!sel)return;
 const replies=d().replies;
 if(!replies.some(r=>r.id===v17SelectedReplyId))v17SelectedReplyId=replies[0]?.id||'';
 const signature=state.lang+'|'+replies.map(r=>r.id+':'+r.name).join('|');
 if(sel.dataset.signature!==signature){sel.innerHTML=replies.length?replies.map((r,i)=>`<option value="${esc(r.id)}">${i+1}. ${esc(r.name)} @${esc(r.handle)}${r.parentId?' ↳':''}</option>`).join(''):`<option value="">${esc(V17_TEXT[state.lang].v17NoReply)}</option>`;sel.dataset.signature=signature}
 sel.value=v17SelectedReplyId;
 const chosen=v17CurrentReply();
 for(const input of document.querySelectorAll('[data-v17-metric]')){input.disabled=!chosen;const next=chosen?String(chosen[input.dataset.v17Metric]??''):'';if(document.activeElement!==input&&input.value!==next)input.value=next}
 document.querySelectorAll('[data-v17-random],#v17RandomAllMetrics').forEach(b=>b.disabled=!chosen);
}
function v17MetricsPack(){
 const views=Math.round(90+Math.exp(Math.log(1)+Math.random()*Math.log(2000000)));
 const likes=Math.max(0,Math.round(views*(.004+Math.random()*.13)));
 const reposts=Math.max(0,Math.round(likes*(.03+Math.random()*.27)));
 const replies=Math.max(0,Math.round(likes*(.02+Math.random()*.25)));
 const bookmarks=Math.max(0,Math.round(likes*(.01+Math.random()*.16)));
 return {views:compactViews(views),likes:compactViews(likes),reposts:compactViews(reposts),replies:compactViews(replies),bookmarks:compactViews(bookmarks)};
}
$('v17MetricReplySelect').addEventListener('change',e=>{v17SelectedReplyId=e.target.value;v17FillMetricPanel()});
$('v17MetricPanel').addEventListener('input',e=>{
 const input=e.target.closest('[data-v17-metric]');if(!input)return;
 const r=v17CurrentReply();if(!r)return;
 const key=input.dataset.v17Metric;r[key]=input.value.slice(0,80);
 if(key==='time')v17EnforceTimes();
 if(key==='time'&&input.value!==r.time)input.value=r.time;
 changed();
});
$('v17MetricPanel').addEventListener('click',e=>{
 const b=e.target.closest('[data-v17-random],#v17RandomAllMetrics');if(!b)return;
 const r=v17CurrentReply();if(!r)return;
 if(b.id==='v17RandomAllMetrics')Object.assign(r,v17MetricsPack());
 else if(b.dataset.v17Random==='time')r.time=v17TimeForParent(d().replies.find(x=>x.id===r.parentId));
 else r[b.dataset.v17Random]=v17MetricsPack()[b.dataset.v17Random];
 v17EnforceTimes();changed();
});
// Preserve V15's inline editing while keeping editor controls in step.
const v17BaseRender=render;
render=function(){v17BaseRender();v17FillMetricPanel()};
const v17BaseChanged=changed;
changed=function(){v17EnforceTimes();v17BaseChanged()};
const v17BaseSyncFields=syncFields;
syncFields=function(){v17EnforceTimes();v17BaseSyncFields()};
const v17BaseSaveReply=saveReply;
saveReply=function(){const parent=d().replies.find(x=>x.id===replyParentId)||d().replies.find(x=>x.id===findReplyTargetId($('replyTo').value,editing));$('replyTime').value=v17ClampNewTime($('replyTime').value,parent);v17BaseSaveReply();v17EnforceTimes()};

// V21 — personal X profile, linked to the existing character directory.
const PV_LABEL={
 zh:{intro:'个人主页和人物库双向关联。选择角色即可查看其主页，编辑头像、昵称与 @账号会同步回帖子。',thread:'帖子',profile:'个人主页',select:'主页所属人物',view:'查看此主页',back:'返回帖子',info:'个人资料',bio:'简介 · Bio',location:'所在地',website:'网站 / 链接',joined:'加入时间',following:'正在关注',followers:'关注者',images:'头像 / 封面',uploadCover:'上传封面',clearCover:'移除封面',uploadAvatar:'上传人物头像',editPerson:'编辑昵称与认证',timeline:'主页动态',timelineHelp:'从右侧主页直接发布、修改和删除动态；原来的主帖也会自动出现在其作者主页。',newPost:'＋ 新建主页动态',editProfile:'编辑个人资料',changeCover:'点击更换封面',posts:'帖子',replies:'回复',media:'媒体',likes:'喜欢',write:'有什么新鲜事？',publish:'发布',image:'图片',noReplies:'这位人物还没有在当前帖子的评论区发言。',noPosts:'还没有动态，发布第一条吧。',noMedia:'这里暂时没有图片。',noLikes:'这个页面还没有收藏的喜欢内容。',postDetails:'查看帖子详情',edit:'编辑',del:'删除',pin:'置顶',unpin:'取消置顶',time:'时间',cancel:'取消',save:'确认修改',empty:'请先填写动态正文或添加图片。',saved:'主页已更新',new:'动态已发布',deleted:'动态已删除',removeImage:'移除图片',choosePhoto:'选择配图',profilePosts:'条帖子',pageExport:'导出主页 PNG',pageFullExport:'导出整页主页 PNG',joinedPrefix:'加入于',profileTip:'个人主页模式：头像、封面、简介、粉丝与动态均可编辑。'},
 en:{intro:'Profiles are linked to your character directory. Editing names, avatars and handles updates existing posts.',thread:'Post',profile:'Profile',select:'Profile owner',view:'Open profile',back:'Back to post',info:'Profile details',bio:'Bio',location:'Location',website:'Website',joined:'Joined',following:'Following',followers:'Followers',images:'Avatar / banner',uploadCover:'Upload banner',clearCover:'Remove banner',uploadAvatar:'Upload avatar',editPerson:'Edit name & verification',timeline:'Profile posts',timelineHelp:'Create, edit, and delete posts directly on the profile. Existing main posts are linked when their author matches.',newPost:'+ New profile post',editProfile:'Edit profile',changeCover:'Change banner',posts:'Posts',replies:'Replies',media:'Media',likes:'Likes',write:'What is happening?!',publish:'Post',image:'Photo',noReplies:'No replies from this account in the current thread.',noPosts:'Nothing here yet. Create the first post.',noMedia:'No images to show.',noLikes:'No liked items have been added.',postDetails:'Open post detail',edit:'Edit',del:'Delete',pin:'Pin',unpin:'Unpin',time:'Time',cancel:'Cancel',save:'Save changes',empty:'Write something or add a photo.',saved:'Profile updated',new:'Post published',deleted:'Post deleted',removeImage:'Remove image',choosePhoto:'Choose photo',profilePosts:'posts',pageExport:'Export profile PNG',pageFullExport:'Export full profile PNG',joinedPrefix:'Joined',profileTip:'Profile mode: edit banners, bios, followers and multiple posts.'}
};
const pvt=k=>PV_LABEL[state.lang][k]||k;
let pvEditingId='',pvEditDraft=null,pvComposeMedia='',pvComposeText='',pvImportData=null;
function pvEnsure(){
 if(!state.profilePages||typeof state.profilePages!=='object'||Array.isArray(state.profilePages))state.profilePages={};
 if(!state.profilePosts||typeof state.profilePosts!=='object'||Array.isArray(state.profilePosts))state.profilePosts={zh:{},en:{}};
 for(let lg of ['zh','en'])if(!state.profilePosts[lg]||typeof state.profilePosts[lg]!=='object')state.profilePosts[lg]={};
 if(!state.profileSelected||!personById(state.profileSelected)){
  const post=state.drafts[state.lang].post;
  const candidate=personByHandle(post.handle)||state.people.find(p=>p.name===post.name)||personById(state.viewerId)||state.people[0];
  state.profileSelected=candidate?.id||'';
 }
 if(!['thread','profile','dm'].includes(state.viewMode))state.viewMode='thread';
 if(!['posts','replies','media','likes'].includes(state.profileTab))state.profileTab='posts';
}
function pvOwner(){pvEnsure();return previewProfile(personById(state.profileSelected)||viewerPerson())}
function pvBaseOwner(){pvEnsure();return personById(state.profileSelected)||personById(state.viewerId)||state.people[0]}
function pvPage(){const p=pvBaseOwner();if(!p)return null;let o=state.profilePages[p.id];if(!o){o={bio:'',location:'Hogwarts',website:'',joined:'1991-09',following:'128',followers:'2,481',cover:''};state.profilePages[p.id]=o;}return o}
function pvOwnPosts(){pvEnsure();return state.profilePosts[state.lang][state.profileSelected]||(state.profilePosts[state.lang][state.profileSelected]=[])}
function pvSourceMain(){const p=pvBaseOwner(),src=hwActualDraft().post;return !!(p&&(String(p.handle).toLowerCase()===String(src.handle).toLowerCase()||p.name===src.name||(String(p.handle).toLowerCase()==='adrianpucey'&&String(src.handle).toLowerCase()==='pucey7')))}
function pvNormalizedPosts(){let out=pvOwnPosts().map(x=>({...x,isMain:false}));if(pvSourceMain())out.push({...hwActualDraft().post,id:'original-main',isMain:true});return out.sort((a,b)=>((b.pinned?1:0)-(a.pinned?1:0))||((b.created||0)-(a.created||0)))}
function v21JoinedLabel(raw){const text=String(raw||'').trim();const m=text.match(/^(19\d\d)[-/.年](0?[1-9]|1[012])(?:月)?$/);if(!m)return /^(?:加入|Joined)/i.test(text)?text:(state.lang==='zh'?'加入于 ':'Joined ')+text;const year=Number(m[1]),month=Number(m[2]);return state.lang==='zh'?`加入于 ${year}年${month}月`:`Joined ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][month-1]} ${year}`}
function pvMetaLine(p){const o=pvPage();const loc=o.location?`<span>${icon('map-pin','',15)} ${esc(o.location)}</span>`:'';
 const web=o.website?`<span class="pv-link">${icon('link','',15)} ${esc(o.website)}</span>`:'';
 const join=o.joined?`<span>${icon('calendar-days','',15)} ${esc(v21JoinedLabel(o.joined))}</span>`:'';return loc+web+join}
function pvPostActions(post){return `<div class="pv-post-actions">${[['comment',post.replies],['repeat',post.reposts],['heart',post.likes],['views',post.views],['bookmark',post.bookmarks]].map(([ico,n])=>`<span>${icon(ico)} ${esc(n||'0')}</span>`).join('')}</div>`}
function pvTimelineItem(post,opts={}){
 const owner=pvOwner();const isReply=!!opts.reply;const model=isReply?post:post;
 const id=String(post.id||'');const source=!!post.isMain;
 const editMode=!source&&!isReply&&pvEditingId===id&&!!pvEditDraft;
 let photo=validImg(model.media)?`<img class="pv-media" src="${esc(model.media)}" alt="" ${!source&&!isReply?`data-pv="edit-photo" data-id="${esc(id)}" style="cursor:pointer"`:``}>`:'';
 const editBtns=!isReply?source?`<button type="button" data-pv="open-main" title="${esc(pvt('postDetails'))}">${icon('back','',15)}</button>`:`<button type="button" data-pv="hw-edit-thread" data-id="${esc(id)}" title="进入原始主帖/评论区完整编辑">✎ 完整编辑及评论</button><button type="button" data-pv="pin" data-id="${esc(id)}" title="${esc(post.pinned?pvt('unpin'):pvt('pin'))}">📌</button><button type="button" data-pv="delete-post" data-id="${esc(id)}" title="${esc(pvt('del'))}">${icon('trash','',15)}</button>`:'';
 let inlineEditor='';if(editMode){const editFields=[['time',pvt('time')],['replies',I[state.lang].replyCount],['reposts',I[state.lang].repostCount],['likes',I[state.lang].likeCount],['views',I[state.lang].viewCount],['bookmarks',pvt('likes')+'/'+I[state.lang].bookmarkCount]];
 inlineEditor=`<div class="pv-inline-editor"><textarea data-pv-edit="text" rows="4">${esc(pvEditDraft.text||'')}</textarea><div class="pv-edit-row">${editFields.map(([k,label])=>`<label style="font-size:11px;flex:1 1 28%;min-width:85px">${esc(label)}<input data-pv-edit="${k}" value="${esc(pvEditDraft[k]||'0')}"></label>`).join('')}</div><div class="pv-edit-row"><button type="button" class="pv-subtle-button" data-pv="edit-photo" data-id="${esc(id)}">${esc(pvt('choosePhoto'))}</button><button type="button" class="pv-subtle-button" data-pv="remove-photo">${esc(pvt('removeImage'))}</button><button type="button" class="pv-subtle-button" data-pv="cancel-edit">${esc(pvt('cancel'))}</button><button type="button" class="pv-button" data-pv="save-edit">${esc(pvt('save'))}</button></div></div>`}
 let replyTo=isReply&&post.replyTo?`<div style="color:var(--muted);font-size:13px;margin:3px 0">${esc(T('replying'))} <span class="pv-link">@${esc(post.replyTo)}</span></div>`:'';
 return `<article class="pv-timeline-post" data-pv-post-id="${esc(id)}"><div class="pv-avatar-small">${av(owner,'sm')}</div><div class="pv-post-body">${post.pinned?`<div class="pv-pinned">📌 ${state.lang==='zh'?'置顶':'Pinned'}</div>`:''}<div class="pv-post-topline"><strong>${esc(owner.name)}</strong>${verified(owner.verified,owner.badgeType)}<span>@${esc(owner.handle)} · ${esc(post.time||pvt('time'))}</span></div>${replyTo}<div class="pv-post-text">${inlineMentions(post.text||'')}</div>${photo}${editMode?inlineEditor:''}${pvPostActions(model)}${source?`<button type="button" class="pv-subtle-button" data-pv="open-main" style="margin-top:10px">${esc(pvt('postDetails'))}</button>`:''}</div><div class="pv-post-edittools">${editBtns}</div></article>`;
}
function pvProfileHTML(){const p=pvOwner(),data=pvPage();if(!p||!data)return '';
 const tab=state.profileTab, all=pvNormalizedPosts();let feed;
 if(tab==='posts')feed=all.length?all.map(x=>pvTimelineItem(x)).join(''):`<div class="pv-empty"><strong>${pvt('noPosts')}</strong></div>`;
 else if(tab==='media'){let media=all.filter(x=>validImg(x.media));feed=media.length?media.map(x=>pvTimelineItem(x)).join(''):`<div class="pv-empty"><strong>${pvt('noMedia')}</strong></div>`;}
 else if(tab==='replies'){const ownerHandle=p.handle.toLowerCase();const filtered=d().replies.filter(r=>String(r.handle||'').toLowerCase()===ownerHandle||r.name===p.name);feed=filtered.length?filtered.map(r=>pvTimelineItem(r,{reply:true})).join(''):`<div class="pv-empty"><strong>${pvt('noReplies')}</strong></div>`;}
 else feed=`<div class="pv-empty"><strong>${pvt('noLikes')}</strong></div>`;
 const mediaPreview=pvComposeMedia?`<img class="pv-media-thumb" src="${esc(pvComposeMedia)}">`:'';
 return `<section class="pv-profile"><div class="pv-cover" role="button" tabindex="0" data-pv="cover" title="${esc(pvt('changeCover'))}">${validImg(data.cover)?`<img src="${esc(data.cover)}" alt="">`:''}<span class="pv-cover-chip">${esc(pvt('changeCover'))}</span></div><div class="pv-main-person"><div class="pv-avatar-line"><div class="pv-avatar" data-pv="avatar" tabindex="0" role="button" title="${esc(pvt('uploadAvatar'))}">${av(p)}</div><button class="pv-edit-profile-btn" type="button" data-pv="edit-profile">${esc(pvt('editProfile'))}</button></div><div class="pv-person-name">${esc(p.name)} ${verified(p.verified,p.badgeType)}</div><div class="pv-person-handle">@${esc(p.handle)}</div>${data.bio?`<div class="pv-bio">${inlineMentions(data.bio)}</div>`:''}<div class="pv-meta">${pvMetaLine(p)}</div><div class="pv-follows"><span><strong>${esc(data.following||'0')}</strong>${pvt('following')}</span><span><strong>${esc(data.followers||'0')}</strong>${pvt('followers')}</span></div></div><div class="pv-profile-tabs">${['posts','replies','media','likes'].map(x=>`<button data-pv="tab" data-tab="${x}" class="${tab===x?'active':''}">${esc(pvt(x))}</button>`).join('')}</div><div class="pv-profile-timeline-note">${esc(pvt('profileTip'))}</div><div class="pv-post-compose">${av(p,'sm')}<div class="pv-body"><textarea id="pvComposeInput" rows="2" placeholder="${esc(pvt('write'))}">${esc(pvComposeText)}</textarea>${mediaPreview}<div class="pv-compose-actions"><div><button type="button" class="pv-subtle-button" data-pv="compose-photo">${icon('image','',15)} ${esc(pvt('image'))}</button>${pvComposeMedia?`<button type="button" data-pv="compose-remove" class="pv-subtle-button">✕</button>`:''}</div><button class="pv-button" type="button" data-pv="publish">${esc(pvt('publish'))}</button></div></div></div><div class="pv-posts">${feed}</div></section>`;
}
function pvSwitch(mode){pvEnsure();state.viewMode=mode==='profile'?'profile':'thread';if(state.viewMode==='profile'){state.profileTab='posts';hwDevFeedPage='local-profile';}else if(hwDevFeedPage==='local-profile'){hwDevFeedPage='home';hwDevFeedFocus='';}render();persist()}
function pvFillControls(force=false){pvEnsure();const p=pvBaseOwner(),o=pvPage();if(!p||!o)return;
 const sel=$('pvPersonSelect'), signature=state.people.map(p=>p.id+':'+p.name+':'+p.handle).join('|');if(sel.dataset.sign!==signature){sel.innerHTML=savedPeople().map(q=>`<option value="${esc(q.id)}">${esc(q.name)} @${esc(q.handle)}</option>`).join('');sel.dataset.sign=signature}sel.value=state.profileSelected;
 const vals={pvBio:o.bio,pvLocation:o.location,pvWebsite:o.website,pvJoined:o.joined,pvFollowing:o.following,pvFollowers:o.followers};for(const [id,v] of Object.entries(vals)){const item=$(id);if(force||document.activeElement!==item){if(item.value!==String(v||''))item.value=String(v||'')}}
 $('pvThreadMode').classList.toggle('active',state.viewMode!=='profile');$('pvProfileMode').classList.toggle('active',state.viewMode==='profile');$('pvThreadMode').textContent=pvt('thread');$('pvProfileMode').textContent=pvt('profile');
 $('pvEditorTab').textContent=pvt('profile');$('pvEditorPage').querySelector('.pv-tools-intro').textContent=pvt('intro');$('pvSelectLabel').textContent=pvt('select');$('pvShowProfile').textContent=pvt('view');$('pvShowThread').textContent=pvt('back');$('pvInfoHeading').textContent=pvt('info');$('pvBioLabel').textContent=pvt('bio');$('pvLocationLabel').textContent=pvt('location');$('pvWebsiteLabel').textContent=pvt('website');$('pvJoinedLabel').textContent=pvt('joined');$('pvFollowingLabel').textContent=pvt('following');$('pvFollowersLabel').textContent=pvt('followers');$('pvImagesHeading').textContent=pvt('images');$('pvCoverUploadLabel').textContent=pvt('uploadCover');$('pvCoverClear').textContent=pvt('clearCover');$('pvAvatarUploadLabel').textContent=pvt('uploadAvatar');$('pvEditPersonBtn').textContent=pvt('editPerson');$('pvTimelineHeading').textContent=pvt('timeline');$('pvTimelineHelp').textContent=pvt('timelineHelp');$('pvAddPostFromEditor').textContent=pvt('newPost');
 $('previewZone').querySelector('.compact-note').textContent=state.viewMode==='profile'?(state.lang==='zh'?'主页 PNG 导出个人资料与动态；整页 PNG 另外包含左右导航及热点。导出的图片不带编辑按钮。':'Profile PNG includes account info and posts; full-page PNG also includes navigation and trends. Editing controls are excluded.'):T('previewNote');$('exportBtn').textContent=state.viewMode==='profile'?pvt('pageExport'):T('export');$('exportFullBtn').textContent=state.viewMode==='profile'?pvt('pageFullExport'):T('exportFull');
}
// Keep the original thread mode unchanged; only replace the feed inside profile mode.
const pvPrevShell=renderShell;
renderShell=function(){pvPrevShell();const links=$('xNavLinks').querySelectorAll('.x-nav-link');links.forEach((link,i)=>{link.classList.toggle('active',state.viewMode==='profile'?i===5:i===0);link.dataset.pvNav=i===5?'profile':i===0?'thread':'';if(i===5||i===0){link.style.cursor='pointer';link.setAttribute('role','button');link.tabIndex=0}});$('navUser').dataset.pvNav='viewer';$('navUser').style.cursor='pointer'};
const pvPrevPreview=renderPreviewOnly;
renderPreviewOnly=function(){if(state.viewMode!=='profile'){pvPrevPreview();pvFillControls();return;}renderShell();$('feedContent').innerHTML=pvProfileHTML();$('postHeader').textContent=pvOwner()?.name||pvt('profile');$('backArrow').innerHTML=icon('back','backicon');pvFillControls()};
const pvPrevRender=render;
render=function(){pvPrevRender();pvFillControls()};
$('pvThreadMode').onclick=()=>pvSwitch('thread');$('pvProfileMode').onclick=()=>{pvSwitch('profile');tab('profile')};
$('pvShowProfile').onclick=()=>pvSwitch('profile');$('pvShowThread').onclick=()=>pvSwitch('thread');
$('pvPersonSelect').onchange=e=>{state.profileSelected=e.target.value;state.profileTab='posts';pvEditingId='';pvEditDraft=null;render();persist()};
$('pvEditorPage').addEventListener('input',e=>{const map={pvBio:'bio',pvLocation:'location',pvWebsite:'website',pvJoined:'joined',pvFollowing:'following',pvFollowers:'followers'};const key=map[e.target.id];if(key){pvPage()[key]=e.target.value;renderPreviewOnly();persist()}});
$('pvCoverClear').onclick=()=>{pvPage().cover='';changed()};
$('pvEditPersonBtn').onclick=()=>{const p=pvBaseOwner();if(!p)return;openEditorPage('people');$('personSearch').value=p.handle;personEditingId=p.id;personInlineDraft={...p};renderPeopleList()};
$('pvAddPostFromEditor').onclick=()=>{pvSwitch('profile');$('pvComposeInput')?.scrollIntoView({block:'center',behavior:'smooth'});$('pvComposeInput')?.focus({preventScroll:true})};
$('pvCoverFile').onchange=async e=>{const f=e.target.files?.[0];e.target.value='';if(!f)return;try{pvPage().cover=await imageFile(f,1500);changed()}catch(err){toast(err.message||T('badImage'))}};
$('pvAvatarFile').onchange=async e=>{const f=e.target.files?.[0];e.target.value='';if(!f)return;try{const p=pvBaseOwner(),avt=await imageFile(f,500);upsertPerson({...p,avatar:avt});changed()}catch(err){toast(err.message||T('badImage'))}};
$('xNavLinks').addEventListener('click',e=>{const item=e.target.closest('[data-pv-nav]');if(item?.dataset.pvNav)pvSwitch(item.dataset.pvNav)});
$('xNavLinks').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const item=e.target.closest('[data-pv-nav]');if(item?.dataset.pvNav){e.preventDefault();pvSwitch(item.dataset.pvNav)}}});
$('navUser').addEventListener('click',()=>{state.profileSelected=state.viewerId;pvSwitch('profile')});
$('fakeNavPost').addEventListener('click',e=>{if(state.viewMode==='profile'){e.preventDefault();e.stopImmediatePropagation();$('pvComposeInput')?.focus()}},true);
function pvResetEditor(){pvEditingId='';pvEditDraft=null;renderPreviewOnly()}
function pvSaveNew(){const t=($('pvComposeInput')?.value||pvComposeText).trim();if(!t&&!pvComposeMedia){toast(pvt('empty'));return}let post={id:'pv'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),created:Date.now(),pinned:false,text:t,media:pvComposeMedia,time:state.lang==='zh'?'刚刚':'now',replies:'0',reposts:'0',likes:'0',views:'0',bookmarks:'0'};pvOwnPosts().unshift(post);pvComposeMedia='';pvComposeText='';state.profileTab='posts';changed();toast(pvt('new'))}
function pvEditPost(id){const post=pvOwnPosts().find(x=>x.id===id);if(!post)return;pvEditingId=id;pvEditDraft={...post};renderPreviewOnly();$('feedContent').querySelector(`[data-pv-post-id="${id}"] textarea`)?.focus({preventScroll:true})}
function pvSaveEdit(){const post=pvOwnPosts().find(x=>x.id===pvEditingId);if(!post||!pvEditDraft)return;const text=String(pvEditDraft.text||'').trim();if(!text&&!pvEditDraft.media){toast(pvt('empty'));return}Object.assign(post,{...pvEditDraft,text});pvEditingId='';pvEditDraft=null;changed();toast(pvt('saved'))}
$('feedContent').addEventListener('click',e=>{if(state.viewMode!=='profile')return;const a=e.target.closest('[data-pv]');if(!a)return;e.preventDefault();e.stopImmediatePropagation();const action=a.dataset.pv,id=a.dataset.id;
 if(action==='tab'){state.profileTab=a.dataset.tab;renderPreviewOnly();persist()}
 else if(action==='cover')$('pvCoverFile').click();else if(action==='avatar')$('pvAvatarFile').click();
 else if(action==='edit-profile')openEditorPage('profile');
 else if(action==='compose-photo'){$('pvComposePhotoInput').click()}
 else if(action==='compose-remove'){pvComposeMedia='';pvComposeText=$('pvComposeInput')?.value||pvComposeText;renderPreviewOnly()}
 else if(action==='publish')pvSaveNew();else if(action==='open-main'){hwChoosePost(null);}
 else if(action==='hw-edit-thread'){hwChoosePost({lang:state.lang,owner:state.profileSelected,id});}
 else if(action==='edit-post')pvEditPost(id);else if(action==='delete-post'){if(confirm(state.lang==='zh'?'删除这条主页动态？':'Delete this profile post?')){state.profilePosts[state.lang][state.profileSelected]=pvOwnPosts().filter(x=>x.id!==id);pvResetEditor();persist();toast(pvt('deleted'))}}
 else if(action==='pin'){const post=pvOwnPosts().find(x=>x.id===id);if(post){post.pinned=!post.pinned;changed()}}
 else if(action==='save-edit')pvSaveEdit();else if(action==='cancel-edit')pvResetEditor();else if(action==='edit-photo'){if(pvEditingId!==id){const post=pvOwnPosts().find(x=>x.id===id);if(post){pvEditingId=id;pvEditDraft={...post}}}$('pvEditPhotoInput').click()}
 else if(action==='remove-photo'){if(pvEditDraft){pvEditDraft.media='';const el=a.closest('[data-pv-post-id]')?.querySelector('.pv-media');if(el)el.remove()}}
},true);
$('feedContent').addEventListener('input',e=>{if(state.viewMode!=='profile')return;if(e.target.id==='pvComposeInput'){pvComposeText=e.target.value;return;}const field=e.target.dataset.pvEdit;if(field&&pvEditDraft){pvEditDraft[field]=e.target.value;const item=e.target.closest('.pv-timeline-post');if(field==='text'){const display=item?.querySelector('.pv-post-text');if(display)display.textContent=e.target.value}else if(field==='time'){const display=item?.querySelector('.pv-post-topline span');if(display)display.textContent='@'+pvOwner().handle+' · '+e.target.value}}},true);
$('feedContent').addEventListener('keydown',e=>{if(state.viewMode!=='profile')return;if(e.target.matches('[data-pv-edit="text"]')){if(e.key==='Escape'){e.preventDefault();pvResetEditor()}else if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();pvSaveEdit()}}},true);
// Keep a separate file input from the original thread editor.
const pvHiddenInputs=document.createElement('div');pvHiddenInputs.innerHTML='<input type="file" id="pvComposePhotoInput" accept="image/png,image/jpeg,image/webp,image/avif" hidden><input type="file" id="pvEditPhotoInput" accept="image/png,image/jpeg,image/webp,image/avif" hidden>';document.body.append(pvHiddenInputs);
$('pvComposePhotoInput').onchange=async e=>{let file=e.target.files?.[0];e.target.value='';if(!file)return;pvComposeText=$('pvComposeInput')?.value||pvComposeText;try{pvComposeMedia=await imageFile(file,1100);renderPreviewOnly()}catch(err){toast(err.message||T('badImage'))}};
$('pvEditPhotoInput').onchange=async e=>{let file=e.target.files?.[0];e.target.value='';if(!file||!pvEditDraft)return;try{pvEditDraft.media=await imageFile(file,1100);renderPreviewOnly()}catch(err){toast(err.message||T('badImage'))}};
Object.assign(iconPaths,{'map-pin':'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',link:'<path d="M10 13a5 5 0 0 0 7.2.2l3-3a5 5 0 0 0-7.1-7l-2 2M14 11a5 5 0 0 0-7.2-.2l-3 3a5 5 0 0 0 7.1 7l2-2"/>','calendar-days':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 10h18M8 14h2M14 14h2"/>'});
function pvTimelineForExport(){const tab=state.profileTab,p=pvOwner(),all=pvNormalizedPosts();if(tab==='posts')return all;if(tab==='media')return all.filter(x=>validImg(x.media));if(tab==='replies')return d().replies.filter(r=>r.name===p.name||r.handle===p.handle);return []}
function pvExportLabel(){return state.lang==='zh'?'个人主页':'Profile'}
async function pvExportProfile(mode='post'){
 const btn=$(mode==='all'?'exportFullBtn':'exportBtn');btn.disabled=true;const original=btn.textContent;btn.textContent=T('working');
 try{
  const owner=pvOwner(),page=pvPage(),all=pvTimelineForExport(),imgs={},sources=[avatarSrc(owner),page.cover,avatarSrc(viewerPerson()),...all.flatMap(x=>[x.media,x.authorAvatar,x.quote?.media,x.quote?.authorAvatar])].filter(validImg);
  await Promise.all([...new Set(sources)].map(async src=>{try{imgs[src]=await loadImage(src)}catch{}}));
  const dark=state.theme==='dark',bg=dark?'#000000':'#ffffff',ink=dark?'#e7e9ea':'#0f1419',sub=dark?'#71767b':'#536471',border=dark?'#2f3336':'#eff3f4',accent='#1d9bf0';
  const icons={};await Promise.all(['back','comment','repeat','heart','views','bookmark','share','home','search','bell','mail','user','more','map-pin','link','calendar-days'].map(async k=>icons[k]=await loadedSvg(k,sub)));
  const tmp=document.createElement('canvas').getContext('2d');
  const cardLayouts=all.map(post=>{
   const lines=splitLine(tmp,post.text||'',495,15),hMedia=imageHeight(imgs,post.media,495,400);
   const quoteLines=post.quote?splitLine(tmp,post.quote.text||'',445,13):[];
   const hQuoteMedia=post.quote?imageHeight(imgs,post.quote.media,445,200):0;
   const quoteH=post.quote?(64+Math.max(1,quoteLines.length)*19+(hQuoteMedia?hQuoteMedia+10:0)):0;
   const noteH=post.socialNote?22:0;
   const h=64+noteH+Math.max(1,lines.length)*22+(hMedia?hMedia+16:0)+(quoteH?quoteH+12:0)+44+12;
   return{post,lines,hMedia,h,quoteLines,hQuoteMedia,quoteH,noteH};
  });
  const bioLines=page.bio?splitLine(tmp,page.bio,566,15):[];const bioH=bioLines.length*22;
  const metaItems=[page.location?['map-pin',page.location]:null,page.website?['link',page.website]:null,page.joined?['calendar-days',v21JoinedLabel(page.joined)]:null].filter(Boolean);const metaRows=[];let metaX=16,metaRow=0;tmp.font=font(13);for(const [ic,txt] of metaItems){const width=Math.min(530,tmp.measureText(txt).width)+21;if(metaX>16&&metaX+width>579){metaX=16;metaRow++}metaRows.push({ic,txt,x:metaX,row:metaRow});metaX+=width+14}const metaH=metaRows.length?(metaRow+1)*23:0;
  const topHeight=54+196+84+50+20+bioH+metaH+28+32+16+48;
  const y=topHeight+76+cardLayouts.reduce((a,x)=>a+x.h,0)+48;
  if(y>11500)throw Error(state.lang==='zh'?'主页过长，请减少内容再导出':'Profile too long to export');
  let canvas=document.createElement('canvas');canvas.width=1200;canvas.height=Math.ceil(y*2);let c=canvas.getContext('2d');c.scale(2,2);c.fillStyle=bg;c.fillRect(0,0,600,y);
  write(c,'‹',17,13,34,ink,400);write(c,owner.name,70,9,19,ink,750,470);write(c,`${pvNormalizedPosts().length} ${pvt('profilePosts')}`,71,32,12,sub);horLine(c,53,border);
  let yy=54;
  if(imgs[page.cover]){let im=imgs[page.cover],rat=Math.max(600/im.naturalWidth,196/im.naturalHeight),dw=im.naturalWidth*rat,dh=im.naturalHeight*rat;c.save();c.beginPath();c.rect(0,yy,600,196);c.clip();c.drawImage(im,(600-dw)/2,yy+(196-dh)/2,dw,dh);c.restore()}
  else{const g=c.createLinearGradient(0,yy,600,yy+196);g.addColorStop(0,'#34515e');g.addColorStop(.55,'#849ca6');g.addColorStop(1,'#2d3944');c.fillStyle=g;c.fillRect(0,yy,600,196)}
  yy+=196;c.fillStyle=bg;c.beginPath();c.arc(78,yy-6,68,0,Math.PI*2);c.fill();drawAvatar(c,imgs,avatarSrc(owner),16,yy-67,124);
  c.strokeStyle=border;c.lineWidth=1;rounded(c,457,yy+16,128,36,19);c.stroke();write(c,pvt('editProfile'),474,yy+27,13,ink,700,95);
  yy+=84;write(c,owner.name,16,yy,21,ink,800,550);if(owner.verified){c.font=font(21,800);drawVerified(c,21+Math.min(450,c.measureText(owner.name).width),yy+4,16,owner.badgeType)}
  write(c,'@'+owner.handle,16,yy+28,14,sub);yy+=50;
  if(bioLines.length){textLines(c,bioLines,16,yy,15,22,ink);yy+=bioH}
  if(metaRows.length){for(const m of metaRows){drawIcon(c,icons,m.ic,m.x,yy+7+m.row*23,15);write(c,m.txt,m.x+19,yy+8+m.row*23,13,m.ic==='link'?accent:sub,400,Math.max(100,570-m.x-19))}yy+=metaH+7}
  yy+=10;c.font=font(14,750);write(c,page.following||'0',16,yy,14,ink,700);let n1=c.measureText(page.following||'0').width;write(c,pvt('following'),21+n1,yy,14,sub);let off=31+n1+c.measureText(pvt('following')).width;write(c,page.followers||'0',off,yy,14,ink,700);let n2=c.measureText(page.followers||'0').width;write(c,pvt('followers'),off+n2+5,yy,14,sub);
  yy+=32;horLine(c,yy+13,border);yy+=16;
  const names=['posts','replies','media','likes'];names.forEach((name,i)=>{let xx=23+i*150;write(c,pvt(name),xx+43,yy+15,14,state.profileTab===name?ink:sub,state.profileTab===name?750:500);if(state.profileTab===name){c.fillStyle=accent;rounded(c,xx+23,yy+44,102,4,3);c.fill()}});yy+=48;horLine(c,yy,border);
  // A normal viewing perspective includes the composition row only as static UI.
  drawAvatar(c,imgs,avatarSrc(owner),15,yy+17,40);write(c,pvt('write'),69,yy+24,17,sub);c.fillStyle=accent;rounded(c,511,yy+22,74,34,17);c.fill();write(c,pvt('publish'),527,yy+30,13,'#fff',750);yy+=76;horLine(c,yy,border);
  for(const layout of cardLayouts){const {post,lines,hMedia,h,quoteLines,hQuoteMedia,quoteH,noteH}=layout,top=yy;
   const authorName=post.authorName||owner.name,authorHandle=post.authorHandle||owner.handle,
     authorPhoto=post.authorAvatar||avatarSrc(owner),authorVerified=typeof post.authorVerified==='boolean'?post.authorVerified:owner.verified;
   if(post.socialNote){drawIcon(c,icons,post.noteIcon||'repeat',68,top+12,14);write(c,post.socialNote,88,top+12,12,sub,600,455)}
   const headlineY=top+noteH;
   drawAvatar(c,imgs,authorPhoto,15,headlineY+14,40);
   write(c,authorName,69,headlineY+12,15,ink,750,185);c.font=font(15,750);let len=Math.min(185,c.measureText(authorName).width);
   if(authorVerified)drawVerified(c,72+len,headlineY+13,14,post.badgeType||owner.badgeType);
   const hx=69+len+(authorVerified?23:10);write(c,'@'+authorHandle+' · '+(post.time||'now'),hx,headlineY+14,13,sub,400,Math.max(100,550-hx));
   if(post.pinned)write(c,state.lang==='zh'?'📌 置顶':'📌 Pinned',69,headlineY+33,11,sub);
   let py=headlineY+42;mentionLines(c,lines,69,py,15,22,ink,accent);py+=Math.max(1,lines.length)*22+9;
   if(hMedia){drawMedia(c,imgs,post.media,69,py,495,hMedia,border);py+=hMedia+16}
   if(quoteH){
    const q=post.quote,qTop=py;
    c.strokeStyle=border;c.lineWidth=1;rounded(c,69,qTop,495,quoteH,13);c.stroke();
    write(c,q.authorName||'',82,qTop+11,13,ink,750,205);
    c.font=font(13,750);const qw=Math.min(205,c.measureText(q.authorName||'').width);
    write(c,'@'+(q.authorHandle||''),89+qw,qTop+12,12,sub,400,450-qw);
    mentionLines(c,quoteLines,82,qTop+37,13,19,ink,accent);
    if(hQuoteMedia)drawMedia(c,imgs,q.media,82,qTop+42+Math.max(1,quoteLines.length)*19,445,hQuoteMedia,border);
    py+=quoteH+12;
   }
   const nums=[['comment',post.replies],['repeat',post.reposts],['heart',post.likes],['views',post.views],['bookmark',post.bookmarks]];
   nums.forEach(([n,v],i)=>{let px=70+i*101;drawIcon(c,icons,n,px,top+h-29,17);write(c,v||'0',px+21,top+h-28,11,sub)});
   yy=top+h;horLine(c,yy,border);
  }
  if(!all.length)write(c,pvt(state.profileTab==='media'?'noMedia':state.profileTab==='replies'?'noReplies':state.profileTab==='likes'?'noLikes':'noPosts'),24,yy+28,15,sub);
  if(mode==='all')canvas=renderFullPageCanvas(canvas,y,icons,imgs,{bg,ink,sub,border,accent,dark});
  await new Promise((resolve,reject)=>canvas.toBlob(blob=>{if(!blob)return reject(new Error('PNG failed'));downloadBlob(blob,mode==='all'?(state.lang==='zh'?'X个人主页_整页.png':'X-profile-full.png'):(state.lang==='zh'?'X个人主页.png':'X-profile.png'));resolve()},'image/png'));
  toast(T('exported'));
 }catch(err){console.error(err);toast((state.lang==='zh'?'导出失败：':'Export failed: ')+(err.message||String(err)))}finally{btn.disabled=false;btn.textContent=original}
}
const pvThreadExport=exportPng;
exportPng=async function(mode='post'){if(state.viewMode==='profile')return pvExportProfile(mode);return pvThreadExport(mode)};
$('exportBtn').onclick=()=>exportPng('post');$('exportFullBtn').onclick=()=>exportPng('all');


// V21 profile controls: pre-1993 join dates and follower randomizer.
function v21RandomFollowers(){const p=pvBaseOwner();if(!p)return;const base=200+Math.round(Math.pow(Math.random(),2)*69000),f=base>9999?(base/1000).toFixed(1)+'K':base.toLocaleString('en-US');pvPage().followers=f;$('pvFollowers').value=f;changed();toast(state.lang==='zh'?'已随机粉丝数':'Followers randomized')}
function v21RandomJoined(){const year=1985+Math.floor(Math.random()*8),month=1+Math.floor(Math.random()*12);pvPage().joined=year+'-'+String(month).padStart(2,'0');$('pvJoined').value=pvPage().joined;changed();toast(state.lang==='zh'?'已生成1993年前的加入时间':'Pre-1993 join date generated')}
$('pvRandomFollowers').onclick=v21RandomFollowers;$('pvRandomJoined').onclick=v21RandomJoined;
// V21: additive mini corpus for timeline / profile-related campus banter.
REACTION_BANK.zh.short.push(
 '本来想看主页简介的，结果在评论区看完一整段学院史 💀',
 'bro put “no drama” in the bio and immediately started drama 😭',
 '不是谁把公共休息室当私信发了？？？',
 '这个主页粉丝数比我整个院认识的人还多',
 '头像换了三次，作业一次没交，我服了',
 '有人把霍格沃茨社交媒体当恋爱日记在更新（尊重）',
 '作为一个路人，i fear the lore is getting deeper',
 '笑死 有人bio写着高冷 置顶全是废话',
 '请问巫师世界可以开电子静音吗 我真的需要 😭',
 '们鹰院：资料不足，拒绝提前祝贺 (￢_￢)',
 '这条动态没tag任何人但感觉点了整个城堡的名',
 '魔法世界最强咒语：已读不回。',
 '不想上课 只想刷休息室群聊 咋办啊',
 'bffr 那个表白墙头像为什么又换回来了',
 '不是 你们怎么连学院杯积分都拿来拉踩粉丝数',
 '临睡前刷到这个，the timing is criminal 🫠',
 'paperwork? no. gossipwork? yes. (ง •̀_•́)ง',
 '我在魔药课混得不好，全靠网上当表情包提供者存活',
 '这才是真正的无杖施法：一条帖把四个学院招齐',
 '这号是真的官方运营吗我很怀疑哈哈哈哈',
 'lowkey 好想看他下一条会发什么 ✨'
);
REACTION_BANK.en.short.push('new profile picture, same chaotic energy','the bio says private person and i am SENDING 😭','not the Great Hall lurking on main','someone check the House Cup standings before we argue','profile lore drop just changed my entire timeline','this is a Hogwarts subtweet and we ALL know it','my academic career is in ruins but the timeline is thriving','Ravenclaw mutuals collecting screenshots as we speak','imagine putting this in your pinned post 💀','the group chat is never recovering from this');
QUOTE_BANK.zh.daily.push('转发一下这个主页，简介写得真有意思 LOL','什么叫霍格沃茨互联网考古学 就是这个','这人的置顶值得单开一个讨论组','my timeline is now 90% common room lore 💀','别看我 只是帮朋友转一个八卦帖');
QUOTE_BANK.en.daily.push('this profile is a whole side quest','reposting for the common room group chat','the lore in this bio deserves its own documentary','I came for one post, stayed for the timeline','pinned posts can be a public hazard actually');

// V21: editable X-style DMs. This is fictional local data; nothing is sent to a network.
const DM_I={
 zh:{mode:'私信',title:'消息',search:'搜索私信',all:'全部',mutual:'互关',followers:'粉丝来信',requests:'消息请求',mutualInfo:'你们互相关注',followerInfo:'对方关注了你',requestInfo:'这是一条消息请求',compose:'写一条私信…',send:'发送',fromMe:'我发送',fromThem:'对方发送',photo:'图片',edit:'编辑',cancel:'取消',save:'保存',remove:'删除',new:'新建私信',owner:'当前账号',person:'联系人',rel:'关系',mutualRel:'互相关注',followerRel:'粉丝来信',requestRel:'消息请求',create:'＋ 创建会话',sample:'🎲 添加示例会话',empty:'还没有私信。可以从左侧选择联系人，创建会话。',noChat:'选择一段对话开始查看',noInbox:'这个分类暂无会话',today:'今天',unsent:'内容不能为空',unread:'未读',chatExport:'导出私信 PNG',fullExport:'导出整页私信 PNG'},
 en:{mode:'Messages',title:'Messages',search:'Search messages',all:'All',mutual:'Mutuals',followers:'From followers',requests:'Requests',mutualInfo:'You follow each other',followerInfo:'Follows you',requestInfo:'Message request',compose:'Start a message…',send:'Send',fromMe:'You',fromThem:'Them',photo:'Photo',edit:'Edit',cancel:'Cancel',save:'Save',remove:'Delete',new:'New message',owner:'Signed-in account',person:'Contact',rel:'Relationship',mutualRel:'Mutual followers',followerRel:'Follower message',requestRel:'Message request',create:'+ Start conversation',sample:'🎲 Add sample chats',empty:'No messages yet. Start a conversation from the editor.',noChat:'Choose a conversation to get started',noInbox:'No messages in this inbox',today:'Today',unsent:'Add some text or a photo first',unread:'Unread',chatExport:'Export messages PNG',fullExport:'Export full-page messages PNG'}
};
const dmt=k=>DM_I[state.lang][k]||k;
let dmDraftText='',dmDraftMedia='',dmSender='me',dmEditingId='',dmEditCopy=null,dmComposeLast='';
function dmEnsure(){
 if(!Array.isArray(state.dmThreads))state.dmThreads=[];
 if(!['all','mutual','follower','request'].includes(state.dmFilter))state.dmFilter='all';
 if(!state.dmSelected||!state.dmThreads.some(t=>t.id===state.dmSelected))state.dmSelected=state.dmThreads[0]?.id||'';
}
function dmThread(){dmEnsure();return state.dmThreads.find(t=>t.id===state.dmSelected)||null}
function dmOther(thread){return personById(thread?.contactId)||state.people.find(p=>p.handle===thread?.handle)||{name:thread?.name||'Unknown',handle:thread?.handle||'unknown',avatar:'',verified:false}}
function dmRelationText(t){return dmt(t?.relation==='mutual'?'mutualInfo':t?.relation==='follower'?'followerInfo':'requestInfo')}
function dmSample(){dmEnsure();if(state.dmSeeded)return;state.dmSeeded=true;
 const defs=[
  ['blaisezabini','mutual',[['them','你们休息室今晚又在讨论什么？','21:04'],['me','别问，连我都没看明白。','21:06'],['them','reasonable. 🍵','21:07']]],
  ['georgeweasley','mutual',[['them','新产品试用名额要不要？保证只有一点点副作用。','22:10'],['me','你上次也是这么说的。','22:13'],['them','那说明宣传很一致。','22:14']]],
  ['cedricdiggory','follower',[['them','嗨！你的魁地奇战术笔记我看过了，很有帮助。','18:21']]],
  ['chochang','request',[['them','抱歉打扰，请问表白墙那条投稿是你发的吗？','19:46']]]
 ];
 for(let [handle,relation,rows] of defs){let p=personByHandle(handle);if(!p)continue;state.dmThreads.push({id:'dm'+Math.random().toString(36).slice(2,9),contactId:p.id,relation,unread:relation==='request'?1:0,messages:rows.map(([from,text,time])=>({id:'msg'+Math.random().toString(36).slice(2,9),from,text,time,media:''}))})}
 dmEnsure();
}
function dmList(){dmEnsure();return state.dmThreads.filter(t=>state.dmFilter==='all'||t.relation===state.dmFilter)}
function dmHTML(){dmEnsure();const t=dmThread(),list=dmList();let names=[['all',dmt('all')],['mutual',dmt('mutual')],['follower',dmt('followers')],['request',dmt('requests')]];
 const left=`<div class="dm-list"><div class="dm-title"><span>${esc(dmt('title'))}</span><span style="display:flex;color:var(--muted)">${icon('mail','',20)}</span></div><div class="dm-search">⌕ ${esc(dmt('search'))}</div><div class="dm-filters">${names.map(([k,v])=>`<button type="button" class="${state.dmFilter===k?'active':''}" data-dm="filter" data-filter="${k}">${esc(v)}</button>`).join('')}</div><div class="dm-scroll">${list.map(x=>{let p=dmOther(x),last=x.messages?.[x.messages.length-1];return `<div class="dm-conversation ${state.dmSelected===x.id?'active':''}" data-dm="select" data-id="${esc(x.id)}"><div class="dm-conv-avatar">${av(p,'sm')}</div><div class="dm-conv-lines"><div class="dm-conv-top"><b>${esc(p.name)}</b>${verified(p.verified,p.badgeType)}<small>${esc(last?.time||'')}</small></div><div class="dm-conv-snippet">${x.relation==='mutual'?'↔ ':x.relation==='follower'?'♥ ':'✉ '}${esc(last?.text||dmt('new'))}</div></div>${x.unread?`<span class="dm-count">${Math.min(x.unread,99)}</span>`:''}</div>`}).join('')||`<div class="dm-empty">${esc(dmt('noInbox'))}</div>`}</div></div>`;
 let right;if(!t){right=`<div class="dm-thread"><div class="dm-empty">${icon('mail','',34)} ${esc(dmt('noChat'))}</div></div>`}else{
 const other=dmOther(t);let rows=(t.messages||[]).map(m=>{const current=dmEditingId===m.id&&dmEditCopy;let body=current?`<div class="dm-edit-box"><textarea data-dm-field="text">${esc(dmEditCopy.text||'')}</textarea><input data-dm-field="time" value="${esc(dmEditCopy.time||'')}"><div class="dm-edit-actions"><button type="button" data-dm="change-image">${esc(dmt('photo'))}</button><button type="button" data-dm="cancel-edit">${esc(dmt('cancel'))}</button><button class="blue" type="button" data-dm="save-edit">${esc(dmt('save'))}</button><button type="button" data-dm="delete-message">${esc(dmt('remove'))}</button></div></div>`:`<div class="dm-bubble" data-dm="edit-message" data-id="${esc(m.id)}">${esc(m.text||'')}</div>`;
 return `<div class="dm-bubble-row ${m.from==='them'?'them':'me'}" data-msg-id="${esc(m.id)}">${body}${validImg(m.media)?`<img data-dm="edit-message" data-id="${esc(m.id)}" src="${esc(m.media)}" alt="">`:''}<span class="dm-msg-time">${esc(m.time||'')}</span></div>`}).join('');
 right=`<div class="dm-thread"><div class="dm-thread-top"><span class="smallav">${av(other,'sm')}</span><div class="who"><strong class="dm-chat-name">${esc(other.name)} ${verified(other.verified,other.badgeType)}</strong><small>${esc(dmRelationText(t))} · @${esc(other.handle)}</small></div><button type="button" data-dm="delete-thread" title="${esc(dmt('remove'))}">${icon('trash','',18)}</button></div><div class="dm-messages"><div class="dm-day">${esc(dmt('today'))}</div>${rows||`<div class="dm-empty">${esc(dmt('noChat'))}</div>`}</div><div class="dm-composer"><select id="dmSender" title="${esc(dmt('fromMe'))}" style="max-width:65px;font-size:11px;background:var(--surface);color:var(--ink);border:1px solid var(--stroke);border-radius:10px;padding:6px 3px"><option value="me" ${dmSender==='me'?'selected':''}>${esc(dmt('fromMe'))}</option><option value="them" ${dmSender==='them'?'selected':''}>${esc(dmt('fromThem'))}</option></select><button type="button" data-dm="photo" title="${esc(dmt('photo'))}">${icon('image','',19)}</button><textarea id="dmCompose" rows="1" placeholder="${esc(dmt('compose'))}">${esc(dmDraftText)}</textarea><button type="button" data-dm="send" title="${esc(dmt('send'))}">${icon('share','',20)}</button></div>${dmDraftMedia?`<img src="${esc(dmDraftMedia)}" alt="" style="height:42px;max-width:100px;object-fit:contain;margin:0 10px 7px;cursor:pointer" data-dm="clear-photo">`:''}</div>`;
 }
 return `<div class="dm-app">${left}${right}</div>`;
}
function dmRefreshControls(){dmEnsure();const p=viewerPerson(),sel=$('dmOwner'),contact=$('dmPerson');let signature=state.people.map(x=>x.id+':'+x.name+':'+x.handle).join('|');if(sel.dataset.signature!==signature){sel.innerHTML=savedPeople().map(x=>`<option value="${esc(x.id)}">${esc(x.name)} @${esc(x.handle)}</option>`).join('');sel.dataset.signature=signature}sel.value=state.viewerId;
 if(contact.dataset.signature!==signature){contact.innerHTML=savedPeople().filter(x=>x.id!==state.viewerId).map(x=>`<option value="${esc(x.id)}">${esc(x.name)} @${esc(x.handle)}</option>`).join('');contact.dataset.signature=signature}
 $('dmEditorTab').textContent=dmt('mode');$('dmOwnerLabel').textContent=dmt('owner');$('dmAddTitle').textContent=dmt('new');$('dmPersonLabel').textContent=dmt('person');$('dmRelationLabel').textContent=dmt('rel');$('dmCreate').textContent=dmt('create');$('dmRandom').textContent=dmt('sample');$('dmRelation').options[0].text=dmt('mutualRel');$('dmRelation').options[1].text=dmt('followerRel');$('dmRelation').options[2].text=dmt('requestRel');$('dmHelpTitle').textContent=state.lang==='zh'?'快捷操作':'Quick editing';$('dmHelpText').textContent=state.lang==='zh'?'点击右侧消息气泡可原地编辑、删除；配图和会话会保存到 JSON 备份。':'Click a bubble to edit or remove it; images and conversations are included in backups.';
 $('dmMode').classList.toggle('active',state.viewMode==='dm');$('dmMode').textContent=dmt('mode');$('pvThreadMode').classList.toggle('active',state.viewMode==='thread');$('pvProfileMode').classList.toggle('active',state.viewMode==='profile');
 if(state.viewMode==='dm'){$('postHeader').textContent=dmt('title');$('exportBtn').textContent=dmt('chatExport');$('exportFullBtn').textContent=dmt('fullExport');$('previewZone').querySelector('.compact-note').textContent=state.lang==='zh'?'私信页面与已保存人物库相连；截图只包含消息，不包含编辑工具。':'DMs use saved character profiles. PNG exports include conversations, not editing tools.';}
}
function dmAddThread(contactId,relation){let p=personById(contactId);if(!p||p.id===state.viewerId)return;dmEnsure();let existing=state.dmThreads.find(t=>t.contactId===p.id);if(existing){state.dmSelected=existing.id;existing.relation=relation||existing.relation}else{let n={id:'dm'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),contactId:p.id,relation,unread:0,messages:[]};state.dmThreads.unshift(n);state.dmSelected=n.id}state.dmFilter='all';dmEditingId='';dmDraftText='';dmDraftMedia='';render();persist()}
function dmSend(){const t=dmThread();if(!t)return;const text=($('dmCompose')?.value||dmDraftText).trim();if(!text&&!dmDraftMedia){toast(dmt('unsent'));return}const tm=new Date();let time=String(tm.getHours()).padStart(2,'0')+':'+String(tm.getMinutes()).padStart(2,'0');t.messages.push({id:'msg'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),from:dmSender,text,time,media:dmDraftMedia});if(dmSender==='them')t.unread=Math.min(99,(t.unread||0)+1);dmDraftText='';dmDraftMedia='';render();persist();let box=$('feedContent').querySelector('.dm-messages');if(box)box.scrollTop=box.scrollHeight}
function dmStartEdit(id){const m=dmThread()?.messages?.find(m=>m.id===id);if(!m)return;dmEditingId=id;dmEditCopy={...m};renderPreviewOnly();$('feedContent').querySelector('[data-dm-field="text"]')?.focus({preventScroll:true})}
function dmExportTime(){return dmt('today')}
async function dmExport(mode='post'){
 const btn=$(mode==='all'?'exportFullBtn':'exportBtn'),old=btn.textContent;btn.disabled=true;btn.textContent=T('working');
 try{
 // Export the live cloud conversation shown on screen, not stale demo threads.
 const liveChats=hwCloudView.rows.filter(c=>String(c.character_id)===String(state.viewerId));
 const live=liveChats.find(c=>c.id===hwCloudView.selected)||liveChats[0]||null;
 const cloud=!!live;
 if(window.hwCloudIsAdmin?.()&&!cloud)throw Error('当前人物暂无真实玩家私信，不能导出旧模拟会话作为真实聊天截图。');
 const thread=cloud?{relation:'request',messages:(live.messages||[]).map(m=>({
  from:m.sender_kind==='character'?'me':'them',
  text:m.recalled?'消息已撤回':(m.body||''),
  time:m.time||'',media:m.image_resolved||''
 }))}:dmThread();
 if(!thread)throw Error('请先选择一段私信，再导出截图');
 const other=cloud?{name:live.playerName||'玩家',handle:'player',avatar:live.avatar_url||''}:dmOther(thread);
 const exportList=cloud?liveChats.map(c=>({other:{name:c.playerName||'玩家',handle:'player',avatar:c.avatar_url||''},messages:c.messages.map(m=>({text:m.recalled?'消息已撤回':(m.body||'[图片]')}))})):state.dmThreads.map(t=>({other:dmOther(t),messages:t.messages||[]}));
 const imgs={},viewer=viewerPerson();
 const allImgs=[avatarSrc(viewer),avatarSrc(other),...exportList.map(t=>avatarSrc(t.other)),...(thread.messages||[]).map(x=>x.media)].filter(src=>validImg(src)||(cloud&&/^https:\/\//.test(String(src))));
 await Promise.all([...new Set(allImgs)].map(async src=>{
  try{if(validImg(src))imgs[src]=await loadImage(src);
  else{imgs[src]=await new Promise((resolve,reject)=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>resolve(im);im.onerror=reject;im.src=src;});}}
  catch(e){console.warn('截图图片无法读取',e)}
 }));
 const dark=state.theme==='dark',bg=dark?'#000':'#fff',ink=dark?'#e7e9ea':'#0f1419',sub=dark?'#71767b':'#536471',border=dark?'#2f3336':'#eff3f4',accent='#1d9bf0';let temp=document.createElement('canvas').getContext('2d');const messages=thread?.messages||[];const rows=messages.map(m=>{const lines=splitLine(temp,m.text||'',265,14),photoH=imageHeight(imgs,m.media,265,220);return {m,lines,h:Math.max(44,lines.length*19+22)+(photoH?photoH+9:0)+24,photoH}});
 let height=Math.max(620,132+rows.reduce((a,r)=>a+r.h+8,0)+70);if(height>11500)throw Error('DM export too long');let cv=document.createElement('canvas');cv.width=1200;cv.height=Math.ceil(height*2);const c=cv.getContext('2d');c.scale(2,2);c.fillStyle=bg;c.fillRect(0,0,600,height);
 const icons={};await Promise.all(['back','home','search','bell','mail','user','more','share'].map(async name=>icons[name]=await loadedSvg(name,sub)));
 // Split 600px post width into message inbox and a complete chat transcript.
 c.strokeStyle=border;c.beginPath();c.moveTo(227,0);c.lineTo(227,height);c.stroke();write(c,dmt('title'),17,19,19,ink,750);write(c,(cloud?'真实玩家会话':'本地模拟会话')+' · '+exportList.length,17,48,12,sub);horLine(c,73,border);
 let iy=89;for(const each of exportList.slice(0,10)){let q=each.other,last=each.messages?.[each.messages.length-1],name=q.name;drawAvatar(c,imgs,avatarSrc(q),12,iy,36);write(c,name,55,iy+3,13,ink,700,153);write(c,last?.text||'',55,iy+23,11,sub,400,155);iy+=70;c.strokeStyle=border;c.beginPath();c.moveTo(0,iy+.5);c.lineTo(227,iy+.5);c.stroke()}
 drawAvatar(c,imgs,avatarSrc(other),244,15,38);write(c,other.name,291,14,17,ink,750,280);if(other.verified){c.font=font(17,750);const nameW=Math.min(245,c.measureText(other.name).width);drawVerified(c,294+nameW,13,16,other.badgeType)}write(c,cloud?'真实玩家私信 · '+live.characterName:dmRelationText(thread)+ ' · @'+other.handle,291,40,12,sub,400,290);c.strokeStyle=border;c.beginPath();c.moveTo(227,74);c.lineTo(600,74);c.stroke();write(c,dmExportTime(),374,88,11,sub,400);
 let yy=112;for(const row of rows){const {m,lines,h,photoH}=row,me=m.from==='me';let max=270,w=Math.min(max,Math.max(95,...lines.map(line=>{c.font=font(14);return c.measureText(line).width+22}))),x=me?584-w:242;
 c.fillStyle=me?accent:(dark?'#202327':'#eff3f4');rounded(c,x,yy,w,Math.max(29,lines.length*19+20),15);c.fill();textLines(c,lines,x+11,yy+10,14,19,me?'#fff':ink);let photoY=yy+Math.max(29,lines.length*19+20)+7;if(photoH){drawMedia(c,imgs,m.media,me?584-265:242,photoY,265,photoH,border)}write(c,m.time||'',me?547:242,yy+h-16,11,sub,400,36);yy+=h+8}
 if(mode==='all')cv=renderFullPageCanvas(cv,height,icons,imgs,{bg,ink,sub,border,accent,dark});await new Promise((res,rej)=>cv.toBlob(b=>{if(!b)return rej(Error('PNG failed'));downloadBlob(b,mode==='all'?'X私信_整页.png':'X私信_对话.png');res()},'image/png'));toast(T('exported'));
 }catch(e){console.error(e);toast((state.lang==='zh'?'导出失败：':'Export failed: ')+(e.message||e))}finally{btn.disabled=false;btn.textContent=old}
}
const dmPrevSwitch=pvSwitch;
pvSwitch=function(mode){dmPrevSwitch(mode==='dm'?'thread':mode)};
const dmPrevShell=renderShell;
renderShell=function(){dmPrevShell();const links=$('xNavLinks').querySelectorAll('.x-nav-link');links.forEach((link,i)=>{link.classList.toggle('active',state.viewMode==='dm'?i===3:state.viewMode==='profile'?i===5:i===0);if(i===3){link.dataset.pvNav='dm';link.setAttribute('role','button');link.tabIndex=0;link.style.cursor='pointer'}})};
const dmPrevPreview=renderPreviewOnly;
renderPreviewOnly=function(){if(state.viewMode==='dm'){renderShell();$('feedContent').innerHTML=dmHTML();$('postHeader').textContent=dmt('title');$('backArrow').innerHTML=icon('back','backicon');pvFillControls();dmRefreshControls();return}dmPrevPreview();dmRefreshControls()};
const dmPrevRender=render;
render=function(){dmPrevRender();dmRefreshControls()};
// Permit the third page without falling back to thread during a profile refresh.
$('dmMode').onclick=()=>{pvSwitch('thread');tab('post')};
$('dmCreate').onclick=()=>{dmAddThread($('dmPerson').value,$('dmRelation').value)};
$('dmOwner').onchange=e=>{state.viewerId=e.target.value;$('dmPerson').dataset.signature='';render();persist()};
$('dmRandom').onclick=()=>{dmSample();if(!state.dmThreads.length){let p=state.people.find(x=>x.id!==state.viewerId);if(p)dmAddThread(p.id,'mutual')}dmRefreshControls();render();persist()};
$('feedContent').addEventListener('click',e=>{if(state.viewMode!=='dm')return;const b=e.target.closest('[data-dm]');if(!b)return;e.stopImmediatePropagation();const action=b.dataset.dm,id=b.dataset.id;
 if(action==='filter'){state.dmFilter=b.dataset.filter;const first=dmList()[0];if(first)state.dmSelected=first.id;render();persist()}
 else if(action==='select'){state.dmSelected=id;const t=dmThread();if(t)t.unread=0;dmEditingId='';dmDraftText='';dmDraftMedia='';render();persist()}
 else if(action==='send')dmSend();else if(action==='photo'){$('dmPhotoUpload').click()}
 else if(action==='clear-photo'){dmDraftMedia='';renderPreviewOnly()}
 else if(action==='edit-message'){dmStartEdit(id)}
 else if(action==='cancel-edit'){dmEditingId='';dmEditCopy=null;renderPreviewOnly()}
 else if(action==='save-edit'){let m=dmThread()?.messages.find(m=>m.id===dmEditingId);if(m&&dmEditCopy){Object.assign(m,dmEditCopy);dmEditingId='';dmEditCopy=null;render();persist()}}
 else if(action==='delete-message'){let t=dmThread();if(t&&dmEditingId){t.messages=t.messages.filter(m=>m.id!==dmEditingId);dmEditingId='';dmEditCopy=null;render();persist()}}
 else if(action==='change-image')$('dmEditPhotoUpload').click()
 else if(action==='delete-thread'){if(confirm(state.lang==='zh'?'删除整个会话和全部消息？':'Delete this conversation and all messages?')){state.dmThreads=state.dmThreads.filter(t=>t.id!==state.dmSelected);state.dmSelected='';render();persist()}}
},true);
$('feedContent').addEventListener('input',e=>{if(state.viewMode!=='dm')return;if(e.target.id==='dmCompose')dmDraftText=e.target.value;else if(e.target.dataset.dmField&&dmEditCopy)dmEditCopy[e.target.dataset.dmField]=e.target.value},true);
$('feedContent').addEventListener('change',e=>{if(state.viewMode==='dm'&&e.target.id==='dmSender')dmSender=e.target.value},true);
$('feedContent').addEventListener('keydown',e=>{if(state.viewMode!=='dm')return;if(e.target.id==='dmCompose'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();dmSend()}else if(e.key==='Escape'&&dmEditingId){dmEditingId='';dmEditCopy=null;renderPreviewOnly()}},true);
const dmInputHolder=document.createElement('div');dmInputHolder.innerHTML='<input type="file" id="dmPhotoUpload" accept="image/png,image/jpeg,image/webp,image/avif" hidden><input type="file" id="dmEditPhotoUpload" accept="image/png,image/jpeg,image/webp,image/avif" hidden>';document.body.append(dmInputHolder);
$('dmPhotoUpload').onchange=async e=>{const f=e.target.files?.[0];e.target.value='';if(!f)return;dmDraftText=$('dmCompose')?.value||dmDraftText;try{dmDraftMedia=await imageFile(f,800);renderPreviewOnly()}catch(err){toast(err.message||T('badImage'))}};
$('dmEditPhotoUpload').onchange=async e=>{const f=e.target.files?.[0];e.target.value='';if(!f||!dmEditCopy)return;try{dmEditCopy.media=await imageFile(f,800);renderPreviewOnly()}catch(err){toast(err.message||T('badImage'))}};
const dmPrevExport=exportPng;
exportPng=async function(mode='post'){if(state.viewMode==='dm')return dmExport(mode);return dmPrevExport(mode)};
$('exportBtn').onclick=()=>exportPng('post');$('exportFullBtn').onclick=()=>exportPng('all');
// Additive, never removing existing campus corpus.
REACTION_BANK.zh.short.push('互关之后秒回，这是什么 magical rizz ✨','不是 why is Cedric in my inbox 😭','粉丝私信只有一句 hey bestie 然后消失了','opened my DMs and immediately regretted it 💀','这不是私信，是新的霍格沃茨表白墙分站','owl mail could NEVER deliver this kind of drama','不是我 doomscrolling 是我在等 @ 的回复','互关后第一句是作业借我抄？bro pls','赫奇帕奇的私信比他们的晚餐还热闹');
REACTION_BANK.en.short.push('mutuals in the DMs are a whole new genre','not the confession wall sliding into my inbox 😭','bro sent a message request about Potions homework','the inbox lore is going to end me 💀');


/* V22: profile composer polish + random realistic profile/DM generators */
document.head.insertAdjacentHTML('beforeend',`<style>
.pv-post-compose{align-items:flex-start}
.pv-compose-actions{display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid var(--stroke);padding-top:12px;min-height:48px}
.pv-compose-tools{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.pv-media-action{display:inline-flex;align-items:center;gap:7px;border:none;background:transparent;color:var(--muted);padding:0;font-size:14px;font-weight:650}
.pv-media-action:hover{color:var(--accent)}
.pv-compose-remove{border:1px solid var(--stroke);background:var(--surface);color:var(--muted);border-radius:999px;padding:5px 9px;font-size:12px;font-weight:700}
.pv-compose-placeholder{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:18px;min-height:46px;padding:6px 0 4px}
.pv-compose-placeholder svg{width:18px;height:18px}
.pv-random-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.pv-random-row .smallbutton{flex:1 1 180px}
.pv-repost-note{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);margin-top:-2px;margin-bottom:7px}
.pv-quote-card{margin-top:10px;border:1px solid var(--stroke);border-radius:16px;padding:10px 12px;background:var(--surface)}
.pv-quote-head{display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:13px;color:var(--muted)}
.pv-quote-head strong{color:var(--ink)}
.pv-quote-text{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45;margin-top:5px;font-size:14px;color:var(--ink)}
.pv-quote-card img{display:block;width:100%;max-height:240px;object-fit:cover;border-radius:12px;margin-top:10px}
</style>`);

(function v22InjectControls(){
  if(!$('pvRandomMedia')){$('pvRandomFollowers')?.parentElement?.insertAdjacentHTML('afterend',`<div class="pv-editor-actions pv-random-row" id="pvRandomExtras"><button type="button" class="smallbutton" id="pvRandomMedia">🎲 随机媒体动态</button><button type="button" class="smallbutton" id="pvRandomLikes">🎲 随机喜欢内容</button><button type="button" class="smallbutton" id="pvRandomRepost">🎲 随机转发动态</button></div>`)}
  if(!$('dmRandomFollower')){$('dmRandom')?.parentElement?.insertAdjacentHTML('afterend',`<div class="pv-editor-actions pv-random-row" id="dmRandomExtras"><button type="button" class="smallbutton" id="dmRandomFollower">🎲 随机粉丝私信</button><button type="button" class="smallbutton" id="dmRandomMutual">🎲 随机好友私信</button></div>`)}
})();

function v22EnsureStores(){
 if(!state.profileLikes||typeof state.profileLikes!=='object'||Array.isArray(state.profileLikes))state.profileLikes={zh:{},en:{}};
 if(!state.profileReposts||typeof state.profileReposts!=='object'||Array.isArray(state.profileReposts))state.profileReposts={zh:{},en:{}};
 for(const lg of ['zh','en']){if(!state.profileLikes[lg]||typeof state.profileLikes[lg]!=='object')state.profileLikes[lg]={};if(!state.profileReposts[lg]||typeof state.profileReposts[lg]!=='object')state.profileReposts[lg]={};}
}
function pvOwnLikes(){v22EnsureStores();return state.profileLikes[state.lang][state.profileSelected]||(state.profileLikes[state.lang][state.profileSelected]=[])}
function pvOwnReposts(){v22EnsureStores();return state.profileReposts[state.lang][state.profileSelected]||(state.profileReposts[state.lang][state.profileSelected]=[])}
function v22Id(prefix='v22'){return prefix+Math.random().toString(36).slice(2,10)}
function v22Pick(arr){return arr[Math.floor(Math.random()*arr.length)]}
function v22Int(a,b){return Math.floor(Math.random()*(b-a+1))+a}
function v22Fmt(n){if(n>=1_000_000)return (Math.round(n/100000)/10)+'M';if(n>=10_000)return (Math.round(n/100)/10)+'K';if(n>=1_000)return (Math.round(n/10)/100).toFixed(1).replace(/\.0$/,'')+'K';return String(n)}
function v22Time(){return state.lang==='zh'?v22Pick(['刚刚','1分钟','6分钟','19分钟','47分钟','1小时','2小时','昨天']):v22Pick(['now','1m','6m','19m','47m','1h','2h','yesterday'])}
function v22AuthorData(person){return {authorId:person?.id||'',authorName:person?.name||'Unknown',authorHandle:person?.handle||'unknown',authorAvatar:avatarSrc(person)||'',authorVerified:!!person?.verified}}
function v22OtherPerson(excludeId){const pool=savedPeople().filter(p=>p.id&&p.id!==excludeId);return v22Pick(pool.length?pool:savedPeople())||viewerPerson()}
function v22SvgMedia(title,subtitle){const c1=v22Pick(['#2e4057','#30475e','#3c2a4d','#406882','#335c67','#594545','#274c77']);const c2=v22Pick(['#8fb9a8','#b9d6f2','#d4a5a5','#f2d492','#9ec1a3','#f2b5d4','#d7e3fc']);const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="540" viewBox="0 0 900 540"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="900" height="540" fill="url(#g)" rx="36"/><circle cx="760" cy="130" r="78" fill="rgba(255,255,255,.14)"/><circle cx="150" cy="420" r="112" fill="rgba(255,255,255,.10)"/><text x="72" y="148" fill="#fff" font-size="26" font-family="Arial, Helvetica, sans-serif" opacity=".88">X Moments</text><text x="72" y="246" fill="#fff" font-size="62" font-weight="700" font-family="Arial, Helvetica, sans-serif">${String(title||'Campus update').replace(/[<&>]/g,'')}</text><text x="72" y="322" fill="#fff" font-size="30" font-family="Arial, Helvetica, sans-serif" opacity=".92">${String(subtitle||'Hogwarts social snapshot').replace(/[<&>]/g,'')}</text><text x="72" y="445" fill="#fff" font-size="24" font-family="Arial, Helvetica, sans-serif" opacity=".78">#XEditor #Hogwarts #Meme</text></svg>`;return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}
const V22_BANK={
 zh:{media:['练习赛结束，草坪和风都很争气。','图书馆抓到活体八卦现场，先拍再说。','寝室灯光不错，适合发一条 pretending life is together。','今日份猫头鹰送信 also serving attitude。','魁地奇训练后随手一拍，结果意外很像官方图。'],
     mediaSub:['Hogwarts after class','校园碎片 / funny energy','daily magical chaos','友友们速来围观'],
     like:['这条真的笑死我了，收藏先。','not me liking this at 2am 😭','这很难不点喜欢吧。','我愿称之为本周最佳互联网巫术。','这条的梗味太对了。'],
     repost:['转一下，懂的都懂。','这条必须给更多人看到。','timeline 需要这个，转了。','不转不是霍格沃茨人。','见证一下今日最佳发言。'],
     repostComment:['补一个：这条真的很准。','低调转发但高调认同。','我的首页 deserves this。'],
     dmMutual:[[['them','你还醒着吗？common room gossip update now.','22:11'],['me','我在，速速讲。','22:12'],['them','某人又把表白墙当朋友圈发了 😭','22:14']],[['them','明天魔药课你做作业了吗？','21:03'],['me','没，但我已经打开文档装作做了。','21:05'],['them','very real behavior lmao','21:06']],[['them','要不要一起去看训练？','18:40'],['me','去，顺便帮我带南瓜汁。','18:42'],['them','deal 🤝','18:43']]],
     dmFollower:[[['them','打扰了！你的主页好有氛围感，想问问头像是自己拍的吗？','17:21']], [['them','hi bestie，我只是想说你上一条真的太好笑了 😂','20:15']], [['them','你好！关注很久了，想问图书馆那张图可以引用转发吗？','19:08']]],
     likedNote:'喜欢了', repostedNote:'转发了', added:'已加入随机内容'},
 en:{media:['Practice ended and the lighting decided to be cinematic.','Library chaos, but make it aesthetically documented.','Dorm mirror selfie because the vibe said post it.','Owl post dropped off gossip and I documented the moment.','Quidditch training went hard so obviously I posted it.'],
     mediaSub:['daily magical chaos','friend group lore archive','campus energy / meme edition','real X-core moment'],
     like:['this was an instant like tbh','not me liking this immediately 😭','timeline gold, no notes.','this is so memeable it hurts.','liked because the delivery was elite.'],
     repost:['reposting for the timeline','this deserved a repost ngl','the mutuals need to see this','repost because the lore matters','putting this on everyone’s dash'],
     repostComment:['context: this is painfully accurate','sharing because this is elite work','fully co-signing this post'],
     dmMutual:[[['them','you awake? I have common room tea ☕','22:11'],['me','always. what happened?','22:12'],['them','someone posted “no drama” and started drama instantly 💀','22:14']],[['them','did you finish the Potions homework?','21:03'],['me','emotionally? no. technically? also no.','21:05'],['them','so unbelievably real','21:06']],[['them','training tomorrow?','18:40'],['me','yep, save me a seat after?','18:42'],['them','bet 🤝','18:43']]],
     dmFollower:[[['them','hey! been following for a while, your page is iconic btw','17:21']], [['them','sorry for the random DM but your last post was hilarious 😭','20:15']], [['them','hello! could I repost that library photo with credit?','19:08']]],
     likedNote:'liked', repostedNote:'reposted', added:'Random content added'}
};
function v22Metrics(){return{replies:v22Fmt(v22Int(0,1200)),reposts:v22Fmt(v22Int(0,18000)),likes:v22Fmt(v22Int(20,98000)),views:v22Fmt(v22Int(900,2500000)),bookmarks:v22Fmt(v22Int(0,18000))}}
function v22GenerateOutsidePost(kind='like',forceMedia=false){const owner=pvBaseOwner()||viewerPerson(),person=v22OtherPerson(owner?.id),bank=V22_BANK[state.lang]||V22_BANK.zh;const text=v22Pick(bank[kind]||bank.like);const media=forceMedia?v22SvgMedia(v22Pick(bank.media),v22Pick(bank.mediaSub)):'';return{...v22AuthorData(person),id:v22Id('ext'),created:Date.now()-v22Int(60_000,86_400_000),text,media,time:v22Time(),...v22Metrics()}}
function v22GenerateOwnMediaPost(){const owner=pvOwner(),bank=V22_BANK[state.lang]||V22_BANK.zh;return{id:v22Id('pvm'),created:Date.now(),pinned:false,text:v22Pick(bank.media),media:v22SvgMedia(v22Pick(bank.media),v22Pick(bank.mediaSub)),time:v22Time(),...v22Metrics(),...v22AuthorData(owner)}}
function v22GenerateLikedPost(){const owner=pvOwner(),bank=V22_BANK[state.lang]||V22_BANK.zh;const post=v22GenerateOutsidePost('like',Math.random()<0.55);post.socialNote=`${owner.name} ${bank.likedNote}`;post.noteIcon='heart';return post}
function v22GenerateRepost(){const owner=pvOwner(),bank=V22_BANK[state.lang]||V22_BANK.zh;const quote=v22GenerateOutsidePost('repost',Math.random()<0.5);return{id:v22Id('pvr'),created:Date.now(),pinned:false,text:Math.random()<0.45?v22Pick(bank.repostComment):'',time:v22Time(),...v22Metrics(),...v22AuthorData(owner),socialNote:`${owner.name} ${bank.repostedNote}`,noteIcon:'repeat',quote,isRepost:true}}
function v22DmSeed(kind='mutual'){
 dmEnsure();
 const relation=kind==='follower'?'follower':'mutual';
 const bank=V22_BANK[state.lang]||V22_BANK.zh;const convo=v22Pick(kind==='follower'?bank.dmFollower:bank.dmMutual);
 const person=v22OtherPerson(state.viewerId);if(!person)return;
 let thread=state.dmThreads.find(t=>t.contactId===person.id);
 if(!thread){thread={id:v22Id('dm'),contactId:person.id,relation,unread:0,messages:[]};state.dmThreads.unshift(thread)}
 state.dmSelected=thread.id;thread.relation=relation;
 const rows=convo.map(([from,text,time])=>({id:v22Id('msg'),from,text,time,media:''}));
 if(!thread.messages.length||Math.random()<0.55)thread.messages=rows;else thread.messages.push(...rows);
 thread.unread=relation==='follower'?Math.min(99,(thread.unread||0)+rows.filter(x=>x.from==='them').length):0;
 state.dmFilter='all';dmEditingId='';dmDraftText='';dmDraftMedia='';render();persist();toast(state.lang==='zh'?(relation==='follower'?'已生成随机粉丝私信':'已生成随机好友私信'):(relation==='follower'?'Random follower DM added':'Random mutual DM added'));
}
const v22OldPvEnsure=pvEnsure;
pvEnsure=function(){v22OldPvEnsure();v22EnsureStores();if(!state.viewMode)state.viewMode='thread'};
pvNormalizedPosts=function(){let out=pvOwnPosts().map(x=>({...x,isMain:false})).concat(pvOwnReposts().map(x=>({...x,isMain:false,isGeneratedRepost:true})));if(pvSourceMain()){const main=hwActualDraft().post;out.push({...main,id:'original-main',isMain:true,authorName:main.name,authorHandle:main.handle,authorAvatar:avatarSrc(main),authorVerified:main.verified});}return out.sort((a,b)=>((b.pinned?1:0)-(a.pinned?1:0))||((b.created||0)-(a.created||0)))};
pvTimelineForExport=function(){const tab=state.profileTab,p=pvOwner(),all=pvNormalizedPosts();if(tab==='posts')return all;if(tab==='media')return all.filter(x=>validImg(x.media)||validImg(x.quote?.media));if(tab==='replies')return d().replies.filter(r=>r.name===p.name||r.handle===p.handle);if(tab==='likes')return pvOwnLikes();return []};
pvTimelineItem=function(post,opts={}){
 const owner=pvOwner();const isReply=!!opts.reply;const id=String(post.id||'');const source=!!post.isMain;const editMode=!source&&!isReply&&pvEditingId===id&&!!pvEditDraft&&state.profileTab!=='likes';
 const author=isReply?{name:owner.name,handle:owner.handle,avatar:avatarSrc(owner),verified:owner.verified}:{name:post.authorName||owner.name,handle:post.authorHandle||owner.handle,avatar:post.authorAvatar||avatarSrc(owner),verified:typeof post.authorVerified==='boolean'?post.authorVerified:owner.verified,badgeType:post.badgeType||owner.badgeType};
 const photoSrc=post.media||'';const photo=validImg(photoSrc)?`<img class="pv-media" src="${esc(photoSrc)}" alt="" ${!source&&!isReply&&state.profileTab!=='likes'?`data-pv="edit-photo" data-id="${esc(id)}" style="cursor:pointer"`:''}>`:'';
 const editBtns=!isReply?(source?`<button type="button" data-pv="open-main" title="${esc(pvt('postDetails'))}">${icon('back','',15)}</button>`:(state.profileTab==='likes'?`<button type="button" data-pv="delete-like" data-id="${esc(id)}" title="${esc(pvt('del'))}">${icon('trash','',15)}</button>`:`<button type="button" data-pv="edit-post" data-id="${esc(id)}" title="${esc(pvt('edit'))}">${icon('image','',15)}</button><button type="button" data-pv="pin" data-id="${esc(id)}" title="${esc(post.pinned?pvt('unpin'):pvt('pin'))}">📌</button><button type="button" data-pv="delete-post" data-id="${esc(id)}" title="${esc(pvt('del'))}">${icon('trash','',15)}</button>`)) :'';
 let inlineEditor='';if(editMode){const editFields=[['time',pvt('time')],['replies',I[state.lang].replyCount],['reposts',I[state.lang].repostCount],['likes',I[state.lang].likeCount],['views',I[state.lang].viewCount],['bookmarks',pvt('likes')+'/'+I[state.lang].bookmarkCount]];inlineEditor=`<div class="pv-inline-editor"><textarea data-pv-edit="text" rows="4">${esc(pvEditDraft.text||'')}</textarea><div class="pv-edit-row">${editFields.map(([k,label])=>`<label style="font-size:11px;flex:1 1 28%;min-width:85px">${esc(label)}<input data-pv-edit="${k}" value="${esc(pvEditDraft[k]||'0')}"></label>`).join('')}</div><div class="pv-edit-row"><button type="button" class="pv-subtle-button" data-pv="edit-photo" data-id="${esc(id)}">${esc(pvt('choosePhoto'))}</button><button type="button" class="pv-subtle-button" data-pv="remove-photo">${esc(pvt('removeImage'))}</button><button type="button" class="pv-subtle-button" data-pv="cancel-edit">${esc(pvt('cancel'))}</button><button type="button" class="pv-button" data-pv="save-edit">${esc(pvt('save'))}</button></div></div>`}
 const note=post.socialNote?`<div class="pv-repost-note">${icon(post.noteIcon||'repeat','',13)} ${esc(post.socialNote)}</div>`:'';
 const quote=post.quote?`<div class="pv-quote-card"><div class="pv-quote-head"><strong>${esc(post.quote.authorName||'')}</strong>${post.quote.authorVerified?verified(true):''}<span>@${esc(post.quote.authorHandle||'')} · ${esc(post.quote.time||'')}</span></div><div class="pv-quote-text">${inlineMentions(post.quote.text||'')}</div>${validImg(post.quote.media)?`<img src="${esc(post.quote.media)}" alt="">`:''}</div>`:'';
 const replyTo=isReply&&post.replyTo?`<div style="color:var(--muted);font-size:13px;margin:3px 0">${esc(T('replying'))} <span class="pv-link">@${esc(post.replyTo)}</span></div>`:'';
 return `<article class="pv-timeline-post" data-pv-post-id="${esc(id)}"><div class="pv-avatar-small">${av(author.avatar,'sm')}</div><div class="pv-post-body">${post.pinned?`<div class="pv-pinned">📌 ${state.lang==='zh'?'置顶':'Pinned'}</div>`:''}${note}<div class="pv-post-topline"><strong>${esc(author.name)}</strong>${verified(author.verified,author.badgeType)}<span>@${esc(author.handle)} · ${esc(post.time||pvt('time'))}</span></div>${replyTo}<div class="pv-post-text">${inlineMentions(post.text||'')}</div>${photo}${quote}${editMode?inlineEditor:''}${pvPostActions(post)}${source?`<button type="button" class="pv-subtle-button" data-pv="open-main" style="margin-top:10px">${esc(pvt('postDetails'))}</button>`:''}</div><div class="pv-post-edittools">${editBtns}</div></article>`;
};
pvProfileHTML=function(){const p=pvOwner(),data=pvPage();if(!p||!data)return ''; const tab=state.profileTab,all=pvNormalizedPosts();let feed;if(tab==='posts')feed=all.length?all.map(x=>pvTimelineItem(x)).join(''):`<div class="pv-empty"><strong>${pvt('noPosts')}</strong></div>`;else if(tab==='media'){let media=all.filter(x=>validImg(x.media)||validImg(x.quote?.media));feed=media.length?media.map(x=>pvTimelineItem(x)).join(''):`<div class="pv-empty"><strong>${pvt('noMedia')}</strong></div>`;}else if(tab==='replies'){const ownerHandle=p.handle.toLowerCase();const filtered=d().replies.filter(r=>String(r.handle||'').toLowerCase()===ownerHandle||r.name===p.name);feed=filtered.length?filtered.map(r=>pvTimelineItem(r,{reply:true})).join(''):`<div class="pv-empty"><strong>${pvt('noReplies')}</strong></div>`;}else{const likes=pvOwnLikes();feed=likes.length?likes.map(x=>pvTimelineItem(x)).join(''):`<div class="pv-empty"><strong>${pvt('noLikes')}</strong></div>`;}const mediaPreview=pvComposeMedia?`<img class="pv-media-thumb" src="${esc(pvComposeMedia)}">`:'';return `<section class="pv-profile"><div class="pv-cover" role="button" tabindex="0" data-pv="cover" title="${esc(pvt('changeCover'))}">${validImg(data.cover)?`<img src="${esc(data.cover)}" alt="">`:''}<span class="pv-cover-chip">${esc(pvt('changeCover'))}</span></div><div class="pv-main-person"><div class="pv-avatar-line"><div class="pv-avatar" data-pv="avatar" tabindex="0" role="button" title="${esc(pvt('uploadAvatar'))}">${av(p)}</div><button class="pv-edit-profile-btn" type="button" data-pv="edit-profile">${esc(pvt('editProfile'))}</button></div><div class="pv-person-name">${esc(p.name)} ${verified(p.verified,p.badgeType)}</div><div class="pv-person-handle">@${esc(p.handle)}</div>${data.bio?`<div class="pv-bio">${inlineMentions(data.bio)}</div>`:''}<div class="pv-meta">${pvMetaLine(p)}</div><div class="pv-follows"><span><strong>${esc(data.following||'0')}</strong>${pvt('following')}</span><span><strong>${esc(data.followers||'0')}</strong>${pvt('followers')}</span></div></div><div class="pv-profile-tabs">${['posts','replies','media','likes'].map(x=>`<button data-pv="tab" data-tab="${x}" class="${tab===x?'active':''}">${esc(pvt(x))}</button>`).join('')}</div><div class="pv-profile-timeline-note">${esc(pvt('profileTip'))}</div><div class="pv-post-compose">${av(p,'sm')}<div class="pv-body"><textarea id="pvComposeInput" rows="2" placeholder="${esc(pvt('write'))}">${esc(pvComposeText)}</textarea>${mediaPreview}<div class="pv-compose-actions"><div class="pv-compose-tools"><button type="button" class="pv-media-action" data-pv="compose-photo">${icon('image','',17)} <span>${esc(pvt('image'))}</span></button>${pvComposeMedia?`<button type="button" data-pv="compose-remove" class="pv-compose-remove">✕</button>`:''}</div><button class="pv-button" type="button" data-pv="publish">${esc(pvt('publish'))}</button></div></div></div><div class="pv-posts">${feed}</div></section>`};
const v22OldPvFillControls=pvFillControls;
pvFillControls=function(force=false){v22OldPvFillControls(force);if($('pvRandomMedia'))$('pvRandomMedia').textContent=state.lang==='zh'?'🎲 随机媒体动态':'🎲 Random media post';if($('pvRandomLikes'))$('pvRandomLikes').textContent=state.lang==='zh'?'🎲 随机喜欢内容':'🎲 Random liked post';if($('pvRandomRepost'))$('pvRandomRepost').textContent=state.lang==='zh'?'🎲 随机转发动态':'🎲 Random repost';if($('pvRandomFollowers'))$('pvRandomFollowers').textContent=state.lang==='zh'?'🎲 随机粉丝数':'🎲 Random followers';if($('pvRandomJoined'))$('pvRandomJoined').textContent=state.lang==='zh'?'🎲 随机加入年份（1993年前）':'🎲 Random joined year (<1993)'};
const v22OldDmRefresh=dmRefreshControls;
dmRefreshControls=function(){v22OldDmRefresh();if($('dmRandomFollower'))$('dmRandomFollower').textContent=state.lang==='zh'?'🎲 随机粉丝私信':'🎲 Random follower DM';if($('dmRandomMutual'))$('dmRandomMutual').textContent=state.lang==='zh'?'🎲 随机好友私信':'🎲 Random mutual DM'};
$('pvRandomMedia').onclick=()=>{const post=v22GenerateOwnMediaPost();if(!post)return;pvOwnPosts().unshift(post);state.profileTab='media';state.viewMode='profile';render();persist();toast(state.lang==='zh'?'已生成随机媒体动态':'Random media post added')};
$('pvRandomLikes').onclick=()=>{pvOwnLikes().unshift(v22GenerateLikedPost());state.profileTab='likes';state.viewMode='profile';render();persist();toast(state.lang==='zh'?'已生成随机喜欢内容':'Random liked post added')};
$('pvRandomRepost').onclick=()=>{pvOwnReposts().unshift(v22GenerateRepost());state.profileTab='posts';state.viewMode='profile';render();persist();toast(state.lang==='zh'?'已生成随机转发动态':'Random repost added')};
$('dmRandomFollower').onclick=()=>v22DmSeed('follower');
$('dmRandomMutual').onclick=()=>v22DmSeed('mutual');
const v22OldPvFeedClick=$('feedContent').onclick;
$('feedContent').addEventListener('click',e=>{if(state.viewMode!=='profile')return;const a=e.target.closest('[data-pv]');if(!a)return;if(a.dataset.pv==='delete-like'){state.profileLikes[state.lang][state.profileSelected]=pvOwnLikes().filter(x=>String(x.id)!==String(a.dataset.id));render();persist();toast(pvt('deleted'))}},true);
REACTION_BANK.zh.short.push('主页随机喜欢区开始变成大型公开处刑现场了 😭','这主页 now feels more like actual X 了 honestly','随机转发一开，时间线瞬间有那味儿了','粉丝私信和好友私信分开之后真实感直接拉满');
REACTION_BANK.en.short.push('the profile tabs finally feel like real X now','random reposts make the timeline feel way more alive','follower DMs vs mutual DMs is such a good realism buff');

/* Ensure generated media is a real PNG that renders in previews and Canvas exports. */
v22SvgMedia=function(title,subtitle){const cv=document.createElement('canvas');cv.width=900;cv.height=540;const c=cv.getContext('2d');const palette=[['#274c77','#96b6cf'],['#3a4457','#a5bdc4'],['#413957','#c7adc5'],['#235f64','#a8d0c8'],['#354658','#e2c799']];const [from,to]=palette[Math.floor(Math.random()*palette.length)];const g=c.createLinearGradient(0,0,900,540);g.addColorStop(0,from);g.addColorStop(1,to);c.fillStyle=g;c.fillRect(0,0,900,540);c.fillStyle='rgba(255,255,255,.11)';c.beginPath();c.arc(780,120,95,0,Math.PI*2);c.fill();c.beginPath();c.arc(180,500,170,0,Math.PI*2);c.fill();c.fillStyle='#fff';c.font='28px Arial,sans-serif';c.fillText('X Moments',65,135);c.font='bold 53px Arial, sans-serif';let s=String(title||'Hogwarts update');while(c.measureText(s).width>760&&s.length>5)s=s.slice(0,-2);c.fillText(s,65,245);c.font='30px Arial,sans-serif';s=String(subtitle||'campus life');while(c.measureText(s).width>760&&s.length>5)s=s.slice(0,-2);c.fillText(s,65,310);c.font='23px Arial,sans-serif';c.fillStyle='rgba(255,255,255,.88)';c.fillText('#Hogwarts   #CampusLife   #Meme',65,458);return cv.toDataURL('image/png')};
/* V23 — Two linked workspaces: unrestricted local developer editor and a constrained my_account experience. */
const V23_T={
 zh:{dev:'开发者模式',user:'用户模式',modeTip:'同一份数据 · 用户只能编辑自己的账号',home:'首页',explore:'探索',notifications:'通知',messages:'私信',bookmarks:'书签',profile:'个人资料',newPost:'发布',compose:'有什么新鲜事？',reply:'回复',repost:'转发',quote:'引用转发',like:'喜欢',save:'保存',edit:'编辑',delete:'删除',cancel:'取消',publish:'发布',followers:'关注者',following:'正在关注',bio:'简介',location:'所在地',joined:'加入',link:'网址',editProfile:'编辑个人资料',follow:'关注',unfollow:'正在关注',media:'媒体',posts:'帖子',replies:'回复',likes:'喜欢',noPosts:'还没有帖子。',noComments:'暂时没有评论，来留下第一条吧。',noMessages:'还没有私信。',time:'刚刚',you:'我',openPost:'查看讨论',yourContent:'只能修改自己发布的内容',deleteConfirm:'确定删除你的这条动态吗？',photo:'图片',changePhoto:'上传图片',removePhoto:'移除图片',fromFollower:'粉丝来信',mutual:'互相关注',request:'消息请求',all:'全部',message:'发送私信',startDM:'新私信',intro:'已进入用户视角，编辑器工具已隐藏。',verified:'认证',notifs:'有人回复、喜欢或转发了你关注的内容。',publicPost:'发布到公开时间线',ownOnly:'这里只能以 my_account 发言',showProfile:'查看主页',views:'次浏览'},
 en:{dev:'Developer',user:'User mode',modeTip:'Shared local data · my_account can edit only its own content',home:'Home',explore:'Explore',notifications:'Notifications',messages:'Messages',bookmarks:'Bookmarks',profile:'Profile',newPost:'Post',compose:'What is happening?!',reply:'Reply',repost:'Repost',quote:'Quote',like:'Like',save:'Save',edit:'Edit',delete:'Delete',cancel:'Cancel',publish:'Post',followers:'Followers',following:'Following',bio:'Bio',location:'Location',joined:'Joined',link:'Website',editProfile:'Edit profile',follow:'Follow',unfollow:'Following',media:'Media',posts:'Posts',replies:'Replies',likes:'Likes',noPosts:'No posts yet.',noComments:'No replies yet. Start the conversation.',noMessages:'No messages yet.',time:'now',you:'Me',openPost:'View conversation',yourContent:'You can only edit your own posts',deleteConfirm:'Delete this post?',photo:'Photo',changePhoto:'Upload photo',removePhoto:'Remove photo',fromFollower:'From followers',mutual:'Mutuals',request:'Requests',all:'All',message:'Send message',startDM:'New message',intro:'User view active. Developer tools are hidden.',verified:'Verified',notifs:'People are replying to and sharing accounts you follow.',publicPost:'Post to the timeline',ownOnly:'You can post as my_account only',showProfile:'Open profile',views:'views'}
};
const u23t=k=>V23_T[state.lang][k]||k;
let u23ComposeText='',u23ComposeMedia='',u23ReplyText='',u23ReplyMedia='',u23ReplyParent='',u23EditPost='',u23EditText='',u23EditProfile=false,u23DMText='',u23DMFilter='all',u23DMSearch='',u23DMContact='';

/* V40: previous preview code repeatedly restored the Weasley shop. Retire
   that generated record once and remember all deliberate cast deletions. */
function hwV40ApplyRetiredCast(){
 const removed=new Set(Array.isArray(state.deletedPeopleHandles)?state.deletedPeopleHandles.map(h=>String(h).toLowerCase()):[]);
 if(!state.hwV40WeasleyRetirementDone){
  removed.add('weasleyshop');
  state.hwV40WeasleyRetirementDone=true;
 }
 state.deletedPeopleHandles=[...removed];
 state.people=(state.people||[]).filter(p=>!removed.has(String(p.handle||'').toLowerCase()));
 if(!state.people.some(p=>p.id===state.viewerId))state.viewerId='sample_my_account';
 if(state.profileSelected&&!state.people.some(p=>p.id===state.profileSelected))state.profileSelected='sample_my_account';
 if(state.userAccountId&&!state.people.some(p=>p.id===state.userAccountId))state.userAccountId='sample_my_account';
}

function u23Ensure(){
 // No characters may be recreated from this frequently executed preview initializer.
 // The saved People library alone determines public cast membership.
 if(!state.u23DmOwnerMigrated){for(const t of (state.dmThreads||[]))if(!t.ownerId)t.ownerId=state.viewerId||'sample_my_account';state.u23DmOwnerMigrated=true}
 if(!['user','developer'].includes(state.clientMode))state.clientMode='developer';
 if(!state.userAccountId)state.userAccountId='sample_my_account';
 if(!state.userNav)state.userNav='home';
 if(!state.userProfileTab)state.userProfileTab='posts';
 if(!state.userBookmarks||typeof state.userBookmarks!=='object')state.userBookmarks={zh:[],en:[]};
 if(!state.userComments||typeof state.userComments!=='object')state.userComments={zh:{},en:{}};
 if(!Array.isArray(state.userBookmarks.zh))state.userBookmarks.zh=[];if(!Array.isArray(state.userBookmarks.en))state.userBookmarks.en=[];
 if(!state.userComments.zh)state.userComments.zh={};if(!state.userComments.en)state.userComments.en={};
 v22EnsureStores();
}
function u23Me(){u23Ensure();let p=personById(state.userAccountId)||personById('sample_my_account')||personByHandle('my_account');if(!p){p=upsertPerson({id:'sample_my_account',name:'My Account',handle:'my_account',avatar:'',verified:false,badgeType:'blue'});}if(p&&state.userAccountId!==p.id)state.userAccountId=p.id;return p;}
function u23Page(p){if(!p)return {};if(!state.profilePages||typeof state.profilePages!=='object')state.profilePages={};if(!state.profilePages[p.id])state.profilePages[p.id]={bio:'',location:'Hogwarts',website:'',joined:'1991-09',following:'128',followers:'2,481',cover:''};return state.profilePages[p.id]}
function u23Profile(id){return personById(id)||u23Me()}
function u23PersonByHandle(handle){return personByHandle(handle)||(String(handle||'').toLowerCase()==='pucey7'?personByHandle('adrianpucey'):null)}
function u23OwnerFor(ref){if(ref.type==='main'){const main=hwActualDraft().post;return u23PersonByHandle(main.handle)||state.people.find(x=>x.name===main.name)||{...main};}return personById(ref.ownerId)||u23PersonByHandle(ref.post.authorHandle)||null}
function u23Refs(){u23Ensure();let arr=[];
 const main=hwActualDraft().post;arr.push({key:'main',type:'main',ownerId:(u23PersonByHandle(main.handle)||{}).id||'',post:main,created:Date.now()-3500000});
 for(const [ownerId,items] of Object.entries(state.profilePosts?.[state.lang]||{}))if(Array.isArray(items))for(const post of items)arr.push({key:'post:'+ownerId+':'+post.id,type:'post',ownerId,post,created:Number(post.created)||Date.now()-2500000});
 for(const [ownerId,items] of Object.entries(state.profileReposts?.[state.lang]||{}))if(Array.isArray(items))for(const post of items)arr.push({key:'repost:'+ownerId+':'+post.id,type:'repost',ownerId,post,created:Number(post.created)||Date.now()-2400000});
 return arr.sort((a,b)=>b.created-a.created);
}
function u23Find(key){return u23Refs().find(r=>r.key===key)||null}
function u23Comments(ref){if(!ref)return [];
 if(ref.type==='main')return hwActualDraft().replies;
 return state.userComments[state.lang][ref.key]||[];
}
function u23Likes(){let me=u23Me();return state.profileLikes[state.lang][me.id]||(state.profileLikes[state.lang][me.id]=[])}
function u23MyReposts(){let me=u23Me();return state.profileReposts[state.lang][me.id]||(state.profileReposts[state.lang][me.id]=[])}
function u23Book(){return state.userBookmarks[state.lang]}
function u23Liked(key){return u23Likes().some(x=>x.sourceKey===key)}
function u23Bookmarked(key){return u23Book().includes(key)}
function u23Number(n){return numFromDisplay(n)||0}
function u23Count(post,metric,delta){post[metric]=compactViews(Math.max(0,u23Number(post[metric])+delta));}
function u23CardBadge(p){return verified(p?.verified, p?.badgeType)}
function u23UserCard(p,small=false){return `<span class="u23-avatar ${small?'sm':''}">${av(p||{},small?'sm':'lg')}</span>`}
function u23HumanPost(ref){const p=u23OwnerFor(ref)||u23Me(),x=ref.post;return {...x,name:p.name||x.name||x.authorName||'?',handle:p.handle||x.handle||x.authorHandle||'unknown',avatar:avatarSrc(p)||x.avatar||'',verified:!!p.verified,badgeType:p.badgeType||x.badgeType||'blue'};}
function u23Photo(src){return validImg(src)?`<img loading="lazy" class="u23-media" src="${esc(src)}" alt="">`:''}
function u23PostCard(ref,options={}){
 const p=u23HumanPost(ref),mine=!!(u23OwnerFor(ref)?.id===u23Me()?.id),canEdit=mine&&ref.type==='post';
 const replyCount=(u23Comments(ref).length||0)+u23Number(p.replies||'0');
 const quote=p.quote;let liked=u23Liked(ref.key),bk=u23Bookmarked(ref.key);
 const repostBadge=ref.type==='repost'?`<div class="u23-mini-head">${icon('repeat','',15)} ${esc(p.name)} ${state.lang==='zh'?'已转发':'reposted'}</div>`:'';
 const showEdit=u23EditPost===ref.key&&canEdit;
 const follow=options.hideActions?'':`<div class="u23-actions"><button data-u23="reply" data-key="${esc(ref.key)}" title="${esc(u23t('reply'))}">${icon('comment','',17)} <span>${esc(compactViews(replyCount))}</span></button><button data-u23="repost" data-key="${esc(ref.key)}" title="${esc(u23t('repost'))}">${icon('repeat','',18)} <span>${esc(p.reposts||'0')}</span></button><button data-u23="like" data-key="${esc(ref.key)}" class="${liked?'liked':''}" title="${esc(u23t('like'))}">${icon('heart','',18)} <span>${esc(p.likes||'0')}</span></button><span class="u23-view">${icon('views','',17)} ${esc(p.views||'0')}</span><button data-u23="bookmark" data-key="${esc(ref.key)}" class="${bk?'bookmarked':''}" title="${esc(u23t('save'))}">${icon('bookmark','',18)}</button></div>`;
 return `<article class="u23-card"><div class="u23-card-inner">${u23UserCard(p,true)}<div class="u23-card-body">${repostBadge}<div class="u23-name-row"><button data-u23="profile" data-id="${esc(u23OwnerFor(ref)?.id||'')}" class="u23-username"><strong>${esc(p.name)}</strong></button>${u23CardBadge(p)}<span class="u23-handle">@${esc(p.handle)} · ${esc(p.time||u23t('time'))}</span>${canEdit?`<button class="u23-more" data-u23="edit-own" data-key="${esc(ref.key)}" title="${esc(u23t('edit'))}">${icon('more','',18)}</button>`:''}</div>${showEdit?`<textarea class="u23-edit-text" data-u23-input="edit">${esc(u23EditText)}</textarea><div class="u23-edit-actions"><button data-u23="cancel-edit">${u23t('cancel')}</button><button data-u23="delete-own" data-key="${esc(ref.key)}">${u23t('delete')}</button><button class="u23-primary" data-u23="save-edit">${u23t('save')}</button></div>`:`<div class="u23-text" data-u23="thread" data-key="${esc(ref.key)}">${inlineMentions(p.text||'')}</div>`}${u23Photo(p.media)}${quote?`<div class="pv-quote-card"><div class="pv-quote-head"><strong>${esc(quote.authorName||'')}</strong>${verified(quote.authorVerified,quote.badgeType)}<span>@${esc(quote.authorHandle||'')}</span></div><div class="pv-quote-text">${inlineMentions(quote.text||'')}</div>${u23Photo(quote.media)}</div>`:''}${follow}</div></div></article>`;
}
function u23CommentCard(r,ref){const owner=u23PersonByHandle(r.handle)||r,mine=String(owner.id||'')===u23Me().id||String(r.handle).toLowerCase()===String(u23Me().handle).toLowerCase();return `<div class="u23-comment">${u23UserCard(owner,true)}<div class="u23-comment-body"><div class="u23-name-row"><button data-u23="profile" data-id="${esc(owner.id||'')}"><strong>${esc(owner.name||r.name)}</strong></button>${u23CardBadge(owner)}<span>@${esc(owner.handle||r.handle)} · ${esc(r.time||'now')}</span></div>${r.replyTo?`<div class="u23-inreply">${state.lang==='zh'?'回复':'Replying to'} @${esc(r.replyTo)}</div>`:''}<p>${inlineMentions(r.text||'')}</p>${u23Photo(r.media)}<div class="u23-actions"><button data-u23="reply" data-key="${esc(ref.key)}" data-parent="${esc(r.id)}">${icon('comment','',17)} ${esc(r.replies||'0')}</button><button data-u23="reply-like" data-key="${esc(ref.key)}" data-parent="${esc(r.id)}">${icon('heart','',17)} ${esc(r.likes||'0')}</button>${mine?`<button data-u23="reply-delete" data-key="${esc(ref.key)}" data-parent="${esc(r.id)}" title="${esc(u23t('delete'))}">${icon('trash','',16)}</button>`:''}</div></div></div>`}
function u23Thread(){const ref=u23Find(state.userFocus);if(!ref){state.userFocus='main';return u23Home()}const comments=u23Comments(ref);let items=comments;
 if(ref.type==='main'){items=orderedReplies().map(x=>x.r).filter(x=>comments.some(r=>r.id===x.id))}
 const feed=items.map(r=>`<div class="u23-comment-indent" style="margin-left:${r.parentId?Math.min(34,15):0}px">${u23CommentCard(r,ref)}</div>`).join('')||`<div class="u23-empty">${u23t('noComments')}</div>`;
 return `<div class="u23-page-head"><button data-u23="navigate" data-nav="home">${icon('back','',20)}</button><strong>${u23t('posts')}</strong></div>${u23PostCard(ref)}<section class="u23-compose">${u23UserCard(u23Me(),true)}<div class="u23-compose-body">${u23ReplyParent?`<div class="u23-inreply">${state.lang==='zh'?'回复给某条消息':'Replying to comment'}</div>`:''}<textarea id="u23ReplyInput" rows="2" placeholder="${u23t('reply')}…">${esc(u23ReplyText)}</textarea>${u23ReplyMedia?u23Photo(u23ReplyMedia):''}<div class="u23-compose-bottom"><button data-u23="attach-reply" title="${u23t('photo')}">${icon('image','',19)}</button><button data-u23="send-reply" class="u23-primary">${u23t('reply')}</button></div></div></section>${feed}`;
}
function u23FeedContents(mode='home'){
 const refs=u23Refs();const list=mode==='bookmarks'?refs.filter(x=>u23Bookmarked(x.key)):refs;
 return `<div class="u23-page-head"><strong>${u23t(mode==='bookmarks'?'bookmarks':mode==='explore'?'explore':'home')}</strong><small>✨</small></div>${mode==='home'?u23Composer():''}${list.map(ref=>u23PostCard(ref)).join('')||`<div class="u23-empty">${u23t('noPosts')}</div>`}`;
}
function u23Composer(){return `<section class="u23-compose">${u23UserCard(u23Me(),true)}<div class="u23-compose-body"><textarea id="u23ComposeInput" rows="2" placeholder="${u23t('compose')}">${esc(u23ComposeText)}</textarea>${u23ComposeMedia?u23Photo(u23ComposeMedia):''}<div class="u23-compose-bottom"><button data-u23="attach-post" title="${u23t('photo')}">${icon('image','',19)}</button>${u23ComposeMedia?`<button data-u23="clear-photo">✕</button>`:''}<button class="u23-primary" data-u23="publish">${u23t('publish')}</button></div></div></section>`}
function u23ProfileHTML(){const owner=u23Profile(state.userViewedId||u23Me().id),me=u23Me(),mine=owner.id===me.id, info=u23Page(owner),tab=state.userProfileTab;
 const all=u23Refs().filter(x=>u23OwnerFor(x)?.id===owner.id);let posts=all;
 if(tab==='likes')posts=(state.profileLikes?.[state.lang]?.[owner.id]||[]).map(p=>({key:p.sourceKey||'synthetic:'+p.id,post:p,type:'external',ownerId:p.authorId||'',created:p.created}));
 else if(tab==='media')posts=all.filter(x=>validImg(x.post.media)||validImg(x.post.quote?.media));
 else if(tab==='replies')posts=[];
 const output=tab==='replies'?d().replies.filter(r=>String(r.handle).toLowerCase()===String(owner.handle).toLowerCase()).map(r=>u23CommentCard(r,{key:'main'})).join(''):posts.map(x=>u23PostCard(x)).join('');
 return `<div class="u23-page-head"><button data-u23="navigate" data-nav="home">${icon('back','',19)}</button><div><strong>${esc(owner.name)}</strong><small>${all.length} ${u23t('posts')}</small></div></div><div class="u23-cover" ${mine?'data-u23="upload-cover"':''}>${validImg(info.cover)?`<img src="${esc(info.cover)}" alt="">`:''}</div><div class="u23-profile-top">${u23UserCard(owner)}${mine?`<button data-u23="profile-edit" class="u23-outline">${u23t('editProfile')}</button>`:`<button data-u23="follow" data-id="${esc(owner.id)}" class="u23-outline">${(state.userFollowing||[]).includes(owner.id)?u23t('unfollow'):u23t('follow')}</button>`}</div>${u23EditProfile&&mine?u23ProfileForm(owner,info):`<div class="u23-profile-info"><div class="u23-profile-name"><strong>${esc(owner.name)}</strong>${u23CardBadge(owner)}</div><div class="u23-muted">@${esc(owner.handle)}</div>${info.bio?`<p>${inlineMentions(info.bio)}</p>`:''}<div class="u23-profile-meta">${info.location?`<span>${icon('map-pin','',16)} ${esc(info.location)}</span>`:''}${info.website?`<span>${icon('link','',16)} ${esc(info.website)}</span>`:''}<span>${icon('calendar-days','',16)} ${esc(v21JoinedLabel(info.joined||'1991-09'))}</span></div><div class="u23-follows"><b>${esc(info.following||'0')}</b> ${u23t('following')}　<b>${esc(info.followers||'0')}</b> ${u23t('followers')}</div></div>`}<div class="u23-profile-tabs">${['posts','replies','media','likes'].map(k=>`<button data-u23="profile-tab" data-tab="${k}" class="${tab===k?'active':''}">${u23t(k)}</button>`).join('')}</div>${mine&&tab==='posts'?u23Composer():''}${output||`<div class="u23-empty">${u23t('noPosts')}</div>`}`;
}
function u23ProfileForm(owner,info){return `<div class="u23-own-edit"><label>${state.lang==='zh'?'昵称':'Name'}<input id="u23OwnName" value="${esc(owner.name)}" maxlength="80"></label><label>@${state.lang==='zh'?'用户名':'Handle'}<input id="u23OwnHandle" value="${esc(owner.handle)}" maxlength="50"></label><label>${u23t('bio')}<textarea id="u23OwnBio" rows="3">${esc(info.bio||'')}</textarea></label><label>${u23t('location')}<input id="u23OwnLoc" value="${esc(info.location||'')}"></label><label>${u23t('link')}<input id="u23OwnWeb" value="${esc(info.website||'')}"></label><div class="u23-edit-actions"><button data-u23="upload-avatar">${u23t('changePhoto')}</button><button data-u23="upload-cover">${state.lang==='zh'?'更换封面':'Change banner'}</button><button data-u23="profile-cancel">${u23t('cancel')}</button><button class="u23-primary" data-u23="profile-save">${u23t('save')}</button></div></div>`}
function u23Notifications(){const me=u23Me(),comments=d().replies.filter(r=>String(r.handle||'').toLowerCase()!==me.handle.toLowerCase()).slice(-8).reverse();return `<div class="u23-page-head"><strong>${u23t('notifications')}</strong></div>${comments.map(r=>`<article class="u23-notif">${u23UserCard(u23PersonByHandle(r.handle)||r,true)}<div><strong>${esc(r.name)}</strong> ${state.lang==='zh'?'在讨论中留言了':'replied to a conversation'}<p>${esc(r.text)}</p><button data-u23="thread" data-key="main">${u23t('openPost')}</button></div></article>`).join('')||`<div class="u23-empty">${u23t('notifs')}</div>`}`}
function u23VisibleThreads(){const mine=u23Me()?.id;return (state.dmThreads||[]).filter(t=>t.ownerId===mine)}
function u23Inbox(){const threads=u23VisibleThreads().filter(t=>u23DMFilter==='all'||t.relation===u23DMFilter),active=threads.find(x=>x.id===state.userDmSelected)||threads[0],me=u23Me();
 if(active&&active.id!==state.userDmSelected)state.userDmSelected=active.id;
 const people=state.people.filter(p=>p.id!==me.id);
 return `<div class="u23-page-head"><strong>${u23t('messages')}</strong></div><div class="u23-inbox"><aside class="u23-conv-list"><div class="u23-filter-row">${[['all',u23t('all')],['mutual',u23t('mutual')],['follower',u23t('fromFollower')],['request',u23t('request')]].map(([key,text])=>`<button data-u23="dm-filter" data-filter="${key}" class="${u23DMFilter===key?'active':''}">${text}</button>`).join('')}</div><div class="u23-newdm"><select id="u23NewContact"><option value="">${u23t('startDM')}</option>${people.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select><button data-u23="dm-create" title="${u23t('startDM')}">＋</button></div>${threads.map(t=>{const p=personById(t.contactId)||u23PersonByHandle(t.handle)||t,last=t.messages?.[t.messages.length-1];return `<button class="u23-conv ${t.id===active?.id?'active':''}" data-u23="dm-select" data-id="${esc(t.id)}">${u23UserCard(p,true)}<span><b>${esc(p.name||'')}</b><small>${esc(last?.text||'')||u23t('message')}</small></span>${t.unread?`<i>${t.unread}</i>`:''}</button>`}).join('')}</aside><section class="u23-chat">${active?u23ChatContent(active):`<div class="u23-empty">${u23t('noMessages')}</div>`}</section></div>`;
}
function u23ChatContent(t){const contact=personById(t.contactId)||u23PersonByHandle(t.handle)||t;return `<div class="u23-chat-head">${u23UserCard(contact,true)}<div><strong>${esc(contact.name||'')}</strong>${u23CardBadge(contact)}<small>@${esc(contact.handle||'')} · ${u23t(t.relation==='mutual'?'mutual':t.relation==='follower'?'fromFollower':'request')}</small></div></div><div class="u23-chat-messages">${(t.messages||[]).map(m=>`<div class="u23-bubble ${m.from==='me'?'mine':''}"><span>${esc(m.text)}</span>${u23Photo(m.media)}<small>${esc(m.time||'')}</small></div>`).join('')}</div><div class="u23-chat-compose"><textarea id="u23DMInput" placeholder="${u23t('message')}…" rows="2">${esc(u23DMText)}</textarea><button class="u23-primary" data-u23="dm-send">${u23t('message')}</button></div>`}
function u23Layout(){switch(state.userNav){case 'home':return u23FeedContents('home');case 'explore':return u23FeedContents('explore');case 'notifications':return u23Notifications();case 'messages':return u23Inbox();case 'bookmarks':return u23FeedContents('bookmarks');case 'profile':return u23ProfileHTML();case 'thread':return u23Thread();default:return u23FeedContents('home')}}
function u23Render(){u23Ensure();if(state.userNav==='messages')state.userNav='home';document.body.classList.toggle('u23-user',state.clientMode==='user');const mode=state.clientMode==='user';// The standalone user.html is the only player experience; no mode switch here.if(!mode)return;
 document.body.classList.toggle('theme-dark',state.theme==='dark');document.documentElement.lang=state.lang==='en'?'en':'zh-CN';
 renderShell();const labels=['home','explore','notifications','messages','bookmarks','profile','more'];const nav=$('xNavLinks');nav.querySelectorAll('.x-nav-link').forEach((node,i)=>{const key=labels[i];node.dataset.u23Nav=key==='more'?'explore':key;delete node.dataset.pvNav;node.classList.toggle('active',state.userNav===(key==='more'?'explore':key));node.querySelector('.nav-label')?.replaceChildren(document.createTextNode(u23t(key==='more'?'explore':key)));});
 $('navUser').dataset.u23Nav='profile';$('navUser').innerHTML=av(u23Me(),'sm')+`<div class="nav-user-lines"><strong>${esc(u23Me().name)}</strong><span>@${esc(u23Me().handle)}</span></div>`;const head=state.userNav==='thread'?'posts':state.userNav; $('postHeader').textContent=u23t(head)||u23t('home');$('backArrow').innerHTML='';$('feedContent').innerHTML=u23Layout();
 $('fakeNavPost').textContent=u23t('newPost');$('fakeNavPost').dataset.u23Nav='home';$('previewZone').querySelector('.compact-note').textContent='';
}
const u23PreviousRenderPreview=renderPreviewOnly;
renderPreviewOnly=function(){if(state.clientMode==='user'){u23Render();return}u23PreviousRenderPreview()};
const u23PreviousRender=render;
render=function(){u23PreviousRender();u23Render()};
function u23SetMode(mode){if(mode==='user')return;u23Ensure();if(state.viewMode==='dm')state.viewMode='thread';if(state.devViewMode==='dm')state.devViewMode='thread';if(state.userNav==='messages')state.userNav='home';if(mode==='user'){state.devViewMode=state.viewMode;state.clientMode='user';state.userNav='home';state.viewMode='thread';u23EditProfile=false;u23DMText=''}else{state.clientMode='developer';state.viewMode=state.devViewMode||'thread';u23EditProfile=false;}render();persist()}
// Removed obsolete developer/player mode switch. Player UI lives only in user.html.
const u23InputFiles=document.createElement('div');u23InputFiles.innerHTML='<input type="file" id="u23FilePost" accept="image/*" hidden><input type="file" id="u23FileReply" accept="image/*" hidden><input type="file" id="u23FileAvatar" accept="image/*" hidden><input type="file" id="u23FileCover" accept="image/*" hidden>';document.body.append(u23InputFiles);
function u23Navigate(nav){if(nav==='messages')nav='home';state.userNav=nav;if(nav==='profile')state.userViewedId=u23Me().id;if(nav!=='thread')state.userFocus='';u23EditProfile=false;render();persist()}
function u23Publish(){const text=u23ComposeText.trim();if(!text&&!u23ComposeMedia){toast(state.lang==='zh'?'请输入正文或添加图片':'Add text or photo');return}const me=u23Me(),key=me.id;state.profilePosts[state.lang][key]??=[];state.profilePosts[state.lang][key].unshift({id:v22Id('up'),created:Date.now(),text,media:u23ComposeMedia,time:u23t('time'),replies:'0',reposts:'0',likes:'0',views:'0',bookmarks:'0',authorId:me.id,authorName:me.name,authorHandle:me.handle,authorAvatar:avatarSrc(me),authorVerified:me.verified,badgeType:me.badgeType});u23ComposeText='';u23ComposeMedia='';state.userNav='home';render();persist();toast(state.lang==='zh'?'已发布动态':'Post published')}
function u23ReplySend(){const ref=u23Find(state.userFocus),text=u23ReplyText.trim();if(!ref||(!text&&!u23ReplyMedia))return;const me=u23Me(),parent=u23Comments(ref).find(r=>r.id===u23ReplyParent);const newReply={id:v22Id('r'),name:me.name,handle:me.handle,avatar:avatarSrc(me),verified:me.verified,badgeType:me.badgeType,text,media:u23ReplyMedia,time:state.lang==='zh'?'刚刚':'now',replies:'0',likes:'0',reposts:'0',views:'0',bookmarks:'0',replyTo:parent?.handle||'',parentId:parent?.id||''};if(ref.type==='main')d().replies.push(newReply);else{state.userComments[state.lang][ref.key]??=[];state.userComments[state.lang][ref.key].push(newReply)}u23ReplyText='';u23ReplyMedia='';u23ReplyParent='';render();persist()}
function u23Like(key){const ref=u23Find(key);if(!ref)return;let arr=u23Likes(),index=arr.findIndex(x=>x.sourceKey===key);if(index>=0){arr.splice(index,1);u23Count(ref.post,'likes',-1)}else{const x=u23HumanPost(ref);arr.unshift({id:v22Id('like'),sourceKey:key,text:x.text,media:x.media,time:x.time,authorName:x.name,authorHandle:x.handle,authorAvatar:x.avatar,authorVerified:x.verified,badgeType:x.badgeType,authorId:u23OwnerFor(ref)?.id||'',likes:x.likes,reposts:x.reposts,bookmarks:x.bookmarks,views:x.views,created:Date.now()});u23Count(ref.post,'likes',1)}render();persist()}
function u23Repost(key){const ref=u23Find(key);if(!ref)return;const me=u23Me(),arr=u23MyReposts(),index=arr.findIndex(x=>x.sourceKey===key);if(index>=0){arr.splice(index,1);u23Count(ref.post,'reposts',-1)}else{const x=u23HumanPost(ref);arr.unshift({id:v22Id('rp'),sourceKey:key,created:Date.now(),text:'',time:u23t('time'),media:'',replies:'0',reposts:'0',likes:'0',views:'0',bookmarks:'0',authorName:me.name,authorHandle:me.handle,authorAvatar:avatarSrc(me),authorVerified:me.verified,badgeType:me.badgeType,isRepost:true,quote:{text:x.text,media:x.media,authorName:x.name,authorHandle:x.handle,authorAvatar:x.avatar,authorVerified:x.verified,badgeType:x.badgeType},socialNote:me.name+(state.lang==='zh'?' 已转发':' reposted'),noteIcon:'repeat'});u23Count(ref.post,'reposts',1)}render();persist()}
function u23SaveProfile(){const me=u23Me();const name=$('u23OwnName')?.value?.trim()||me.name,handle=($('u23OwnHandle')?.value||me.handle).trim().replace(/^@/,'').replace(/[^A-Za-z0-9_]/g,'');if(!handle)return;if(state.people.some(p=>p.id!==me.id&&p.handle.toLowerCase()===handle.toLowerCase())){toast(state.lang==='zh'?'用户名已被占用':'Handle already in use');return}const page=u23Page(me);page.bio=$('u23OwnBio')?.value||'';page.location=$('u23OwnLoc')?.value||'';page.website=$('u23OwnWeb')?.value||'';upsertPerson({...me,name,handle,id:me.id});u23EditProfile=false;render();persist()}
function u23OwnedPost(key){const ref=u23Find(key);return ref?.type==='post'&&ref.ownerId===u23Me().id?ref:null}
function u23DM(){const id=state.userDmSelected,me=u23Me();return (state.dmThreads||[]).find(x=>x.id===id&&x.ownerId===me.id)}
function u23SendDM(){let t=u23DM();if(!t||!u23DMText.trim())return;t.messages??=[];const now=new Date();t.messages.push({id:v22Id('msg'),from:'me',text:u23DMText.trim(),time:String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0'),media:''});t.unread=0;u23DMText='';render();persist()}
$('xNavLinks').addEventListener('click',e=>{if(state.clientMode!=='user')return;const btn=e.target.closest('[data-u23-nav]');if(btn){e.preventDefault();e.stopImmediatePropagation();u23Navigate(btn.dataset.u23Nav)}},true);
$('navUser').addEventListener('click',e=>{if(state.clientMode==='user'){e.preventDefault();e.stopImmediatePropagation();u23Navigate('profile')}},true);
$('fakeNavPost').addEventListener('click',e=>{if(state.clientMode==='user'){e.preventDefault();e.stopImmediatePropagation();u23Navigate('home');$('u23ComposeInput')?.focus()}},true);
$('feedContent').addEventListener('click',e=>{if(state.clientMode!=='user')return;const btn=e.target.closest('[data-u23]');if(!btn)return;e.stopImmediatePropagation();e.preventDefault();const key=btn.dataset.key,id=btn.dataset.id;
 switch(btn.dataset.u23){case 'navigate':u23Navigate(btn.dataset.nav);break;case 'profile':if(id){state.userViewedId=id;state.userProfileTab='posts';state.userNav='profile';render();persist()}break;case 'profile-tab':state.userProfileTab=btn.dataset.tab;render();persist();break;case 'profile-edit':if(state.userViewedId===u23Me().id){u23EditProfile=true;render()}break;case 'profile-cancel':u23EditProfile=false;render();break;case 'profile-save':u23SaveProfile();break;case 'upload-avatar':if(state.userViewedId===u23Me().id)$('u23FileAvatar').click();break;case 'upload-cover':if(state.userViewedId===u23Me().id)$('u23FileCover').click();break;case 'follow':state.userFollowing??=[];if(id&&id!==u23Me().id){const i=state.userFollowing.indexOf(id);if(i>=0)state.userFollowing.splice(i,1);else state.userFollowing.push(id);render();persist()}break;
 case 'publish':u23Publish();break;case 'attach-post':$('u23FilePost').click();break;case 'clear-photo':u23ComposeMedia='';render();break;
 case 'thread':state.userFocus=key;state.userNav='thread';u23ReplyParent='';render();persist();break;case 'reply':state.userFocus=key;state.userNav='thread';u23ReplyParent=btn.dataset.parent||'';render();$('u23ReplyInput')?.focus();persist();break;case 'send-reply':u23ReplySend();break;case 'attach-reply':$('u23FileReply').click();break;
 case 'like':u23Like(key);break;case 'repost':u23Repost(key);break;case 'bookmark':{const i=u23Book().indexOf(key);if(i>=0)u23Book().splice(i,1);else u23Book().push(key);render();persist()}break;
 case 'edit-own':{const p=u23OwnedPost(key);if(p){u23EditPost=key;u23EditText=p.post.text||'';render()}}break;case 'cancel-edit':u23EditPost='';render();break;case 'save-edit':{const p=u23OwnedPost(u23EditPost);if(p){p.post.text=u23EditText;u23EditPost='';render();persist()}}break;case 'delete-own':{const ref=u23OwnedPost(key);if(ref&&confirm(u23t('deleteConfirm'))){state.profilePosts[state.lang][u23Me().id]=state.profilePosts[state.lang][u23Me().id].filter(x=>x.id!==ref.post.id);u23EditPost='';render();persist()}}break;
 case 'reply-like':v25ToggleReplyLike(key,btn.dataset.parent);break;case 'reply-delete':{const ref=u23Find(key),r=u23Comments(ref).find(x=>x.id===btn.dataset.parent);if(r&&String(r.handle).toLowerCase()===u23Me().handle.toLowerCase()){if(ref.type==='main')removeReplyQuick(r.id);else state.userComments[state.lang][ref.key]=u23Comments(ref).filter(x=>x.id!==r.id&&x.parentId!==r.id);render();persist()}}break;
 case 'dm-filter':u23DMFilter=btn.dataset.filter;render();break;case 'dm-select':v25SelectDM(id);break;case 'dm-create':{const choice=$('u23NewContact')?.value;if(choice){const me=u23Me();let t=u23VisibleThreads().find(x=>x.contactId===choice);if(!t){t={id:v22Id('dm'),ownerId:me.id,contactId:choice,relation:'follower',unread:0,messages:[]};state.dmThreads.unshift(t)}state.userDmSelected=t.id;u23DMFilter='all';render();persist()}}break;case 'dm-send':u23SendDM();break;
 }} ,true);
$('feedContent').addEventListener('input',e=>{if(state.clientMode!=='user')return;if(e.target.id==='u23ComposeInput')u23ComposeText=e.target.value;else if(e.target.id==='u23ReplyInput')u23ReplyText=e.target.value;else if(e.target.id==='u23DMInput')u23DMText=e.target.value;else if(e.target.dataset.u23Input==='edit')u23EditText=e.target.value},true);
$('feedContent').addEventListener('keydown',e=>{if(state.clientMode!=='user')return;if(e.target.id==='u23DMInput'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();u23SendDM()}},true);
for(const [field,apply,dim] of [['u23FilePost',src=>{u23ComposeMedia=src},1100],['u23FileReply',src=>{u23ReplyMedia=src},1100],['u23FileAvatar',src=>{let me=u23Me();upsertPerson({...me,avatar:src});},440],['u23FileCover',src=>{u23Page(u23Me()).cover=src},1450]]){$(field).addEventListener('change',async e=>{const f=e.target.files?.[0];e.target.value='';if(!f)return;try{const src=await imageFile(f,dim);apply(src);render();persist()}catch(err){toast(err.message||'Image failed')}})}
// The shared account is fixed even when the developer views another character.
const u23PreviousDMAddThread=dmAddThread;
dmAddThread=function(contactId,relation){const myViewer=state.viewerId;u23PreviousDMAddThread(contactId,relation);const t=state.dmThreads.find(x=>x.id===state.dmSelected);if(t&&!t.ownerId)t.ownerId=myViewer;persist()};
const u23PreviousRandomDM=v22DmSeed;
v22DmSeed=function(kind){u23PreviousRandomDM(kind);const t=state.dmThreads.find(x=>x.id===state.dmSelected);if(t&&!t.ownerId)t.ownerId=state.viewerId;persist()};
// Synchronise my_account/other existing authors throughout user replies and repost snapshots.
const u23OldSync=syncPersonAcrossDrafts;
syncPersonAcrossDrafts=function(before,after){u23OldSync(before,after);const h=before.handle.toLowerCase();const rx=new RegExp('(^|[^A-Za-z0-9_])@'+before.handle.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![A-Za-z0-9_])','gi');
 for(const lang of ['zh','en']){
  for(const list of Object.values(state.userComments?.[lang]||{}))for(const r of list){if(String(r.handle).toLowerCase()===h)Object.assign(r,{name:after.name,handle:after.handle,avatar:after.avatar,verified:after.verified,badgeType:after.badgeType});r.text=String(r.text||'').replace(rx,(_,p)=>p+'@'+after.handle);if(String(r.replyTo).toLowerCase()===h)r.replyTo=after.handle;}
  for(const store of [state.profileLikes?.[lang],state.profileReposts?.[lang]])for(const list of Object.values(store||{}))for(const post of list){for(const key of ['authorHandle'])if(String(post[key]).toLowerCase()===h)Object.assign(post,{authorHandle:after.handle,authorName:after.name,authorAvatar:avatarSrc(after),authorVerified:after.verified,badgeType:after.badgeType});if(post.quote&&String(post.quote.authorHandle).toLowerCase()===h)Object.assign(post.quote,{authorHandle:after.handle,authorName:after.name,authorAvatar:avatarSrc(after),authorVerified:after.verified,badgeType:after.badgeType});}
 }
};
// Additional snippets, appended without removing earlier text.
REACTION_BANK.zh.short.push('我的首页真的成霍格沃茨线上走廊了💀','mutuals 速来我刚刚看到一个离谱更新','这条转发之后被四个学院轮流引用 I CANNOT 😭','不是，居然有人在表白墙底下借楼发新品广告？','点击头像才发现是斯莱特林官号 bro pls','今天私信充满了不想做魔药作业的青年人','Ravenclaw fact-check committee has entered the chat ✍️');
REACTION_BANK.en.short.push('my timeline is a Hogwarts hallway at this point 💀','not the mutuals turning a repost into a whole saga','this is my favorite corner of wizard internet 😭','the replies are getting wildly specific');

// V23 additions: append-only campus/meme corpus. Earlier banks remain untouched.
REACTION_BANK.zh.short.push(
 '哥们这不是恋爱，这是 public beta testing 😭',
 '不是 谁把学院杯积分当恋爱KPI了',
 'my mutual just liked this and unliked it in 0.2秒 💀',
 '我喜欢看陌生人的主页 因为比变形术有意思',
 'slytherin PR team is NOT beating the allegations',
 '尊嘟吗…图书馆有人公开牵手了？(｡>﹏<｡)',
 '已读不回是霍格沃茨最强防御咒语',
 '表白墙管理员你睡了吗 我睡不着 😭',
 '看到蓝标金标灰标齐聚这楼 我宣布开会',
 'IJBOL 你们把评论区当礼堂吵架？',
 '昨晚寝室有人刷到这条直接尖叫救命',
 'not the Ministry posting in the middle of school drama',
 '这到底是在谈恋爱还是在招募魁地奇战队',
 '笑死 谁把魔法部官号拉来当情感导师',
 '人家只是问有没有作业 bro already wrote a love confession',
 'so unserious 😭 斯莱特林公共休息室又炸了',
 '这条 repost 以后你就等着校刊来采访吧',
 '斯莱特林：我们很冷静。also Slytherin：评论99+',
 '我有时真觉得猫头鹰送信都没你们消息快',
 '我的CP有没有售后 乔治弗雷德你们懂的',
 '已经截图放在公共休息室留言板了 不谢',
 '蛇院骂狮院那种语气简直 like clockwork',
 '学校里最浪漫的事就是借到最后一块橡皮',
 '救命我只是来找猫头鹰走丢启事的',
 '🍵🫖👀✨ 本周校园互联网总结',
 '（；´д｀）ゞ why did I open this app before class',
 '这是官方认证还是学院认领啊哈哈哈哈',
 '赫奇帕奇：大家要不要先吃点东西再继续吵',
 '阁下有梗但不多（尊重祝福）',
 '拉文克劳已做Excel表格 还有谁要下载',
 '本来想冷脸刷过 结果给我笑出呜呜声',
 '学院官方号亲自下场内涵 own goal 了属于是'
);
REACTION_BANK.en.short.push(
 'the ministry has entered the discourse. goodnight 💀',
 'not me witnessing an entire house rivalry through one post',
 'Hogwarts twitter is a hazardous environment actually',
 'this is giving public confession wall energy',
 'the mutuals are having a full Hogwarts arc',
 'WHY IS THE OFFICIAL QUIDDITCH ACCOUNT IN MY REPLIES',
 'sobbing over a dorm room subtweet was not on my bingo card',
 'girl please i just wanted to see a cat photo 😭',
 'academic weapon? no. timeline weapon? absolutely.',
 'everyone has receipts and nobody has homework done',
 'this should have been an owl, not a public timeline post',
 'Ravenclaw detectives are on the case again',
 'i fear the group chat will never recover from this',
 'the golden badge accounts are here. behave yourselves',
 'the gray badge has arrived and the vibes are terrible',
 'I would like to formally unsubscribe from the dorm drama',
 'mutuals please stop making the common room trend',
 'reading this while trying to avoid an essay. peak productivity'
);
QUOTE_BANK.zh.daily.push(
 '转一下，今晚大家刷到的都是这条吗？',
 '我的首页为什么突然变成霍格沃茨表白墙附属频道',
 '官方号和学生号能不能不要同时凌晨在线 😭',
 '这条转发只代表我爱看热闹，不代表我知道真相',
 'not me putting this on everyone’s timeline 💀',
 '明天礼堂见 你们谁先笑算谁输',
 '救命 这已经被转发到每个宿舍了吧',
 '看评论区之前请先准备南瓜汁',
 '没什么想说的 但这条 deserves a repost',
 '整理一下热搜：猫头鹰、魔药作业、斯莱特林又吵了',
 '匿名表白墙今天流量真的爆表',
 '郑重声明：这不是校刊官方立场'
);
QUOTE_BANK.en.daily.push(
 'reposting solely for the Hogwarts internet lore',
 'my feed needs this chaos, apparently',
 'the Ministry badge replying here is the plot twist',
 'campus life is a very unserious side quest',
 'mutuals, we are all witnessing this together',
 'an owl could have delivered this privately but here we are',
 'this is not an endorsement of the common room argument',
 'the timeline has entered its confession wall era',
 'the official house team getting involved is incredible',
 'repost because the receipts deserve preservation',
 'the algorithm knows i am nosy and i resent it',
 'a little wizarding-world meme for your feed'
);

/* Same-origin view linking: BroadcastChannel keeps both entrypoints visually up to date. */
let v23SuppressSync=false;
let v23Channel=null;
try{if(typeof BroadcastChannel!=='undefined')v23Channel=new BroadcastChannel('x-fictional-social-v23');}catch{}
const v23OriginalPersist=persist;
persist=function(){v23OriginalPersist();if(!v23SuppressSync&&v23Channel){try{v23Channel.postMessage({kind:'shared-state',state})}catch{}}};
if(v23Channel)v23Channel.onmessage=event=>{
 if(event.data?.kind!=='shared-state'||!event.data.state?.drafts?.zh)return;
 const fresh=event.data.state;const local={lang:state.lang,theme:state.theme,hideBrand:state.hideBrand,clientMode:state.clientMode,devViewMode:state.devViewMode,viewMode:state.viewMode,userNav:state.userNav,userViewedId:state.userViewedId,userFocus:state.userFocus,userProfileTab:state.userProfileTab,userDmSelected:state.userDmSelected,profileSelected:state.profileSelected,profileTab:state.profileTab,viewerId:state.viewerId};
 const localRetired=state.deletedPeopleHandles||[];
 v23SuppressSync=true;state={...fresh,...local};
 state.deletedPeopleHandles=[...new Set([...localRetired,...(state.deletedPeopleHandles||[])])];
 hwV40ApplyRetiredCast();
 if(document.documentElement.dataset.u23ViewerOnly==='true'){state.clientMode='user';state.viewMode='thread'};
 try{syncFields();renderAssetLibraries()}finally{v23SuppressSync=false}
};


/* V24: unified avatar management and direct edit in constrained user mode */
document.head.insertAdjacentHTML('beforeend',`<style>
.v24-avatar-layer{position:fixed;inset:0;z-index:100150;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.57);padding:12px}
.v24-avatar-layer[hidden]{display:none!important}
.v24-avatar-panel{background:var(--toolcard);color:var(--tooltext);border:1px solid var(--toolborder);border-radius:18px;width:min(565px,96vw);max-height:min(92vh,850px);display:flex;flex-direction:column;box-shadow:0 18px 60px #0005;overflow:hidden}
.v24-avatar-head{padding:16px 17px 12px;border-bottom:1px solid var(--toolborder);flex-shrink:0;background:var(--toolcard)}
.v24-avatar-title{display:flex;align-items:center;justify-content:space-between;gap:8px}
.v24-avatar-title strong{font-size:17px}
.v24-avatar-identity{display:flex;align-items:center;gap:9px;margin:12px 0}
.v24-avatar-identity .x-avatar{width:42px;height:42px;object-fit:cover;border-radius:50%}
.v24-avatar-identity small{display:block;color:var(--toolsub);font-size:12px;margin-top:3px}
.v24-avatar-actions{display:flex;flex-wrap:wrap;gap:7px;align-items:center}
.v24-avatar-actions button,.v24-avatar-actions label{border:1px solid var(--toolborder);background:var(--toolcard);color:var(--tooltext);padding:9px 12px;border-radius:999px;font-weight:650;font-size:13px;cursor:pointer;line-height:1.2}
.v24-avatar-actions .v24-primary{background:var(--accent);color:white;border-color:var(--accent)}
.v24-avatar-actions button:disabled{opacity:.45;cursor:default}
.v24-avatar-library{min-height:0;overflow:auto;padding:13px 17px 18px;overscroll-behavior:contain}
.v24-avatar-library h4{font-size:13px;margin:5px 0 11px;color:var(--toolsub);font-weight:600}
.v24-avatar-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}
.v24-avatar-choice{border:1px solid var(--toolborder);padding:7px;border-radius:12px;background:var(--toolcard);color:var(--tooltext);position:relative;display:flex;flex-direction:column;gap:4px;min-width:0;text-align:center;align-items:center}
.v24-avatar-choice img{width:64px;height:64px;object-fit:cover;border-radius:50%}
.v24-avatar-choice small{font-size:10px;color:var(--toolsub);word-break:break-word;line-height:1.3;max-width:100%}
.v24-avatar-choice[disabled]{opacity:.46;cursor:not-allowed}
.v24-avatar-choice.is-active{outline:2px solid var(--accent);outline-offset:-2px}
.v24-asset-release{font-size:11px;padding:4px 8px;border-radius:6px;border:1px solid var(--toolborder);background:transparent;color:var(--toolsub);cursor:pointer}
.v24-library-cell{display:flex;flex-direction:column;align-items:center;gap:5px;min-width:0}
.u24-clickable,.u23-avatar,.pv-avatar-small,.pv-avatar{cursor:pointer}
.u24-clickable:hover{text-decoration:underline;text-decoration-thickness:1px}
.u24-owner-trash{background:transparent;border:0;color:var(--muted);padding:3px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.u24-owner-trash:hover{color:#f4212e}
.u24-direct-help{font-size:11px;color:var(--muted);margin:5px 0}
@media(max-width:470px){.v24-avatar-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.v24-avatar-actions button,.v24-avatar-actions label{font-size:12px;padding:8px 10px}}
</style>`);

const v24Translations={zh:{avatar:'修改头像',upload:'＋ 上传头像',reset:'恢复默认',release:'释放专属头像',close:'关闭',gallery:'头像图库 · 点击选择，已被其他账号占用的头像不可选',empty:'图库为空，可从上方上传图片',taken:'已占用',available:'可使用',current:'当前头像',uploaded:'头像已上传并保存到图库',notMine:'用户模式只能编辑自己的账号',editJoined:'加入日期（1993年前）',badge:'认证标记',noBadge:'不显示认证',ownEdit:'点击资料可以直接修改',dateInvalid:'请输入 1993 年以前的日期，如 1991-09',confirmDelete:'删除自己的这条评论及其回复？'},en:{avatar:'Edit avatar',upload:'+ Upload avatar',reset:'Restore default',release:'Release assigned avatar',close:'Close',gallery:'Avatar gallery · Select an available photo; reserved avatars are locked',empty:'Your gallery is empty. Upload a picture above.',taken:'Assigned',available:'Available',current:'Current avatar',uploaded:'Avatar uploaded and saved in gallery',notMine:'User mode allows edits to your own account only',editJoined:'Joined date (before 1993)',badge:'Verification badge',noBadge:'No badge',ownEdit:'Tap any profile field to edit',dateInvalid:'Enter a date before 1993, e.g. 1991-09',confirmDelete:'Delete your reply and its nested replies?'}};
const v24t=k=>v24Translations[state.lang]?.[k]||k;
const v24Modal=document.createElement('div');v24Modal.id='v24AvatarModal';v24Modal.className='v24-avatar-layer';v24Modal.hidden=true;v24Modal.setAttribute('role','dialog');v24Modal.setAttribute('aria-modal','true');v24Modal.innerHTML=`<div class="v24-avatar-panel"><div class="v24-avatar-head"><div class="v24-avatar-title"><strong id="v24AvatarTitle"></strong><button class="smallbutton" type="button" id="v24AvatarClose">✕</button></div><div class="v24-avatar-identity" id="v24AvatarIdentity"></div><div class="v24-avatar-actions"><label class="v24-primary" for="v24AvatarFile" id="v24AvatarUploadLabel"></label><input id="v24AvatarFile" type="file" accept="image/png,image/jpeg,image/webp,image/avif" hidden><button type="button" id="v24AvatarReset"></button><button type="button" id="v24AvatarRelease"></button></div></div><div class="v24-avatar-library"><h4 id="v24AvatarGalleryTitle"></h4><div id="v24AvatarGrid" class="v24-avatar-grid"></div></div></div>`;
document.body.append(v24Modal);
let v24Target=null;
function v24KnownPerson(handle){return personByHandle(handle)||(canonicalHandle(handle)==='pucey7'?personByHandle('adrianpucey'):null)}
function v24CanonicalRows(handle){const key=canonicalHandle(handle);const rows=[];for(const lg of ['zh','en']){
 const dr=state.drafts[lg];if(dr)for(const item of [dr.post,...(dr.replies||[]),...(dr.quotes||[])])if(item&&canonicalHandle(item.handle)===key)rows.push(item);
 for(const collection of [state.profilePosts?.[lg],state.profileReposts?.[lg],state.profileLikes?.[lg],state.userComments?.[lg]])if(collection)for(const list of Object.values(collection))if(Array.isArray(list))for(const item of list){if(canonicalHandle(item.handle||item.authorHandle)===key)rows.push(item);if(item.quote&&canonicalHandle(item.quote.authorHandle)===key)rows.push(item.quote)}
 }
 return rows;
}
function v24MirrorEditorAvatar(handle,src){
 if(typeof personInlineDraft!=='undefined'&&personInlineDraft&&canonicalHandle(personInlineDraft.handle)===canonicalHandle(handle))personInlineDraft.avatar=src;
 if(typeof v15ProfileDraft!=='undefined'&&v15ProfileDraft&&canonicalHandle(v15ProfileDraft.handle)===canonicalHandle(handle))v15ProfileDraft.avatar=src;
}
function v24SyncAvatarEverywhere(handle,src){for(const item of v24CanonicalRows(handle)){if('avatar' in item||'handle' in item)item.avatar=src;if('authorHandle' in item)item.authorAvatar=src;if('authorAvatar' in item&&canonicalHandle(item.authorHandle)===canonicalHandle(handle))item.authorAvatar=src} }
function v24ApplyAvatar(target,src){const handle=target?.handle;if(!handle)return false;
 const person=v24KnownPerson(handle);const name=target.name||person?.name||handle;
 const before=person?{...person}:null;
 // Protect the one-image/one-account gallery rule before mutating anything.
 const library=(state.avatarLibrary||[]).find(x=>x.src===src);
 if(library){const owner=assignedOwner(library);if(owner&&owner!==canonicalHandle(handle)){toast(T('randomAvatarConflict'));return false}}
 const ok=updateTemporaryAccountAvatar(handle,src);if(!ok)return false;
 if(before){syncPersonAcrossDrafts(before,{...before,avatar:src});}
 v24SyncAvatarEverywhere(handle,src);v24MirrorEditorAvatar(handle,src);
 if(v24Target){v24Target.handle=person?.handle||handle;v24Target.name=person?.name||name;}
 persist();render();return true;
}
function v24ReleaseAssigned(id){const asset=(state.avatarLibrary||[]).find(x=>x.id===id);if(!asset)return;
 const owner=assignedOwner(asset);if(!owner)return;
 if(state.clientMode==='user'&&canonicalHandle(owner)!==canonicalHandle(u23Me().handle))return;
 const person=v24KnownPerson(owner),before=person?{...person}:null;
 releaseAvatarAsset(id);v24SyncAvatarEverywhere(owner,'');v24MirrorEditorAvatar(owner,'');
 if(before)syncPersonAcrossDrafts(before,{...before,avatar:''});
 persist();render();v24DrawAvatarModal();
}
function v24DrawAvatarModal(){if(!v24Target||v24Modal.hidden)return;
 const handle=v24Target.handle;const person=v24KnownPerson(handle)||v24Target;const current=person?.avatar||resolveAccountAvatar(handle)||'';
 $('v24AvatarTitle').textContent=v24t('avatar');$('v24AvatarClose').textContent=v24t('close');$('v24AvatarUploadLabel').textContent=v24t('upload');$('v24AvatarReset').textContent=v24t('reset');$('v24AvatarRelease').textContent=v24t('release');$('v24AvatarGalleryTitle').textContent=v24t('gallery');
 $('v24AvatarIdentity').innerHTML=av({avatar:current,name:person.name||v24Target.name,handle},'sm')+`<div><strong>${esc(person.name||v24Target.name||handle)}</strong><small>@${esc(handle)}</small></div>`;
 const assets=state.avatarLibrary||[];const owned=assets.find(a=>assignedOwner(a)===canonicalHandle(handle)&&a.src===current);
 $('v24AvatarRelease').hidden=!owned;$('v24AvatarRelease').dataset.id=owned?.id||'';
 $('v24AvatarGrid').innerHTML=assets.length?assets.map(a=>{const owner=assignedOwner(a),locked=!!owner&&owner!==canonicalHandle(handle),active=a.src===current;return `<div class="v24-library-cell"><button class="v24-avatar-choice ${active?'is-active':''}" type="button" data-v24-choose="${esc(a.id)}" ${locked?'disabled':''}><img loading="lazy" src="${esc(a.src)}" alt=""><small>${esc(a.name||'avatar')}</small><small>${esc(owner?owner===canonicalHandle(handle)?v24t('current'):(v24t('taken')+' @'+owner):v24t('available'))}</small></button>${owner&&state.clientMode!=='user'?`<button type="button" class="v24-asset-release" data-v24-release="${esc(a.id)}">${esc(v24t('release'))}</button>`:''}</div>`}).join(''):`<p style="grid-column:1/-1;color:var(--toolsub)">${esc(v24t('empty'))}</p>`;
}
function v24OpenAvatar(p){if(!p?.handle)return;const owner=v24KnownPerson(p.handle)||p;
 if(state.clientMode==='user'&&owner.id!==u23Me().id){if(owner.id)v24OpenOtherProfile(owner.id);return;}
 v24Target={id:owner.id||'',name:owner.name||p.name||p.handle,handle:owner.handle};v24Modal.hidden=false;v24DrawAvatarModal();
}
function v24CloseAvatar(){v24Modal.hidden=true;v24Target=null;}
$('v24AvatarClose').onclick=v24CloseAvatar;
v24Modal.addEventListener('click',e=>{if(e.target===v24Modal){v24CloseAvatar();return}const choose=e.target.closest('[data-v24-choose]'),release=e.target.closest('[data-v24-release]');if(choose){const asset=(state.avatarLibrary||[]).find(x=>x.id===choose.dataset.v24Choose);if(asset&&v24ApplyAvatar(v24Target,asset.src)){v24CloseAvatar();toast(state.lang==='zh'?'头像已更新':'Avatar updated')}return}if(release){v24ReleaseAssigned(release.dataset.v24Release)} });
$('v24AvatarRelease').onclick=()=>v24ReleaseAssigned($('v24AvatarRelease').dataset.id);
$('v24AvatarReset').onclick=()=>{if(v24Target&&v24ApplyAvatar(v24Target,'')){v24CloseAvatar()}};
$('v24AvatarFile').onchange=async e=>{const f=e.target.files?.[0];e.target.value='';if(!f||!v24Target)return;
 try{const src=await imageFile(f,360);ensureLibraries();if(!(state.avatarLibrary||[]).some(x=>x.src===src)){
   if(state.avatarLibrary.length>=HW_LIBRARY_IMAGE_LIMIT){toast(T('libraryLimit'));return}
   state.avatarLibrary.unshift({id:v22Id('asset'),name:f.name,src});
  }
  if(v24ApplyAvatar(v24Target,src)){v24DrawAvatarModal();toast(v24t('uploaded'))}
 }catch(error){toast(error.message||T('badImage'))}
};
// Handle a character avatar everywhere, before older click handlers open inconsistent dialogs.
function v24AvatarContext(elem){
 const el=elem.closest('.x-avatar,.u23-avatar,.pv-avatar,.pv-avatar-small,.dm-conv-avatar,.dm-thread-top .smallav,.avatar-modal-user .x-avatar,.person-entry .person-edit-head .x-avatar');
 if(!el)return null;
 if(el.closest('#v24AvatarModal'))return null;
 if(state.clientMode==='user'){
  const c=el.closest('.u23-card'),comment=el.closest('.u23-comment'),conv=el.closest('.u23-conv'),chat=el.closest('.u23-chat-head'),notif=el.closest('.u23-notif');
  if(c){const registered=personById(c.dataset.u24OwnerId);if(registered)return registered;
   const ref=u23Find(c.dataset.u24PostKey||'');const fallback=ref?u23HumanPost(ref):null;
   return fallback?v24ReadOnlyPerson(fallback.handle,fallback):u23Me()}

  if(comment)return personById(comment.dataset.u24OwnerId)||u23PersonByHandle(comment.dataset.u24OwnerHandle)||v24ReadOnlyPerson(comment.dataset.u24OwnerHandle,{name:comment.querySelector('.u23-name-row strong')?.textContent||comment.dataset.u24OwnerHandle});
  if(conv){const t=(state.dmThreads||[]).find(x=>x.id===conv.dataset.id);return personById(t?.contactId)||null}
  if(chat){return personById(u23DM()?.contactId)||null}
  if(el.closest('.u23-profile-top'))return u23Profile(state.userViewedId||u23Me().id);
  if(el.closest('.u23-compose,.u23-nav,.u23-nav-user'))return u23Me();
  if(notif){const label=notif.querySelector('strong')?.textContent;return state.people.find(p=>p.name===label)||null}
  return u23Me();
 }
 const personCard=el.closest('.person-entry[data-person-id]');if(personCard)return personById(personCard.dataset.personId);
 if(el.closest('#v15ModalLayer')&&typeof v15ProfileTarget!=='undefined'&&v15ProfileTarget?.old)return v24KnownPerson(v15ProfileTarget.old.handle)||v15ProfileTarget.old;
 const reply=el.closest('.x-reply[data-reply-id]');if(reply){const r=d().replies.find(x=>x.id===reply.dataset.replyId);if(r)return v24KnownPerson(r.handle)||r}
 const post=el.closest('.x-post-detail');if(post)return v24KnownPerson(d().post.handle)||d().post;
 const quote=el.closest('.x-quote');if(quote){const all=[...$('feedContent').querySelectorAll('.x-quote')];const q=quoteList()[all.indexOf(quote)];if(q)return v24KnownPerson(q.handle)||q}
 if(el.closest('.pv-timeline-post')){const card=el.closest('.pv-timeline-post'),id=card.dataset.pvPostId;const item=[...pvNormalizedPosts(),...pvOwnLikes()].find(x=>String(x.id)===id);return v24KnownPerson(item?.authorHandle)||pvBaseOwner()}
 if(el.closest('.pv-profile'))return pvBaseOwner();
 if(el.closest('.dm-conversation')){const row=el.closest('.dm-conversation'),t=(state.dmThreads||[]).find(t=>t.id===row.dataset.id);return dmOther(t)}
 if(el.closest('.dm-thread-top'))return dmOther(dmThread());
 if(el.closest('#navUser'))return viewerPerson();
 return null;
}
const v24TransientProfiles=new Map();
const v24OldUserProfile=u23Profile;
u23Profile=function(id){return v24TransientProfiles.get(id)||v24OldUserProfile(id)};
function v24ReadOnlyPerson(handle,source={}){const key=canonicalHandle(handle);if(!key)return null;
 const fromData=[...(d().replies||[]),...Object.values(state.userComments?.[state.lang]||{}).flat()].find(row=>canonicalHandle(row.handle)===key);
 const row=fromData||source;const id='u24temp:'+key;const out={id,name:row.name||source.name||handle,handle:row.handle||handle,avatar:row.avatar||source.avatar||'',verified:!!row.verified,badgeType:row.badgeType||'blue'};
 v24TransientProfiles.set(id,out);return out;
}
function v24OpenOtherProfile(id){if(!id)return;state.userViewedId=id;state.userNav='profile';state.userProfileTab=String(id).startsWith('u24temp:')?'replies':'posts';u23EditProfile=false;render();persist()}
const v24PreviousUserCard=u23PostCard;
u23PostCard=function(ref,opts={}){const str=v24PreviousUserCard(ref,opts),holder=document.createElement('div');holder.innerHTML=str;const card=holder.querySelector('.u23-card');if(card){const owner=u23OwnerFor(ref);if(owner?.id)card.dataset.u24OwnerId=owner.id;card.dataset.u24PostKey=ref.key;
 if(owner?.id===u23Me().id&&ref.type==='post'&&!opts.hideActions){const bar=card.querySelector('.u23-name-row');if(bar&&!bar.querySelector('.u24-owner-trash')){const del=document.createElement('button');del.type='button';del.className='u24-owner-trash';del.dataset.u23='delete-own';del.dataset.key=ref.key;del.title=u23t('delete');del.innerHTML=icon('trash','',16);bar.append(del)}}
 }
 return holder.innerHTML};
const v24PreviousCommentCard=u23CommentCard;
u23CommentCard=function(r,ref){const str=v24PreviousCommentCard(r,ref),holder=document.createElement('div');holder.innerHTML=str;const row=holder.querySelector('.u23-comment');const p=u23PersonByHandle(r.handle);if(row){row.dataset.u24OwnerId=p?.id||'';row.dataset.u24OwnerHandle=r.handle||'';}return holder.innerHTML};
// Clickable inline fields on own profile, with the exact profile-data fields held in the shared store.
const v24PreviousProfileHTML=u23ProfileHTML;
u23ProfileHTML=function(){const html=v24PreviousProfileHTML(),owner=u23Profile(state.userViewedId||u23Me().id);if(!owner||owner.id!==u23Me().id||u23EditProfile)return html;
 const wrap=document.createElement('div');wrap.innerHTML=html;
 const name=wrap.querySelector('.u23-profile-name');if(name){name.dataset.u24Direct='name';name.classList.add('u24-clickable');name.title=v24t('ownEdit')}
 const at=wrap.querySelector('.u23-profile-info > .u23-muted');if(at){at.dataset.u24Direct='handle';at.classList.add('u24-clickable');at.title=v24t('ownEdit')}
 const spans=wrap.querySelectorAll('.u23-profile-meta span');for(const s of spans){const svg=s.querySelector('svg'),path=svg?.innerHTML||'';let k='';if(path.includes('calendar')||s.textContent.includes('加入')||s.textContent.includes('Joined'))k='joined';else if(path.includes('M3 10')||s.textContent.trim()===String(u23Page(owner).location||'').trim())k='location';else if(s.textContent.trim()===String(u23Page(owner).website||'').trim())k='website';if(k){s.dataset.u24Direct=k;s.classList.add('u24-clickable');s.title=v24t('ownEdit')}}
 return wrap.innerHTML;
};
const v24PreviousProfileForm=u23ProfileForm;
u23ProfileForm=function(owner,info){let html=v24PreviousProfileForm(owner,info);
 const extra=`<label>${esc(v24t('editJoined'))}<input id="u24OwnJoined" type="month" min="1900-01" max="1992-12" value="${esc(/^\d{4}-\d{2}$/.test(info.joined||'')?info.joined:'1991-09')}"></label><label>${esc(v24t('badge'))}<select id="u24OwnBadge"><option value="none" ${!owner.verified?'selected':''}>${esc(v24t('noBadge'))}</option>${[['blue','蓝色认证','Blue'],['gold','金色组织','Gold'],['gray','灰色机构','Gray'],['affiliate','关联机构','Affiliate']].map(([val,zh,en])=>`<option value="${val}" ${owner.verified&&(owner.badgeType||'blue')===val?'selected':''}>${state.lang==='zh'?zh:en}</option>`).join('')}</select></label>`;
 return html.replace('<div class="u23-edit-actions">',extra+'<div class="u23-edit-actions">');
};
const v24PreviousSaveProfile=u23SaveProfile;
u23SaveProfile=function(){const me=u23Me(),date=$('u24OwnJoined')?.value||u23Page(me).joined,badge=$('u24OwnBadge')?.value||'none';
 const year=Number(String(date).slice(0,4));if(!/^\d{4}-\d{2}$/.test(date)||year>=1993||year<1900){toast(v24t('dateInvalid'));return}
 const name=$('u23OwnName')?.value?.trim()||me.name;const handle=($('u23OwnHandle')?.value||me.handle).trim().replace(/^@/,'').replace(/[^A-Za-z0-9_]/g,'');if(!handle)return;if(state.people.some(p=>p.id!==me.id&&p.handle.toLowerCase()===handle.toLowerCase())){toast(state.lang==='zh'?'用户名已被占用':'Handle already in use');return}
 const page=u23Page(me);page.bio=$('u23OwnBio')?.value||'';page.location=$('u23OwnLoc')?.value||'';page.website=$('u23OwnWeb')?.value||'';page.joined=date;
 upsertPerson({...me,id:me.id,name,handle,verified:badge!=='none',badgeType:badge==='none'?'blue':badge});u23EditProfile=false;render();persist();
};
function v24DeleteOwnReply(key,id){const ref=u23Find(key);if(!ref)return;const replies=u23Comments(ref),r=replies.find(x=>x.id===id);if(!r||canonicalHandle(r.handle)!==canonicalHandle(u23Me().handle))return;
 if(!confirm(v24t('confirmDelete')))return;
 const doomed=new Set([id]);let count=0;while(true){let changed=false;for(const row of replies){if(!doomed.has(row.id)&&doomed.has(row.parentId)){doomed.add(row.id);changed=true}}if(!changed||count++>replies.length)break}
 if(ref.type==='main')d().replies=d().replies.filter(x=>!doomed.has(x.id));else state.userComments[state.lang][ref.key]=replies.filter(x=>!doomed.has(x.id));
 render();persist();
}
// Intercept only the actions whose old V23 implementation is incomplete. Everything else stays intact.
document.addEventListener('click',e=>{
 if(!v24Modal.hidden&&!e.target.closest('#v24AvatarModal')){return}
 const target=e.target;
 if(state.clientMode==='user'){
   const direct=target.closest('[data-u24-direct]');if(direct&&state.userNav==='profile'&&state.userViewedId===u23Me().id){e.preventDefault();e.stopImmediatePropagation();u23EditProfile=true;render();const targetId={name:'u23OwnName',handle:'u23OwnHandle',location:'u23OwnLoc',website:'u23OwnWeb',joined:'u24OwnJoined'}[direct.dataset.u24Direct];if(targetId)$(targetId)?.focus({preventScroll:true});return}
   const ownName=target.closest('button[data-u23="profile"]');if(ownName&&ownName.dataset.id===u23Me().id){e.preventDefault();e.stopImmediatePropagation();state.userViewedId=u23Me().id;state.userNav='profile';state.userProfileTab='posts';u23EditProfile=true;render();$('u23OwnName')?.focus({preventScroll:true});persist();return}
   const ownPostDelete=target.closest('[data-u23="delete-own"]');
   if(ownPostDelete){const key=ownPostDelete.dataset.key,ref=u23OwnedPost(key);
     if(ref){e.preventDefault();e.stopImmediatePropagation();if(confirm(u23t('deleteConfirm'))){
       state.profilePosts[state.lang][u23Me().id]=state.profilePosts[state.lang][u23Me().id].filter(p=>p.id!==ref.post.id);
       if(state.userComments?.[state.lang])delete state.userComments[state.lang][key];
       state.userBookmarks[state.lang]=u23Book().filter(k=>k!==key);
       for(const profile of Object.values(state.profileLikes?.[state.lang]||{}))if(Array.isArray(profile))for(let i=profile.length-1;i>=0;i--)if(profile[i].sourceKey===key)profile.splice(i,1);
       for(const profile of Object.values(state.profileReposts?.[state.lang]||{}))if(Array.isArray(profile))for(let i=profile.length-1;i>=0;i--)if(profile[i].sourceKey===key)profile.splice(i,1);
       u23EditPost='';render();persist();
     }return}
   }
   const deleteButton=target.closest('[data-u23="reply-delete"]');if(deleteButton){e.preventDefault();e.stopImmediatePropagation();v24DeleteOwnReply(deleteButton.dataset.key,deleteButton.dataset.parent);return}
 }
 const image=target.closest('.x-avatar,.u23-avatar,.pv-avatar,.pv-avatar-small,.dm-conv-avatar,.dm-thread-top .smallav,.person-entry .person-edit-head .x-avatar');
 if(image&&image.closest('#feedContent,#peopleList,#navUser,#v15ModalLayer')){
  const info=v24AvatarContext(image);if(!info)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(state.clientMode==='user'&&info.id!==u23Me().id){if(info.id)v24OpenOtherProfile(info.id);return}
  v24OpenAvatar(info);return;
 }
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!v24Modal.hidden)v24CloseAvatar()});
// Additive meme bank; previous versions and user-provided library remain untouched.
REACTION_BANK.zh.short.push('这楼已经成公共休息室电子公告栏了bro 😭','有人竟然在粉丝区借楼表白 my jaw dropped','重新分配头像后那位又开始营业了 help','not the House Cup discourse under a cat photo 💀','我的主页头像还没换完，斯莱特林已经吵完三轮','Slytherin group chat energy is unmatched ☕','不是我说 这个霍格沃茨 internet lore 越来越深','已读、点赞、转发、然后假装不在意，absolute cinema','这个官号蓝勾和金勾切得我好像在看校刊财报','有人评论一句“?” 然后迷妹们打了七层楼 😭','我把首页当魔法镜子用，照出来全是八卦','Help — the Hogwarts timeline is fully cooked','猫头鹰送来的信还没看 我先把八卦点了赞','互关后就开始要魔药笔记…classic 💀','格兰芬多与斯莱特林又要开启每日传统项目了','这人bio写不搞事 then started an entire war','《如何在礼堂刷到自己被匿名表白》作者：我','主页地点 Hogwarts = 全城堡都能来找你?','你的花边认证比我作业完成度好看多了','我哭了这条评论比魁地奇转播还有戏剧张力');
REACTION_BANK.en.short.push('the Hogwarts social timeline is officially cooked 💀','not the confession wall doing avatar reveals','my mutuals are in their profile-editing era','this is peak common-room gossip','one look at the replies and IJBOL','the house war is a daily recurring event 😭','not the Ministry lurking in the likes','i need a Pensieve just for this thread');
QUOTE_BANK.zh.daily.push('搬到主页给自己看，绝对不是舍不得这瓜 😭','已转发。if the whole castle sees it, that is on you','我的关注页需要这条魔法互联网历史文物','一条动态引来三个学院打架，classic','转发这一页当一份活的霍格沃茨校刊','my mutuals deserve to see this level of chaos');

/* V25 — coherent interactions, realistic assets and shared follower inbox */
V23_T.zh.compose='今日霍格沃茨不宜恋爱。';
const V25_LINES={zh:[
'bro this is a full Hogwarts cinematic universe 😭','不是我说，你们每条动态都像在进行公关危机','斯莱特林官号现在是民间表白墙分号了吗？？','the plot thickens and my homework stays unfinished 💀','今天不宜恋爱，适宜睡到下午 (￣▽￣)','@slytherinteam 我知道你在看 👁️👁️','霍格沃茨公共休息室，a never ending sitcom','IJBOL 看到有人把魁地奇训练自拍发成恋爱预告','马尔福的粉丝又在评论区列时间线了救命','卢娜说这张照片里有弯角鼾兽，respectfully 我信','sorry not sorry 这是什么魔法世界限定soft launch','no thoughts head empty only pumpkin juice 🥤','发帖前没想过会上热搜的感觉，the audacity','图书馆空气里都是爱情，和没写完的论文','WHO IS RUNNING THIS ACCOUNT 😭','猫头鹰今天不送信，改送表情包了','一刷首页就知道学院杯又要开始互相diss','今日最佳：把分院帽拿来做情感顾问','my Roman Empire 是礼堂那次尴尬对视','这条有种暗恋三年但只敢点亮小红心的美','各位我只是喜欢了一张图，不是在官宣','转发一下：霍格沃茨大型电子吃瓜现场','(╯°□°）╯︵ ┻━┻ 期末周不要恋爱','不是，赫奇帕奇怎么又在送点心 good for them','certified yapper of the common room','很爱这条，好像斯莱特林评论区的天气预报','#谁偷走了我的南瓜馅饼 这才是真正的悬案','accidentally became a stan account for the Quidditch team','叉腰.jpg 哥们到底在说什么啊','少女心爆炸然后被魔药作业一键灭火','这楼真的好吵 loud AND wrong','not the whole castle shipping two strangers 😭','你们格兰芬多是不是不吵架就无法登录','我们拉文克劳只提供学术性吃瓜支持','尖叫，扭曲，阴暗地爬行 (*/ω＼*)','表白墙转发到这儿来，i fear','bro says “it is not that deep” then writes an essay','👀💌✨🫠 我今天上网的全部情绪','很高兴看到学院官方号有时间营业，而我还在赶DDL','魁地奇杯没有结果，八卦先有大结局','我已读、我点赞、我收藏，but i will not elaborate','help me this is giving peak teenage chaos','看似在晒风景，实际上在晒暗恋对象','学校的互联网 literally has no chill','这是魔法部该管的事情吗？not really','(((((っ´Ι`)ﾉ 立刻赶去吃瓜现场','啊啊啊我好爱这张图 磕晕我了','这辈子最伟大的事业：在热评底下捡到CP','男子组在评论区吵架，迷妹组已经开始选婚礼音乐','霍格沃茨今年真是瓜田丰收 🍉🍉🍉',
],en:['this is giving Hogwarts lore dump 💀','the student body needs media training','we are SO back, academically not so much','my mutuals are not beating the allegations','one like and suddenly i am part of the drama','soft launch with extra pumpkin spice','this feels like an accidental confession-wall submission','the prefects are typing… 👀','do not disturb, i am overthinking a single like','no one is normal about Quidditch and i respect that','i fear this is cinema','the castle is one giant group chat','brb writing an essay about this ridiculous timeline','not the Gryffindor–Slytherin discourse again','if this goes on the Daily Prophet i was never here']};
const V25_QUOTE_LINES={zh:['每日魔法互联网笑点总结：this 💀','转给我的互关看看，they deserve context','bestie，你的学院怎么又在评论区发癫','这条不需要解释，点赞和转发就完事','表白墙赶快来这儿收素材，我要笑死','一个repost包含全年霍格沃茨八卦','官方认证不代表官方清醒 i fear','请所有学院派代表来评论区开会 ( ´_ゝ`)','我只是转发，不代表认同（其实我认同）','someone call McGonagall 🫠'],en:['repost this for the lore','this is the entire Hogwarts internet in one post','the mutuals need the receipts 👀','no context needed, pure cinema','i fear this is historically significant']};
REACTION_BANK.zh.short.push(...V25_LINES.zh);REACTION_BANK.en.short.push(...V25_LINES.en);
QUOTE_BANK.zh.daily.push(...V25_QUOTE_LINES.zh);QUOTE_BANK.en.daily.push(...V25_QUOTE_LINES.en);
V22_BANK.zh.like.push(...V25_LINES.zh);V22_BANK.en.like.push(...V25_LINES.en);
V22_BANK.zh.repost.push(...V25_QUOTE_LINES.zh);V22_BANK.en.repost.push(...V25_QUOTE_LINES.en);

// New media is sourced strictly from the user's own asset library or a manual upload.
function v25RandomMedia(){const pool=(state.mediaLibrary||[]).filter(x=>validImg(x.src));return pool.length?v22Pick(pool).src:''}
v22GenerateOutsidePost=function(kind='like',forceMedia=false){const owner=pvBaseOwner()||viewerPerson(),person=v22OtherPerson(owner?.id),bank=V22_BANK[state.lang]||V22_BANK.zh;const source=kind==='like'?(state.lang==='zh'?V25_LINES.zh:V25_LINES.en):(bank[kind]||bank.like);const text=v22Pick(source);return{...v22AuthorData(person),id:v22Id('ext'),created:Date.now()-v22Int(60_000,86_400_000),text,media:forceMedia?v25RandomMedia():'',time:v22Time(),...v22Metrics()}};
v22GenerateOwnMediaPost=function(){const media=v25RandomMedia();if(!media){toast(state.lang==='zh'?'请先上传图片到素材库，再随机媒体动态':'Upload your own media to the library first');return null}const owner=pvOwner(),bank=V22_BANK[state.lang]||V22_BANK.zh;return{id:v22Id('pvm'),created:Date.now(),pinned:false,text:v22Pick(bank.media),media,time:v22Time(),...v22Metrics(),...v22AuthorData(owner)}};
v22GenerateLikedPost=function(){const owner=pvOwner(),bank=V22_BANK[state.lang]||V22_BANK.zh;const post=v22GenerateOutsidePost('like',Math.random()<.60);post.socialNote=`${owner.name} ${bank.likedNote}`;post.noteIcon='heart';return post};
v22GenerateRepost=function(){const owner=pvOwner(),bank=V22_BANK[state.lang]||V22_BANK.zh;const quote=v22GenerateOutsidePost('repost',Math.random()<.5);return{id:v22Id('pvr'),created:Date.now(),pinned:false,text:v22Pick(bank.repostComment.concat(V25_QUOTE_LINES[state.lang])),time:v22Time(),...v22Metrics(),...v22AuthorData(owner),socialNote:`${owner.name} ${bank.repostedNote}`,noteIcon:'repeat',quote,isRepost:true}};

// Persist explicit per-user comment likes (the old handler only incremented totals).
function v25ReplyLikes(){if(!state.userReplyLikes||typeof state.userReplyLikes!=='object')state.userReplyLikes={zh:[],en:[]};return state.userReplyLikes[state.lang]||(state.userReplyLikes[state.lang]=[])}
function v25ReplyId(key,id){return `${key}::${id}`}
function v25ReplyLiked(key,id){return v25ReplyLikes().includes(v25ReplyId(key,id))}
function v25ToggleReplyLike(key,id){const ref=u23Find(key),r=u23Comments(ref).find(x=>String(x.id)===String(id));if(!r)return;const arr=v25ReplyLikes(),joined=v25ReplyId(key,id),idx=arr.indexOf(joined);if(idx>=0){arr.splice(idx,1);r.likes=compactViews(Math.max(0,u23Number(r.likes)-1))}else{arr.push(joined);r.likes=compactViews(u23Number(r.likes)+1)}render();persist()}
const v25OldCommentCard=u23CommentCard;
u23CommentCard=function(r,ref){const html=v25OldCommentCard(r,ref),container=document.createElement('div');container.innerHTML=html;const like=container.querySelector('[data-u23="reply-like"]');if(like){like.classList.toggle('liked',v25ReplyLiked(ref.key,r.id));like.setAttribute('aria-pressed',v25ReplyLiked(ref.key,r.id)?'true':'false');}return container.innerHTML};

// Reconstruct a true parent/child tree for replies, including old imported data.
u23Thread=function(){const ref=u23Find(state.userFocus);if(!ref){state.userFocus='main';return u23FeedContents('home')}const rows=u23Comments(ref),byId=new Map(rows.map(x=>[String(x.id),x]));const children=new Map(),roots=[];for(const [i,r] of rows.entries()){let parent=String(r.parentId||'');if(!parent&&r.replyTo){const target=String(r.replyTo).toLowerCase().replace(/^@/,'');for(let j=i-1;j>=0;j--){if(String(rows[j].handle).toLowerCase()===target){parent=String(rows[j].id);break}}}if(parent&&!byId.has(parent))parent='';if(parent&&parent!==String(r.id)){if(!children.has(parent))children.set(parent,[]);children.get(parent).push(r)}else roots.push(r)}const seen=new Set();const traverse=(r,depth=0)=>{const key=String(r.id);if(seen.has(key))return '';seen.add(key);return `<div class="u25-reply-node" style="--depth:${Math.min(depth,7)}">${u23CommentCard(r,ref)}${(children.get(key)||[]).map(ch=>traverse(ch,depth+1)).join('')}</div>`};const feed=roots.map(r=>traverse(r)).join('')+rows.filter(r=>!seen.has(String(r.id))).map(r=>traverse(r)).join('');let parent=rows.find(x=>x.id===u23ReplyParent);return `<div class="u23-page-head"><button data-u23="navigate" data-nav="home">${icon('back','',20)}</button><strong>${u23t('posts')}</strong></div>${u23PostCard(ref)}<section class="u23-compose">${u23UserCard(u23Me(),true)}<div class="u23-compose-body">${parent?`<div class="u23-inreply">${state.lang==='zh'?'回复给':'Replying to'} @${esc(parent.handle||'')}</div>`:''}<textarea id="u23ReplyInput" rows="2" placeholder="${u23t('reply')}…">${esc(u23ReplyText)}</textarea>${u23ReplyMedia?u23Photo(u23ReplyMedia):''}<div class="u23-compose-bottom"><button data-u23="attach-reply" title="${u23t('photo')}">${icon('image','',19)}</button><button data-u23="send-reply" class="u23-primary">${u23t('reply')}</button></div></div></section>${feed||`<div class="u23-empty">${u23t('noComments')}</div>`}`};

// Contact directory automatically exposes all saved character accounts as followers; no stale copies.
function v25KnownContacts(){const me=u23Me();return savedPeople().filter(p=>p.id&&p.id!==me.id)}
function v25AllInboxThreads(){const real=u23VisibleThreads();const known=new Set(real.map(t=>t.contactId));return real.concat(v25KnownContacts().filter(p=>!known.has(p.id)).map(p=>({id:'v25contact:'+p.id,ownerId:u23Me().id,contactId:p.id,relation:'follower',unread:0,messages:[],previewOnly:true})))}
function v25SelectDM(id){if(String(id).startsWith('v25contact:')){const contactId=id.slice(11),me=u23Me();let real=u23VisibleThreads().find(t=>t.contactId===contactId);if(!real){real={id:v22Id('dm'),ownerId:me.id,contactId,relation:'follower',unread:0,messages:[]};state.dmThreads.push(real)}state.userDmSelected=real.id;}else state.userDmSelected=id;const thread=u23DM();if(thread)thread.unread=0;u23DMFilter='all';render();persist()}
const v25ReplyCtx={};
u23Inbox=function(){const threads=v25AllInboxThreads().filter(t=>u23DMFilter==='all'||t.relation===u23DMFilter),active=threads.find(t=>t.id===state.userDmSelected)||threads[0],me=u23Me();const contactOpts=v25KnownContacts();let display=active;if(active?.previewOnly){display=null}else if(active&&active.id!==state.userDmSelected){state.userDmSelected=active.id}return `<div class="u23-page-head"><strong>${u23t('messages')}</strong></div><div class="u23-inbox"><aside class="u23-conv-list"><div class="u23-filter-row">${[['all',u23t('all')],['mutual',u23t('mutual')],['follower',u23t('fromFollower')],['request',u23t('request')]].map(([k,t])=>`<button data-u23="dm-filter" data-filter="${k}" class="${u23DMFilter===k?'active':''}">${t}</button>`).join('')}</div><div class="u23-newdm"><select id="u23NewContact"><option value="">${u23t('startDM')}</option>${contactOpts.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select><button data-u23="dm-create" title="${u23t('startDM')}">＋</button></div><div class="u25-followers-hint">${state.lang==='zh'?'人物库账号 · 都已关注你':'Saved characters · all follow you'}</div>${threads.map(t=>{const p=personById(t.contactId)||u23PersonByHandle(t.handle)||t,last=t.messages?.[t.messages.length-1];return `<button class="u23-conv ${t.id===active?.id?'active':''}" data-u25="dm-open" data-id="${esc(t.id)}">${u23UserCard(p,true)}<span><b>${esc(p.name||'')}</b>${u23CardBadge(p)}<small>${esc(last?.recalled?(state.lang==='zh'?'你撤回了一条消息':'Message recalled'):(last?.text|| (state.lang==='zh'?'关注了你':'Follows you')))}</small></span>${t.unread?`<i>${t.unread}</i>`:''}</button>`}).join('')}</aside><section class="u23-chat">${display?u23ChatContent(display):(active?`<div class="u23-empty">${state.lang==='zh'?'已关注你的账号。点击该账号开始聊天。':'This account follows you. Tap to start chatting.'}</div>`:`<div class="u23-empty">${u23t('noMessages')}</div>`)}</section></div>`};
let v25DmMedia='',v25ActiveMediaCallback=null,v25MediaContext='';
u23ChatContent=function(t){const contact=personById(t.contactId)||u23PersonByHandle(t.handle)||t;return `<div class="u23-chat-head">${u23UserCard(contact,true)}<div><strong>${esc(contact.name||'')}</strong>${u23CardBadge(contact)}<small>@${esc(contact.handle||'')} · ${u23t(t.relation==='mutual'?'mutual':t.relation==='follower'?'fromFollower':'request')}</small></div></div><div class="u23-chat-messages">${(t.messages||[]).map(m=>`<div class="u23-bubble ${m.from==='me'?'mine':''} ${m.recalled?'u25-recalled':''}"><span>${esc(m.recalled?(state.lang==='zh'?'你撤回了一条消息':'Message recalled'):(m.text||''))}</span>${!m.recalled?u23Photo(m.media):''}<small>${esc(m.time||'')}</small>${m.from==='me'&&!m.recalled?`<button data-u25="dm-recall" data-id="${esc(m.id)}" title="${state.lang==='zh'?'撤回这条消息':'Recall message'}">${state.lang==='zh'?'撤回':'Recall'}</button>`:''}</div>`).join('')}</div><div class="u23-chat-compose">${v25DmMedia?`<div class="u25-dm-attachment">${u23Photo(v25DmMedia)}<button data-u25="dm-clear" title="${state.lang==='zh'?'移除配图':'Remove media'}">✕</button></div>`:''}<div class="u25-dm-form"><button data-u25="dm-media" title="${state.lang==='zh'?'表情包 / 图片库':'Sticker / image library'}">${icon('image','',19)}</button><textarea id="u23DMInput" placeholder="${u23t('message')}…" rows="2">${esc(u23DMText)}</textarea><button class="u23-primary" data-u23="dm-send">${u23t('message')}</button></div></div>`};
u23SendDM=function(){const t=u23DM();if(!t||(!u23DMText.trim()&&!v25DmMedia))return;t.messages??=[];const now=new Date();t.messages.push({id:v22Id('msg'),from:'me',text:u23DMText.trim(),time:String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0'),media:v25DmMedia});t.unread=0;u23DMText='';v25DmMedia='';render();persist()};

// Shared media-library picker for DM stickers and editable liked photos.
const v25Picker=document.createElement('div');v25Picker.id='v25MediaPicker';v25Picker.hidden=true;v25Picker.className='v25-media-layer';v25Picker.innerHTML=`<div class="v25-media-panel"><div class="v25-media-bar"><strong id="v25MediaTitle"></strong><button type="button" data-u25="picker-close">✕</button></div><div class="v25-media-top"><label for="v25MediaFile" class="v25-media-upload">＋ 上传图片 / 表情包</label><input type="file" id="v25MediaFile" accept="image/png,image/jpeg,image/webp,image/gif,image/avif" hidden><button type="button" data-u25="picker-remove">移除配图</button></div><p id="v25MediaHint"></p><div id="v25MediaGrid" class="v25-media-grid"></div></div>`;document.body.append(v25Picker);
function v25OpenPicker(target,callback){v25MediaContext=target;v25ActiveMediaCallback=callback;v25Picker.hidden=false;v25RenderPicker()}
function v25ClosePicker(){v25Picker.hidden=true;v25ActiveMediaCallback=null}
function v25RenderPicker(){const zh=state.lang==='zh';$('v25MediaTitle').textContent=zh?'选择图库图片 / 表情包':'Choose a photo / sticker';$('v25MediaHint').textContent=zh?'可选已上传的素材；不会生成虚构占位图片。':'Your uploaded images only; no generated placeholder art.';$('v25MediaGrid').innerHTML=(state.mediaLibrary||[]).filter(x=>validImg(x.src)).map((x,i)=>`<button type="button" data-u25="picker-select" data-id="${esc(x.id)}" title="${esc(x.name||'image')}"><img src="${esc(x.src)}" alt=""><small>${esc(x.name||'image')}</small></button>`).join('')||`<div class="u23-empty">${zh?'素材库还是空的，先上传一张图片。':'No media yet. Upload your first image.'}</div>`}
v25Picker.addEventListener('click',e=>{const action=e.target.closest('[data-u25]');if(!action){if(e.target===v25Picker)v25ClosePicker();return}const type=action.dataset.u25;if(type==='picker-close')v25ClosePicker();else if(type==='picker-remove'){v25ActiveMediaCallback?.('');v25ClosePicker()}else if(type==='picker-select'){const asset=(state.mediaLibrary||[]).find(x=>x.id===action.dataset.id);if(asset){v25ActiveMediaCallback?.(asset.src);v25ClosePicker()}}});
$('v25MediaFile').onchange=async e=>{const f=e.target.files?.[0];e.target.value='';if(!f)return;try{const src=await imageFile(f,1050);let asset={id:v22Id('media'),name:f.name.slice(0,80),src};ensureLibraries();state.mediaLibrary.unshift(asset);state.mediaLibrary=state.mediaLibrary.slice(0,HW_LIBRARY_IMAGE_LIMIT);renderAssetLibraries();v25ActiveMediaCallback?.(src);persist();v25ClosePicker()}catch(err){toast(err.message||'Image upload failed')}};

// Developer likes: editable text/image in place, delete guaranteed, and media library selector.
let v25EditingLike='',v25LikeDraft=null,v25EditingDevRepost='',v25DevRepostDraft=null;
const v25PreviousTimeline=pvTimelineItem;
pvTimelineItem=function(post,opts={}){if(state.profileTab==='likes'&&pvOwnLikes().some(p=>p.id===post.id)){
 const p=post,editing=v25EditingLike===p.id&&v25LikeDraft;const media=editing?v25LikeDraft.media:p.media;const avatarSrc2=p.authorAvatar||'';return `<article class="pv-timeline-post v25-like-card" data-pv-post-id="${esc(p.id)}"><div class="pv-avatar-small">${av(avatarSrc2,'sm')}</div><div class="pv-post-body"><div class="pv-repost-note">${icon('heart','',14)} ${esc(p.socialNote|| (pvOwner().name+(state.lang==='zh'?' 喜欢了':' liked')))}</div><div class="pv-post-topline"><strong>${esc(p.authorName||'')}</strong>${verified(p.authorVerified,p.badgeType)}<span>@${esc(p.authorHandle||'')} · ${esc(p.time||'')}</span></div><div class="pv-post-text" data-v25="like-edit" data-id="${esc(p.id)}" title="${state.lang==='zh'?'点击编辑文字':'Click to edit'}">${inlineMentions(editing?v25LikeDraft.text:p.text||'')}</div>${validImg(media)?`<img class="pv-media" data-v25="like-photo" data-id="${esc(p.id)}" src="${esc(media)}" alt="" style="cursor:pointer">`:''}${editing?`<div class="pv-inline-editor"><textarea data-v25-input="like-text" rows="3">${esc(v25LikeDraft.text||'')}</textarea><div class="pv-edit-row"><button class="pv-subtle-button" data-v25="like-photo" data-id="${esc(p.id)}">${state.lang==='zh'?'图库 / 上传图片':'Library / Upload image'}</button><button class="pv-subtle-button" data-v25="like-cancel">${pvt('cancel')}</button><button class="pv-button" data-v25="like-save">${pvt('save')}</button></div></div>`:''}${pvPostActions(p)}</div><div class="pv-post-edittools v25-persistent-tools"><button title="编辑" data-v25="like-edit" data-id="${esc(p.id)}">${icon('image','',15)}</button><button title="删除" data-v25="like-delete" data-id="${esc(p.id)}">${icon('trash','',15)}</button></div></article>`;
 }
 const res=v25PreviousTimeline(post,opts);if(post.isGeneratedRepost){const holder=document.createElement('div');holder.innerHTML=res;const article=holder.querySelector('.pv-timeline-post');if(article){const controls=article.querySelector('.pv-post-edittools');if(controls)controls.innerHTML=`<button data-v25="dev-repost-edit" data-id="${esc(post.id)}">${icon('image','',15)}</button><button data-v25="dev-repost-delete" data-id="${esc(post.id)}">${icon('trash','',15)}</button>`;if(v25EditingDevRepost===post.id&&v25DevRepostDraft){article.querySelector('.pv-post-body')?.insertAdjacentHTML('beforeend',`<div class="pv-inline-editor"><textarea data-v25-input="dev-repost-text" rows="3">${esc(v25DevRepostDraft.text||'')}</textarea><div class="pv-edit-row"><button data-v25="dev-repost-cancel" class="pv-subtle-button">取消</button><button data-v25="dev-repost-save" class="pv-button">确认</button></div></div>`);}}
 return holder.innerHTML}return res;
};
function v25LikeOpen(id){const p=pvOwnLikes().find(x=>x.id===id);if(!p)return;v25EditingLike=id;v25LikeDraft={...p};renderPreviewOnly()}
function v25LikeRemove(id){state.profileLikes[state.lang][state.profileSelected]=pvOwnLikes().filter(x=>String(x.id)!==String(id));v25EditingLike='';v25LikeDraft=null;render();persist()}
function v25RepostRemove(id){state.profileReposts[state.lang][state.profileSelected]=pvOwnReposts().filter(x=>String(x.id)!==String(id));v25EditingDevRepost='';v25DevRepostDraft=null;render();persist()}
function v25OpenDevRepost(id){const p=pvOwnReposts().find(x=>x.id===id);if(!p)return;v25EditingDevRepost=id;v25DevRepostDraft={...p};renderPreviewOnly()}

// User repost editing controls and self-only deletion.
let v25UserRepostId='',v25UserRepostText='';
const v25OldUserPostCard=u23PostCard;
u23PostCard=function(ref,options={}){const html=v25OldUserPostCard(ref,options);if(ref.type!=='repost'||ref.ownerId!==u23Me().id)return html;const holder=document.createElement('div');holder.innerHTML=html;const card=holder.querySelector('.u23-card'),bar=card?.querySelector('.u23-name-row');if(bar){bar.insertAdjacentHTML('beforeend',`<button data-u25="user-repost-edit" data-key="${esc(ref.key)}" title="${u23t('edit')}">${icon('image','',16)}</button><button data-u25="user-repost-delete" data-key="${esc(ref.key)}" title="${u23t('delete')}">${icon('trash','',16)}</button>`)}if(v25UserRepostId===ref.key){const display=card?.querySelector('.u23-text');display?.insertAdjacentHTML('afterend',`<div class="pv-inline-editor"><textarea rows="3" id="v25RepostText">${esc(v25UserRepostText)}</textarea><div class="pv-edit-row"><button data-u25="user-repost-cancel" class="pv-subtle-button">${u23t('cancel')}</button><button data-u25="user-repost-save" class="pv-button">${u23t('save')}</button></div></div>`)}return holder.innerHTML};

// Two screenshot modes for user view: current content and complete X layout.
const v25ScreenButtons=document.createElement('div');v25ScreenButtons.id='v25ScreenBar';v25ScreenButtons.setAttribute('role','group');v25ScreenButtons.setAttribute('aria-label','用户截图导出');v25ScreenButtons.innerHTML=`<button type="button" id="v25ScreenCurrent">📷 当前内容 PNG</button><button type="button" id="v25ScreenFull">🖼️ 完整 X 页面 PNG</button>`;document.querySelector('.toolbar-right')?.append(v25ScreenButtons);
// v43: Export the actual CSS rules, including base.css and features.css.
// External linked styles are otherwise absent in SVG/foreignObject PNGs.
async function v25CaptureStyles(){
 const parts=[];
 for(const sheet of Array.from(document.styleSheets)){
  try{parts.push(Array.from(sheet.cssRules||[],rule=>rule.cssText).join('\n'))}
  catch(error){
   if(!sheet.href)continue;
   try{
    const url=new URL(sheet.href,document.baseURI);
    if(url.origin!==window.location.origin)continue;
    const response=await fetch(url.href,{cache:'force-cache'});
    if(response.ok)parts.push(await response.text());
   }catch(e){console.warn('截图加载 CSS 失败',e)}
  }
 }
 return parts.join('\n');
}
// A foreignObject SVG cannot reliably reuse externally hosted private chat
// photos and avatars. Embed their original bytes as data URLs in the clone.
async function v25CaptureInlineImages(root){
 const failed=[];
 await Promise.all(Array.from(root.querySelectorAll('img')).map(async img=>{
  const src=img.currentSrc||img.getAttribute('src')||'';
  if(!src||src.startsWith('data:'))return;
  try{
   const url=new URL(src,document.baseURI);
   const response=await fetch(url.href,{mode:'cors',credentials:'omit'});
   if(!response.ok)throw Error('HTTP '+response.status);
   const blob=await response.blob();
   if(!blob.type.startsWith('image/'))throw Error('不是图片');
   const data=await new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(reader.error||Error('图片读取失败'));
    reader.readAsDataURL(blob);
   });
   img.src=data;img.removeAttribute('srcset');img.removeAttribute('sizes');
  }catch(error){console.warn('无法将图片嵌入截图',src,error);failed.push(img.alt||'图片')}
 }));
 return failed;
}
async function v25CaptureUser(full=false){
 const area=$('captureArea'),fullRoot=document.querySelector('.app-viewport');
 if(!area||!fullRoot)return;
 const isDMPage=state.viewMode==='dm'||(state.clientMode==='user'&&state.userNav==='messages');
 const isDevConversation=!full&&state.clientMode==='developer'&&state.viewMode==='dm';
 const isChat=state.clientMode==='user'&&state.userNav==='messages'&&!full;
 const chatOnly=isChat?area.querySelector('.u23-chat'):null;
 const selectedThread=isDevConversation?area.querySelector('.dm-app .dm-thread'):null;
 if(isDevConversation&&(!hwCloudView.selected||!selectedThread?.querySelector('.dm-messages')||selectedThread.dataset.cloudConversationId!==hwCloudView.selected)){
  throw Error('请先打开一位玩家的真实私信会话，再导出聊天截图');
 }
 const root=full?fullRoot:(selectedThread||chatOnly||area),width=full?1150:600;
 let copy=root.cloneNode(true);
 if(isDevConversation){
  // Export only the selected player's entire cloud conversation. Do not
  // include the inbox, the management actions or the unsent reply editor.
  const header=copy.querySelector('.dm-thread-top');
  const messages=copy.querySelector('.dm-messages');
  if(!header||!messages)throw Error('当前玩家的私信内容尚未加载');
  header.querySelectorAll('button,.hw-cloud-clear-btn').forEach(el=>el.remove());
  copy.replaceChildren(header,messages);
  const singleThread=document.createElement('section');
  singleThread.className='dm-app v43-dm-capture';
  singleThread.append(copy);
  copy=singleThread;
 }
 if(isChat)copy.classList.add('v26-current-chat-capture');
 copy.style.cssText+=`;width:${width}px!important;max-width:none!important;max-height:none!important;height:auto!important;overflow:visible!important;min-height:0!important;`;
 // Developer editing uses buttons as wrappers around actual comment text and photos.
// Screenshot markup must retain *semantic content elements*: removing a button and
// leaving loose text nodes can make text vanish inside SVG foreignObject captures.
 copy.querySelectorAll('[data-hw-dev-comment="edit-text"]').forEach(button=>{
   const paragraph=document.createElement('p');
   paragraph.className='hw-shot-comment-text';
   paragraph.style.cssText='display:block;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.5;font-size:14px;margin:5px 0 7px;color:inherit';
   for(const child of Array.from(button.childNodes)){
     if(child.nodeType===1&&child.getAttribute('aria-hidden')==='true')continue;
     paragraph.appendChild(child.cloneNode(true));
   }
   button.replaceWith(paragraph);
 });
 // If an inline editor is open, represent its current draft as visible text.
 copy.querySelectorAll('.hw-dev-comment-editor').forEach(editor=>{
   const input=editor.querySelector('textarea');
   const paragraph=document.createElement('p');
   paragraph.className='hw-shot-comment-text';
   paragraph.style.cssText='display:block;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.5;font-size:14px;margin:5px 0 7px;color:inherit';
   paragraph.textContent=input?.value||input?.textContent||'';
   editor.replaceWith(paragraph);
 });
 copy.querySelectorAll('[data-hw-dev-comment="avatar"],[data-hw-dev-comment="media"]').forEach(button=>{
   const display=document.createElement('div');
   display.style.cssText=button.getAttribute('style')||'';
   display.style.cursor='default';
   while(button.firstChild)display.appendChild(button.firstChild);
   button.replaceWith(display);
 });
 // Never export developer actions, editable metrics, or the management rows.
 copy.querySelectorAll('.pv-post-edittools,.u25-user-shotbar,[data-u23="edit-own"],.quote-edit-preview,.x-delete-preview,.hw-dev-card-quick,.hw-dev-comment-admin,.hw-dev-comment-head-actions,.hw-dev-comment-editor,.hw-dev-feed-tools,[data-hw-dev-comment-metric],[data-hw-dev-feed],[data-hw-dev-comment],.v25-screenbar').forEach(el=>el.remove());
 // Keep the visible text of compositions, not form fields/controls.
 if(!isDMPage){
  copy.querySelectorAll('textarea,select,input').forEach(el=>{
   if(el.tagName==='TEXTAREA'){
    const div=document.createElement('div');div.style.cssText='padding:11px;font-size:14px;white-space:pre-wrap;color:var(--muted)';div.textContent=el.value||el.getAttribute('placeholder')||'';el.replaceWith(div);
   }else el.remove();
  });
 }else{
  // Do not replace real messaging controls with plain, unstyled paragraphs.
  const originals=root.querySelectorAll('textarea,input,select'),clones=copy.querySelectorAll('textarea,input,select');
  originals.forEach((real,i)=>{
   const cloned=clones[i];if(!cloned)return;
   if(cloned.tagName==='TEXTAREA')cloned.textContent=real.value;
   else if(cloned.tagName==='INPUT'&&cloned.type!=='file')cloned.setAttribute('value',real.value||'');
   else if(cloned.tagName==='SELECT')for(const option of cloned.options)option.selected=option.value===real.value;
  });
 }
 const surfaceStyle=getComputedStyle(document.body);
 const outer=document.createElement('body');
 outer.className=document.body.className+' v273-shot-root'+(state.clientMode==='user'?' u23-user':'');
 outer.style.cssText=`width:${width}px;background:${state.theme==='dark'?'#000':'#fff'};color:${surfaceStyle.getPropertyValue('--ink')};--ink:${surfaceStyle.getPropertyValue('--ink')};--muted:${surfaceStyle.getPropertyValue('--muted')};--surface:${surfaceStyle.getPropertyValue('--surface')};--stroke:${surfaceStyle.getPropertyValue('--stroke')};--accent:#1d9bf0;--highlight:${surfaceStyle.getPropertyValue('--highlight')};--comp:${surfaceStyle.getPropertyValue('--comp')};font-family:${getComputedStyle(document.documentElement).fontFamily};font-size:${getComputedStyle(document.body).fontSize};`;
 const css=document.createElement('style');
 css.textContent=(await v25CaptureStyles())+`\n.v273-shot-root .x-feed{overflow:visible!important;height:auto!important;max-height:none!important;min-width:0!important;width:600px!important;flex-shrink:0!important}.v273-shot-root .app-viewport{display:grid!important;grid-template-columns:240px 600px 310px!important;width:1150px!important;max-width:none!important;height:auto!important;min-height:0!important}.v273-shot-root .x-nav,.v273-shot-root .x-right{display:flex!important;position:static!important;flex-shrink:0!important;height:auto!important;max-height:none!important}.v273-shot-root .x-right{display:block!important}.v273-shot-root .u23-chat,.v273-shot-root .u23-chat-messages{height:auto!important;max-height:none!important;overflow:visible!important;flex:none!important}.v273-shot-root .u23-inbox{min-height:0!important}.v273-shot-root .v26-current-chat-capture{width:600px!important;max-width:600px!important;min-height:600px!important}.v273-shot-root .dm-app{grid-template-columns:40% 60%!important}.v273-shot-root .v43-dm-capture{display:block!important;grid-template-columns:none!important;width:600px!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important}.v273-shot-root .v43-dm-capture .dm-thread{width:100%!important;min-width:0!important;min-height:0!important;max-height:none!important;height:auto!important;overflow:visible!important}.v273-shot-root .v43-dm-capture .dm-messages{height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;flex:none!important}.v273-shot-root .v43-dm-capture .dm-thread-top{min-height:60px!important;flex:none!important}.v273-shot-root .pv-post-edittools,.v273-shot-root .quote-edit-preview,.v273-shot-root .x-delete-preview{display:none!important}`;
 outer.append(css,copy);
 // Measure the actual content height in a detached *but laid-out* off-screen stage.
 const measure=document.createElement('div');measure.style.cssText=`position:absolute;left:-20000px;top:0;visibility:hidden;pointer-events:none;width:${width}px;z-index:-1;`;
 measure.append(outer);document.body.append(measure);
 let height;
 try{
  const missingImages=await v25CaptureInlineImages(copy);
  if(isDMPage&&missingImages.includes('私信图片'))throw Error('私信图片无法加载到截图，请确认图片正常显示后重试');
  await Promise.all([...outer.querySelectorAll('img')].map(img=>img.complete?Promise.resolve():new Promise(r=>{img.addEventListener('load',r,{once:true});img.addEventListener('error',r,{once:true});setTimeout(r,1200)})));
  if(isDMPage&&state.clientMode==='developer'&&!isDevConversation){
   // The full-page export preserves visible scrolling; selected-chat-only
   // capture expands the whole transcript instead of cropping messages.
   for(const selector of ['.dm-messages','.dm-scroll']){
    const real=root.querySelectorAll(selector),cloneNodes=copy.querySelectorAll(selector);
    real.forEach((el,i)=>{
     const target=cloneNodes[i];if(!target||!el.clientHeight)return;
     target.style.setProperty('height',el.clientHeight+'px','important');
     target.style.setProperty('min-height','0px','important');
     target.style.setProperty('max-height',el.clientHeight+'px','important');
     target.style.setProperty('overflow','hidden','important');
     target.style.setProperty('flex','none','important');
     const first=target.firstElementChild;
     if(first&&el.scrollTop>0)first.style.setProperty('margin-top',-el.scrollTop+'px','important');
    });
   }
  }
  height=Math.max(isDevConversation?80:isChat?600:450,Math.ceil(copy.scrollHeight),Math.ceil(copy.getBoundingClientRect().height));
 }finally{measure.remove()}
 if(height>14000)throw Error(state.lang==='zh'?'页面过长，请分段截图（上限 14000px）':'Page is too long for a single PNG (max 14000px).');
 outer.style.height=height+'px';copy.style.minHeight=height+'px';
 const sourceText=new XMLSerializer().serializeToString(outer);
 // SVG image media queries use the SVG width rather than the real browser
 // width. Render chat captures at the browser's breakpoint, then crop exactly
 // the 600px cloned feed; otherwise a desktop conversation becomes mobile.
 const svgWidth=isDMPage?Math.max(width,Math.round(window.innerWidth||width)):width;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${svgWidth}" height="${height}"><foreignObject width="${width}" height="100%">${sourceText}</foreignObject></svg>`;
 const bmp=new Image();bmp.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await bmp.decode();
 const scale=height>7500?1:2;
 const canvas=document.createElement('canvas');canvas.width=width*scale;canvas.height=height*scale;
 const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas is unavailable');ctx.scale(scale,scale);
 ctx.fillStyle=state.theme==='dark'?'#000':'#fff';ctx.fillRect(0,0,width,height);ctx.drawImage(bmp,0,0,width,height,0,0,width,height);
 const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('PNG creation failed')),'image/png'));
 downloadBlob(blob,isDevConversation?(state.lang==='zh'?'霍格沃茨_当前玩家私信.png':'Hogwarts_Selected_Chat.png'):(state.lang==='zh'?'霍格沃茨用户界面_':'Hogwarts_User_')+(full?'完整页面':'当前页面')+'.png');
 toast(state.lang==='zh'?'截图已导出 PNG':'PNG exported');
}
$('v25ScreenCurrent').onclick=()=>v25CaptureUser(false).catch(err=>toast((state.lang==='zh'?'截图失败：':'Capture failed: ')+err.message));
$('v25ScreenFull').onclick=()=>v25CaptureUser(true).catch(err=>toast((state.lang==='zh'?'截图失败：':'Capture failed: ')+err.message));

// V40.2: Export the currently rendered feed, thread or profile, not the
// unrelated legacy Adrian draft. Both legacy toolbar buttons now use the
// same DOM-based capture path as the dedicated current-page screenshot buttons.
$('exportBtn').onclick=()=>v25CaptureUser(false).catch(err=>{console.error('Current page PNG export failed',err);toast((state.lang==='zh'?'截图失败：':'Capture failed: ')+(err.message||String(err)))});
$('exportFullBtn').onclick=()=>v25CaptureUser(true).catch(err=>{console.error('Full page PNG export failed',err);toast((state.lang==='zh'?'截图失败：':'Capture failed: ')+(err.message||String(err)))});


const v25MediaHost=$('feedContent');
v25MediaHost.addEventListener('click',e=>{const b=e.target.closest('[data-u25],[data-v25]');if(!b)return;const action=b.dataset.u25||b.dataset.v25;if(action.startsWith('picker-'))return;e.stopImmediatePropagation();e.preventDefault();if(state.clientMode==='user'){
 if(action==='dm-open'){v25SelectDM(b.dataset.id)}
 else if(action==='dm-recall'){const m=u23DM()?.messages?.find(x=>x.id===b.dataset.id);if(m&&m.from==='me'&&!m.recalled){m.recalled=true;m.text=state.lang==='zh'?'你撤回了一条消息':'You recalled a message';m.media='';render();persist()}}
 else if(action==='dm-media'){u23DMText=$('u23DMInput')?.value||u23DMText;v25OpenPicker('dm',src=>{v25DmMedia=src;render()})}
 else if(action==='dm-clear'){v25DmMedia='';render()}
 else if(action==='user-repost-edit'){const r=u23Find(b.dataset.key);if(r?.ownerId===u23Me().id&&r.type==='repost'){v25UserRepostId=r.key;v25UserRepostText=r.post.text||'';render()}}
 else if(action==='user-repost-delete'){const r=u23Find(b.dataset.key);if(r?.ownerId===u23Me().id&&r.type==='repost'){state.profileReposts[state.lang][u23Me().id]=u23MyReposts().filter(x=>x.id!==r.post.id);v25UserRepostId='';render();persist()}}
 else if(action==='user-repost-save'){const r=u23Find(v25UserRepostId);if(r?.ownerId===u23Me().id&&r.type==='repost')r.post.text=String($('v25RepostText')?.value||v25UserRepostText);v25UserRepostId='';render();persist()}
 else if(action==='user-repost-cancel'){v25UserRepostId='';render()}
 }else if(state.viewMode==='profile'){
 if(action==='like-edit'){v25LikeOpen(b.dataset.id)}
 else if(action==='like-delete'){v25LikeRemove(b.dataset.id)}
 else if(action==='like-photo'){const id=b.dataset.id;if(v25EditingLike!==id)v25LikeOpen(id);v25OpenPicker('like',src=>{if(v25LikeDraft){v25LikeDraft.media=src;renderPreviewOnly()}})}
 else if(action==='like-save'){const item=pvOwnLikes().find(x=>x.id===v25EditingLike);if(item&&v25LikeDraft){Object.assign(item,v25LikeDraft);v25EditingLike='';v25LikeDraft=null;changed()}}
 else if(action==='like-cancel'){v25EditingLike='';v25LikeDraft=null;renderPreviewOnly()}
 else if(action==='dev-repost-edit'){v25OpenDevRepost(b.dataset.id)}
 else if(action==='dev-repost-delete'){v25RepostRemove(b.dataset.id)}
 else if(action==='dev-repost-save'){const r=pvOwnReposts().find(x=>x.id===v25EditingDevRepost);if(r&&v25DevRepostDraft)r.text=String(v25DevRepostDraft.text||'');v25EditingDevRepost='';v25DevRepostDraft=null;changed()}
 else if(action==='dev-repost-cancel'){v25EditingDevRepost='';v25DevRepostDraft=null;renderPreviewOnly()}
 }
},true);
v25MediaHost.addEventListener('input',e=>{if(e.target.dataset.v25Input==='like-text'&&v25LikeDraft){v25LikeDraft.text=e.target.value;const display=e.target.closest('.v25-like-card')?.querySelector('.pv-post-text');if(display)display.textContent=e.target.value}else if(e.target.dataset.v25Input==='dev-repost-text'&&v25DevRepostDraft){v25DevRepostDraft.text=e.target.value}else if(e.target.id==='v25RepostText'){v25UserRepostText=e.target.value}},true);

// Keep the picture selector aligned and the new read/view modes visually consistent.
document.head.insertAdjacentHTML('beforeend',`<style>
.u23-compose-bottom{display:flex!important;align-items:center!important;gap:8px!important;justify-content:space-between!important;min-height:46px!important}
.u23-compose-bottom>button:first-child{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-width:36px;min-height:36px;padding:7px!important;flex:0 0 36px;margin-right:auto!important}
.u23-compose-bottom svg{vertical-align:middle!important;width:19px!important;height:19px!important}
.u23-actions button.liked{color:#e0245e!important}
.u23-actions button.liked svg{fill:#e0245e!important;stroke:#e0245e!important}
.u25-reply-node{padding-left:17px;border-left:1.5px solid var(--stroke);margin-left:calc(min(var(--depth),1) * 5px)}
.u25-reply-node[style*="--depth:0"]{border-left:0;padding-left:0}
.u25-reply-node>.u23-comment{margin-top:1px}
.u25-followers-hint{padding:10px 12px 6px;font-size:11px;color:var(--muted);border-top:1px solid var(--stroke)}
.u23-bubble.mine{position:relative}
.u23-bubble.mine>button[data-u25="dm-recall"]{border:0;background:transparent;color:var(--muted);font-size:10px;display:block;margin-top:5px;padding:2px 3px;cursor:pointer}
.u25-recalled{font-style:italic;opacity:.7}
.u25-dm-form{display:flex;gap:7px;align-items:center;width:100%}
.u25-dm-form textarea{flex:1;min-width:0}
.u25-dm-form>button[data-u25="dm-media"]{background:transparent;color:var(--accent);padding:7px;display:inline-flex;align-items:center;justify-content:center}
.u25-dm-attachment{display:flex;align-items:center;gap:8px;width:100%;padding:8px;border:1px dashed var(--stroke);border-radius:12px}
.u25-dm-attachment img{width:85px;height:70px;object-fit:contain}
.u25-dm-attachment button{background:none;color:var(--muted);font-size:20px}
.u23-chat-compose:has(.u25-dm-form){display:block!important;padding:10px!important}
.v25-media-layer{position:fixed;inset:0;z-index:300000;background:#0008;display:flex;align-items:center;justify-content:center;padding:12px}
.v25-media-layer[hidden]{display:none!important}
.v25-media-panel{width:min(570px,96vw);max-height:85vh;overflow:hidden;display:flex;flex-direction:column;background:var(--toolcard);color:var(--tooltext);border-radius:18px;border:1px solid var(--toolborder);box-shadow:0 15px 60px #0004}
.v25-media-bar{display:flex;align-items:center;justify-content:space-between;padding:15px;border-bottom:1px solid var(--toolborder)}
.v25-media-bar button{background:transparent;color:var(--tooltext);font-size:22px}
.v25-media-top{padding:13px;display:flex;gap:8px;flex-wrap:wrap;border-bottom:1px solid var(--toolborder)}
.v25-media-top button,.v25-media-upload{border-radius:999px;border:1px solid var(--toolborder);padding:9px 12px;font-size:13px;background:var(--toolcard);color:var(--tooltext);cursor:pointer}
.v25-media-upload{background:var(--accent);border-color:var(--accent);color:#fff}
#v25MediaHint{margin:10px 13px;color:var(--toolsub);font-size:12px}
.v25-media-grid{overflow:auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;padding:12px}
.v25-media-grid button{background:var(--toolcard);border:1px solid var(--toolborder);padding:7px;border-radius:10px;color:var(--tooltext);min-width:0}
.v25-media-grid img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:7px}
.v25-media-grid small{display:block;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.v25-like-card .pv-post-text{cursor:text}
.v25-like-card .pv-post-edittools{opacity:1}
#v25ScreenBar{position:static;inset:auto;z-index:auto;display:none;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center;padding:7px 9px;border-radius:16px;background:var(--surface);border:1px solid var(--stroke);box-shadow:none;margin:4px 0}
body.u23-user #v25ScreenBar{display:flex!important;order:15;width:100%;margin-left:0;margin-right:0}body.u23-user .toolbar-right{gap:8px}body.u23-user #hwCloudShortcut,body.u23-user #hw-cloud-panel{display:none!important}
#v25ScreenBar button{background:var(--comp);color:var(--ink);border:1px solid var(--stroke);border-radius:999px;font-size:12px;padding:9px 13px;white-space:nowrap}
#v25ScreenBar button:first-child{background:var(--accent);color:#fff}
@media(max-width:700px){.v25-media-grid{grid-template-columns:repeat(3,minmax(0,1fr))}body.u23-user #v25ScreenBar{padding:5px 7px}#v25ScreenBar button{font-size:11px;padding:8px 9px}}
</style>`);


/* V26: message mirroring, read-only viewer guards and avatar separation. */
document.head.insertAdjacentHTML('beforeend',`<style>
body:not(.u23-user) #v26BrandControl,body:not(.u23-user) #v26Notice{display:none!important}
#v26BrandControl{font-size:13px;font-weight:700;border:1px solid var(--stroke);background:var(--surface);color:var(--ink);border-radius:999px;padding:9px 13px;white-space:nowrap}
#v26Notice{font-size:12px;color:var(--muted);background:var(--highlight);border:1px solid var(--stroke);padding:7px 12px;border-radius:10px;white-space:nowrap}
#v26BrandControl:hover{background:var(--hover)}
.v26-current-chat-capture{display:flex!important;flex-direction:column!important;width:600px!important;min-width:600px!important;min-height:620px!important;border:none!important;box-sizing:border-box!important;background:var(--surface)!important}
.v26-current-chat-capture .u23-chat-head{padding:18px 22px!important;border-bottom:1px solid var(--stroke)!important}
.v26-current-chat-capture .u23-chat-messages{flex:1;min-height:470px;padding:20px 24px!important}
.v26-current-chat-capture .u23-chat-compose{border-top:1px solid var(--stroke);min-height:72px}
.pv-post-compose.v26-not-owner{display:none!important}
.v26-dm-guide{font-size:12px;color:var(--toolsub);padding:6px 1px 10px}
#v26RandomToMe{background:var(--accent);border-color:var(--accent);color:white}
@media(max-width:780px){#v26BrandControl{white-space:normal;max-width:210px;font-size:11px}}

/* V27.6 mobile: retain both side areas instead of hiding them. */
@media(max-width:700px){
  html,body{max-width:100%;overflow-x:hidden}
  .toolbar{display:flex;flex-direction:column;align-items:stretch;gap:8px;padding:10px 12px}
  .toolbar-title{width:100%}
  .toolbar-right{display:flex;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;width:100%;max-width:100%;gap:6px;padding:2px 0 7px;scrollbar-width:thin;-webkit-overflow-scrolling:touch}
  .toolbar-right>*{flex:0 0 auto}
  .workspace,.workspace.editor-closed{grid-template-columns:minmax(0,1fr);width:100%}
  .controls{width:100%;max-width:none;max-height:none;overflow:visible;padding:12px;border-right:0;border-bottom:1px solid var(--toolborder)}
  .preview-zone{width:100%;min-width:0;min-height:0;padding:0 0 76px}
  .app-viewport{display:flex;flex-direction:column;width:100%;min-height:auto;margin:0;padding-bottom:0}
  .x-nav{position:fixed;left:0;right:0;bottom:0;top:auto;width:100%;height:62px;min-height:62px;z-index:120;display:flex;flex-direction:row;align-items:center;justify-content:space-around;gap:2px;padding:4px 6px calc(4px + env(safe-area-inset-bottom));background:var(--surface);border-top:1px solid var(--stroke);box-shadow:0 -4px 18px #00000012}
  .x-logo,.x-nav-user{display:none!important}
  #xNavLinks{display:flex;flex:1;min-width:0;align-items:center;justify-content:space-around;gap:0}
  .x-nav-link{display:flex;flex:1;min-width:0;width:auto;max-width:none;justify-content:center;align-items:center;padding:9px 4px;margin:0;font-size:0;gap:0;border-radius:12px}
  .x-nav-link .nav-label{display:none!important}
  .x-nav-link svg{width:22px;height:22px}
  .x-action-post{display:flex;flex:0 0 43px;width:43px;height:43px;min-width:43px;max-width:43px;align-items:center;justify-content:center;margin:0;padding:0;border-radius:50%;font-size:0}
  .x-action-post:after{content:'+';font-size:29px;line-height:1}
  .x-feed{display:block;width:100%;max-width:none;margin:0;border-left:0;border-right:0;min-width:0}
  .x-right{display:block!important;position:static;align-self:stretch;width:100%;max-width:600px;margin:0 auto;padding:14px 14px 22px;border-top:1px solid var(--stroke)}
  .x-right .x-search{margin-bottom:12px}
  .x-right .x-widget{margin:10px 0}
  .x-post-detail{padding:14px 13px 0}
  .x-post-text{font-size:20px;overflow-wrap:anywhere}
  .x-reply{padding:12px 12px}
  .compact-note{padding:0 12px 16px}
}
@media(max-width:400px){
  .x-nav{height:58px;min-height:58px;padding-left:3px;padding-right:3px}
  .x-nav-link{padding:8px 2px}
  .x-nav-link svg{width:20px;height:20px}
  .x-action-post{flex-basis:39px;width:39px;height:39px;min-width:39px;max-width:39px}
  .x-post-text{font-size:18px}
  .x-reply-head strong{max-width:88px}
}
</style>`);
(function v26AddControls(){
 const anchor=document.querySelector('.toolbar .seg[data-mode]')||document.querySelector('.toolbar-right .seg');
 const button=document.createElement('button');button.type='button';button.id='v26BrandControl';button.textContent='《今日霍格沃茨不宜恋爱》';button.title='点击查看/隐藏开发提示';
 const note=document.createElement('span');note.id='v26Notice';note.textContent='狗卷开发请勿外传';note.hidden=true;
 if(anchor){anchor.before(button);button.after(note)}else{$('pvThreadMode').parentElement.before(button);button.after(note)}
 button.onclick=()=>{state.u26Notice=!state.u26Notice;note.hidden=!state.u26Notice;persist()};
 const random=$('dmRandom');if(random){const b=document.createElement('button');b.id='v26RandomToMe';b.type='button';b.className='smallbutton';b.textContent='🎲 以当前账号私信 my_account';random.parentElement?.append(b);
 const hint=document.createElement('p');hint.className='v26-dm-guide';hint.id='v26DmHint';hint.textContent='开发者选择哪个登录账号，生成的私信就由哪个角色发给 my_account，并同步用户收件箱。';random.parentElement?.after(hint);
 }
})();
const v26MyId=()=>personByHandle('my_account')?.id||personById('sample_my_account')?.id||'sample_my_account';
function v26IsUser(){return state.clientMode==='user'}
function v26MeAsset(){return personById(v26MyId())?.avatar||''}
function v26InitState(){if(!Array.isArray(state.userFollowing))state.userFollowing=[];if(state.userLocalAvatar===undefined)state.userLocalAvatar=null;if(typeof state.userLocalAvatarBase!=='string')state.userLocalAvatarBase='';}
const v26RawAvatarSrc=avatarSrc;
avatarSrc=function(person){if(v26IsUser()&&person&&typeof person==='object'&&(person.id===v26MyId()||person.handle==='my_account')&&state.userLocalAvatar!==null&&state.userLocalAvatar!==undefined){const raw=v26MeAsset();if(state.userLocalAvatarBase&&raw!==state.userLocalAvatarBase){state.userLocalAvatar=null;state.userLocalAvatarBase=''}else return state.userLocalAvatar||avatarBackground(person.name||'My Account')}
 return v26RawAvatarSrc(person)};
const v26PriorAvatar=v24ApplyAvatar;
v24ApplyAvatar=function(target,src){if(v26IsUser()&&String(target?.handle||'').toLowerCase()===String(u23Me().handle||'').toLowerCase()){
 v26InitState();const oldLocal=state.userLocalAvatar||'';
 const found=(state.avatarLibrary||[]).find(a=>a.src===src);
 if(found&&!assignLibraryAvatar(found,u23Me().handle)){toast(T('randomAvatarConflict'));return false;}
 if(oldLocal&&oldLocal!==src)clearImageClaim(oldLocal,canonicalHandle(u23Me().handle));
 state.userLocalAvatar=src||null;state.userLocalAvatarBase=v26MeAsset();persist();render();return true;
 }return v26PriorAvatar(target,src)};
const v26OldDrawAvatar=v24DrawAvatarModal;
v24DrawAvatarModal=function(){v26OldDrawAvatar();if(v26IsUser()&&!v24Modal.hidden&&v24Target?.id===v26MyId()){
 const current=avatarSrc(u23Me());const pic=$('v24AvatarIdentity')?.querySelector('.x-avatar');if(pic?.tagName==='IMG')pic.src=current;
 $('v24AvatarRelease').hidden=state.userLocalAvatar===null;$('v24AvatarRelease').dataset.id='local-user';
 }
};
const v26OldReleaseAssigned=v24ReleaseAssigned;
v24ReleaseAssigned=function(id){if(v26IsUser()&&id==='local-user'){if(state.userLocalAvatar)clearImageClaim(state.userLocalAvatar,canonicalHandle(u23Me().handle));state.userLocalAvatar=null;state.userLocalAvatarBase='';persist();render();v24DrawAvatarModal();return;}return v26OldReleaseAssigned(id)};
const v26OldSyncPerson=syncPersonAcrossDrafts;
syncPersonAcrossDrafts=function(before,after){v26OldSyncPerson(before,after);if(!v26IsUser()&&before?.id===v26MyId()&&before.avatar!==after.avatar){if(state.userLocalAvatar)clearImageClaim(state.userLocalAvatar,canonicalHandle(after.handle));state.userLocalAvatar=null;state.userLocalAvatarBase=''}};

// A single conversation is represented by two account-scoped inbox views; messages share a stable bridgeId.
function v26OtherSide(t){return(state.dmThreads||[]).find(x=>x.ownerId===t.contactId&&x.contactId===t.ownerId)||null}
function v26Relation(owner,contact){const me=v26MyId(),following=state.userFollowing||[];if(owner===me&&contact!==me)return following.includes(contact)?'mutual':'follower';if(contact===me&&owner!==me)return following.includes(owner)?'mutual':'follower';return 'mutual'}
function v26ThreadFor(owner,contact,create=true){if(!owner||!contact||owner===contact)return null;state.dmThreads??=[];
 let t=state.dmThreads.find(x=>x.ownerId===owner&&x.contactId===contact);if(!t&&create){t={id:v22Id('dm'),ownerId:owner,contactId:contact,relation:v26Relation(owner,contact),unread:0,messages:[]};state.dmThreads.push(t)}
 if(t){t.relation=v26Relation(owner,contact);t.messages??=[]}return t;
}
function v26MirrorMessage(t,m){if(!t||!m||!t.ownerId||!t.contactId)return;
 const dest=v26ThreadFor(t.contactId,t.ownerId,true);if(!dest)return;
 m.bridgeId=m.bridgeId||`${t.id}:${m.id||v22Id('msg')}`;
 const twin=dest.messages.find(x=>x.bridgeId===m.bridgeId);
 const copy={...m,id:twin?.id||v22Id('msg'),bridgeId:m.bridgeId,from:m.from==='me'?'them':'me'};
 if(twin)Object.assign(twin,copy);else{dest.messages.push(copy);if(copy.from==='them')dest.unread=Math.min(99,(dest.unread||0)+1)}
}
let v26Mirroring=false;
function v26SyncMirrors(){if(v26Mirroring)return;v26Mirroring=true;try{
 v26InitState();state.dmThreads??=[];for(const t of [...state.dmThreads]){if(!t.ownerId)t.ownerId=state.viewerId||v26MyId();t.messages??=[];for(const m of [...t.messages]){
 if(!m.bridgeId){v26MirrorMessage(t,m)}else{const inverse=v26OtherSide(t);if(!inverse||!inverse.messages?.some(x=>x.bridgeId===m.bridgeId))v26MirrorMessage(t,m)}
 }}for(const t of state.dmThreads)t.relation=v26Relation(t.ownerId,t.contactId);
 }finally{v26Mirroring=false}}
function v26RemoveMirror(thread,message){const paired=v26OtherSide(thread);if(!paired)return;paired.messages=(paired.messages||[]).filter(m=>m.bridgeId!==message.bridgeId)}
const v26DevSend=dmSend;
dmSend=function(){const thread=dmThread(),before=thread?.messages?.length||0;v26DevSend();if(thread?.messages?.length>before){const m=thread.messages.at(-1);v26MirrorMessage(thread,m);persist();render()}};
const v26UserSend=u23SendDM;
u23SendDM=function(){const t=u23DM(),before=t?.messages?.length||0;v26UserSend();if(t?.messages?.length>before){v26MirrorMessage(t,t.messages.at(-1));render();persist()}};
const v26PrevDMThread=dmThread;
dmThread=function(){v26InitState();let t=(state.dmThreads||[]).find(x=>x.id===state.dmSelected&&x.ownerId===state.viewerId);
 if(!t){t=(state.dmThreads||[]).find(x=>x.ownerId===state.viewerId)||null;if(t)state.dmSelected=t.id}return t};
const v26PrevDMList=dmList;
dmList=function(){return (state.dmThreads||[]).filter(t=>t.ownerId===state.viewerId&&(state.dmFilter==='all'||t.relation===state.dmFilter))};
const v26PrevInboxThreads=v25AllInboxThreads;
v25AllInboxThreads=function(){v26InitState();const own=u23Me().id;const real=u23VisibleThreads();const ids=new Set(real.map(x=>x.contactId));
 for(const t of real)t.relation=v26Relation(own,t.contactId);
 return [...real,...v25KnownContacts().filter(p=>!ids.has(p.id)).map(p=>({id:'v25contact:'+p.id,ownerId:own,contactId:p.id,relation:v26Relation(own,p.id),unread:0,messages:[],previewOnly:true}))];
};
const v26PrevSelectDm=v25SelectDM;
v25SelectDM=function(id){v26PrevSelectDm(id);const t=u23DM();if(t){t.relation=v26Relation(t.ownerId,t.contactId);persist()}};
const v26OldDmOwnerChange=$('dmOwner').onchange;
$('dmOwner').onchange=e=>{v26OldDmOwnerChange?.(e);let t=(state.dmThreads||[]).find(x=>x.ownerId===state.viewerId);state.dmSelected=t?.id||'';render();persist()};
// Identity-accurate developer-to-my_account random DM. The sender is the current logged-in viewer.
const V26_DM_BANK={zh:['你今天怎么没来礼堂？隔壁桌的八卦有点太精彩了。','听说霍格沃茨表白墙又有人匿名点你名了 👀','这个学期的学院杯竞争太激烈了，我先把瓜放你这里。','你那张魁地奇照片太好看了，可以转发吗？','猫头鹰没找到你，所以直接来私信了。bro 😭','刚刚你是不是在图书馆？那边发生了什么'],en:['did you see what happened in the Great Hall today 👀','heard the confession wall tagged you again lmao','that Quidditch picture was iconic, can I repost it?','owl post failed so here I am in your inbox 😭','be honest, did you see the common room drama?']};
function v26SendRandomToMyAccount(){const sender=state.viewerId,me=v26MyId();if(sender===me){toast(state.lang==='zh'?'先把开发者当前账号切换为其他人物。':'Switch the developer account to another character first.');return}
 const thread=v26ThreadFor(sender,me,true),text=v26Pick(V26_DM_BANK[state.lang]);if(!thread)return;
 let dt=new Date();const m={id:v22Id('msg'),from:'me',time:`${String(dt.getHours()).padStart(2,'0')}:${String(dt.getMinutes()).padStart(2,'0')}`,text,media:''};thread.messages.push(m);v26MirrorMessage(thread,m);state.dmSelected=thread.id;state.dmFilter='all';render();persist();toast(state.lang==='zh'?'已同步到 my_account 收件箱':'Sent to my_account inbox');}
function v26Pick(list){return list[Math.floor(Math.random()*list.length)]}
$('v26RandomToMe').onclick=v26SendRandomToMyAccount;
// Existing random DM is also scoped to selected dev viewer; no anonymous-account sender drift.
const v26PriorRandomDm=$('dmRandom').onclick;
$('dmRandom').onclick=()=>{const oldViewer=state.viewerId;v26PriorRandomDm?.();const t=dmThread();if(t){t.ownerId=t.ownerId||oldViewer;for(const m of t.messages||[])v26MirrorMessage(t,m);render();persist()}};
const v26PrevDmSeed=v22DmSeed;
v22DmSeed=function(kind){const current=state.viewerId;v26PrevDmSeed(kind);const t=(state.dmThreads||[]).find(x=>x.id===state.dmSelected);if(t){t.ownerId=current;for(const m of t.messages||[])v26MirrorMessage(t,m);render();persist()}};
// Mirror edits, recalls and deletions in both viewports.
document.addEventListener('click',e=>{
 const item=e.target.closest('[data-dm], [data-u25="dm-recall"]');if(!item)return;
 if(state.clientMode==='developer'&&state.viewMode==='dm'){
  const what=item.dataset.dm,t=dmThread();if(!t)return;
  if(what==='save-edit'&&dmEditingId&&dmEditCopy){let msg=t.messages.find(x=>x.id===dmEditingId);if(msg){Object.assign(msg,dmEditCopy);v26MirrorMessage(t,msg);dmEditingId='';dmEditCopy=null;render();persist();e.preventDefault();e.stopImmediatePropagation();return}}
  if(what==='delete-message'&&dmEditingId){let msg=t.messages.find(x=>x.id===dmEditingId);if(msg){v26RemoveMirror(t,msg);t.messages=t.messages.filter(x=>x.id!==msg.id);dmEditingId='';dmEditCopy=null;render();persist();e.preventDefault();e.stopImmediatePropagation();return}}
 }
 if(v26IsUser()&&item.dataset.u25==='dm-recall'){
  const t=u23DM(),msg=t?.messages?.find(x=>x.id===item.dataset.id);
  if(msg&&msg.from==='me'&&!msg.recalled){msg.recalled=true;msg.text=state.lang==='zh'?'你撤回了一条消息':'You recalled a message';msg.media='';v26MirrorMessage(t,msg);render();persist();e.preventDefault();e.stopImmediatePropagation();}
 }
},true);
// Update message previews automatically even when both pages are open.
if(typeof v23Channel!=='undefined'&&v23Channel){const previous=v23Channel.onmessage;v23Channel.onmessage=function(ev){previous?.(ev);if(ev.data?.kind==='shared-state'){v26SyncMirrors();v23SuppressSync=true;try{render()}finally{v23SuppressSync=false}}};}
// Developer can compose only as the logged-in viewer of their own profile.
const v26PreviousProfileHTML=pvProfileHTML;
// Developer mode is the authoring workspace: the developer may publish as any
// character selected in the profile directory. Player-mode ownership checks remain unchanged.
pvProfileHTML=function(){return v26PreviousProfileHTML()};
const v26OldPvSave=pvSaveNew;
pvSaveNew=function(){v26OldPvSave()};
// Keep publisher controls bound to the actual active account in the developer and user modes.
const v26OldUserComposer=u23Composer;
u23Composer=function(){return state.clientMode==='user'?v26OldUserComposer():''};
V23_T.zh.compose='有什么新鲜事？';V23_T.en.compose='What is happening?!';
const v26PrevRender=u23Render;
u23Render=function(){v26InitState();v26PrevRender();const brand=$('v26BrandControl'),note=$('v26Notice');if(brand){brand.textContent='《今日霍格沃茨不宜恋爱》';note.hidden=!state.u26Notice;}const meDev=personById(state.viewerId);const mainAuthor=u23OwnerFor({type:'main',post:d().post})||personByHandle(d().post.handle);
 const devCanPost=state.viewMode!=='dm'; // developer can publish as any selected character
 const userCanPost=state.userNav==='home'||state.userNav==='explore'||state.userNav==='bookmarks'||(state.userNav==='profile'&&state.userViewedId===v26MyId())||(state.userNav==='thread'&&u23Find(state.userFocus)?.ownerId===v26MyId());
 $('fakeNavPost').style.display=(state.clientMode==='developer'?devCanPost:userCanPost)?'':'none';};
// The user view never displays developer upload actions for other people.
// Update the user DM filters each time follow/unfollow alters userFollowing.
const v26BeforeUserMode=u23SetMode;
u23SetMode=function(mode){v26BeforeUserMode(mode);v26InitState();v26SyncMirrors();render();persist()};
// Keep existing corpus and append new wizarding-world daily chatter.
REACTION_BANK.zh.short.push('朋友我就看了眼私信回来已经吵到学院杯了？？','未关注之前是粉丝来信 互关后直接同人小说开篇 bro 😭','《今日霍格沃茨不宜恋爱》请问什么日子宜恋爱','狗卷开发请勿外传？？我吃瓜的手忽然停住了','我就说你们应该私下猫头鹰联系结果全贴都知道了','粉丝来信和互关的差别是我能否立即发问号 (　ﾟдﾟ)','你看这条转发背后都是复杂的公共休息室政治','两个学院的官方号在评论区互相@真的太好笑','我从不回私信 except when tea is urgent ☕');
REACTION_BANK.en.short.push('mutuals went from zero to 99 messages so fast','this feels like owl mail but with read receipts 💀','not the house cup beef spilling into DMs','your timeline is a magical workplace drama and I love it','the developer note is taking me out lmao','friendship is 90% sending random memes after class');
QUOTE_BANK.zh.daily.push('转发一下 这是一则极其重要的霍格沃茨八卦','我没有任何立场 我只是很爱看离谱展开','大家不要再问有没有人截图 我截图了（心虚）');

// V27 追加少量联网主题校园语料，不覆盖任何旧内容。
REACTION_BANK.zh.short.push(
 'bro 谁把学院杯搬上云了 😭',
 'Ravenclaw receipts finally went ONLINE 📚',
 '霍格沃茨全校联网以后第一个倒霉的是级长（不是）',
 'not me refreshing the timeline for a confession wall update',
 '斯莱特林战队运营：we have a situation 💀',
 '在礼堂吃瓜还不够，现在还得 online 吃瓜',
 'the castle is chronically online fr',
 '我真服了 owl mail could never 🦉📱',
 '我有预感今晚公共休息室要开线上辩论赛',
 '这是什么 Hogwarts group chat expanded universe',
 '这条评论的 notifs 已经比考试提醒多了',
 '今天先不做魔药 homework 先做 gossip homework',
 'wait 斯莱特林官方号怎么先点赞了 👁️👄👁️',
 '不是吧哥们 你们连转发都要比学院积分吗',
 'this is so unserious 我却看了五十遍',
 '(╯°□°）╯︵ ┻━┻ 干完活回来发现讨论楼三百层',
 '本来只想发一条动态 现在要开新闻发布会了',
 '当霍格沃茨学生学会 @ 人：peace was never an option',
 '四个学院的互关比魁地奇比赛还难绷',
 'good night to everyone except whoever started this thread');
REACTION_BANK.en.short.push('not the castle going full online mode 😭','Ravenclaw screenshots are now cloud backed','this thread is bigger than the House Cup standings','the mutuals are typing and I fear for everyone','Hogwarts internet was a mistake (affectionate)','private DMs cannot save you from common room lore','the timeline passed the vibe check and failed the exam','online owl mail is actually a menace 🦉','bro why is a prefect liking this','someone @ the Quidditch team PR person immediately');
QUOTE_BANK.zh.daily.push('线上存档一下这条，怕它明天消失 👀','大伙别急着开香槟，先截图再说','一觉醒来四个学院都在引用这条？','this timeline is officially unhinged 💀','我投给本周最离谱公共休息室事件');
QUOTE_BANK.en.daily.push('saving this for the inevitable lore recap','the whole castle saw this and chose drama','bookmarking the timeline for future historians','reposting because this belongs in the archives','this thread is canon in my group chat');
REACTION_BANK.zh.short.push('学会了：猫头鹰送来的是验证码，不是另一张入学通知书🦉','猫头鹰飞错设备，斯莱特林集体迷路了','今天终于能在同一台设备登进公共休息室');
QUOTE_BANK.zh.daily.push('管理员已回归霍格沃茨时间线，围观请先排队');
/* V29: Cloud player messages are surfaced inside the original character DM preview.
   Cloud chats are kept separate from local mock threads and never persisted into V26 drafts. */
const hwCloudView={rows:[],selected:''};
let hwCloudInlineImage=null,hwCloudInlineImageConversation='',hwCloudInlineImagePreview='';
 // Keep the image input outside the live chat DOM: refreshing the conversation
 // while the operating system's file picker is open must not discard its change event.
 const hwCloudStableImageInput=document.createElement('input');
 hwCloudStableImageInput.id='hwCloudInlineImageInput';
 hwCloudStableImageInput.type='file';
 hwCloudStableImageInput.accept='image/png,image/jpeg,image/webp,image/gif';
 hwCloudStableImageInput.style.display='none';
 document.body.appendChild(hwCloudStableImageInput);
const hwCloudInlineDrafts=new Map();
// The live inbox rerenders frequently. Keep the user's place in each conversation.
const hwCloudMessageScroll=new Map();
let hwCloudConversationListScroll=0;
let hwCloudRestoringScroll=false;
const hwCloudScrollKey=id=>'hw-dev-dm-position-v2:'+String(id);
const hwCloudSelectedKey=()=> 'hw-dev-dm-selected-v2:'+String(state.viewerId);
function hwCloudPosition(id){
 if(!id)return null;
 if(hwCloudMessageScroll.has(id))return hwCloudMessageScroll.get(id);
 try{
  const value=JSON.parse(localStorage.getItem(hwCloudScrollKey(id))||'null');
  if(value&&Number.isFinite(value.top)){
   hwCloudMessageScroll.set(id,value);return value;
  }
 }catch(e){}
 return null;
}
function hwCloudRememberPosition(id,pane){
 if(!id||!pane||hwCloudRestoringScroll)return;
 const rows=[...pane.querySelectorAll('.dm-bubble-row')];
 const topRow=rows.findIndex(el=>el.offsetTop+el.offsetHeight>pane.scrollTop);
 const row=topRow<0?null:rows[topRow];
 const value={
  top:pane.scrollTop,
  bottom:pane.scrollHeight-pane.clientHeight-pane.scrollTop<=28,
  index:topRow,
  offset:row?pane.scrollTop-row.offsetTop:0
 };
 hwCloudMessageScroll.set(id,value);
 try{localStorage.setItem(hwCloudScrollKey(id),JSON.stringify(value))}catch(e){}
}
function hwCloudSaveScroll(){
 if(state.viewMode!=='dm'||state.clientMode==='user'||hwCloudRestoringScroll)return;
 const pane=$('feedContent')?.querySelector('.dm-thread .dm-messages');
 const shownId=pane?.closest('.dm-thread')?.dataset.cloudConversationId;
 if(shownId)hwCloudRememberPosition(shownId,pane);
 const list=$('feedContent')?.querySelector('.dm-app .dm-scroll');
 if(list){
  hwCloudConversationListScroll=list.scrollTop;
  try{localStorage.setItem('hw-dev-dm-list-scroll-v2',String(list.scrollTop))}catch(e){}
 }
}
try{hwCloudConversationListScroll=Number(localStorage.getItem('hw-dev-dm-list-scroll-v2'))||0}catch(e){}
document.addEventListener('scroll',event=>{
 if(state.viewMode!=='dm'||state.clientMode==='user'||hwCloudRestoringScroll||document.hidden)return;
 if(event.target?.matches?.('.dm-thread .dm-messages,.dm-app .dm-scroll'))hwCloudSaveScroll();
},true);
// Save before the browser hides/unloads the tab, without relying on a cloud poll.
document.addEventListener('visibilitychange',()=>{if(document.hidden)hwCloudSaveScroll()});
window.addEventListener('pagehide',hwCloudSaveScroll);
const hwCloudInlineFocus=new Map();
const hwCloudInlineCursor=new Map();
const hwCloudReadKey=id=>'hw-dev-dm-read:'+String(id);
let hwCloudMarkAllPending=false;
function hwCloudMarkRead(id){const c=hwCloudView.rows.find(x=>x.id===id);if(!c)return;const latest=(c.messages||[]).filter(m=>m.sender_kind==='user').at(-1);if(latest?.created_at){try{localStorage.setItem(hwCloudReadKey(id),new Date(Math.max(Date.now(),new Date(latest.created_at).getTime())).toISOString())}catch(e){}}c.unreadCount=0;}
function hwCloudMarkAllRead(){const own=hwCloudView.rows.filter(x=>String(x.character_id)===String(state.viewerId));if(!own.length){hwCloudMarkAllPending=true;return;}hwCloudMarkAllPending=false;for(const c of own){const latest=(c.messages||[]).filter(m=>m.sender_kind==='user').at(-1);if(latest?.created_at){try{localStorage.setItem(hwCloudReadKey(c.id),new Date(Math.max(Date.now(),new Date(latest.created_at).getTime())).toISOString())}catch(e){}}c.unreadCount=0;}hwCloudDrawUnread();}
function hwCloudUnreadTotal(){return hwCloudView.rows.filter(c=>String(c.character_id)===String(state.viewerId)).reduce((n,c)=>n+(Number(c.unreadCount)||0),0)}
function hwCloudDrawUnread(){const links=$('xNavLinks')?.querySelectorAll('.x-nav-link');const link=links?.[3];if(!link)return;let badge=link.querySelector('.hw-dm-unread-badge');const n=hwCloudUnreadTotal();if(n&&!badge){badge=document.createElement('span');badge.className='hw-dm-unread-badge';badge.style.cssText='display:inline-flex;align-items:center;justify-content:center;min-width:17px;height:17px;padding:0 4px;margin-left:6px;border-radius:99px;background:#e0245e;color:#fff;font-size:10px;font-weight:800;line-height:17px';link.append(badge)}if(badge){badge.textContent=n>99?'99+':String(n);badge.hidden=!n;badge.style.display=n?'inline-flex':'none';}if(n)link.setAttribute('aria-label','私信，'+n+'条未读');else link.setAttribute('aria-label','私信');}
function hwCloudClearInlineImage(){hwCloudInlineImage=null;hwCloudInlineImageConversation='';if(hwCloudInlineImagePreview){URL.revokeObjectURL(hwCloudInlineImagePreview);hwCloudInlineImagePreview='';}}
function hwCloudInlinePreviewFor(id){
 if(!hwCloudInlineImage||hwCloudInlineImageConversation!==id)return '';
 return '<div class="hw-cloud-inline-preview" style="display:flex;gap:8px;align-items:center;padding:7px 12px;border-top:1px solid var(--stroke,#ddd)"><img src="'+esc(hwCloudInlineImagePreview)+'" alt="待发送图片" style="max-height:74px;max-width:100px;object-fit:contain;border-radius:8px"><small>已选择图片 · '+esc(hwCloudInlineImage.name||'图片')+'</small><button type="button" data-cloud-chat="clear-image" title="取消图片">✕</button></div>';
}
window.hwCloudDmViewer=()=>state.viewerId;
window.hwCloudDMUpdate=(rows)=>{
 hwCloudView.rows=Array.isArray(rows)?rows:[];
 if(hwCloudMarkAllPending)hwCloudMarkAllRead();
 if(hwCloudView.selected&&!hwCloudView.rows.some(c=>c.id===hwCloudView.selected)){hwCloudView.selected='';hwCloudClearInlineImage();}
 hwCloudDrawUnread();
 if(state.viewMode==='dm'){
  const input=$('hwCloudInlineInput');
  // Do not replace a textarea while the developer is actively typing.
  if(input&&document.activeElement===input){hwCloudMarkRead(hwCloudView.selected);hwCloudDrawUnread();return;}
  // Cloud polls should update the existing inbox in place, not tear down its
  // photos and image elements. Full layout renders are reserved for navigation.
  if($('feedContent')?.querySelector('.dm-app .dm-thread')){hwCloudDraw();hwCloudDrawUnread();}
  else renderPreviewOnly();
 }
};
function hwCloudDraw(){
 if(state.viewMode!=='dm'||state.clientMode==='user')return;
 const app=$('feedContent')?.querySelector('.dm-app'),list=app?.querySelector('.dm-scroll');
 if(!list)return;
 const chats=hwCloudView.rows.filter(c=>String(c.character_id)===String(state.viewerId));
 if(!chats.length){hwCloudView.selected='';hwCloudClearInlineImage();if(window.hwCloudIsAdmin?.()){list.innerHTML='<div class="dm-empty">当前人物暂无真实玩家私信。这里不会混入本地模拟聊天。</div>';const right=app.querySelector('.dm-thread');if(right)right.innerHTML='<div class="dm-empty">请切换人物查看对应的真实玩家会话。</div>';}return;}
 // Live inbox is authoritative if present. Do not mix old local mock chats.
 if(!chats.some(c=>c.id===hwCloudView.selected)){
  let remembered='';try{remembered=localStorage.getItem(hwCloudSelectedKey())||''}catch(e){}
  hwCloudView.selected=chats.find(c=>c.id===remembered)?.id||chats[0].id;
  hwCloudClearInlineImage();
 }
 try{localStorage.setItem(hwCloudSelectedKey(),hwCloudView.selected)}catch(e){}
 const savedListScroll=list.scrollTop||hwCloudConversationListScroll;
 const listHtml='<div class="hw-cloud-chat-title">☁ 玩家来信 · '+chats.length+(hwCloudUnreadTotal()?' · '+hwCloudUnreadTotal()+' 条未读':'')+'</div>'+chats.map(c=>{
  const last=c.messages?.at(-1);
  return `<button type="button" class="dm-conversation hw-cloud-chat ${hwCloudView.selected===c.id?'active':''}" data-cloud-chat="open" data-id="${esc(c.id)}"><span class="dm-conv-avatar" aria-hidden="true">${c.avatar_url?`<img class="x-avatar sm" src="${esc(c.avatar_url)}" alt="">`:`<span class="x-avatar sm" style="background:#d5e3e9;color:#526674;display:grid;place-items:center">${esc((c.playerName||'玩家').slice(0,1))}</span>`}</span><span class="dm-conv-lines"><span class="dm-conv-top"><b>${esc(c.playerName||'玩家')}</b><small>${esc(last?.time||'')}</small></span><span class="dm-conv-snippet">${esc(last?.body||'图片消息')}</span></span>${c.unreadCount?`<span class="hw-dm-conversation-unread" style="align-self:center;min-width:18px;height:18px;padding:0 5px;border-radius:99px;background:#e0245e;color:#fff;font-size:11px;font-weight:800;display:inline-flex;align-items:center;justify-content:center">${c.unreadCount>99?'99+':c.unreadCount}</span>`:''}</button>`;
 }).join('');
 const currentList=list.querySelector(':scope > .hw-cloud-chat-list');
 // Compare stable source values, not browser-normalized HTML, to avoid needless
 // avatar reloads and flicker while polling an unchanged inbox.
 const listSignature=JSON.stringify(chats.map(c=>[c.id,c.playerName,c.avatar_url,c.messages?.at(-1)?.body,c.messages?.at(-1)?.time,c.unreadCount,hwCloudView.selected]));
 if(!currentList||list.dataset.cloudListSignature!==listSignature){
  if(currentList&&list.children.length===1)currentList.innerHTML=listHtml;
  else{const container=document.createElement('section');container.className='hw-cloud-chat-list';container.innerHTML=listHtml;list.replaceChildren(container);}
  list.dataset.cloudListSignature=listSignature;
  list.scrollTop=savedListScroll;
 }
 if(hwCloudView.selected){
  const c=chats.find(row=>row.id===hwCloudView.selected);
  if(!c){hwCloudView.selected='';return}
  const right=app.querySelector('.dm-thread');if(!right)return;
  // A stable message signature makes unchanged cloud polls genuinely no-op.
  // Do not recreate images, textarea or the scroll container every few seconds.
  const messageSignature=JSON.stringify([c.id,c.playerName,c.characterName,(c.messages||[]).map(m=>[m.id,m.sender_kind,m.body,m.recalled,m.image_resolved,m.time])]);
  const previousPane=right.querySelector('.dm-messages');
  if(previousPane&&right.dataset.cloudConversationId===c.id&&right.dataset.cloudMessageSignature===messageSignature){
   hwCloudMarkRead(c.id);hwCloudDrawUnread();
   return;
  }
  if(previousPane&&right.dataset.cloudConversationId===c.id&&!hwCloudRestoringScroll){
   hwCloudRememberPosition(c.id,previousPane);
  }
  const savedMessagePos=hwCloudPosition(c.id);
  const oldInput=right.querySelector('#hwCloudInlineInput');
  const keepFocus=!!oldInput&&document.activeElement===oldInput || !!hwCloudInlineFocus.get(c.id);
  const cursor=hwCloudInlineCursor.get(c.id)||{};
  const keepStart=oldInput&&document.activeElement===oldInput?oldInput.selectionStart:cursor.start??null;
  const keepEnd=oldInput&&document.activeElement===oldInput?oldInput.selectionEnd:cursor.end??null;
  if(oldInput)hwCloudInlineDrafts.set(c.id,oldInput.value);
  if(state.viewMode==='dm'&&hwCloudView.selected===c.id){hwCloudMarkRead(c.id);hwCloudDrawUnread();}
  right.dataset.cloudConversationId=c.id;
  right.dataset.cloudMessageSignature=messageSignature;
  right.innerHTML=`<div class="dm-thread-top"><div class="who"><strong class="dm-chat-name">${esc(c.playerName||'玩家')}</strong><small>玩家私信 · 发给 ${esc(c.characterName||'当前人物')}</small></div><button type="button" class="hw-cloud-clear-btn" data-cloud-chat="delete" title="点击一次永久删除当前整段真实聊天">🗑 删除会话</button></div><div class="dm-messages"><div class="dm-day">云端真实消息</div>${(c.messages||[]).map(m=>`<div class="dm-bubble-row ${m.sender_kind==='character'?'me':'them'}"><div class="dm-bubble" style="cursor:default">${esc(m.recalled?'消息已撤回':m.body||'')||'[图片]'}${m.image_resolved?`<img class="hw-cloud-message-photo" style="display:block;max-width:100%;max-height:220px;border-radius:12px;margin-top:6px;cursor:zoom-in" src="${esc(m.image_resolved)}" alt="私信图片，点击查看大图" role="button" tabindex="0" aria-label="查看私信图片大图">`:''}</div><span class="dm-msg-time">${esc(m.time||'')}</span></div>`).join('')||'<div class="dm-empty">还没有消息</div>'}</div>${hwCloudInlinePreviewFor(c.id)}<div class="dm-composer"><textarea id="hwCloudInlineInput" rows="2" placeholder="以 ${esc(c.characterName||'当前人物')} 的身份回复…">${esc(hwCloudInlineDrafts.get(c.id)||(()=>{try{return sessionStorage.getItem('hw-dev-dm-draft:'+c.id)||''}catch(e){return ''}})())}</textarea><label for="hwCloudInlineImageInput" title="添加图片" aria-label="添加图片" style="cursor:pointer;font-size:22px;padding:7px">🖼️</label><button type="button" data-cloud-chat="send" title="发送回复">${icon('share','',20)}</button></div>`;
  requestAnimationFrame(()=>{
   const pane=right.querySelector('.dm-messages');
   if(pane){
    hwCloudRestoringScroll=true;
    const restore=()=>{
     if(!pane.isConnected||right.dataset.cloudConversationId!==c.id)return;
     const row=savedMessagePos?.index>=0?pane.querySelectorAll('.dm-bubble-row')[savedMessagePos.index]:null;
     const target=!savedMessagePos||savedMessagePos.bottom?pane.scrollHeight:
      row?row.offsetTop+(savedMessagePos.offset||0):savedMessagePos.top;
     pane.scrollTop=Math.max(0,Math.min(target,pane.scrollHeight-pane.clientHeight));
    };
    restore();
    // Images can change message heights after first paint. Reapply the same anchor
    // once they load, rather than snapping back to the newest message.
    for(const img of pane.querySelectorAll('img:not([complete])')){
     img.addEventListener('load',restore,{once:true});
     img.addEventListener('error',restore,{once:true});
    }
    requestAnimationFrame(()=>{restore();hwCloudRestoringScroll=false});
   }
   const input=right.querySelector('#hwCloudInlineInput');if(input&&keepFocus){input.focus({preventScroll:true});try{if(keepStart!=null)input.setSelectionRange(keepStart,keepEnd??keepStart)}catch(e){}}});
 }
}
const hwOldRenderDM=renderPreviewOnly;
renderPreviewOnly=function(){
 hwCloudSaveScroll(); // Original rendering can replace the entire chat layout.
 hwOldRenderDM();hwCloudDraw();hwCloudDrawUnread();
};
// Keep private chat images at their original resolution when opened.
// Only previews are enlarged; this does not modify or resend message media.
const hwCloudDmImageLayer=document.createElement('div');
hwCloudDmImageLayer.className='hw-cloud-dm-image-view';
hwCloudDmImageLayer.hidden=true;
hwCloudDmImageLayer.setAttribute('role','dialog');
hwCloudDmImageLayer.setAttribute('aria-modal','true');
hwCloudDmImageLayer.setAttribute('aria-label','私信图片大图');
hwCloudDmImageLayer.innerHTML='<button type="button" class="hw-cloud-dm-image-close" aria-label="关闭大图">✕ 关闭</button><img alt="私信图片原图">';
document.head.insertAdjacentHTML('beforeend','<style>.hw-cloud-dm-image-view[hidden]{display:none!important}.hw-cloud-dm-image-view{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.94);padding:58px 14px 20px}.hw-cloud-dm-image-view img{display:block;max-width:100%;max-height:calc(100dvh - 90px);width:auto;height:auto;object-fit:contain}.hw-cloud-dm-image-close{position:absolute;right:16px;top:12px;padding:9px 15px;background:#222;border:1px solid #777;border-radius:999px;color:white;font-size:14px;font-weight:700}</style>');
document.body.appendChild(hwCloudDmImageLayer);
const hwCloudDmEnlarged=hwCloudDmImageLayer.querySelector('img');
let hwCloudDmImageReturnFocus=null,hwCloudDmImageOverflow='';
function hwCloudDmImageClose(){
 if(hwCloudDmImageLayer.hidden)return;
 hwCloudDmImageLayer.hidden=true;
 hwCloudDmEnlarged.removeAttribute('src');
 document.body.style.overflow=hwCloudDmImageOverflow;
 if(hwCloudDmImageReturnFocus?.isConnected)hwCloudDmImageReturnFocus.focus({preventScroll:true});
}
function hwCloudDmImageOpen(img){
 if(!img?.src)return;
 hwCloudDmImageReturnFocus=img;
 hwCloudDmImageOverflow=document.body.style.overflow;
 hwCloudDmEnlarged.src=img.currentSrc||img.src;
 hwCloudDmImageLayer.hidden=false;
 document.body.style.overflow='hidden';
 hwCloudDmImageLayer.querySelector('button').focus({preventScroll:true});
}
hwCloudDmImageLayer.querySelector('button').addEventListener('click',hwCloudDmImageClose);
hwCloudDmImageLayer.addEventListener('click',e=>{if(e.target===hwCloudDmImageLayer)hwCloudDmImageClose()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!hwCloudDmImageLayer.hidden){e.preventDefault();hwCloudDmImageClose()}});
$('feedContent').addEventListener('click',e=>{
 const img=e.target.closest('.dm-messages .hw-cloud-message-photo');
 if(!img||state.viewMode!=='dm'||state.clientMode==='user')return;
 e.preventDefault();e.stopImmediatePropagation();hwCloudDmImageOpen(img);
},true);
$('feedContent').addEventListener('keydown',e=>{
 const img=e.target.closest('.dm-messages .hw-cloud-message-photo');
 if(!img||state.viewMode!=='dm'||state.clientMode==='user'||!['Enter',' '].includes(e.key))return;
 e.preventDefault();e.stopImmediatePropagation();hwCloudDmImageOpen(img);
},true);

$('feedContent').addEventListener('click',async e=>{
 if(state.viewMode!=='dm'||state.clientMode==='user')return;
 const cloud=e.target.closest('[data-cloud-chat]');
 if(cloud){e.preventDefault();e.stopImmediatePropagation();
  if(cloud.dataset.cloudChat==='open'){hwCloudSaveScroll();if(hwCloudView.selected!==cloud.dataset.id)hwCloudClearInlineImage();hwCloudView.selected=cloud.dataset.id;try{localStorage.setItem(hwCloudSelectedKey(),hwCloudView.selected)}catch(e){}hwCloudMarkRead(hwCloudView.selected);hwCloudDrawUnread();renderPreviewOnly()}
  if(cloud.dataset.cloudChat==='delete'){
   const current=hwCloudView.rows.find(c=>c.id===hwCloudView.selected);
   if(!current){toast('请先选择要删除的真实会话');return;}
   cloud.disabled=true;
   try{
    await window.hwCloudDMDeleteConversation(current.id);
    hwCloudView.selected='';
    toast('✅ 已删除当前整段私信，其他聊天未受影响');
   }catch(err){toast('删除会话失败：'+(err?.message||err));}
   finally{cloud.disabled=false;}
   return;
  }
  if(cloud.dataset.cloudChat==='clear-image'){hwCloudClearInlineImage();$('feedContent').querySelector('.hw-cloud-inline-preview')?.remove();return;}
  if(cloud.dataset.cloudChat==='send'){
   const content=$('hwCloudInlineInput')?.value?.trim()||'';
   const file=hwCloudInlineImageConversation===hwCloudView.selected?hwCloudInlineImage:null;
   if(!content&&!file){toast('请输入文字或选择图片');return;}
   cloud.disabled=true;
   try{if(!window.hwCloudDMSend)throw Error('云端暂未连接');await window.hwCloudDMSend(hwCloudView.selected,content,file);hwCloudInlineDrafts.delete(hwCloudView.selected);hwCloudInlineFocus.set(hwCloudView.selected,false);hwCloudInlineCursor.delete(hwCloudView.selected);try{sessionStorage.removeItem('hw-dev-dm-draft:'+hwCloudView.selected)}catch(e){}hwCloudClearInlineImage();const input=$('hwCloudInlineInput');if(input)input.value='';}
   catch(err){toast('发送失败：'+(err.message||err))}
   finally{cloud.disabled=false}
  }
  return;
 }
 if(e.target.closest('[data-dm="select"]')){hwCloudView.selected='';hwCloudClearInlineImage();}
},true);
document.addEventListener('focusin',e=>{
 if(e.target?.id==='hwCloudInlineInput'&&state.clientMode!=='user')hwCloudInlineFocus.set(hwCloudView.selected,true);
},true);
document.addEventListener('focusout',e=>{
 if(e.target?.id==='hwCloudInlineInput')hwCloudInlineFocus.set(hwCloudView.selected,false);
},true);
document.addEventListener('input',e=>{
 const input=e.target;if(input?.id!=='hwCloudInlineInput'||state.clientMode==='user')return;
 const id=hwCloudView.selected;if(!id)return;
 const value=input.value;hwCloudInlineDrafts.set(id,value);hwCloudInlineFocus.set(id,true);
 hwCloudInlineCursor.set(id,{start:input.selectionStart,end:input.selectionEnd});
 try{sessionStorage.setItem('hw-dev-dm-draft:'+id,value)}catch(err){}
},true);
document.addEventListener('keyup',e=>{
 const input=e.target;if(input?.id!=='hwCloudInlineInput'||state.clientMode==='user')return;
 hwCloudInlineCursor.set(hwCloudView.selected,{start:input.selectionStart,end:input.selectionEnd});
},true);
hwCloudStableImageInput.addEventListener('change',e=>{
 if(state.viewMode!=='dm'||state.clientMode==='user')return;
 const file=e.target.files?.[0];e.target.value='';if(!file)return;
 if(!hwCloudView.selected){toast('请先选择私信会话');return;}
 if(!['image/jpeg','image/png','image/webp','image/gif'].includes(file.type)){toast('请选择 PNG、JPG、WEBP 或 GIF 图片');return;}
 if(file.size>10*1024*1024){toast('图片不可超过 10 MB');return;}
 hwCloudClearInlineImage();
 hwCloudInlineImage=file;hwCloudInlineImageConversation=hwCloudView.selected;hwCloudInlineImagePreview=URL.createObjectURL(file);
 // Replace any old preview, never insert duplicates during a live inbox refresh.
 $('feedContent').querySelector('.hw-cloud-inline-preview')?.remove();
 const composer=$('feedContent').querySelector('.dm-thread .dm-composer');
 composer?.insertAdjacentHTML('beforebegin',hwCloudInlinePreviewFor(hwCloudView.selected));
},true);

// Once cloud characters load, incorporate their existing stable random identities.
// Lightweight read-only access for the cloud reply identity selector.
window.hwFixedRandomPoolList=()=>hwFixedRandomPool().map(p=>({...p}));
window.hwFixedRandomPoolImport=rows=>{
 if(!Array.isArray(rows)||!rows.length)return;
 const pool=hwFixedRandomPool();
 const old=new Set(pool.map(p=>String(p.handle||'').toLowerCase()));
 const formal=new Set((state.people||[]).map(p=>String(p.handle||'').toLowerCase()));
 let added=0;
 for(const row of rows){
  if(!/^legacy_commenter_/i.test(String(row?.id||'')))continue;
  const key=String(row.handle||'').toLowerCase();
  if(!key||(state.randomCommenterExcluded||[]).includes(key)||old.has(key)||formal.has(key))continue;
  pool.push({id:row.id,name:row.name||row.handle,handle:row.handle,avatar:row.avatar_url||'',verified:row.verified===true||!!(row.badge_type&&row.badge_type!=='none')});
  old.add(key);added++;
 }
 if(added){persist();if(document.getElementById('temporaryPeopleList'))renderPeopleList();}
};
window.hwLegacySnapshot=()=>JSON.parse(JSON.stringify(state));
window.hwDevMarkCharactersHardDeleted=(ids)=>{
 const done=new Set((ids||[]).map(String));
 if(!done.size)return;
 state.pendingHardDeleteCharacterIds=(state.pendingHardDeleteCharacterIds||[]).filter(id=>!done.has(String(id)));
 persist();
};

/* V27.3: the developer's own quote reposts are real profile timeline entries. */
const v273EarlierProfilePosts=pvNormalizedPosts;
function v273OwnQuoteReposts(){
 const owner=pvBaseOwner();if(!owner)return [];
 const ownerHandle=String(owner.handle||'').toLowerCase();
 const alias=typeof canonicalHandle==='function'?canonicalHandle(ownerHandle):ownerHandle;
 const main=hwActualDraft().post;
 return (hwActualDraft().quotes||[]).filter(q=>{
  const handle=String(q.handle||'').toLowerCase();
  return handle===ownerHandle||(typeof canonicalHandle==='function'&&canonicalHandle(handle)===alias)||String(q.name||'')===String(owner.name||'');
 }).map((q,i)=>({id:'v273-ownquote-'+q.id,created:Number(q.created)||Date.now()-3600000-(i*60000),
   text:q.text||'',time:q.time||'',media:q.media||'',
   replies:q.replies||'0',reposts:q.reposts||'0',likes:q.likes||'0',views:q.views||'0',bookmarks:q.bookmarks||'0',
   authorName:q.name||owner.name,authorHandle:q.handle||owner.handle,authorAvatar:q.avatar||avatarSrc(owner),
   authorVerified:typeof q.verified==='boolean'?q.verified:!!owner.verified,badgeType:q.badgeType||owner.badgeType,
   socialNote:state.lang==='zh'?'引用转发了':'Quoted this post',noteIcon:'repeat',isGeneratedQuote:true,
   quote:{authorName:main.name,authorHandle:main.handle,authorVerified:main.verified,badgeType:main.badgeType,
          text:main.text||'',media:main.media||'',time:main.time||''}
 }));
}
pvNormalizedPosts=function(){
 const list=v273EarlierProfilePosts();const ids=new Set(list.map(x=>x.id));
 list.push(...v273OwnQuoteReposts().filter(x=>!ids.has(x.id)));
 return list.sort((a,b)=>((b.pinned?1:0)-(a.pinned?1:0))||((b.created||0)-(a.created||0)));
};
// V27.3: additive meme/comment pack, keeping the complete earlier corpus.
REACTION_BANK.zh.short.push('截图终于截到那条离谱转发了😭','不是吧我一张图吃到了整条引用链','朋友你这张截图已经可以当霍格沃茨校史了');
REACTION_BANK.en.short.push('the quote repost receipts are finally visible','this screenshot contains an entire common room scandal');
QUOTE_BANK.zh.daily.push('引用留证，别让这条消失在时间线里👀','我只是路过转发，这下所有人都来围观了');
QUOTE_BANK.en.daily.push('keeping the entire quoted thread for the archives','reposting this with context because the lore matters');

REACTION_BANK.zh.short.push('今天的魔法邮件终于没有套娃了🦉','点击链接直接进公共休息室，合理多了');
REACTION_BANK.en.short.push('the owl finally delivered the right link','no more magical login maze please');
QUOTE_BANK.zh.daily.push('转发留档：猫头鹰今天终于找对门了');

/* V35: all posts use the original Adrian post editor and comment generator. */
function hwPostOptions(){
 const list=[];
 for(const [owner,posts] of Object.entries(state.profilePosts?.[state.lang]||{})){
  const person=personById(owner);if(!person||!Array.isArray(posts))continue;
  for(const post of posts){if(!post?.id)continue;list.push({value:owner+'::'+post.id,label:(person.name||post.name||'人物')+' · '+String(post.text||'[图片]').replace(/\s+/g,' ').slice(0,48)})}
 }
 for(const [owner,rows] of Object.entries(state.profileReposts?.[state.lang]||{})){const person=personById(owner);if(!person||!Array.isArray(rows))continue;for(const post of rows){if(!post?.id)continue;list.push({value:'repost::'+owner+'::'+post.id,label:(person.name||'人物')+' · 转发 · '+String(post.text||'[图片]').replace(/\s+/g,' ').slice(0,48)})}}
 return list;
}
function hwFillPostSelector(){const sel=$('hwV35PostSelect');if(!sel)return;
 const val=state.hwSelectedPost?.lang===state.lang?(state.hwSelectedPost.kind==='repost'?'repost::':'')+state.hwSelectedPost.owner+'::'+state.hwSelectedPost.id:'main';
 const opts=hwPostOptions();sel.innerHTML=opts.map(o=>`<option value="${esc(o.value)}">${esc(o.label)}</option>`).join('');
 sel.value=opts.some(x=>x.value===val)?val:'main';
}
function hwChoosePost(key){
 if(key&&!(key.kind==='repost'?state.profileReposts:state.profilePosts)?.[key.lang]?.[key.owner]?.some(p=>String(p.id)===String(key.id)))key=null;
 state.hwSelectedPost=key||null;editing=null;replyParentId='';replyAvatar='';replyMedia='';focusedReplyId='';
 inlineReplyEditId='';editingQuoteId='';state.viewMode='thread';
 syncFields();tab('post');hwFillPostSelector();persist();
 if(innerWidth<870)$('controls').scrollIntoView({behavior:'smooth',block:'start'});
}
$('hwV35PostSelect').onchange=e=>{const val=e.target.value;if(val==='main'){hwChoosePost(null);return;}const parts=val.split('::');if(parts.length===3&&parts[0]==='repost')hwChoosePost({lang:state.lang,kind:'repost',owner:parts[1],id:parts[2]});else if(parts.length===2)hwChoosePost({lang:state.lang,kind:'post',owner:parts[0],id:parts[1]});};
const hwPrevRender=render;
render=function(){hwPrevRender();hwFillPostSelector();};
/* V38: one universal editor for every authored post (including future posts).
   Routing is by collection + owner id + post id, never by name. */
function hw38Lookup(key){
 if(!key)return hwActualDraft().post;
 if(key.lang!==state.lang)return null;
 const bank=key.kind==='repost'?state.profileReposts:state.profilePosts;
 return bank?.[key.lang]?.[key.owner]?.find(p=>String(p.id)===String(key.id))||null;
}
function hw38Open(key,action='edit'){
 if(key&&!hw38Lookup(key)){toast('找不到这条帖子，请刷新后再试');return}
 hwChoosePost(key);
 if(key&&!hwEditorTarget()){toast('选中帖子失败，请刷新后重试');return}
 if(action==='comment-one'||action==='comment-five'){
  const n=action==='comment-five'?5:1,previous=d().replies.length;
  appendRandomComments(n);
  const added=d().replies.length-previous;
  if(added){const current=Number(String(d().post.replies||'0').replace(/,/g,''));if(Number.isFinite(current)&&current<d().replies.length)d().post.replies=String(d().replies.length);}
  syncFields();persist();toast('已为当前选中的帖子新增 '+added+' 条随机评论');
 }else if(action==='metrics'){
  Object.assign(d().post,randomMetricPack('post'));syncFields();persist();toast('已随机当前帖子的互动数据');
 }else if(action==='time'){
  d().post.time=randomRelativeTime();syncFields();persist();toast('已随机当前帖子的发布时间');
 }
 state.viewMode='thread';render();hwFillPostSelector();
 // Make it immediately obvious which post the native comment editor is editing.
 const note=document.getElementById('hwV35Choose');if(note){note.style.borderColor='#1d9bf0';}
}
const hw38BaseTimelineItem=pvTimelineItem;
pvTimelineItem=function(post,opts={}){
 const html=hw38BaseTimelineItem(post,opts);
 if(opts.reply||state.profileTab==='likes')return html;
 const id=String(post.id||''),owner=String(state.profileSelected||'');
 let key=null;
 if(post.isMain||id==='original-main')key=null;
 else if((state.profilePosts?.[state.lang]?.[owner]||[]).some(p=>String(p.id)===id))key={lang:state.lang,kind:'post',owner,id};
 else if((state.profileReposts?.[state.lang]?.[owner]||[]).some(p=>String(p.id)===id))key={lang:state.lang,kind:'repost',owner,id};
 else return html; // External liked posts and strangers' posts stay untouched.
 const holder=document.createElement('div');holder.innerHTML=html;
 const article=holder.querySelector('.pv-timeline-post');if(!article)return html;
 const controls=article.querySelector('.pv-post-edittools')||article.querySelector('.pv-post-body');if(!controls)return html;
 // Original per-profile inline edit buttons are redundant and lead to wrong editors.
 controls.querySelectorAll('[data-pv="edit-post"],[data-pv="hw-edit-thread"]').forEach(b=>b.remove());
 const attrs=key?`data-owner="${esc(owner)}" data-id="${esc(id)}" data-kind="${esc(key.kind)}"`:'data-kind="main"';
 controls.insertAdjacentHTML('afterbegin',`<div class="hw-v38-tools" style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;max-width:100%;margin:7px 0 10px">
 <button type="button" class="pv-subtle-button" data-hw38="edit" ${attrs}>✎ 本帖完整编辑</button>
 <button type="button" class="pv-subtle-button" data-hw38="comment-one" ${attrs}>🎲 评论 +1</button>
 <button type="button" class="pv-subtle-button" data-hw38="comment-five" ${attrs}>🎲 评论 +5</button>
 <button type="button" class="pv-subtle-button" data-hw38="metrics" ${attrs}>🎲 随机互动</button>
 <button type="button" class="pv-subtle-button" data-hw38="time" ${attrs}>🎲 随机时间</button></div>`);
 return holder.innerHTML;
};
$('feedContent').addEventListener('click',e=>{
 if(state.viewMode!=='profile')return;
 const btn=e.target.closest('[data-hw38]');if(!btn)return;
 e.preventDefault();e.stopImmediatePropagation();
 const key=btn.dataset.kind==='main'?null:{lang:state.lang,kind:btn.dataset.kind,owner:btn.dataset.owner,id:btn.dataset.id};
 hw38Open(key,btn.dataset.hw38);
},true);
// Editing a post from its original inline tools always switches to the same native editor.
$('feedContent').addEventListener('click',e=>{
 if(state.viewMode!=='profile')return;
 const btn=e.target.closest('[data-pv="edit-post"],[data-pv="hw-edit-thread"]');if(!btn)return;
 const id=btn.dataset.id,owner=state.profileSelected;
 const key={lang:state.lang,kind:'post',owner,id};if(!hw38Lookup(key))return;
 e.preventDefault();e.stopImmediatePropagation();hw38Open(key);
},true);
window.hw38EditorInspection=()=>({selected:state.hwSelectedPost||null,post:hwEditorTarget()?.text||hwActualDraft().post.text,replies:d().replies.length,allPosts:hwPostOptions().length});

const hwPrevPersist=persist;
persist=function(){hwPrevPersist();};
// The former Adrian starter thread is retired forever. Keep the author's other posts.
function hwRetireInitialTemplateForever(){
 for(const lg of ['zh','en']){
  const draft=state.drafts?.[lg];if(!draft?.post)continue;
  const post=draft.post;
  post.hwFeedDeleted=true;
  post.text='';post.media='';post.audio_url='';
  post.replies='0';post.likes='0';post.reposts='0';post.views='0';post.bookmarks='0';
  draft.replies=[];draft.quotes=[];
 }
 if(!state.hwSelectedPost)state.viewMode='thread';
}
// Recover only a recognizably intact V39.9 Adrian template accidentally relabeled
// by switching the main editor's author. Never reset text, counts, comments or media.
function hwRepairSwappedAdrianTemplate(){
 for(const lang of ['zh','en']){
  const main=state.drafts?.[lang]?.post;
  const original=lang==='zh'?'要拿到大结果了朋友们。':'Big news coming, friends.';
  if(!main||String(main.text||'').trim()!==original)continue;
  const handle=canonicalHandle(main.handle);
  if(handle==='pucey7'||handle==='adrianpucey')continue;
  const owner=personByHandle('pucey7')||personByHandle('adrianpucey');
  main.name=lang==='zh'?'阿德里安·普赛':'Adrian Pucey';
  main.handle='pucey7';
  main.avatar=owner?.avatar||'';
  main.verified=!!owner?.verified;
  main.badgeType=owner?.badgeType||'blue';
 }
}
(async function init(){try{database=await connectDB()}catch{}let prev=database?await loadDB():null;if(!prev){try{prev=JSON.parse(localStorage.getItem('x-post-template-editor-v2')||'null')}catch{}}if(prev?.drafts?.zh?.post&&prev?.drafts?.en?.post){state={lang:prev.lang==='en'?'en':'zh',theme:prev.theme==='dark'?'dark':'light',hideBrand:!!prev.hideBrand,avatarPreset:safeAvatarPreset(prev.avatarPreset),people:Array.isArray(prev.people)?prev.people.map(safePerson).filter(Boolean):[],avatarLibrary:safeAssetList(prev.avatarLibrary,HW_LIBRARY_IMAGE_LIMIT),avatarClaims:prev.avatarClaims&&typeof prev.avatarClaims==='object'&&!Array.isArray(prev.avatarClaims)?{...prev.avatarClaims}:{},mediaLibrary:safeAssetList(prev.mediaLibrary,HW_LIBRARY_IMAGE_LIMIT),commentLibrary:safeTextList(prev.commentLibrary),mediaChance:[0,.15,.30,.50,.75].includes(Number(prev.mediaChance))?Number(prev.mediaChance):.30,repeatChance:Number.isFinite(Number(prev.repeatChance))?Math.max(0,Math.min(.30,Number(prev.repeatChance))):.20,viewerId:String(prev.viewerId||'sample_my_account'),samplePeopleLoaded:!!prev.samplePeopleLoaded,officialVerifiedV12:!!prev.officialVerifiedV12,drafts:prev.drafts,viewMode:prev.viewMode,profileSelected:prev.profileSelected,profilePages:prev.profilePages||{},profilePosts:prev.profilePosts||{zh:{},en:{}},profileLikes:prev.profileLikes||{zh:{},en:{}},profileReposts:prev.profileReposts||{zh:{},en:{}},userComments:prev.userComments||{zh:{},en:{}},userBookmarks:prev.userBookmarks||{zh:[],en:[]},userReplyLikes:prev.userReplyLikes||{zh:[],en:[]},userAccountId:prev.userAccountId||'sample_my_account',userLocalAvatar:prev.userLocalAvatar??null,userLocalAvatarBase:prev.userLocalAvatarBase||'',userFollowing:Array.isArray(prev.userFollowing)?prev.userFollowing:[],u26Notice:!!prev.u26Notice,u23DmOwnerMigrated:!!prev.u23DmOwnerMigrated,pendingHardDeleteCharacterIds:Array.isArray(prev.pendingHardDeleteCharacterIds)?prev.pendingHardDeleteCharacterIds:[],deletedPeopleHandles:Array.isArray(prev.deletedPeopleHandles)?prev.deletedPeopleHandles:[],hwV40WeasleyRetirementDone:!!prev.hwV40WeasleyRetirementDone,clientMode:prev.clientMode||'developer',userNav:prev.userNav||'home',userViewedId:prev.userViewedId||'',userFocus:prev.userFocus||'',userProfileTab:prev.userProfileTab||'posts',profileTab:prev.profileTab,dmThreads:Array.isArray(prev.dmThreads)?prev.dmThreads:[],dmSelected:prev.dmSelected||"",dmFilter:prev.dmFilter||"all",dmSeeded:!!prev.dmSeeded}}hwRetireInitialTemplateForever();for(const lg of ['zh','en'])inferReplyParents(state.drafts[lg].replies,state.drafts[lg].post.handle);if(!state.samplePeopleLoaded)mergeSamplePeople();hwV40ApplyRetiredCast();upgradeLegacySampleNames();upgradeOfficialNames();ensureOfficialVerified();if(!personByHandle('my_account')){const p=samplePeople()[0];state.people.unshift(p)}reconcileAvatarClaims();if(document.documentElement.dataset.u23ViewerOnly==='true'){state.clientMode='user';state.viewMode='thread';state.userNav=state.userNav||'home';}if(innerWidth<=870)$('workspace').classList.add('editor-closed');v26InitState();v26SyncMirrors();// Restore authoring data, but never restore a stale post-detail as the
 // developer landing page. Leave player view and all saved drafts untouched.
 if(document.documentElement.dataset.u23ViewerOnly!=='true')state.clientMode='developer';
 if(state.clientMode==='developer'){
  hwDevFeedPage='home';
  hwDevFeedFocus='';
  hwDevFeedExpanded='';
  state.viewMode='thread';
 }
 syncFields();renderAssetLibraries();render();persist()})();

/* V39.9 safe patch: developer home follows the player timeline, without changing DM routing. */
// Developer entry always opens the newest mixed timeline (local and cloud).
// The old post-detail editing preview remains accessible through Edit Post.
let hwDevFeedPage='home', hwDevFeedFocus='', hwDevFeedExpanded='', hwDevLastDeletedPost=null;
let hwDevFeedShown=24;const hwDevFeedStep=24;
const hwDevPrevRender=render;
window.addEventListener('hw-dev-cloud-refreshed',()=>{if(state.clientMode!=='developer')return;if(['home','player-profile'].includes(hwDevFeedPage))render();else if(!hwDevFeedPage||hwDevFeedPage==='local-profile')hwDevMusicRefreshGallery();});
function hwDevFeedEdit(ref){
  if(!ref||ref.type==='main'){
   hwDevFeedPage='home';hwDevFeedFocus='';render();return;
  }
  hwDevFeedPage='';
  {
    const parts=String(ref.key).split(':');
    if(parts.length===3)hwChoosePost({lang:state.lang,kind:ref.type==='repost'?'repost':'post',owner:parts[1],id:parts[2]});
  }
  render();
}
function hwDevFeedTarget(ref){
  if(!ref||ref.type==='main')return null;
  const parts=String(ref.key).split(':');
  return parts.length===3?{lang:state.lang,kind:ref.type==='repost'?'repost':'post',owner:parts[1],id:parts[2]}:null;
}

/* V41: developer's local timestamp tools honor the historical post/reply chain. */
function hwDevWorldMillis(){const d=new Date();d.setFullYear(d.getFullYear()-33);return d.getTime();}
function hwDevCloudKey(ref,row){
 const lg=state.lang;
 let root=ref.type==='main'?'v26:'+lg+':main':'v26:'+lg+':'+(ref.type==='repost'?'repost':'profile')+':'+ref.ownerId+':'+ref.post.id;
 if(!row)return [root];
 if(ref.type==='main')return ['v26:'+lg+':reply:'+row.id];
 const part=root+':reply:'+row.id;
 const other='v26:'+lg+':profile-comment:'+ref.ownerId+':'+ref.post.id+':'+row.id;
 return [part,other];
}
function hwDevLocalCloudTime(ref,row){
 if(!ref)return NaN;
 for(const key of hwDevCloudKey(ref,row)){
  const iso=window.hwCloudStoryForLegacy?.(key);
  if(iso&&Number.isFinite(Date.parse(iso)))return Date.parse(iso);
 }
 return NaN;
}
function hwDevLocalTime(ref,row=null,stack=new Set()){
 const object=row||ref?.post;if(!object)return hwDevWorldMillis()-86400000;
 if(stack.has(object))return hwDevWorldMillis()-86400000;
 const own=Date.parse(object.hwStoryAt||'');
 if(Number.isFinite(own))return own;
 const cloud=hwDevLocalCloudTime(ref,row);
 if(Number.isFinite(cloud))return cloud;
 if(!row){
  const real=Number(ref.post.created)||Number(ref.created)||Date.now()-3600000;
  const d=new Date(real);d.setFullYear(d.getFullYear()-33);return Math.min(hwDevWorldMillis()-1000,d.getTime());
 }
 const all=u23Comments(ref),root=ref.post;
 const parent=row.parentId?all.find(x=>String(x.id)===String(row.parentId)):root;
 stack.add(object);
 const base=parent===root?hwDevLocalTime(ref,null,stack):hwDevLocalTime(ref,parent,stack);
 stack.delete(object);
 const idx=Math.max(0,all.indexOf(row));
 return Math.min(hwDevWorldMillis()-1000,base+(idx+1)*11*60000);
}
function hwDevLocalLabel(ms){const d=new Date(ms);return d.getFullYear()+'年'+(d.getMonth()+1)+'月'+d.getDate()+'日 '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}
function hwDevStoryBounds(ref,row=null){
 const start=Date.parse('1993-11-01T08:00:00Z'),current=hwDevWorldMillis();
 let lower=start,upper=current;
 const comments=u23Comments(ref);
 if(row){
  const parent=row.parentId?comments.find(x=>String(x.id)===String(row.parentId)):null;
  lower=Math.max(lower,hwDevLocalTime(ref,parent||null)+1000);
  for(const child of comments)if(String(child.parentId||'')===String(row.id))upper=Math.min(upper,hwDevLocalTime(ref,child)-1000);
 }else for(const child of comments)if(!child.parentId)upper=Math.min(upper,hwDevLocalTime(ref,child)-1000);
 return {lower,upper};
}
function hwDevRandomStoryTime(ref,row=null){
 const {lower,upper}=hwDevStoryBounds(ref,row);
 if(upper<lower)return null;
 return new Date(lower+(upper-lower)*(row?Math.pow(Math.random(),2.2):Math.random())).toISOString();
}
function hwDevManualStoryTime(ref,row=null){
 const {lower,upper}=hwDevStoryBounds(ref,row);
 if(upper<lower){toast('现有父级与下级时间冲突，请先修正相关内容');return null}
 const old=hwDevLocalLabel(hwDevLocalTime(ref,row));
 const input=prompt('设置历史发布时间（例如 1993-11-12 19:30）\n不能早于父帖或晚于已有回复。',old.replace(/[年月]/g,'-').replace('日',''));
 if(input===null)return null;
 const match=/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(input.trim());
 if(!match){toast('请输入1993-11-12 19:30格式的日期时间');return null}
 const [,y,m,d,h,mi,s]=match.map((v,i)=>i?Number(v):v);
 const value=new Date(y,m-1,d,h,mi,s||0);
 if(!Number.isFinite(value.getTime())||value.getFullYear()!==y||value.getMonth()!==m-1||value.getDate()!==d||value.getHours()!==h||value.getMinutes()!==mi){
  toast('日期或时间无效');return null;
 }
 if(value.getTime()<lower||value.getTime()>upper){toast('时间超出合法范围，不能早于父评论或晚于已有下级回复');return null}
 return value.toISOString();
}
const hwDevOriginalHumanPost=u23HumanPost;
u23HumanPost=function(ref){const post=hwDevOriginalHumanPost(ref);
 if(ref.type==='external')return post;
 return {...post,time:hwDevLocalLabel(hwDevLocalTime(ref))};};
const hwDevOriginalRefs=u23Refs;
u23Refs=function(){return hwDevOriginalRefs().sort((a,b)=>hwDevLocalTime(b)-hwDevLocalTime(a));};

function hwDevFeedRandom(ref,action){
  if(!ref)return;
  const key=hwDevFeedTarget(ref);
  if(key&&!hw38Lookup(key)){toast('找不到这条帖子，请刷新后再试');return;}
  const previousSelected=state.hwSelectedPost,previousView=state.viewMode;
  const reveal=action==='comment-one'||action==='comment-five';
  try{
    // Operate on the chosen post's own data, never mutate the selected
    // editor target or permanently substitute another author for Adrian.
    state.hwSelectedPost=key;
    if(reveal){
      const before=d().replies.length;
      appendRandomComments(action==='comment-five'?5:1);
      if(d().replies.length>before){
        const count=numFromDisplay(d().post.replies)||0;
        if(count<d().replies.length)d().post.replies=String(d().replies.length);
      }
    }else if(action==='metrics')Object.assign(d().post,randomMetricPack('post'));
    else if(action==='time'||action==='manual-time'){
      const stamp=action==='manual-time'?hwDevManualStoryTime(ref):hwDevRandomStoryTime(ref);
      if(!stamp){if(action==='time')toast('此帖子已有更早的下级评论，暂无可用时间；请先调整相关评论');return;}
      d().post.hwStoryAt=stamp;
      d().post.time=hwDevLocalLabel(Date.parse(stamp));
    }
  }finally{
    state.hwSelectedPost=previousSelected;
    state.viewMode=previousView;
  }
  if(reveal)hwDevFeedExpanded=ref.key;
  syncFields();persist();
  if(reveal){
    const panel=Array.from($('feedContent').querySelectorAll('[data-hw-dev-comments-for]'))
      .find(el=>el.dataset.hwDevCommentsFor===ref.key);
    if(panel)panel.scrollIntoView({block:'nearest',behavior:'smooth'});
  }else toast(action==='time'?'当前帖子的发布时间已随机更新':'当前帖子的互动数字已更新');
}
function hwDevFeedTools(ref){
  return '<button type="button" data-hw-dev-feed="time" data-key="'+esc(ref.key)+'">🎲 随机时间</button>'
    +'<button type="button" data-hw-dev-feed="manual-time" data-key="'+esc(ref.key)+'">✎ 指定时间</button>'
    +'<button type="button" data-hw-dev-feed="metrics" data-key="'+esc(ref.key)+'">🎲 随机互动数字</button>'
    +'<button type="button" data-hw-dev-feed="comment-one" data-key="'+esc(ref.key)+'">＋1 随机评论</button>'
    +'<button type="button" data-hw-dev-feed="comment-five" data-key="'+esc(ref.key)+'">＋5 随机评论</button>';
}
function hwDevFeedDeleteButton(ref){
  return '<button type="button" data-hw-dev-feed="delete" data-key="'+esc(ref.key)+'" title="直接删除这条帖子" aria-label="删除这条帖子" style="margin-left:auto;color:#bd2735">'+icon('trash','',17)+'</button>';
}
function hwDevFeedUndoNotice(){
  return hwDevLastDeletedPost
    ?'<div role="status" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid var(--border,#ddd)">帖子已删除 <button type="button" data-hw-dev-feed="undo-delete">↶ 撤销删除</button></div>'
    :'';
}
function hwDevFeedDelete(ref){
  if(!ref)return;
  if(ref.type==='main'){
    const post=hwActualDraft().post;
    if(post.hwFeedDeleted)return;
    hwDevLastDeletedPost={kind:'main',lang:state.lang,post};
    // Main post is the old editor's required template. Hide it from public feeds.
    post.hwFeedDeleted=true;
  }else{
    const key=hwDevFeedTarget(ref);
    if(!key)return;
    const bank=key.kind==='repost'?state.profileReposts:state.profilePosts;
    const posts=bank?.[key.lang]?.[key.owner];
    const index=posts?.findIndex(p=>String(p.id)===String(key.id))??-1;
    if(index<0){toast('找不到这条帖子，请刷新后再试');return;}
    const post=posts.splice(index,1)[0];
    const comments=state.userComments?.[key.lang]?.[ref.key];
    if(state.userComments?.[key.lang])delete state.userComments[key.lang][ref.key];
    hwDevLastDeletedPost={kind:key.kind,lang:key.lang,owner:key.owner,id:key.id,index,post,comments,refKey:ref.key};
    const selected=state.hwSelectedPost;
    if(selected&&selected.lang===key.lang&&selected.kind===key.kind
       &&selected.owner===key.owner&&String(selected.id)===String(key.id))state.hwSelectedPost=null;
  }
  if(hwDevFeedPage==='post'&&hwDevFeedFocus===ref.key){
    hwDevFeedPage='home';hwDevFeedFocus='';
  }
  if(hwDevFeedExpanded===ref.key)hwDevFeedExpanded='';
  render();persist();toast('帖子已删除，可在首页撤销');
}
function hwDevFeedUndoDelete(){
  const record=hwDevLastDeletedPost;
  if(!record)return;
  if(record.kind==='main')record.post.hwFeedDeleted=false;
  else{
    const bank=record.kind==='repost'?state.profileReposts:state.profilePosts;
    bank[record.lang]??={};
    const posts=bank[record.lang][record.owner]??=[];
    if(!posts.some(p=>String(p.id)===String(record.id)))
      posts.splice(Math.min(record.index,posts.length),0,record.post);
    if(record.comments!==undefined){
      state.userComments??={};
      state.userComments[record.lang]??={};
      state.userComments[record.lang][record.refKey]=record.comments;
    }
  }
  hwDevLastDeletedPost=null;
  render();persist();toast('已撤销删除');
}
function hwDevFeedCommentPanel(ref,full=false){
  const comments=u23Comments(ref);
  const displayed=full?comments:comments.slice(-12);
  const count=comments.length;
  return '<section data-hw-dev-comments-for="'+esc(ref.key)+'" style="padding:12px 16px;border-bottom:1px solid var(--border,#ddd)">'
    +(hwDevLastDeletedComment?.key===ref.key?'<div role="status" style="display:flex;gap:10px;align-items:center;padding:9px 0">评论已删除 <button type="button" data-hw-dev-feed="undo-comment" data-key="'+esc(ref.key)+'" style="color:#1d9bf0">↶ 撤销评论删除</button></div>':'')
    +'<div style="font-weight:600;padding-bottom:8px">'+(full?'全部评论':'最近评论')+'（'+count+'）</div>'
    +(displayed.map(r=>'<div class="u23-comment-indent">'+u23CommentCard(r,ref)+'</div>').join('')||'<div class="u23-empty">暂无评论</div>')
    +(!full&&count>displayed.length?'<button type="button" data-hw-dev-feed="open" data-key="'+esc(ref.key)+'">查看全部评论</button>':'')
    +'</section>';
}
// In the developer timeline the main entry must always be the original main post,
// even if the editing workbench currently targets a different person's post.
const hwDevOldRefs=u23Refs;
u23Refs=function(){
  const refs=hwDevOldRefs().filter(ref=>ref.type!=='main');
  const index=refs.findIndex(ref=>ref.type==='main');
  const actualMain=hwActualDraft().post;
  if(index>=0){
    if(actualMain.hwFeedDeleted)refs.splice(index,1);
    else{
      refs[index].post=actualMain;
      refs[index].ownerId=(u23PersonByHandle(actualMain.handle)||{}).id||'';
    }
  }
  return refs;
};
const hwDevOldSourceMain=pvSourceMain;
pvSourceMain=function(){
  return !hwActualDraft().post.hwFeedDeleted&&hwDevOldSourceMain();
};
// Show comments generated in the editor even if another post is selected.
const hwDevOldComments=u23Comments;
u23Comments=function(ref){
  if(!ref)return [];
  if(ref.type==='main')return hwActualDraft().replies;
  const comments=hwDevOldComments(ref);
  const extra=Array.isArray(ref.post?.hwThread?.replies)?ref.post.hwThread.replies:[];
  const ids=new Set(comments.map(r=>String(r.id)));
  return extra.length?[...comments,...extra.filter(r=>!ids.has(String(r.id)))]:comments;
};

// V39.9 developer comment workstation: inline text/count editing and per-comment avatar picker.
let hwDevCommentEditTarget=null;
function hwDevGetComment(ref,id){
  if(!ref)return null;
  return u23Comments(ref).find(row=>String(row.id)===String(id))||null;
}
// Include comments attached to player posts when synchronizing a generated commenter's avatar.
allAccountOccurrences=function(handle){
  const who=canonicalHandle(handle),out=[],seen=new Set();
  const add=row=>{
    if(!row||typeof row!=='object'||seen.has(row))return;
    if(canonicalHandle(row.handle)===who){seen.add(row);out.push(row);}
  };
  for(const lang of ['zh','en']){
    const draft=state.drafts?.[lang];
    if(draft)for(const row of [draft.post,...(draft.replies||[]),...(draft.quotes||[])])add(row);
    for(const collection of [state.profilePosts,state.profileReposts]){
      const owners=collection?.[lang]||{};
      for(const posts of Object.values(owners))if(Array.isArray(posts))for(const post of posts){
        add(post);
        for(const row of [...(post.hwThread?.replies||[]),...(post.hwThread?.quotes||[])])add(row);
      }
    }
    const commentGroups=state.userComments?.[lang]||{};
    for(const rows of Object.values(commentGroups))if(Array.isArray(rows))for(const row of rows)add(row);
  }
  for(const person of state.people||[])add(person);
  return out;
};
function hwDevOpenCommentAvatar(ref,id){
  const row=hwDevGetComment(ref,id);
  if(!row||!row.handle){toast('找不到这条评论');return;}
  avatarEditingHandle=canonicalHandle(row.handle);
  $('randomAvatarModal').hidden=false;
  renderRandomAvatarPicker();
  $('randomAvatarClose').focus({preventScroll:true});
}
// Compact developer-only actions next to each comment's displayed timestamp.
document.head.insertAdjacentHTML('beforeend','<style>'
  +'.hw-dev-comment-stamp{display:inline-flex;align-items:center;gap:5px;max-width:100%;white-space:nowrap;vertical-align:middle}'
  +'.hw-dev-comment-stamp>.hw-dev-comment-time{font-size:13px;color:var(--muted);white-space:nowrap}'
  +'.hw-dev-comment-head-actions{display:inline-flex;align-items:center;gap:3px;flex:0 0 auto}'
  +'.hw-dev-comment-head-actions button{display:inline-flex;justify-content:center;align-items:center;width:26px;height:26px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--muted);cursor:pointer;font-size:14px}'
  +'.hw-dev-comment-head-actions button:hover{background:var(--hover);color:var(--accent)}'
  +'.hw-dev-comment-head-actions .hw-dev-comment-delete{color:#bb3040}'
  +'.hw-dev-comment-head-actions .hw-dev-comment-delete:hover{color:#bb3040;background:rgba(187,48,64,.1)}'
  +'</style>');
const hwDevBaseCommentCard=u23CommentCard;
u23CommentCard=function(r,ref){
  let html=hwDevBaseCommentCard({...r,time:hwDevLocalLabel(hwDevLocalTime(ref,r))},ref);
  if(state.clientMode!=='developer'||!hwDevFeedPage)return html;
  const key=ref.key,id=String(r.id);
  const avatar=u23UserCard(u23PersonByHandle(r.handle)||r,true);
  const avatarButton='<button type="button" data-hw-dev-comment="avatar" data-key="'+esc(key)+'" data-id="'+esc(id)+'" title="点击更换这位网友的头像" aria-label="更换头像" style="display:block;flex:0 0 41px;width:41px;height:41px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;overflow:hidden">'+avatar+'</button>';
  html=html.replace(avatar,avatarButton);
  const isEditing=hwDevCommentEditTarget?.key===key&&hwDevCommentEditTarget?.id===id;
  const originalText='<p>'+inlineMentions(r.text||'')+'</p>';
  const textMarkup=isEditing
    ?'<div class="hw-dev-comment-editor" style="margin:5px 0 8px"><textarea data-hw-dev-comment-textarea data-key="'+esc(key)+'" data-id="'+esc(id)+'" rows="3" style="display:block;width:100%;box-sizing:border-box;padding:9px;border:1px solid var(--accent,#1d9bf0);border-radius:9px;background:var(--surface);color:var(--ink);font:inherit;resize:vertical">'+esc(r.text||'')+'</textarea><div style="display:flex;justify-content:flex-end;gap:8px;margin-top:7px"><button type="button" data-hw-dev-comment="cancel-text" data-key="'+esc(key)+'" data-id="'+esc(id)+'">取消</button><button type="button" data-hw-dev-comment="save-text" data-key="'+esc(key)+'" data-id="'+esc(id)+'" style="background:#1d9bf0;color:#fff;border-radius:999px;padding:6px 13px">保存</button></div></div>'
    :'<button type="button" class="hw-dev-comment-text" data-hw-dev-comment="edit-text" data-key="'+esc(key)+'" data-id="'+esc(id)+'" title="点击直接编辑评论文字" style="display:block;width:100%;padding:1px 0;margin:5px 0 7px;border:0;background:transparent;color:inherit;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.5;font:inherit;font-size:14px;cursor:text">'+inlineMentions(r.text||'　')+' <span aria-hidden="true" style="font-size:11px;opacity:.45">✎</span></button>';
  html=html.replace(originalText,textMarkup);
  // Keep both actions inline with the comment's timestamp, rather than in the admin toolbar.
  const headHolder=document.createElement('div');
  headHolder.innerHTML=html;
  const commentHead=headHolder.querySelector('.u23-comment .u23-name-row');
  if(commentHead){
    const timeLabel=Array.from(commentHead.children).find(el=>el.tagName==='SPAN'&&el.textContent.includes('·')&&!el.classList.contains('verified'));
    const group=document.createElement('span');
    group.className='hw-dev-comment-stamp';
    group.innerHTML='<span class="hw-dev-comment-head-actions">'
      +'<button type="button" data-hw-dev-comment="random-time" data-key="'+esc(key)+'" data-id="'+esc(id)+'" title="随机这条评论的时间" aria-label="随机评论时间">🕒</button>'
      +'<button type="button" data-hw-dev-comment="edit-time" data-key="'+esc(key)+'" data-id="'+esc(id)+'" title="设置这条评论的历史时间" aria-label="指定评论时间">✎</button>'
      +'<button type="button" class="hw-dev-comment-delete" data-hw-dev-comment="delete-reply" data-key="'+esc(key)+'" data-id="'+esc(id)+'" title="删除这条评论" aria-label="删除评论">'+icon('trash','',15)+'</button>'
      +'</span>';
    if(timeLabel){
      timeLabel.classList.add('hw-dev-comment-time');
      timeLabel.replaceWith(group);
      group.prepend(timeLabel);
    }else commentHead.appendChild(group);
    html=headHolder.innerHTML;
  }
  const fields=[['replies','回复'],['likes','点赞'],['reposts','转发'],['views','浏览'],['bookmarks','收藏']];
  const controls='<div class="hw-dev-comment-admin" style="display:flex;align-items:center;flex-wrap:wrap;gap:7px;padding:7px 12px 10px 65px;border-bottom:1px solid var(--stroke,#e5e7eb)">'
    +'<button type="button" data-hw-dev-comment="random-metrics" data-key="'+esc(key)+'" data-id="'+esc(id)+'" style="border:1px solid var(--stroke,#ddd);border-radius:999px;padding:5px 9px;background:var(--surface);color:var(--ink);font-size:11px">🎲 随机数字</button>'
    +'<button type="button" data-hw-dev-comment="media" data-key="'+esc(key)+'" data-id="'+esc(id)+'" style="border:1px solid var(--stroke,#ddd);border-radius:999px;padding:5px 9px;background:var(--surface);color:var(--ink);font-size:11px">🖼 '+(validImg(r.media)?'更换配图':'添加配图')+'</button>'
    +(validImg(r.media)?'<button type="button" data-hw-dev-comment="clear-media" data-key="'+esc(key)+'" data-id="'+esc(id)+'" style="border:1px solid var(--stroke,#ddd);border-radius:999px;padding:5px 9px;background:var(--surface);color:var(--ink);font-size:11px">移除配图</button>':'')
    +fields.map(([field,label])=>'<label style="display:flex;align-items:center;gap:3px;font-size:11px;color:var(--muted)">'+label+'<input type="text" inputmode="text" data-hw-dev-comment-metric="'+field+'" data-key="'+esc(key)+'" data-id="'+esc(id)+'" value="'+esc(r[field]??'0')+'" aria-label="'+label+'" style="width:48px;min-width:0;padding:4px 5px;border:1px solid var(--stroke,#ddd);border-radius:6px;background:var(--surface);color:var(--ink);font-size:11px"></label>').join('')
    +'</div>';
  if(validImg(r.media)){
    const holder=document.createElement('div');
    holder.innerHTML=html;
    const img=holder.querySelector('.u23-comment img.u23-media');
    if(img){
      const clickable=document.createElement('button');
      clickable.type='button';
      clickable.dataset.hwDevComment='media';
      clickable.dataset.key=key;
      clickable.dataset.id=id;
      clickable.title='点击更换这条评论的配图';
      clickable.setAttribute('aria-label','更换评论配图');
      clickable.style.cssText='display:block;width:100%;padding:0;border:0;background:transparent;text-align:left;cursor:pointer';
      img.replaceWith(clickable);
      clickable.appendChild(img);
      html=holder.innerHTML;
    }
  }
  return html+controls;
};
// Uploads change only one comment's picture, not its post.
let hwDevCommentMediaTarget=null,hwDevLastDeletedComment=null;
const hwDevCommentMediaFile=document.createElement('input');
hwDevCommentMediaFile.type='file';
hwDevCommentMediaFile.accept='image/*';
hwDevCommentMediaFile.hidden=true;
document.body.appendChild(hwDevCommentMediaFile);
hwDevCommentMediaFile.addEventListener('change',async()=>{
  const file=hwDevCommentMediaFile.files?.[0];
  hwDevCommentMediaFile.value='';
  const target=hwDevCommentMediaTarget;hwDevCommentMediaTarget=null;
  if(!file||!target)return;
  const row=hwDevGetComment(u23Find(target.key),target.id);
  if(!row){toast('评论不存在，无法添加图片');return;}
  try{
    const src=await imageFile(file,1200);
    row.media=src;
    persist();render();toast('评论配图已更新');
  }catch(err){toast(err?.message||'图片处理失败');}
});
function hwDevCommentSources(ref){
  if(ref.type==='main')return [hwActualDraft().replies];
  const lists=[];
  const posts=ref.post?.hwThread?.replies;
  const user=state.userComments?.[state.lang]?.[ref.key];
  if(Array.isArray(posts))lists.push(posts);
  if(Array.isArray(user)&&user!==posts)lists.push(user);
  return lists;
}
function hwDevCommentDelete(ref,id){
  if(!ref)return;
  const lists=hwDevCommentSources(ref);
  const all=lists.flat(),ids=new Set([String(id)]);
  if(!all.some(r=>String(r.id)===String(id)))return;
  let changed=true;
  while(changed){
    changed=false;
    for(const row of all)if(!ids.has(String(row.id))&&ids.has(String(row.parentId))){
      ids.add(String(row.id));changed=true;
    }
  }
  const removed=[];
  for(const list of lists){
    const rows=[];
    for(let i=0;i<list.length;i++)if(ids.has(String(list[i].id)))rows.push({index:i,row:list[i]});
    if(rows.length){
      for(let i=rows.length-1;i>=0;i--)list.splice(rows[i].index,1);
      removed.push({list,rows});
    }
  }
  if(!removed.length)return;
  hwDevLastDeletedComment={key:ref.key,removed,count:ids.size};
  if(hwDevCommentEditTarget?.key===ref.key&&ids.has(String(hwDevCommentEditTarget.id)))hwDevCommentEditTarget=null;
  render();persist();toast('评论已删除，可撤销');
}
function hwDevCommentUndoDelete(){
  const prior=hwDevLastDeletedComment;
  if(!prior)return;
  for(const entry of prior.removed){
    for(const item of entry.rows){
      if(!entry.list.some(r=>String(r.id)===String(item.row.id)))
        entry.list.splice(Math.min(item.index,entry.list.length),0,item.row);
    }
  }
  hwDevLastDeletedComment=null;
  render();persist();toast('评论已恢复');
}
function hwDevCommentControl(action,key,id,button){
  const ref=u23Find(key),row=hwDevGetComment(ref,id);
  if(!ref||!row)return;
  if(action==='avatar'){hwDevOpenCommentAvatar(ref,id);return;}
  if(action==='random-time'){
    const stamp=hwDevRandomStoryTime(ref,row);
    if(!stamp){toast('评论与父级或下级的时间范围冲突，无法随机；请先调整相关时间');return;}
    row.hwStoryAt=stamp;row.time=hwDevLocalLabel(Date.parse(stamp));
    persist();render();toast('评论时间已在合法范围内更新');return;
  }
  if(action==='edit-time'){
    const stamp=hwDevManualStoryTime(ref,row);
    if(!stamp)return;
    row.hwStoryAt=stamp;row.time=hwDevLocalLabel(Date.parse(stamp));
    persist();render();toast('历史评论时间已设置');return;
  }
  if(action==='delete-reply'){hwDevCommentDelete(ref,id);return;}
  if(action==='media'){hwDevCommentMediaTarget={key,id};hwDevCommentMediaFile.click();return;}
  if(action==='clear-media'){row.media='';render();persist();toast('已移除这条评论的配图');return;}
  if(action==='edit-text'){
    hwDevCommentEditTarget={key,id};
    render();
    $('feedContent').querySelector('[data-hw-dev-comment-textarea]')?.focus();
    return;
  }
  if(action==='cancel-text'){hwDevCommentEditTarget=null;render();return;}
  if(action==='save-text'){
    const area=$('feedContent').querySelector('[data-hw-dev-comment-textarea]');
    const value=String(area?.value??row.text??'').trim();
    if(!value&&!row.media){toast('评论内容不能为空');return;}
    row.text=value;hwDevCommentEditTarget=null;persist();render();toast('评论内容已保存');return;
  }
  if(action==='random-metrics'){
    Object.assign(row,randomMetricPack('reply'));
    persist();render();toast('这条评论的互动数字已随机更新');
  }
}

// A compact set of actions in every developer post header, visible even above large photos.
document.head.insertAdjacentHTML('beforeend', '<style>'
  +'.hw-dev-card-quick{display:flex;align-items:center;gap:3px;margin-left:auto;flex:0 0 auto}'
  +'.hw-dev-card-quick button{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:30px;padding:3px;border:0;border-radius:50%;background:transparent;color:var(--muted);cursor:pointer;font-size:17px}'
  +'.hw-dev-card-quick button:hover{background:var(--hover);color:var(--accent)}'
  +'.hw-dev-card-quick button.hw-dev-card-trash{color:#bf2b3b}'
  +'</style>');
function hwDevFeedCard(ref){
  const holder=document.createElement('div');
  holder.innerHTML=u23PostCard(ref);
  const article=holder.querySelector('.u23-card');
  const heading=article?.querySelector('.u23-name-row');
  if(heading){
    const buttons=document.createElement('div');
    buttons.className='hw-dev-card-quick';
    buttons.innerHTML='<button type="button" data-hw-dev-feed="time" data-key="'+esc(ref.key)+'" aria-label="随机发布时间" title="随机发布时间">🕒</button>'
      +'<button type="button" data-hw-dev-feed="manual-time" data-key="'+esc(ref.key)+'" aria-label="指定历史发布时间" title="指定历史发布时间">📅</button>'
      +'<button type="button" data-hw-dev-feed="edit" data-key="'+esc(ref.key)+'" aria-label="编辑帖子" title="编辑帖子">✎</button>'
      +'<button type="button" class="hw-dev-card-trash" data-hw-dev-feed="delete" data-key="'+esc(ref.key)+'" aria-label="删除帖子" title="直接删除帖子">'+icon('trash','',17)+'</button>';
    heading.appendChild(buttons);
  }
  return article?.outerHTML||u23PostCard(ref);
}

// Cloud posts are displayed as ordinary timeline cards alongside the existing local cards.
let hwDevPlayerProfileId='',hwDevCloudReturn='home',hwDevCloudProfileTab='posts',hwDevCloudEditingReply='';
const hwDevCloudData=()=>window.hwDevCloudFeed?.list()||[];

const hwDevCloudReplyDrafts=new Map();
const hwDevCloudReplyImages=new Map();
const hwDevCloudReplySamples=['我真的笑出声了😭','等一下，这是什么展开💀','不是吧，你们连这个都知道？','有意思，继续说。👀','霍格沃茨今天也很热闹。','这条我先记下了。','不是，你认真的吗？','我觉得事情没那么简单。','我刚从魔药课出来就看见这个？？','这层比原帖还精彩','先别急，我还在等另一位当事人','谁来给我补一下前情提要','猫头鹰都没你们传消息快','有证据吗，还是又是礼堂传闻','你们说话能不能不要只说一半','先蹲一个后续，我不走了','梅林啊，这是什么展开','不是所有沉默都代表默认吧','这个评论我先收藏一下','我室友看完直接不说话了','讲真，这件事还有另一种解释','等等，楼上说的是真的吗','我觉得先听听本人怎么说','你这句话我得好好消化一下','这条回复有点东西','啊？这也能扯到学院杯','别拉踩学院了先说正事','热评里居然有熟人','谁懂，在公共休息室刷到这条','一整个震惊住了','你们都没睡吗','我先声明只是路过吃瓜','课可以明天上，后续不能明天看','这样公开说真的没关系吗','笑死，我想看楼主怎么回','魁地奇训练都没这层激烈','这一层建议单独开帖','我甚至能想象教授看到的表情','先别嗑，问问当事人愿不愿意','有点心疼当事人，希望别传谣',"你们怎么在这里吵成这样","先让我确认一下，我是不是错过了第一集","这句话至少有三种解读","好想知道楼主现在是什么表情","我同寝室的人已经开始复盘了","我不赞成这种说法，但我想听原因","这里有人在认真讨论吗","请不要把没证实的传言当事实","大家现在都这么会写评论了吗","这剧情怎么越聊越离谱","我已经分不清谁在开玩笑了","要不先问问当事人","没想到这条能引发学院讨论","草，差点在图书馆笑出声","等一下，这句信息量很大","没想到还能从这个角度解释","比起吵架我更关心后续","有点好笑但也有点道理","啊啊啊我现在才看到","我朋友看到这条沉默了三秒","这层的逻辑我居然听懂了","所以最后到底是谁赢了","这个细节我反复看了三遍","能不能把上一条补充完整","我正在礼堂吃饭，差点呛到","会不会其实就是一个误会","我觉得有必要澄清一下","楼主出来说两句啊","听起来像是魔法史考试题","不是，每次到关键地方就没了"];
function hwDevCloudReplyComposer(post){
 const people=window.hwDevCloudFeed?.characters()||[],saved=hwDevCloudReplyDrafts.get(post.id)||{},rows=window.hwDevCloudFeed?.replies(post.id)||[];
 const chosen=saved.characterId||people[0]?.id||'',target=rows.find(x=>x.id===saved.parentId);
 const opt=p=>'<option value="'+esc(p.id)+'" '+(p.id===chosen?'selected':'')+'>'+esc(p.name)+' (@'+esc(p.handle||'')+')</option>';
 const formal=people.filter(p=>!p.hwRandom),random=people.filter(p=>p.hwRandom);
 const opts=(formal.length?'<optgroup label="正式人物库">'+formal.map(opt).join('')+'</optgroup>':'')+(random.length?'<optgroup label="固定随机人物">'+random.map(opt).join('')+'</optgroup>':'');
 const targets='<option value="">回复主帖</option>'+rows.map(r=>'<option value="'+esc(r.id)+'" '+(r.id===saved.parentId?'selected':'')+'>@'+esc(r.authorHandle||r.authorName)+'：'+esc((r.body||'[图片]').slice(0,38))+'</option>').join('');
 return '<section data-cloud-composer="'+esc(post.id)+'" style="padding:14px 16px;border-top:1px solid var(--border,#ddd)">'
  +'<h3 style="margin:0 0 9px;font-size:16px">💬 以人物身份发表评论</h3>'
  +'<label style="display:block;margin-bottom:8px">评论人物<select data-cloud-reply-field="character" style="display:block;width:100%;padding:10px;border:1px solid #bdc6cb;border-radius:9px;background:var(--surface);color:var(--ink)">'+opts+'</select></label>'
  +'<label style="display:block;margin-bottom:8px">回复谁<select data-cloud-reply-field="parent" style="display:block;width:100%;padding:10px;border:1px solid #bdc6cb;border-radius:9px;background:var(--surface);color:var(--ink)">'+targets+'</select></label>'
  +(target?'<small>正在回复 @'+esc(target.authorHandle||target.authorName)+'</small>':'')
  +'<label style="display:block;margin-top:8px">评论 / @正文<textarea rows="4" data-cloud-reply-field="body" placeholder="输入内容，或者先随机生成……" style="display:block;width:100%;box-sizing:border-box;padding:10px;border:1px solid #bdc6cb;border-radius:9px;background:var(--surface);color:var(--ink)">'+esc(saved.body||'')+'</textarea></label>'
  +'<div style="margin-top:10px"><label style="display:inline-flex;align-items:center;gap:6px;border:1px solid var(--stroke);border-radius:9px;padding:8px 11px">📷 评论图片<input type="file" data-cloud-reply-image accept="image/jpeg,image/png,image/webp,image/gif" style="max-width:185px;font-size:12px"></label>'
  +(hwDevCloudReplyImages.has(post.id)?'<button type="button" data-hw-dev-feed="cloud-image-remove" data-id="'+esc(post.id)+'" style="margin-left:8px">移除图片</button><div style="margin-top:8px"><img src="'+esc(hwDevCloudReplyImages.get(post.id).preview)+'" alt="待发布图片" style="max-width:240px;max-height:220px;border-radius:10px;object-fit:contain"></div>':'')+'</div>'
  +'<div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:9px"><button type="button" data-hw-dev-feed="cloud-generate" data-id="'+esc(post.id)+'">🎲 随机生成草稿</button><button type="button" data-hw-dev-feed="cloud-publish" data-id="'+esc(post.id)+'" style="background:#1d9bf0;color:white;border-radius:20px;padding:8px 16px">发布评论</button></div>'
  +'<small style="display:block;margin-top:6px;opacity:.7">草稿可修改，点击发布才发送给玩家。</small></section>';
}
function hwDevCloudReplies(post){
 const rows=window.hwDevCloudFeed?.replies(post.id)||[];
 if(!rows.length)return '<div style="padding:14px 16px">暂无评论</div>';
 const byParent=new Map();
 for(const r of rows){const parent=rows.some(x=>x.id===r.parent_id)?r.parent_id:post.id;const items=byParent.get(parent)||[];items.push(r);byParent.set(parent,items)}
 const visited=new Set();
 function renderChildren(parent,depth){
  return (byParent.get(parent)||[]).map(r=>{
   if(visited.has(r.id))return '';visited.add(r.id);
   const pid=esc(r.id),editing=hwDevCloudEditingReply===r.id,replyTo=rows.find(x=>x.id===r.parent_id);
   return '<div data-hw-cloud-reply-id="'+pid+'" style="margin-left:'+Math.min(depth,3)*14+'px;padding:11px 0;border-bottom:1px solid var(--border,#ddd)">'
    +'<strong>'+esc(r.authorName)+'</strong> <small>@'+esc(r.authorHandle||'')+' · '+esc(r.time)+'</small>'
    +(replyTo?'<div style="font-size:12px;opacity:.7">回复 @'+esc(replyTo.authorHandle||replyTo.authorName)+'</div>':'')
    +'<p style="white-space:pre-wrap;overflow-wrap:anywhere;margin:6px 0">'+esc(r.body||'[图片]')+'</p>'
    +(r.image_url?'<img src="'+esc(r.image_url)+'" loading="lazy" style="max-width:100%;max-height:190px;border-radius:10px" alt="评论图片">':'')
    +(editing?'<div data-cloud-reply-editor="'+pid+'" style="padding:10px 0">'
      +'<label style="display:block">评论人物<select data-cloud-edit-author style="width:100%;padding:8px;background:var(--surface);color:var(--ink)">'
      +(window.hwDevCloudFeed?.characters()||[]).map(p=>'<option value="'+esc(p.id)+'" '+(p.id===r.character_id?'selected':'')+'>'+esc(p.name)+' (@'+esc(p.handle||'')+')</option>').join('')+'</select></label>'
      +'<label style="display:block;margin:8px 0">回复谁<select data-cloud-edit-parent style="width:100%;padding:8px;background:var(--surface);color:var(--ink)"><option value="'+esc(post.id)+'" '+(r.parent_id===post.id?'selected':'')+'>回复主帖</option>'
      +rows.filter(x=>x.id!==r.id).map(x=>'<option value="'+esc(x.id)+'" '+(r.parent_id===x.id?'selected':'')+'>@'+esc(x.authorHandle||x.authorName)+'：'+esc((x.body||'').slice(0,28))+'</option>').join('')+'</select></label>'
      +'<label>评论正文及 @<textarea rows="3" data-cloud-edit-body style="width:100%;padding:9px;border-radius:8px;background:var(--surface);color:var(--ink)">'+esc(r.body||'')+'</textarea></label>'
      +'<button type="button" data-hw-dev-feed="cloud-edit-save" data-id="'+pid+'">保存修改</button> <button type="button" data-hw-dev-feed="cloud-edit-cancel">取消</button></div>':'')
    +'<div style="display:flex;gap:7px;flex-wrap:wrap"><button type="button" data-hw-dev-feed="cloud-reply-to" data-id="'+pid+'" data-post="'+esc(post.id)+'">↳ 回复</button>'
    +(r.author_kind==='character'?'<button type="button" data-hw-dev-feed="cloud-edit-reply" data-id="'+pid+'">✎ 编辑</button>':'')
    +'<button type="button" data-hw-dev-feed="cloud-delete-reply" data-id="'+pid+'" style="color:#b33">🗑 删除</button></div>'+renderChildren(r.id,depth+1)+'</div>';
  }).join('');
 }
 return '<section style="padding:12px 16px"><strong>全部评论（'+rows.length+'）</strong>'+renderChildren(post.id,0)+'</section>';
}
function hwDevCloudMetrics(post){
 const fields=[['replies','评论'],['reposts','转发'],['likes','喜欢'],['views','浏览'],['bookmarks','书签']];
 return '<section class="hw-cloud-metric-editor" style="padding:14px 16px;border-top:1px solid var(--border,#ddd)"><strong>✎ 编辑玩家端互动数字</strong>'
  +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(95px,1fr));gap:8px;padding:10px 0">'
  +fields.map(([key,label])=>'<label>'+label+'<input data-cloud-metric="'+key+'" value="'+esc(String(post.metrics?.[key]??'0'))+'" style="display:block;width:100%;padding:7px;border:1px solid #bdc6cb;border-radius:8px;background:var(--surface);color:var(--ink)"></label>').join('')+'</div>'
  +'<button type="button" data-hw-dev-feed="cloud-save-metrics" data-id="'+esc(post.id)+'">保存互动数字</button></section>';
}

/* V42: show cloud song posts in the ordinary developer previews, with direct inline editing. */
let hwDevMusicEditingId='';
const hwDevMusicDrafts=new Map();
function hwDevMusicDraft(post){
 let d=hwDevMusicDrafts.get(post.id);
 if(!d){
  d={title:post.audio_title||'',artist:post.audio_artist||'',body:post.body||'',characterId:post.character_id,coverFile:null,audioFile:null,coverPreview:'',audioPreview:''};
  hwDevMusicDrafts.set(post.id,d);
 }
 return d;
}
function hwDevMusicDiscard(id){
 const draft=hwDevMusicDrafts.get(id);
 if(draft?.coverPreview)URL.revokeObjectURL(draft.coverPreview);
 if(draft?.audioPreview)URL.revokeObjectURL(draft.audioPreview);
 hwDevMusicDrafts.delete(id);
 if(hwDevMusicEditingId===id)hwDevMusicEditingId='';
}
function hwDevMusicEditForm(post){
 const draft=hwDevMusicDraft(post),id=esc(post.id);
 const authors=(window.hwDevCloudFeed?.characters()||[]).filter(p=>!p.hwRandom);
 const choices=authors.map(p=>'<option value="'+esc(p.id)+'" '+(String(p.id)===String(draft.characterId)?'selected':'')+'>'+esc(p.name)+' (@'+esc(p.handle||'')+')</option>').join('');
 const pic=draft.coverPreview||post.image_url||'';
 return '<form class="hw-dev-music-editor" data-hw-dev-music-editor="'+id+'" style="margin-top:12px;padding:13px;border:1px solid var(--accent,#1d9bf0);border-radius:13px;background:var(--surface);color:var(--ink)">'
  +'<strong style="display:block;font-size:15px;margin-bottom:11px">✎ 直接编辑已分享的音乐</strong>'
  +'<label class="hw-dev-music-field">发布人物<select data-hw-dev-music-field="characterId">'+choices+'</select></label>'
  +'<label class="hw-dev-music-field">歌曲名称<input type="text" maxlength="180" data-hw-dev-music-field="title" value="'+esc(draft.title)+'"></label>'
  +'<label class="hw-dev-music-field">歌手 / 乐队<input type="text" maxlength="180" data-hw-dev-music-field="artist" value="'+esc(draft.artist)+'"></label>'
  +'<label class="hw-dev-music-field">帖子配文<textarea rows="3" maxlength="12000" data-hw-dev-music-field="body">'+esc(draft.body)+'</textarea></label>'
  +'<label class="hw-dev-music-field">更换歌曲封面（可选）<input type="file" data-hw-dev-music-file="cover" accept="image/jpeg,image/png,image/webp,image/gif"></label>'
  +(pic?'<img src="'+esc(pic)+'" alt="歌曲封面预览" style="display:block;width:105px;height:105px;object-fit:cover;border-radius:11px;margin:8px 0">':'<small style="display:block;opacity:.7">尚未添加歌曲封面</small>')
  +(draft.coverFile?'<small style="display:block;opacity:.8;margin-bottom:8px">待上传封面：'+esc(draft.coverFile.name)+'</small>':'')
  +'<label class="hw-dev-music-field">更换 MP3（可选，不选则保留现有音乐）<input type="file" data-hw-dev-music-file="audio" accept=".mp3,audio/mpeg"></label>'
  +(draft.audioFile?'<small style="display:block;opacity:.8">待上传音频：'+esc(draft.audioFile.name)+'</small><audio controls preload="metadata" src="'+esc(draft.audioPreview)+'" style="width:100%;margin:6px 0 9px"></audio>':'')
  +'<small style="display:block;opacity:.75;margin:8px 0">保存将直接修改原帖子，不会重发帖子或清空评论、点赞和播放地址（除非更换 MP3）。</small>'
  +'<div class="hw-dev-music-form-actions"><button type="button" data-hw-dev-music="cancel" data-id="'+id+'">取消</button><button type="button" data-hw-dev-music="save" data-id="'+id+'" class="hw-dev-music-save">保存修改</button></div>'
  +'<div class="hw-dev-music-error" role="status" aria-live="polite"></div>'
  +'</form>';
}
function hwDevMusicGallery(){
 if(state.clientMode!=='developer'||(hwDevFeedPage&&hwDevFeedPage!=='local-profile'))return '';
 const isProfile=state.viewMode==='profile';
 if(state.viewMode!=='thread'&&!isProfile)return '';
 if(isProfile&&!['posts','media'].includes(state.profileTab||'posts'))return '';
 const ownerId=isProfile?String(pvBaseOwner()?.id||''):'';
 const songs=hwDevCloudData().filter(p=>p.author_kind==='character'&&p.audio_url&&(!isProfile||String(p.character_id)===ownerId));
 if(!songs.length)return '';
 return '<section id="hw-dev-music-gallery" aria-label="已发布的音乐帖子">'
  +'<div class="hw-dev-music-gallery-head"><strong>🎵 '+(isProfile?'这个人物分享的歌曲':'已发布的音乐帖子')+'（'+songs.length+'）</strong><small>云端已同步 · 点击歌曲卡片直接编辑</small></div>'
  +songs.map(p=>hwDevCloudCard(p,false,true)).join('')+'</section>';
}
function hwDevMusicRefreshGallery(){
 if(state.clientMode!=='developer'||(hwDevFeedPage&&hwDevFeedPage!=='local-profile'))return;
 const host=$('feedContent');if(!host)return;
 // Do not replace form fields in the middle of typing or selecting a file.
 if(document.activeElement?.closest?.('[data-hw-dev-music-editor]'))return;
 const old=host.querySelector('#hw-dev-music-gallery'),html=hwDevMusicGallery();
 if(old){if(html)old.outerHTML=html;else old.remove();return;}
 if(!html)return;
 const insideProfile=state.viewMode==='profile'?host.querySelector('.pv-posts'):null;
 (insideProfile||host).insertAdjacentHTML('afterbegin',html);
}
document.head.insertAdjacentHTML('beforeend','<style>'
 +'#hw-dev-music-gallery{border-top:1px solid var(--stroke,#ddd);border-bottom:1px solid var(--stroke,#ddd);margin:0 0 12px;min-width:0}'
 +'#hw-dev-music-gallery .hw-dev-music-gallery-head{padding:11px 15px;background:var(--surface);display:flex;flex-direction:column;gap:3px}'
 +'#hw-dev-music-gallery .hw-dev-music-gallery-head strong{font-size:14px}'
 +'#hw-dev-music-gallery .hw-dev-music-gallery-head small{font-size:11px;opacity:.65}'
 +'.hw-dev-music-field{display:grid;gap:5px;margin-bottom:10px;font-size:12px;font-weight:650;min-width:0}'
 +'.hw-dev-music-field input,.hw-dev-music-field select,.hw-dev-music-field textarea{width:100%;min-width:0;box-sizing:border-box;padding:9px;border:1px solid var(--stroke,#ddd);border-radius:9px;background:var(--surface);color:var(--ink);font:inherit;font-size:13px}'
 +'.hw-dev-music-field input[type=file]{padding:7px;font-size:11px}'
 +'.hw-dev-music-form-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:9px}'
 +'.hw-dev-music-form-actions button{border-radius:999px;border:1px solid var(--stroke,#ccc);padding:8px 13px;background:var(--surface);color:var(--ink);cursor:pointer;font-weight:700}'
 +'.hw-dev-music-form-actions .hw-dev-music-save{background:#1d9bf0;color:#fff;border-color:#1d9bf0}'
 +'.hw-dev-music-error{font-size:12px;color:#bd3040;margin-top:7px;overflow-wrap:anywhere}'
 +'.hw-dev-music-edit-entry{border:1px solid var(--stroke,#ddd);border-radius:10px;background:var(--surface);color:var(--ink);padding:7px 10px;cursor:pointer;text-align:left;width:100%}'
 +'.hw-dev-music-edit-entry:hover{border-color:#1d9bf0}'
 +'.hw-dev-music-delete{color:#bd3040!important;border-radius:8px;border:1px solid rgba(189,48,64,.3)!important;background:transparent!important;padding:6px 10px;cursor:pointer;font-weight:700}'
 +'.hw-dev-music-delete:hover{background:rgba(189,48,64,.08)!important}'
 +'.hw-dev-music-delete:disabled{opacity:.5;cursor:wait}'
 +'</style>');
function hwDevCloudCard(post,detail=false,embedded=false){
 const user=post.author_kind==='user',name=esc(post.authorName),handle=esc(post.authorHandle||''),pid=esc(post.user_id||''),id=esc(post.id);
 const avatarInner=post.authorAvatar?'<img src="'+esc(post.authorAvatar)+'" alt="" style="width:42px;height:42px;object-fit:cover;border-radius:50%">':'<span style="width:42px;height:42px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:var(--surface);font-size:23px">'+(user?'🎮':'🪄')+'</span>'; const avatar=user?'<button type="button" data-hw-dev-feed="cloud-profile" data-id="'+pid+'" aria-label="打开玩家主页" style="border:0;background:none;padding:0;cursor:pointer">'+avatarInner+'</button>':avatarInner;
 const author=user?'<button type="button" data-hw-dev-feed="cloud-profile" data-id="'+pid+'" style="border:0;background:none;color:inherit;font:inherit;font-weight:750;cursor:pointer;padding:0;text-align:left">'+name+'</button>':name;
 const music=post.audio_url&&/^https:\/\//i.test(post.audio_url)
  ?'<section class="hw-song-dev" style="margin:10px 0;padding:13px;border:1px solid var(--border,#ddd);border-radius:15px;background:var(--surface)">'
   +'<button type="button" class="hw-dev-music-edit-entry" data-hw-dev-music="edit" data-id="'+id+'" aria-label="点击编辑 '+esc(post.audio_title||'歌曲')+'">'
   +'<span style="display:flex;align-items:center;gap:12px">'
   +(post.image_url?'<img src="'+esc(post.image_url)+'" alt="歌曲封面" style="width:76px;height:76px;flex:none;object-fit:cover;border-radius:11px">':'<span style="width:76px;height:76px;flex:none;border-radius:11px;display:grid;place-items:center;background:#dbeafe;color:#2563eb;font-size:32px">♫</span>')
   +'<span style="min-width:0;overflow-wrap:anywhere"><small style="opacity:.7">🎵 分享歌曲 · 点击编辑</small><strong style="display:block;font-size:16px">'+esc(post.audio_title||'未命名歌曲')+'</strong><small>'+esc(post.audio_artist||'未知歌手')+'</small></span></span></button>'
   +'<audio controls preload="none" src="'+esc(post.audio_url)+'" style="display:block;width:100%;margin-top:11px" aria-label="播放歌曲"></audio></section>':'';
 const picture=!music&&post.image_url?'<img src="'+esc(post.image_url)+'" alt="帖子配图" loading="lazy" style="max-width:100%;max-height:390px;object-fit:contain;border-radius:15px;margin:10px 0">':'';
 const musicButtons=music&&post.author_kind==='character'
  ?'<button type="button" data-hw-dev-music="edit" data-id="'+id+'">✎ 编辑音乐</button>'
   +'<button type="button" class="hw-dev-music-delete" data-hw-dev-music="delete" data-id="'+id+'" title="从开发端和玩家端永久删除音乐帖子">🗑 删除音乐</button>':'';
 const actions='<div style="display:flex;gap:8px;flex-wrap:wrap;padding:10px 0">'
  +(embedded?'<button type="button" data-hw-dev-music="open" data-id="'+id+'">💬 查看评论 ('+post.replyCount+')</button>':'<button type="button" data-hw-dev-feed="cloud-open" data-id="'+id+'">💬 查看评论 ('+post.replyCount+')</button><button type="button" data-hw-dev-feed="cloud-manage" data-id="'+id+'">✎ 编辑互动数字 / 写人物评论</button>')
  +musicButtons+'</div>';
 return '<div class="hw-dev-feed-entry" style="border-bottom:1px solid var(--border,#ddd);padding:12px 16px">'
 +'<div style="display:flex;align-items:center;gap:10px">'+avatar+'<div><strong>'+author+'</strong> <span style="font-size:12px;opacity:.7">@'+handle+'</span><div style="font-size:12px;opacity:.7">'+esc(post.time)+'</div></div></div>'
 +'<div role="button" tabindex="0" data-hw-dev-feed="cloud-open" data-id="'+id+'" style="padding:9px 0;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55;cursor:pointer">'+esc(post.body||'')+'</div>'+(picture?'<div role="button" tabindex="0" data-hw-dev-feed="cloud-open" data-id="'+id+'" style="cursor:pointer">'+picture+'</div>':'')+music
 +'<div style="font-size:12px;opacity:.7">💬 '+esc(String(post.metrics?.replies??post.replyCount))+'　⇄ '+esc(String(post.metrics?.reposts||'0'))+'　♥ '+esc(String(post.metrics?.likes||'0'))+'　◉ '+esc(String(post.metrics?.views||'0'))+'</div>'
 +actions+(hwDevMusicEditingId===post.id?hwDevMusicEditForm(post):'')+(detail||hwDevFeedExpanded==='cloud:'+post.id?hwDevCloudReplies(post):'')+(detail?hwDevCloudReplyComposer(post)+hwDevCloudMetrics(post):'')+'</div>';
}
function hwDevLocalEntry(ref){
 return '<div class="hw-dev-feed-entry">'+hwDevFeedCard(ref)
  +'<div style="padding:8px 16px;display:flex;flex-wrap:wrap;align-items:center;gap:12px;border-bottom:1px solid var(--border,#ddd)">'
  +'<button type="button" data-hw-dev-feed="open" data-key="'+esc(ref.key)+'">查看评论</button>'
  +'<button type="button" data-hw-dev-feed="edit" data-key="'+esc(ref.key)+'">✎ 编辑帖子</button>'
  +hwDevFeedTools(ref)+'</div>'
  +(hwDevFeedExpanded===ref.key?hwDevFeedCommentPanel(ref,false):'')+'</div>';
}

function hwDevFeedHTML(){
  const refs=u23Refs();
  if(hwDevFeedPage==='player-profile'){
   const cloud=hwDevCloudData().filter(p=>p.author_kind==='user'&&p.user_id===hwDevPlayerProfileId);
   const person=window.hwDevCloudFeed?.player(hwDevPlayerProfileId)||{};
   const name=esc(person.display_name||'玩家'),handle=esc(person.handle||''),bio=esc(person.bio||''),where=esc(person.location||''),joined=esc(person.joined_label||'1993年');
   const avatar=person.avatar_url?'<img src="'+esc(person.avatar_url)+'" alt="玩家头像" style="width:100%;height:100%;object-fit:cover">':'🎮';
   const cover=person.cover_url?'<img src="'+esc(person.cover_url)+'" alt="主页封面" style="width:100%;height:100%;object-fit:cover">':'';
   const posts=hwDevCloudProfileTab==='media'?cloud.filter(p=>p.image_url):hwDevCloudProfileTab==='replies'?(window.hwDevCloudFeed?.playerReplies(hwDevPlayerProfileId)||[]):cloud;
   const tabs=[['posts','帖子'],['replies','回复'],['media','媒体']];
   return '<div class="u23-page-head"><button type="button" data-hw-dev-feed="cloud-profile-back" style="font-size:22px;background:none;border:0;cursor:pointer">←</button><div><strong>'+name+'</strong><small style="display:block">'+cloud.length+' 条帖子</small></div></div>'
    +'<div class="u23-cover" style="overflow:hidden">'+cover+'</div>'
    +'<div class="u23-profile-top"><div class="u23-avatar" style="display:flex;align-items:center;justify-content:center;width:96px;height:96px;overflow:hidden;border-radius:50%;border:4px solid var(--surface);background:#8b9fae;font-size:32px">'+avatar+'</div></div>'
    +'<div class="u23-profile-info"><div class="u23-profile-name"><strong>'+name+'</strong></div><div class="u23-muted">@'+handle+'</div>'
    +(bio?'<p style="white-space:pre-wrap">'+bio+'</p>':'')
    +'<div class="u23-profile-meta">'+(where?'<span>⌖ '+where+'</span>':'')+'<span>📅 '+joined+'</span></div></div>'
    +'<div class="u23-profile-tabs" style="display:flex;justify-content:space-around;border-bottom:1px solid var(--border,#ddd)">'
    +tabs.map(([tab,label])=>'<button type="button" data-hw-dev-feed="cloud-profile-tab" data-tab="'+tab+'" style="padding:13px;border-bottom:'+(tab===hwDevCloudProfileTab?'3px solid #1d9bf0':'3px solid transparent')+'">'+label+'</button>').join('')+'</div>'
    +(hwDevCloudProfileTab==='replies'?posts.map(p=>'<article class="u23-card" style="padding:15px"><div class="u23-card-body"><b>'+esc(p.authorName)+'</b> <small>'+esc(p.time)+'</small><p style="white-space:pre-wrap">'+esc(p.body||'[图片]')+'</p><button type="button" data-hw-dev-feed="cloud-open" data-id="'+esc(p.rootPostId||p.parent_id)+'">查看原帖与评论</button></div></article>').join(''):posts.map(p=>hwDevCloudCard(p)).join('')||'<div class="u23-empty">这里还没有内容</div>');
  }
  if(hwDevFeedPage==='post'&&hwDevFeedFocus.startsWith('cloud:')){
   const post=hwDevCloudData().find(p=>p.id===hwDevFeedFocus.slice(6));
   return '<div class="u23-page-head"><button type="button" data-hw-dev-feed="back" style="font-size:22px;background:none;border:0;cursor:pointer">←</button><strong>帖子与评论</strong></div>'
    +(post?hwDevCloudCard(post,true):'<div class="u23-empty">帖子已删除或尚未同步。</div>');
  }
  if(hwDevFeedPage==='post'){
    const ref=u23Find(hwDevFeedFocus);
    if(!ref){hwDevFeedPage='home';return hwDevFeedHTML();}
    return '<div class="u23-page-head"><button type="button" data-hw-dev-feed="back" aria-label="返回首页" title="返回首页" style="flex:0 0 36px;width:36px;min-width:36px;height:36px;padding:0;white-space:nowrap;font-size:24px;line-height:1">←</button><strong>帖子与评论</strong></div>'
      +hwDevFeedUndoNotice()+hwDevFeedCard(ref)
      +'<div style="padding:8px 16px;display:flex;flex-wrap:wrap;align-items:center;gap:12px;border-bottom:1px solid var(--border,#ddd)">'
      +'<button type="button" data-hw-dev-feed="edit" data-key="'+esc(ref.key)+'">✎ 编辑帖子</button>'
      +hwDevFeedTools(ref)+'</div>'
      +hwDevFeedCommentPanel(ref,true);
  }
  const shift=Date.now()-hwDevWorldMillis();
  const local=refs.map(ref=>({time:hwDevLocalCloudTime(ref,null)||ref.created-shift,html:()=>hwDevLocalEntry(ref)}));
  const cloud=hwDevCloudData().map(post=>({time:post.sortTime,html:()=>hwDevCloudCard(post)}));
  const mixed=[...local,...cloud].sort((a,b)=>b.time-a.time);
  return '<div class="u23-page-head"><strong>首页 · 所有人发布的帖子</strong><small>人物与玩家 · 按时间排列</small></div>'
   +hwDevFeedUndoNotice()+(mixed.slice(0,hwDevFeedShown).map(x=>x.html()).join('')||'<div class="u23-empty">暂无帖子</div>')
   +(mixed.length>hwDevFeedShown?'<div style="padding:18px;text-align:center"><button type="button" class="smallbutton" data-hw-dev-feed="show-more">加载更多历史帖子</button></div>':'');
}
// Expose the finished home renderer to the legacy preview, so the retired
// example route can never replace the timeline with an empty detail screen.
window.hwDevPermanentHomeHTML=()=>hwDevFeedHTML();
render=function(){
  hwDevPrevRender();
  if(state.clientMode!=='developer')return;
  // The genuine character profile preview is rendered by pvProfileHTML.
  // Do not replace it with the cloud home timeline.
  if(state.viewMode==='profile'){
    hwDevFeedPage='local-profile';
    return;
  }
  if(hwDevFeedPage==='local-profile')hwDevFeedPage='home';
  if(!hwDevFeedPage){
    if(!state.hwSelectedPost&&state.viewMode==='thread'){
      hwDevFeedPage='home';hwDevFeedFocus='';hwDevFeedExpanded='';
      $('postHeader').textContent='首页';
      $('feedContent').innerHTML=hwDevFeedHTML().replace(/<img\b(?![^>]*\bloading=)/gi,'<img loading="lazy" decoding="async"');
    }else hwDevMusicRefreshGallery();
    return;
  }
  $('postHeader').textContent=hwDevFeedPage==='home'?'首页':'帖子与评论';
  $('backArrow').innerHTML='';
  $('feedContent').innerHTML=hwDevFeedHTML().replace(/<img\b(?![^>]*\bloading=)/gi,'<img loading="lazy" decoding="async"');
  const first=$('xNavLinks')?.querySelector('.x-nav-link');
  if(first)first.classList.add('active');
};
$('xNavLinks').addEventListener('click',e=>{
  if(state.clientMode!=='developer')return;
  const nav=e.target.closest('.x-nav-link');
  if(nav&&nav===$('xNavLinks').querySelector('.x-nav-link')){
    e.preventDefault();e.stopImmediatePropagation();
    hwDevFeedPage='home';hwDevFeedFocus='';
    // Developer home uses the original timeline layout, not a second dashboard.
    state.hwSelectedPost=null;state.viewMode='thread';
    syncFields();persist();render();
    // Reuse the subscribed local cloud snapshot; navigation alone needs no network read.
  }else if(hwDevFeedPage&&nav){hwDevFeedPage='';hwDevFeedFocus='';}
},true);
$('feedContent').addEventListener('click',e=>{
  if(state.clientMode!=='developer'||!hwDevFeedPage)return;
  const commentControl=e.target.closest('[data-hw-dev-comment]');
  if(commentControl){
    e.preventDefault();e.stopImmediatePropagation();
    hwDevCommentControl(commentControl.dataset.hwDevComment,commentControl.dataset.key,commentControl.dataset.id,commentControl);
    return;
  }
  const target=e.target.closest('[data-hw-dev-feed],[data-u23]');
  if(!target)return;
  e.preventDefault();e.stopImmediatePropagation();
  const action=target.dataset.hwDevFeed||target.dataset.u23;
  const key=target.dataset.key;
  if(action==='show-more'){hwDevFeedShown+=hwDevFeedStep;render();return;}
  if(action==='back'){hwDevFeedPage=hwDevCloudReturn;hwDevFeedFocus='';render();return;}
  if(action==='cloud-profile-back'){hwDevFeedPage='home';hwDevPlayerProfileId='';render();return;}
  if(action==='cloud-profile-tab'){hwDevCloudProfileTab=target.dataset.tab||'posts';render();return;}
  if(action==='cloud-profile'){hwDevPlayerProfileId=target.dataset.id||'';hwDevCloudProfileTab='posts';hwDevFeedPage='player-profile';hwDevFeedFocus='';render();return;}
  if(action==='cloud-open'){hwDevCloudReturn=hwDevFeedPage==='player-profile'?'player-profile':'home';hwDevFeedFocus='cloud:'+target.dataset.id;hwDevFeedPage='post';render();return;}
  if(action==='cloud-image-remove'){const item=hwDevCloudReplyImages.get(target.dataset.id);if(item?.preview)URL.revokeObjectURL(item.preview);hwDevCloudReplyImages.delete(target.dataset.id);render();return;}
  if(action==='cloud-generate'){const id=target.dataset.id,form=target.closest('[data-cloud-composer]'),input=form?.querySelector('[data-cloud-reply-field="body"]');if(!input)return;const at=input.value.match(/^@[^\s]+\s+/)?.[0]||'';input.value=at+hwDevCloudReplySamples[Math.floor(Math.random()*hwDevCloudReplySamples.length)];const item=hwDevCloudReplyDrafts.get(id)||{};item.body=input.value;hwDevCloudReplyDrafts.set(id,item);input.focus();return;}
  if(action==='cloud-publish'){const id=target.dataset.id,form=target.closest('[data-cloud-composer]');if(!form)return;const characterId=form.querySelector('[data-cloud-reply-field="character"]')?.value,body=form.querySelector('[data-cloud-reply-field="body"]')?.value.trim(),parentId=form.querySelector('[data-cloud-reply-field="parent"]')?.value||'';if(!characterId||(!body&&!hwDevCloudReplyImages.has(id))){toast('请选择评论人物并填写文字或添加图片');return;}if(target.disabled)return;target.disabled=true;const oldText=target.textContent;target.textContent='发布中…';window.hwDevCloudFeed.sendReply(id,characterId,body,parentId,hwDevCloudReplyImages.get(id)?.file||null).then(()=>{hwDevCloudReplyDrafts.delete(id);const item=hwDevCloudReplyImages.get(id);if(item?.preview)URL.revokeObjectURL(item.preview);hwDevCloudReplyImages.delete(id);toast('人物评论已发布，玩家端可见');render();}).catch(err=>{toast('评论发布失败：'+(err?.message||err));target.disabled=false;target.textContent=oldText;});return;}
  if(action==='cloud-manage'){hwDevCloudReturn=hwDevFeedPage==='player-profile'?'player-profile':'home';hwDevFeedFocus='cloud:'+target.dataset.id;hwDevFeedPage='post';render();return;}
  if(action==='cloud-reply-to'){
   const id=target.dataset.post,replyId=target.dataset.id,reply=window.hwDevCloudFeed?.reply(replyId),draft=hwDevCloudReplyDrafts.get(id)||{};
   draft.parentId=replyId;const at='@'+(reply?.authorHandle||reply?.authorName||'')+' ';
   if(at.length>2&&!draft.body?.includes(at))draft.body=at+(draft.body||'');
   hwDevCloudReplyDrafts.set(id,draft);render();
   $('feedContent').querySelector('[data-cloud-composer] textarea')?.focus();return;
  }
  if(action==='cloud-edit-reply'){hwDevCloudEditingReply=target.dataset.id;render();return;}
  if(action==='cloud-edit-cancel'){hwDevCloudEditingReply='';render();return;}
  if(action==='cloud-edit-save'){
   const id=target.dataset.id,box=target.closest('[data-cloud-reply-editor]'),body=box?.querySelector('[data-cloud-edit-body]')?.value.trim(),characterId=box?.querySelector('[data-cloud-edit-author]')?.value,parentId=box?.querySelector('[data-cloud-edit-parent]')?.value;
   if(!body){toast('评论正文不能为空');return;}target.disabled=true;
   window.hwDevCloudFeed.editReply(id,body,characterId,parentId).then(()=>{hwDevCloudEditingReply='';toast('评论修改成功');render()}).catch(err=>{toast('修改失败：'+err.message);target.disabled=false});return;
  }
  if(action==='cloud-delete-reply'){
   const id=target.dataset.id;if(!confirm('确定删除这条评论吗？楼中楼回复也可能一起删除。'))return;
   target.disabled=true;
   window.hwDevCloudFeed.deleteReply(id).then(()=>{toast('评论已删除');render()}).catch(err=>{toast('删除失败：'+err.message);target.disabled=false});return;
  }
  if(action==='cloud-save-metrics'){
   const id=target.dataset.id,metrics={};
   for(const input of target.closest('.hw-cloud-metric-editor')?.querySelectorAll('[data-cloud-metric]')||[])metrics[input.dataset.cloudMetric]=input.value.trim()||'0';
   target.disabled=true;
   window.hwDevCloudFeed.saveMetrics(id,metrics).then(()=>{toast('互动数字已同步');render()}).catch(err=>{toast('保存失败：'+err.message);target.disabled=false});return;
  }
  if(action==='undo-delete'){hwDevFeedUndoDelete();return;}
  if(action==='undo-comment'){hwDevCommentUndoDelete();return;}
  if(action==='delete'){hwDevFeedDelete(u23Find(key));return;}
  if(action==='edit'){hwDevFeedEdit(u23Find(key));return;}
  if(action==='metrics'||action==='time'||action==='manual-time'||action==='comment-one'||action==='comment-five'){hwDevFeedRandom(u23Find(key),action);return;}
  if(action==='open'||action==='reply'||action==='thread'){
    hwDevFeedFocus=key;hwDevFeedPage='post';render();return;
  }
  if(action==='profile'&&target.dataset.id){
    hwDevFeedPage='';state.profileSelected=target.dataset.id;pvSwitch('profile');return;
  }
  if(key){hwDevFeedFocus=key;hwDevFeedPage='post';render();}
},true);
$('feedContent').addEventListener('input',e=>{const form=e.target.closest('[data-cloud-composer]');if(!form)return;const id=form.dataset.cloudComposer,field=e.target.dataset.cloudReplyField;if(!['body','character','parent'].includes(field))return;const draft=hwDevCloudReplyDrafts.get(id)||{};draft[field==='character'?'characterId':field==='parent'?'parentId':'body']=e.target.value;hwDevCloudReplyDrafts.set(id,draft);});
$('feedContent').addEventListener('change',e=>{
  if(state.clientMode!=='developer'||!hwDevFeedPage)return;
  const input=e.target.closest('[data-hw-dev-comment-metric]');
  if(!input)return;
  const ref=u23Find(input.dataset.key),row=hwDevGetComment(ref,input.dataset.id);
  if(!row)return;
  const field=input.dataset.hwDevCommentMetric;
  if(!['replies','likes','reposts','views','bookmarks'].includes(field))return;
  row[field]=String(input.value??'').trim()||'0';
  persist();render();toast('评论数字已保存');
},true);
$('feedContent').addEventListener('keydown',e=>{
  if(e.target.matches('[data-hw-dev-comment-metric]')&&e.key==='Enter'){e.preventDefault();e.target.blur();}
},true);


/* Music editor actions work in developer home, regular post editor and character profiles. */
$('feedContent').addEventListener('click',e=>{
 if(state.clientMode!=='developer')return;
 const button=e.target.closest('[data-hw-dev-music]');
 if(!button)return;
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
 const action=button.dataset.hwDevMusic,id=button.dataset.id;
 if(action==='open'){
  hwDevCloudReturn=hwDevFeedPage==='player-profile'?'player-profile':'home';
  hwDevFeedPage='post';hwDevFeedFocus='cloud:'+id;render();return;
 }
 if(action==='edit'){
  if(hwDevMusicEditingId&&hwDevMusicEditingId!==id)hwDevMusicDiscard(hwDevMusicEditingId);
  hwDevMusicEditingId=id;render();
  $('feedContent').querySelector('[data-hw-dev-music-editor="'+CSS.escape(id)+'"] input[data-hw-dev-music-field="title"]')?.focus({preventScroll:true});
  return;
 }
 if(action==='delete'){
  const post=hwDevCloudData().find(p=>p.id===id&&p.author_kind==='character'&&!p.parent_id&&p.audio_url);
  if(!post){toast('这条歌曲帖已经不存在，请刷新后再试');return;}
  const count=window.hwDevCloudFeed?.replies(id)?.length||0;
  const name=String(post.audio_title||'未命名歌曲');
  const warning='确定永久删除音乐帖《'+name+'》吗？\n\n这会同时删除客户端和云端的原帖、'+count+' 条关联评论、点赞和收藏，并尝试清理专属 MP3 与封面文件。\n\n删除后不可撤销。';
  if(!window.confirm(warning))return;
  if(button.disabled)return;
  button.disabled=true;button.textContent='正在删除…';
  window.hwDevCloudFeed.deleteMusic(id).then(result=>{
   hwDevMusicDiscard(id);
   if(hwDevFeedFocus==='cloud:'+id){
    hwDevFeedPage=hwDevCloudReturn==='player-profile'?'player-profile':'home';
    hwDevFeedFocus='';
   }
   if(hwDevFeedExpanded==='cloud:'+id)hwDevFeedExpanded='';
   render();
   const warnings=result?.warnings||[];
   if(warnings.length)toast('音乐帖子已从云端删除，但'+warnings.join('、')+'；可刷新页面确认');
   else toast('✅ 音乐帖子已从云端永久删除，客户端也会同步移除');
  }).catch(error=>{
   console.warn('删除音乐帖子失败',error);
   toast('删除失败：'+(error?.message||error));
   if(button.isConnected){button.disabled=false;button.textContent='🗑 删除音乐';}
  });
  return;
 }
 if(action==='cancel'){hwDevMusicDiscard(id);render();return;}
 if(action==='save'){
  const post=hwDevCloudData().find(p=>p.id===id&&p.author_kind==='character'&&p.audio_url);
  const form=button.closest('[data-hw-dev-music-editor]');
  if(!post||!form){toast('找不到需要编辑的音乐帖');return;}
  const draft=hwDevMusicDraft(post);
  for(const name of ['title','artist','body','characterId']){
   const input=form.querySelector('[data-hw-dev-music-field="'+name+'"]');
   if(input)draft[name]=input.value;
  }
  if(!draft.title.trim()||!draft.artist.trim()){form.querySelector('.hw-dev-music-error').textContent='请填写歌名和歌手。';return;}
  button.disabled=true;button.textContent='保存中…';
  window.hwDevCloudFeed.updateMusic(id,draft).then(()=>{
   hwDevMusicDiscard(id);toast('✅ 音乐帖已更新，客户端刷新后同步显示');render();
  }).catch(error=>{
   console.warn('编辑歌曲失败',error);
   if(form.isConnected){
    form.querySelector('.hw-dev-music-error').textContent='保存失败：'+(error?.message||error);
    button.disabled=false;button.textContent='保存修改';
   }else toast('保存失败：'+(error?.message||error));
  });return;
 }
},true);
$('feedContent').addEventListener('input',e=>{
 const input=e.target.closest('[data-hw-dev-music-field]'),form=input?.closest('[data-hw-dev-music-editor]');
 if(!form)return;
 const id=form.dataset.hwDevMusicEditor,post=hwDevCloudData().find(p=>p.id===id);
 if(post)hwDevMusicDraft(post)[input.dataset.hwDevMusicField]=input.value;
},true);
$('feedContent').addEventListener('change',e=>{
 const input=e.target.closest('[data-hw-dev-music-file]'),form=input?.closest('[data-hw-dev-music-editor]');
 if(!form)return;
 const id=form.dataset.hwDevMusicEditor,post=hwDevCloudData().find(p=>p.id===id);
 if(!post)return;
 const field=input.dataset.hwDevMusicFile,file=input.files?.[0];if(!file)return;
 const isCover=field==='cover',valid=isCover
  ?(['image/jpeg','image/png','image/webp','image/gif'].includes(file.type)&&file.size>0&&file.size<=10*1024*1024)
  :(/\.mp3$/i.test(file.name)&&file.size>0&&file.size<=20*1024*1024&&(!file.type||['audio/mpeg','audio/mp3'].includes(file.type)));
 if(!valid){toast(isCover?'请上传不超过 10 MB 的 JPG、PNG、WebP 或 GIF 图片':'请上传不超过 20 MB 的 MP3 文件');input.value='';return;}
 const draft=hwDevMusicDraft(post),fileKey=isCover?'coverFile':'audioFile',previewKey=isCover?'coverPreview':'audioPreview';
 if(draft[previewKey])URL.revokeObjectURL(draft[previewKey]);
 draft[fileKey]=file;draft[previewKey]=URL.createObjectURL(file);
 render();
},true);
/* Live cloud mentions for the real developer-side bell (third navigation item).
   Keep the local simulated user notification screen unchanged. */
const hwCharNotice={items:[],profiles:new Map(),body:new Map(),viewer:'',shown:false,busy:false,error:''};
document.head.insertAdjacentHTML('beforeend','<style>.hw-char-notice-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#e0245e;margin-left:5px}.hw-char-notice-dot[hidden]{display:none!important}.hw-char-notice{display:block;width:100%;border:0;border-bottom:1px solid var(--border,#ddd);background:transparent;color:inherit;padding:14px 18px;text-align:left;cursor:pointer}.hw-char-notice:hover{background:var(--hover,rgba(128,128,128,.08))}.hw-char-notice.unread{border-left:3px solid #e0245e}.hw-char-notice p{margin:6px 0;overflow-wrap:anywhere}.hw-char-notice small{opacity:.7}</style>');
function hwCharNoticeMine(){return hwCharNotice.items.filter(m=>String(m.recipient_character_id)===String(state.viewerId))}
function hwCharNoticeBadge(){
 const bell=$('xNavLinks')?.querySelectorAll('.x-nav-link')?.[2];if(!bell)return;
 let badge=bell.querySelector('.hw-char-notice-badge');
 if(!badge){
  badge=document.createElement('span');badge.className='hw-char-notice-badge';
  badge.setAttribute('aria-hidden','true');
  bell.append(badge);
 }
 const count=hwCharNoticeMine().filter(m=>!m.read_at).length;
 const show=state.clientMode==='developer'&&!!window.hwCloudIsAdmin?.()&&count>0;
 badge.textContent=count>99?'99+':String(count);
 badge.hidden=!show;
 badge.style.display=show?'inline-flex':'none';
 bell.style.position='relative';
 if(state.clientMode==='developer')bell.setAttribute('aria-label','通知'+(count?'，'+count+' 条未读提及':''));
}
async function hwCharNoticeRefresh(){
 const H=window.HWCloud,viewer=String(state.viewerId||'');
 if(!H?.client||!H.user||!window.hwCloudIsAdmin?.()||!viewer){
  hwCharNotice.items=[];hwCharNotice.viewer='';hwCharNoticeBadge();return;
 }
 if(hwCharNotice.busy){hwCharNotice.refreshQueued=true;return}
 hwCharNotice.busy=true;hwCharNotice.error='';
 try{
  // Keep badge delivery independent of profile/post lookups.
  const mentions=await H.client.from('hw_mentions')
    .select('id,recipient_character_id,actor_user_id,post_id,comment_id,mentioned_handle,created_at,read_at')
    .eq('recipient_kind','character').eq('recipient_character_id',viewer)
    .order('created_at',{ascending:false}).limit(300);
  if(mentions.error)throw mentions.error;
  if(String(state.viewerId||'')!==viewer){hwCharNotice.refreshQueued=true;return}
  hwCharNotice.items=mentions.data||[];hwCharNotice.viewer=viewer;hwCharNoticeBadge();
  if(hwCharNotice.shown&&state.clientMode==='developer'){
   const ids=[...new Set(hwCharNotice.items.map(m=>m.comment_id||m.post_id))];
   const [profiles,posts]=await Promise.all([
    H.client.from('hw_profiles').select('id,display_name,handle').limit(1000),
    ids.length?H.client.from('hw_posts').select('id,body').in('id',ids):Promise.resolve({data:[],error:null})
   ]);
   if(profiles.error||posts.error)console.warn('提及详情部分加载失败',profiles.error||posts.error);
   else if(String(state.viewerId||'')===viewer){
    hwCharNotice.profiles=new Map((profiles.data||[]).map(p=>[p.id,p]));
    hwCharNotice.body=new Map((posts.data||[]).map(p=>[p.id,p.body]));
   }
   if(String(state.viewerId||'')===viewer)hwCharNoticeRender();
  }
 }catch(e){
  hwCharNotice.error=e.message||String(e);console.warn('提及通知读取失败',e);
  if(hwCharNotice.shown)hwCharNoticeRender();
 }finally{
  hwCharNotice.busy=false;
  if(hwCharNotice.refreshQueued){
   hwCharNotice.refreshQueued=false;
   Promise.resolve().then(hwCharNoticeRefresh).catch(console.warn);
  }
 }
}
function hwCharNoticeRender(){
 if(!hwCharNotice.shown||state.clientMode!=='developer')return;
 const current=String(state.viewerId||''),name=personById(current)?.name||'当前人物';
 $('postHeader').textContent='通知';$('backArrow').innerHTML='';
 const data=hwCharNoticeMine().map(m=>{
  const author=hwCharNotice.profiles.get(m.actor_user_id),who=author?.display_name||author?.handle||'玩家';
  const body=String(hwCharNotice.body.get(m.comment_id||m.post_id)||'内容已删除');
  return '<button type="button" class="hw-char-notice '+(!m.read_at?'unread':'')+'" data-hw-char-notice="'+esc(m.id)+'"><strong>'+esc(who)+'</strong> 在'+(m.comment_id?'评论':'帖子')+'中提及了 @'+esc(m.mentioned_handle)
   +'<p>'+esc(body.slice(0,160))+'</p><small>'+esc(new Date(m.created_at).toLocaleString('zh-CN'))+(m.read_at?' · 已读':' · 未读')+' · 点击查看</small></button>';
 }).join('');
 $('feedContent').innerHTML='<div class="u23-page-head"><strong>🔔 '+esc(name)+' · 提及通知</strong><small>仅当前人物收到的真实玩家 @</small></div>'
  +(hwCharNotice.error?'<div class="u23-empty">'+esc(hwCharNotice.error)+'</div>'
   :!window.hwCloudIsAdmin?.()?'<div class="u23-empty">请登录开发者管理员账号。</div>'
   :current!==hwCharNotice.viewer?'<div class="u23-empty">正在加载通知…</div>'
   :data||'<div class="u23-empty">当前人物暂无提及通知。</div>');
 hwCharNoticeBadge();
}
async function hwCharNoticeOpen(id){
 const m=hwCharNoticeMine().find(x=>x.id===id),H=window.HWCloud;if(!m)return;
 if(!m.read_at&&H?.client){
  try{
   const {data,error}=await H.client.from('hw_mentions').update({read_at:new Date().toISOString()})
    .eq('id',m.id).eq('recipient_kind','character').eq('recipient_character_id',state.viewerId).is('read_at',null).select('id');
   if(error)throw error;
   if(data?.length)m.read_at=new Date().toISOString();
  }catch(e){console.warn('已读同步失败',e);toast('未能同步通知已读状态')}
 }
 hwCharNotice.shown=false;hwDevFeedPage='post';hwDevFeedFocus='cloud:'+m.post_id;hwDevCloudReturn='home';
 try{await window.hwDevCloudFeed?.refresh()}catch(e){console.warn(e)}
 render();
 if(m.comment_id)requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const el=$('feedContent')?.querySelector('[data-hw-cloud-reply-id="'+CSS.escape(m.comment_id)+'"]');
  if(el){el.scrollIntoView({block:'center',behavior:'smooth'});el.style.outline='2px solid #1d9bf0';setTimeout(()=>{if(el.isConnected)el.style.outline=''},2400)}
 }));
}
const hwCharNoticePreviousRender=render;
render=function(){hwCharNoticePreviousRender();hwCharNoticeBadge();if(hwCharNotice.shown)hwCharNoticeRender()};
$('xNavLinks').addEventListener('click',e=>{
 if(state.clientMode!=='developer')return;
 const nav=e.target.closest('.x-nav-link'),links=$('xNavLinks').querySelectorAll('.x-nav-link');
 if(nav===links[2]){
  e.preventDefault();e.stopImmediatePropagation();
  hwDevFeedPage='';hwDevFeedFocus='';hwCharNotice.shown=true;state.viewMode='thread';
  render();hwCharNoticeRefresh().catch(console.warn);
 }else if(nav)hwCharNotice.shown=false;
},true);
$('feedContent').addEventListener('click',e=>{
 const b=e.target.closest('[data-hw-char-notice]');if(!b||!hwCharNotice.shown)return;
 e.preventDefault();e.stopImmediatePropagation();hwCharNoticeOpen(b.dataset.hwCharNotice);
},true);
document.addEventListener('change',e=>{
 if(e.target?.id!=='viewerSelect'&&e.target?.id!=='dmOwner')return;
 hwCharNotice.viewer='';hwCharNotice.items=[];hwCharNoticeBadge();
 Promise.resolve().then(()=>hwCharNoticeRefresh()).catch(console.warn);
},true);
// Realtime still updates immediately. Fallback polling is deliberately slow:
 // do not download the same mention list every 10 seconds in an idle admin tab.
let hwNoticeIdleLast=0;
function hwNoticeIdleRefresh(){
 if(state.clientMode!=='developer'||document.hidden)return;
 const now=Date.now();
 if(now-hwNoticeIdleLast<60000)return;
 hwNoticeIdleLast=now;
 hwCharNoticeRefresh().catch(console.warn);
}
window.addEventListener('focus',hwNoticeIdleRefresh);
if(window.HWCloud?.client)window.HWCloud.client.channel('hw-dev-character-mentions')
 .on('postgres_changes',{event:'*',schema:'public',table:'hw_mentions'},()=>hwCharNoticeRefresh().catch(console.warn)).subscribe();
setInterval(hwNoticeIdleRefresh,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)hwNoticeIdleRefresh()});
window.addEventListener('hw:dev-mentions-refresh',()=>hwCharNoticeRefresh().catch(console.warn));


document.head.insertAdjacentHTML('beforeend','<style>'
 +'.x-nav-link .hw-char-notice-badge{position:absolute;left:32px;top:6px;min-width:18px;height:18px;padding:0 4px;border-radius:99px;background:#e0245e;color:#fff;align-items:center;justify-content:center;font-size:10px;line-height:18px;font-weight:800;box-sizing:border-box;z-index:2;pointer-events:none;box-shadow:0 0 0 2px var(--surface,#fff)}'
 +'.x-nav-link .hw-char-notice-badge[hidden]{display:none!important}'
 +'@media(max-width:700px){.x-nav-link .hw-char-notice-badge{left:calc(50% + 4px);top:0}}'
 +'</style>');


/* Shared authoring autocomplete across developer post/reply composers.
   User-mode and the public player page have their own independent picker. */
const hwDevMentionPick={target:null,start:0,end:0,options:[],current:0,cloud:[],fetched:0,pending:null,composing:false};
const hwDevMentionSelector='#postText,#replyText,#pvComposeInput,#v15PostTextarea,[data-v15-compose-field="text"],[data-cloud-reply-field="body"],[data-cloud-edit-body],.inline-reply-textarea,[data-pv-edit="text"]';
const hwDevMentionMenu=document.createElement('div');
hwDevMentionMenu.id='hw-dev-mention-menu';
hwDevMentionMenu.setAttribute('role','listbox');
hwDevMentionMenu.hidden=true;document.body.appendChild(hwDevMentionMenu);
document.head.insertAdjacentHTML('beforeend','<style>'
 +'#hw-dev-mention-menu{position:fixed;z-index:99999;max-height:260px;overflow-y:auto;overscroll-behavior:contain;background:var(--toolcard,var(--surface,#fff));color:var(--tooltext,var(--ink,#111));border:1px solid var(--toolborder,var(--stroke,#ddd));border-radius:12px;box-shadow:0 10px 32px #0003;padding:4px;box-sizing:border-box}'
 +'#hw-dev-mention-menu[hidden]{display:none!important}'
 +'#hw-dev-mention-menu .hw-dev-mention-choice{box-sizing:border-box;display:flex;gap:10px;align-items:center;width:100%;border:0;background:transparent;color:inherit;padding:8px;border-radius:8px;text-align:left;cursor:pointer}'
 +'#hw-dev-mention-menu .hw-dev-mention-choice:hover,#hw-dev-mention-menu .hw-dev-mention-choice.active{background:var(--hover,rgba(128,128,128,.09))}'
 +'#hw-dev-mention-menu .hw-dev-mention-avatar{width:36px;height:36px;flex:0 0 36px;object-fit:cover;border-radius:50%;background:#cbd5df;display:flex;align-items:center;justify-content:center;font-size:15px;color:#334155}'
 +'#hw-dev-mention-menu .hw-dev-mention-hint{position:sticky;top:0;z-index:1;padding:7px 8px;font-size:12px;opacity:.8;background:var(--toolcard,var(--surface,#fff));border-bottom:1px solid var(--toolborder,var(--stroke,#ddd))}'
 +'#hw-dev-mention-menu .hw-dev-mention-choice strong{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
 +'#hw-dev-mention-menu .hw-dev-mention-choice small{display:block;font-size:12px;opacity:.7}'
 +'</style>');
function hwDevMentionCandidates(query){
 const q=String(query||'').toLocaleLowerCase();
 const all=[...hwDevMentionPick.cloud,...(state.people||[]).filter(p=>p.handle&&String(p.id)!=='sample_my_account'&&!String(p.id||'').startsWith('legacy_commenter_'))
  .map(p=>({id:p.id,handle:p.handle,name:p.name||p.handle,avatar:p.avatar||'',kind:'character'}))];
 const handles=new Map();
 for(const p of all){
  const key=String(p.handle||'').replace(/^@/,'').toLowerCase();
  if(!key||handles.has(key))continue;
  handles.set(key,{...p,handle:key});
 }
 return [...handles.values()].filter(p=>p.handle.includes(q)||String(p.name||'').toLocaleLowerCase().includes(q))
 .sort((a,b)=>a.name.localeCompare(b.name,'zh-CN')||a.handle.localeCompare(b.handle));
}
async function hwDevMentionFetchPeople(force=false){
 const H=window.HWCloud;
 // Profile and public-cast reads are public; admin status can initialize later.
 if(!H?.client||state.clientMode!=='developer')return;
 if(hwDevMentionPick.pending)return hwDevMentionPick.pending;
 if(!force&&Date.now()-hwDevMentionPick.fetched<120000)return;
 hwDevMentionPick.pending=(async()=>{
  const results=await Promise.allSettled([
   H.client.from('hw_profiles').select('id,handle,display_name,avatar_url').limit(1000),
   H.client.from('hw_characters').select('id,handle,name,avatar_url').limit(1000),
   H.client.from('hw_site_settings').select('value').eq('key','public_cast_ids').maybeSingle()
  ]);
  const [profiles,chars,cast]=results.map(result=>result.status==='fulfilled'?result.value:{error:result.reason});
  const profilesOk=!profiles.error,castOk=!chars.error&&!cast.error;
  if(!profilesOk)console.warn('开发端 @ 玩家名单读取失败',profiles.error);
  if(!castOk)console.warn('开发端 @ 公开角色名单读取失败',chars.error||cast.error);
  if(!profilesOk&&!castOk)throw new Error('开发端 @ 云端名单暂不可用');
  const previous=hwDevMentionPick.cloud;
  const official=new Set(Array.isArray(cast.data?.value)?cast.data.value.map(String):[]);
  hwDevMentionPick.cloud=[
   ...(castOk?(chars.data||[]).filter(p=>official.has(String(p.id)))
      .map(p=>({id:p.id,handle:p.handle,name:p.name||p.handle,avatar:p.avatar_url||'',kind:'character'}))
      :previous.filter(p=>p.kind==='character')),
   ...(profilesOk?(profiles.data||[]).map(p=>({id:p.id,handle:p.handle,name:p.display_name||p.handle,avatar:p.avatar_url||'',kind:'user'}))
      :previous.filter(p=>p.kind==='user'))
  ];
  hwDevMentionPick.fetched=Date.now();
  if(hwDevMentionPick.target?.isConnected)hwDevMentionUpdate(hwDevMentionPick.target);
 })().catch(e=>{console.warn('开发端 @ 人物列表暂不可用',e)})
 .finally(()=>{hwDevMentionPick.pending=null});
 return hwDevMentionPick.pending;
}
function hwDevMentionClose(){
 hwDevMentionMenu.hidden=true;hwDevMentionPick.options=[];hwDevMentionPick.target=null;
}
function hwDevMentionPosition(){
 const area=hwDevMentionPick.target;
 if(!area||!area.isConnected){hwDevMentionClose();return}
 const rect=area.getBoundingClientRect(),spaceBelow=window.innerHeight-rect.bottom;
 const width=Math.max(190,Math.min(rect.width,window.innerWidth-20));
 hwDevMentionMenu.style.width=width+'px';
 hwDevMentionMenu.style.left=Math.max(10,Math.min(rect.left,window.innerWidth-width-10))+'px';
 const height=Math.min(hwDevMentionMenu.scrollHeight,260);
 hwDevMentionMenu.style.top=(spaceBelow>=Math.min(180,height)||spaceBelow>=window.innerHeight-rect.top?Math.max(8,rect.bottom+5):Math.max(8,rect.top-height-5))+'px';
}
function hwDevMentionUpdate(area){
 if(state.clientMode!=='developer'||hwDevMentionPick.composing||!area?.matches?.(hwDevMentionSelector)){hwDevMentionClose();return}
 const pos=area.selectionStart,before=area.value.slice(0,pos);
 const match=/(^|[^a-z0-9_@.])@([a-z0-9_]{0,50})$/i.exec(before);
 if(!match){hwDevMentionClose();return}
 const choices=hwDevMentionCandidates(match[2]);
 hwDevMentionPick.target=area;hwDevMentionPick.start=pos-match[2].length-1;hwDevMentionPick.end=pos;
 hwDevMentionPick.options=choices;hwDevMentionPick.current=0;
 hwDevMentionMenu.innerHTML=(choices.length>5?'<div class="hw-dev-mention-hint">共 '+choices.length+' 位，可滚动查看更多，也可继续输入筛选</div>':'')+choices.map((p,i)=>{
  const pic=p.avatar?'<img class="hw-dev-mention-avatar" src="'+esc(p.avatar)+'" alt="">'
    :'<span class="hw-dev-mention-avatar">'+esc(String(p.name||'?').slice(0,1))+'</span>';
  return '<button type="button" role="option" aria-selected="'+(i===0)+'" class="hw-dev-mention-choice'+(i===0?' active':'')+'" data-mention-index="'+i+'">'+pic
   +'<span style="min-width:0"><strong>'+esc(p.name)+'</strong><small>@'+esc(p.handle)+'</small></span></button>';
 }).join('');
 hwDevMentionMenu.hidden=!choices.length;
 if(choices.length)hwDevMentionPosition();
}
function hwDevMentionInsert(i){
 const area=hwDevMentionPick.target,choice=hwDevMentionPick.options[i];
 if(!area?.isConnected||!choice)return hwDevMentionClose();
 const next=area.value.slice(0,hwDevMentionPick.start)+'@'+choice.handle+' '+area.value.slice(hwDevMentionPick.end);
 const caret=hwDevMentionPick.start+choice.handle.length+2;
 hwDevMentionClose();
 area.value=next;area.focus({preventScroll:true});area.setSelectionRange(caret,caret);
 area.dispatchEvent(new Event('input',{bubbles:true}));
}
document.addEventListener('input',e=>{
 if(state.clientMode!=='developer')return;
 if(e.target?.matches?.(hwDevMentionSelector)){
  hwDevMentionUpdate(e.target);
  if(Date.now()-hwDevMentionPick.fetched>=120000)hwDevMentionFetchPeople().catch(console.warn);
 }
},true);
document.addEventListener('keydown',e=>{
 if(state.clientMode!=='developer'||e.isComposing||hwDevMentionPick.composing||e.target!==hwDevMentionPick.target||hwDevMentionMenu.hidden)return;
 const opts=hwDevMentionPick.options;
 if(!opts.length)return;
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();hwDevMentionPick.current=(hwDevMentionPick.current+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length;
  hwDevMentionMenu.querySelectorAll('[data-mention-index]').forEach((node,i)=>{
   node.classList.toggle('active',i===hwDevMentionPick.current);node.setAttribute('aria-selected',String(i===hwDevMentionPick.current));
  });
  hwDevMentionMenu.querySelector('[data-mention-index="'+hwDevMentionPick.current+'"]')?.scrollIntoView({block:'nearest'});
 }else if(e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();hwDevMentionInsert(hwDevMentionPick.current)}
 else if(e.key==='Escape'){e.preventDefault();hwDevMentionClose()}
},true);
hwDevMentionMenu.addEventListener('pointerdown',e=>{if(e.target.closest('[data-mention-index]'))e.preventDefault()});
hwDevMentionMenu.addEventListener('click',e=>{
 const button=e.target.closest('[data-mention-index]');if(button)hwDevMentionInsert(Number(button.dataset.mentionIndex));
});
document.addEventListener('pointerdown',e=>{
 if(!hwDevMentionMenu.contains(e.target)&&e.target!==hwDevMentionPick.target)hwDevMentionClose();
},true);
document.addEventListener('compositionstart',e=>{if(e.target.matches?.(hwDevMentionSelector))hwDevMentionPick.composing=true},true);
document.addEventListener('compositionend',e=>{if(e.target.matches?.(hwDevMentionSelector)){hwDevMentionPick.composing=false;hwDevMentionUpdate(e.target)}},true);
document.addEventListener('click',e=>{
 if(e.target.matches?.(hwDevMentionSelector))hwDevMentionUpdate(e.target);
},true);
window.addEventListener('scroll',()=>{if(!hwDevMentionMenu.hidden)hwDevMentionPosition()},true);
window.addEventListener('resize',()=>{if(!hwDevMentionMenu.hidden)hwDevMentionPosition()});
window.addEventListener('hw:dev-mentions-refresh',()=>hwDevMentionFetchPeople(true).catch(console.warn));
hwDevMentionFetchPeople().catch(console.warn);

// V43: unify developer home and selected-character profile navigation.
// The last render wrapper wins over old template/home preview wrappers.
function hwDevRenderCharacterProfile(){
 if(state.clientMode!=='developer'||state.viewMode!=='profile')return;
 hwDevFeedPage='local-profile';
 hwCharNotice.shown=false;
 renderShell();
 $('feedContent').innerHTML=pvProfileHTML().replace(/<img\b(?![^>]*\bloading=)/gi,'<img loading="lazy" decoding="async"');
 $('postHeader').textContent=pvOwner()?.name||'个人主页';
 $('backArrow').innerHTML=icon('back','backicon');
 pvFillControls();
 hwDevMusicRefreshGallery();
 const links=$('xNavLinks').querySelectorAll('.x-nav-link');
 links.forEach((link,i)=>{
  link.classList.toggle('active',i===5);
  if(i===0||i===5){
   link.dataset.pvNav=i===5?'profile':'thread';
   link.setAttribute('role','button');link.tabIndex=0;
   link.style.cursor='pointer';
  }
 });
}
const hwDevRenderBeforeProfileFix=render;
render=function(){hwDevRenderBeforeProfileFix();hwDevRenderCharacterProfile()};
const hwDevPreviewBeforeProfileFix=renderPreviewOnly;
renderPreviewOnly=function(){hwDevPreviewBeforeProfileFix();hwDevRenderCharacterProfile()};
function hwDevNavigateSelectedProfile(){
 state.clientMode='developer';
 if(!personById(state.profileSelected))pvEnsure();
 state.viewMode='profile';state.profileTab='posts';state.hwSelectedPost=null;
 hwDevFeedPage='local-profile';hwDevFeedFocus='';
 hwCharNotice.shown=false;
 render();persist();
 $('previewZone')?.scrollTo?.({top:0,behavior:'instant'});
}
function hwDevNavigateHome(){
 state.clientMode='developer';state.viewMode='thread';state.hwSelectedPost=null;
 hwDevFeedPage='home';hwDevFeedFocus='';hwDevFeedExpanded='';
 hwCharNotice.shown=false;
 render();persist();
 $('previewZone')?.scrollTo?.({top:0,behavior:'instant'});
}
// Handle these controls BEFORE historic click handlers that can re-open the home feed.
document.addEventListener('click',e=>{
 if(state.clientMode!=='developer')return;
 const leftProfile=e.target.closest('#pvShowProfile,#pvProfileMode');
 const leftHome=e.target.closest('#pvShowThread,#pvThreadMode');
 const nav=e.target.closest('#xNavLinks .x-nav-link');
 const links=nav?$('xNavLinks').querySelectorAll('.x-nav-link'):null;
 const profileIcon=nav&&nav===links[5];
 const homeIcon=nav&&nav===links[0];
 const selectedAvatar=!!e.target.closest('#navUser');
 if(leftProfile||profileIcon||selectedAvatar){
  e.preventDefault();e.stopImmediatePropagation();
  hwDevNavigateSelectedProfile();return;
 }
 if(leftHome||homeIcon){
  e.preventDefault();e.stopImmediatePropagation();
  hwDevNavigateHome();
 }
},true);
document.addEventListener('keydown',e=>{
 if(state.clientMode!=='developer'||!['Enter',' '].includes(e.key))return;
 const nav=e.target.closest('#xNavLinks .x-nav-link');
 if(!nav)return;
 const links=$('xNavLinks').querySelectorAll('.x-nav-link');
 if(nav===links[5]||nav===links[0]){
  e.preventDefault();e.stopImmediatePropagation();
  if(nav===links[5])hwDevNavigateSelectedProfile();else hwDevNavigateHome();
 }
},true);

// V44: preserve developer navigation and viewport across browser refreshes.
// Session-only UI metadata: no posts, media blobs or extra Supabase queries.
const hwDevResumeKey='hw-dev-view-resume-v44';
let hwDevLandingInteracted=false,hwDevLandingApplied=false;
let hwDevResumeRestoring=false,hwDevResumeTimer=0;
function hwDevResumeRead(){
 try{
  const data=JSON.parse(sessionStorage.getItem(hwDevResumeKey)||'null');
  return data&&data.version===1&&typeof data.page==='string'?data:null;
 }catch(e){return null}
}
function hwDevResumeSave(){
 if(hwDevResumeRestoring||state.clientMode!=='developer')return;
 const viewport=$('previewZone');
 const snapshot={
  version:1,
  page:state.viewMode==='profile'?'local-profile':hwDevFeedPage,
  mode:state.viewMode,
  profileSelected:state.profileSelected||'',
  profileTab:state.profileTab||'posts',
  focus:hwDevFeedFocus||'',
  expanded:hwDevFeedExpanded||'',
  playerId:hwDevPlayerProfileId||'',
  playerTab:hwDevCloudProfileTab||'posts',
  returnPage:hwDevCloudReturn||'home',
  shown:hwDevFeedShown,
  scrollY:Math.max(0,window.scrollY||0),
  previewTop:Math.max(0,viewport?.scrollTop||0)
 };
 try{sessionStorage.setItem(hwDevResumeKey,JSON.stringify(snapshot))}catch(e){}
}
function hwDevResumeSchedule(){
 if(hwDevResumeRestoring||state.clientMode!=='developer')return;
 clearTimeout(hwDevResumeTimer);
 hwDevResumeTimer=setTimeout(hwDevResumeSave,140);
}
document.addEventListener('pointerdown',e=>{
 if(e.isTrusted)hwDevLandingInteracted=true;
},{capture:true,passive:true});
document.addEventListener('keydown',e=>{
 if(e.isTrusted)hwDevLandingInteracted=true;
},true);
document.addEventListener('click',()=>setTimeout(hwDevResumeSchedule,0),true);
document.addEventListener('change',()=>setTimeout(hwDevResumeSchedule,0),true);
document.addEventListener('scroll',e=>{
 if(e.target===$('previewZone')||e.target===document)hwDevResumeSchedule();
},true);
window.addEventListener('scroll',hwDevResumeSchedule,{passive:true});
window.addEventListener('pagehide',()=>{clearTimeout(hwDevResumeTimer);hwDevResumeSave()});
document.addEventListener('visibilitychange',()=>{
 if(document.visibilityState==='hidden'){clearTimeout(hwDevResumeTimer);hwDevResumeSave()}
});
function hwDevResumeScroll(saved){
 const viewport=$('previewZone');
 if(viewport)viewport.scrollTop=Math.max(0,Math.min(saved.previewTop||0,viewport.scrollHeight-viewport.clientHeight));
 window.scrollTo({top:Math.max(0,saved.scrollY||0),left:0,behavior:'instant'});
}
function hwDevEnsureInitialHome(){
 if(hwDevLandingApplied||state.clientMode!=='developer')return;
 const saved=hwDevResumeRead();
 if(hwDevLandingInteracted&&!saved)return;
 hwDevLandingApplied=true;
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 if(saved){
  hwDevResumeRestoring=true;
  if(saved.mode==='profile'||saved.page==='local-profile'){
   state.viewMode='profile';
   if(saved.profileSelected&&personById(saved.profileSelected))state.profileSelected=saved.profileSelected;
   state.profileTab=['posts','replies','media','likes'].includes(saved.profileTab)?saved.profileTab:'posts';
   hwDevFeedPage='local-profile';
  }else{
   state.viewMode=saved.mode==='thread'?'thread':state.viewMode;
   hwDevFeedPage=['home','post','player-profile',''].includes(saved.page)?saved.page:'home';
   if(hwDevFeedPage==='post'&&!saved.focus)hwDevFeedPage='home';
   hwDevFeedFocus=saved.focus||'';
   hwDevFeedExpanded=saved.expanded||'';
   hwDevPlayerProfileId=saved.playerId||'';
   hwDevCloudProfileTab=saved.playerTab||'posts';
   hwDevCloudReturn=saved.returnPage||'home';
   hwDevFeedShown=Math.max(24,Math.min(240,Number(saved.shown)||24));
  }
  render();
  requestAnimationFrame(()=>{
   hwDevResumeScroll(saved);
   requestAnimationFrame(()=>{
    hwDevResumeScroll(saved);
    hwDevResumeRestoring=false;
    hwDevResumeSave();
   });
  });
  // Cloud metadata may arrive after the first paint; adjust the viewport
  // once when it does, without forcing an additional network request.
  const adjust=()=>requestAnimationFrame(()=>hwDevResumeScroll(saved));
  window.addEventListener('hw-dev-cloud-refreshed',adjust,{once:true});
  setTimeout(()=>window.removeEventListener('hw-dev-cloud-refreshed',adjust),8000);
 }else{
  if(hwDevLandingInteracted||state.viewMode==='profile')return;
  hwDevFeedPage='home';
  hwDevFeedFocus='';
  hwDevFeedExpanded='';
  state.hwSelectedPost=null;
  state.viewMode='thread';
  syncFields();
  render();
  requestAnimationFrame(()=>window.scrollTo({top:0,left:0,behavior:'instant'}));
  hwDevResumeSave();
 }
 // Existing cloud feed cache and subscription handle updates on their own.
}
if(document.readyState==='complete')setTimeout(hwDevEnsureInitialHome,0);
else window.addEventListener('load',hwDevEnsureInitialHome,{once:true});

})();
