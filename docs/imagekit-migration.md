# 霍格沃茨 ImageKit 零付费媒体迁移（安全准备分支）

## 2026-11-30 第二阶段：管理员媒体复制页面

- 通过 HTTPS 地址 https://ceciliageng64-wq.github.io/hogwarts-social/imagekit-migration.html 打开新建的独立管理员控制页；它已作为单独 HTML 文件发布到主站，但未接入普通玩家导航。
- 新增安全接口 hw-imagekit-migrate（JWT + hw_admins 管理员检查），仅提供 status/check/copy 操作，不支持删除文件、不修改玩家帖子媒体地址。
- 数据库表 public.hw_imagekit_media_copy 已通过数据库迁移快照 2,335 张公开图片 + 3 个音频的路径和大小，初始 copied=0；此表只是**文件元数据清单，不是真实文件备份**。
- 管理页面须先以原开发端管理员身份登录，再点击「验证 ImageKit 连接」，成功后才可「开始安全复制」；无需把密钥发给助手。
- 复制期间应保持页面打开，重复点击/刷新可查看进度。使用者可以按暂停；云端记录已成功复制的文件，之后继续。原 Supabase 文件始终不删。
- ImageKit 从 Supabase 的 PUBLIC Storage URL 拉取原始二进制，校验 ImageKit 返回的 URL 与文件大小；个别失败转为 error 状态并保留原图，待人工检查。真正的内容哈希逐项对比仍未完成。
- 初次完成所有复制后，不要自动切换数据库、删除旧图片或播放文件。需要再抽查 CDN、备份映射、更新新上传入口和服务端限额。
- 代码模拟测通过了拒绝外站、只读状态、密钥验证与单个复制状态流；尚无实际管理员会话，因此没有做过真实的 ImageKit 私钥验证或远程文件上传。
## 2026-11-30 实施更新（默认关闭）

- 用户确认的公开媒体地址：**https://ik.imagekit.io/hogwartssocial**；已写入客户端适配、服务器函数和离线批量导入工具，不需要再通过聊天发送。
- `hw-imagekit-upload` 已更新为 **v2**；公开 endpoint 固定、JWT 验证开启、`HW_IMAGEKIT_UPLOAD_ENABLED` 仍未启用，全部真实上传继续被拒绝。
- 现在只有一个 ImageKit 账户私钥需要由用户本人安全配置：Supabase Dashboard → Edge Functions → Secrets → 增加密钥 `IMAGEKIT_PRIVATE_KEY`。**只填写到 Supabase 的 Secrets 表单，切勿发送给助手或提交 GitHub。**
- 此步骤并不启用迁移；**不要设置** `HW_IMAGEKIT_UPLOAD_ENABLED=true`。限速审计表和完整源文件备份尚未建立。


- 迁移分支已增加 **assets/js/imagekit-media.js**。上传功能硬编码关闭（ENABLED=false），只有完成验收后才启用。
- user.html / assets/js/cloud-client.js 已准备图片上传适配；assets/js/cloud-admin.js / assets/js/dev-music-library.js 已准备音频入口适配；正式 main 分支没有改动。
- 已在 Supabase 部署 Edge Function **hw-imagekit-upload v2**，verify_jwt=true，但 HW_IMAGEKIT_UPLOAD_ENABLED 没有启用，实际上传被拒绝。后端私钥不会返回浏览器。
- tools/imagekit/upload-audit-table.sql 为限速审计表准备脚本，**未在生产数据库执行**。接口未启用，限速表不存在时依然拒绝实际上传。
- 已完成 JavaScript 静态语法检查。尚未实际备份或迁移任何原始文件，没有更改数据库 URL 或删除文件。
- 已配置 ImageKit 公开 URL Endpoint；由账号主人自行在 Supabase Edge Functions → Secrets 安全填写 IMAGEKIT_PRIVATE_KEY。私钥不能发送到聊天或 GitHub。
- ImageKit Forever Free、真实上传测试、备份和 URL 映射核验完成前禁止启用迁移开关。
- Secrets 设置入口：https://supabase.com/dashboard/project/jxviljkxbcucytmxqviu/functions/secrets


状态：**仅迁移准备；没有启用 ImageKit；没有修改数据库媒体 URL；没有删除任何生产文件。**
生产站点继续运行在 main 分支，原有 Supabase Auth / Postgres / Storage 保持不变。

## 目前经过只读审计的库存（2026-11-30）

- Supabase Auth 玩家：37；帖子和评论：1,074。
- hw-public：2,335 个文件，约 183.26 MiB。
- hw-audio：3 个文件，约 27.09 MiB。
- hw-private：0 个文件（早前已按要求取消私聊，不参与迁移）。
- 数据库核心字段直接引用约 301 个不同公开图像文件；剩余的文件**不能据此判定为无用**。
- public.hw_site_settings 的 JSON 内容还包含旧媒体 URL，后续须替换；帖子 metrics 也可能包含截图/引用图片快照。
- 原音乐入口散布于 assets/js/dev-music-library.js 和 assets/js/cloud-admin.js，未来改上传路径不能遗漏。
- 客户端 user.html 自带 HWCloud 实现；开发端 assets/js/cloud-client.js 有另一份 HWCloud 实现，两份上传代码最终必须一起切换。

## 不付费的边界

仅使用 ImageKit 的 **Complete Media Processing + DAM / Forever free（$0）**，不是 DAM-only 套餐。官方列出 20 GB/月媒体带宽、3 GB 存储；达到对应上限会停止媒体分发/新文件上传；ImageKit 月度额度每个公历月 1 日重置。不要绑定信用卡、开通 Lite/Pro 或启用可能计费的付费功能。官方网址：https://imagekit.io/plans/

Supabase 仍存在 **数据库流量、Auth、Realtime** 的独立免费限额，媒体迁移不保证整个项目绝对不停机；应用层面应监控 Supabase Usage。

## 目前安全地完成的事情

1. 建立单独的 GitHub 迁移分支，不修改 main。
2. 准备只读库存导出与原始媒体二进制备份工具 tools/imagekit/backup.mjs。
3. 准备导入 ImageKit 的断点续传映射工具 tools/imagekit/import.mjs。
4. 准备仅生成 SQL、不自动执行的工具 tools/imagekit/prepare-sql.mjs。
5. 把 .imagekit-backup/ 和 .env 等敏感目录加入 .gitignore。

**重要：备份程序尚未运行、原文件尚未复制。不能把这些工具的存在误认为已经有完整备份。**

## 需要的账户操作（唯一需要本人手动完成的前置步骤）

1. 自行在 https://imagekit.io/plans/ 开设 Forever free 账户，确认后台实际显示 $0。
2. 在 ImageKit Developer Options → API Keys 里找 **URL Endpoint**、**Public Key** 和 **Private Key**。
3. Private Key 绝不能发到聊天、提交 GitHub、上传到网站前端，之后只在本机环境或 Supabase Edge Function Secrets 中保存。Public Key 和 URL Endpoint 可以用于客户端配置。
4. 首次先人工上传一张不涉及隐私的测试图，确认免费账户能正常分发图片、不会收费。

## 迁移操作顺序（Node.js 20+；在本机执行）

所有操作都从 GitHub 仓库根目录执行。下文出现的变量值请在**本机私密终端**中填写；不要把真实 API 密钥保存在脚本文件或公开仓库中。

### A. 完整媒体备份（不会修改源文件）

配置 SUPABASE_SERVICE_ROLE_KEY、SUPABASE_URL 环境变量。Service Role Key 只能在私密的本地终端使用，绝不能交给 GitHub Pages。

依次执行：

    node tools/imagekit/backup.mjs inventory
    node tools/imagekit/backup.mjs backup
    node tools/imagekit/backup.mjs verify

备份会保存在 .imagekit-backup/，包括 inventory.json、backup-checksums.json 和 files/ 下的真实原始文件。注意：保存源图片字节需要约 210 MiB 以上的磁盘可用空间；建议保留额外余量。

备份完成后再重新执行一次 inventory 核对迁移期间是否有新上传。如果有变化，重新执行 backup 和 verify。任何阶段失败应停止，不可进入切换。

### B. 导入 ImageKit（只复制，不修改数据库）

只在本机私有终端配置 IMAGEKIT_PRIVATE_KEY。公开媒体 URL 已固定为 https://ik.imagekit.io/hogwartssocial，不需要额外配置 IMAGEKIT_URL_ENDPOINT。

先查状态：

    node tools/imagekit/import.mjs status

再执行复制：

    node tools/imagekit/import.mjs upload
    node tools/imagekit/import.mjs verify

每个成功导入会立刻写入私有 imagekit-map.json（原对象、文件 ID、新 URL、大小和 SHA-256），中断后可以继续，不会有意覆盖目标已存在的文件。碰到大小不匹配、限额或认证失败就停止。

验证程序目前核对**本地备份的 SHA-256 + 上传 API 返回的文件 ID/文件大小**；它**并未下载和重新哈希所有 ImageKit CDN 对象**。数据库切换前仍须抽查有代表性的图片和 MP3 在 CDN 的实际访问效果。

### C. 准备数据库切换 SQL（只生成，不运行）

在 B 完成并通过后运行：

    node tools/imagekit/prepare-sql.mjs

生成私有文件：

- .imagekit-backup/apply-urls.sql：按精确旧 URL 更新帖子、用户头像、人物头像、音乐及已知 JSON 字段。
- .imagekit-backup/rollback-urls.sql：相反方向的地址回滚。

**两个文件都不能自动执行。** 必须先对数据库（含 auth.users 和相关业务表）单独做好可恢复备份，在测试环境检查 SQL、核对引用、验证新旧 URL 后才能执行。不要在迁移前的数据库备份尚未完成时更改任何 URL。

### D. 最后才切换线上上传入口

已新增并部署**默认禁用且需要 JWT 验证**的 ImageKit 服务器上传接口 hw-imagekit-upload，待配额审核表、密钥和测试验证通过后才考虑启用。Private Key 应放在 Supabase Edge Function Secrets，不能在浏览器中；不要开放匿名签名服务。

同时检查下列入口：

- user.html：玩家头像、封面、图文帖子及评论图片。
- assets/js/cloud-client.js：开发端通用图片上传。
- assets/js/cloud-admin.js：开发者角色帖子、音乐贴和封面。
- assets/js/dev-music-library.js：独立音乐库的 MP3 / 封面。
- assets/js/cloud-admin.js 的同步缓存 hw-cloud-uploaded-images-v1：未来防止同步覆盖已迁移 URL。
- user.html / index.html 注册的 hw-media-sw.js：浏览器缓存目前只缓存 hw-public，最终要适配 ImageKit 新 URL。
- 截图、大图预览、音乐播放、分享、圣诞模式：测试全部正常。

切换上传服务的**启用开关默认关闭**，若 ImageKit 不可用，不能产生损坏的新数据库引用；绝不可将上传失败伪装为发布成功。

## 上线验收清单

- 完整源文件库存与备份哈希核验通过，文件总数与迁移开始时一致；新文件在过渡期单独捕获。
- ImageKit 上传响应的文件 ID、原始大小逐一对应，关键图片/GIF/MP3 的实际 CDN 内容可以访问。
- 全部新旧媒体 URL 映射独立备份（至少两份，且均非公开 GitHub 仓库）。
- Supabase Auth 的 37 个注册用户、原帖与评论、点赞、关注关系没有被删除或重置。
- 新玩家注册、发图、编辑头像/封面、开发者发帖与上传音乐都通过端到端测试。
- 手机及电脑上的长图、截图、播放器、圣诞装饰和暗/亮色 UI 均正常。
- 图片/音频不再反复从 Supabase hw-public / hw-audio 读取，观察两个服务的 Usage。
- 至少经过一段稳定观察期才考虑清理旧 Supabase 文件；未获新一轮删除授权前**绝不删除**。

## 恢复策略

如果 URL 切换造成显示问题，首先停止新媒体写入并保留新发布数据，检查具体失败引用；通过事先生成的旧/新映射执行有条件回滚。切忌直接恢复一份旧数据库快照覆盖迁移期间玩家的新帖子或账号。

本分支只是安全准备；**没有 ImageKit 账户、没有私钥、没有备份就不进行生产切换**。
