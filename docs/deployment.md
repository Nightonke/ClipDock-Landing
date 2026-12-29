# ClipDock 正式部署

## 2026-12-29 香港 CDN 证书已恢复

腾讯云已为 `assets-cn.clipdock.video` 签发并部署免费 RSA 证书 `dWc4QsQP`，控制台到期时间为 2027-03-29 19:59:59（UTC+8）。公网证书、主清单、地区 307 跳转、四段视频的 206 响应和 CORS 均已验证。未开通付费托管或自动续期。

下次续期时，在腾讯云 SSL 控制台申请同域名免费证书，按当次验证信息为 Cloudflare 的 `_dnsauth.assets-cn` 添加 TXT。等签发完成，在「内容分发网络 → 证书管理 → 证书配置」中对该域名点击「更新」，选择已托管的新证书。确认公网证书已切换，并检查两端清单。如果此前触发了同源回退，重新部署主站。

## 2026-12-29 首页演示视频

首页视频在主站 `public/demos/*.mp4` 和独立的 CDN 版本 `2e125bcdc1fe5b24` 各有一份，字节相同。首次访问只请求第一段 `share-link`，它和封面复用主站连接，避免地区跳转。其余三段优先使用 CDN。功能区在距视口 320px 时加载封面，进入视口后才设置视频地址，离开时暂停。轮播仅在当前段已缓冲至结尾、剩余不超过 3 秒且浏览器未报告节省流量或慢速网络时预取下一段的元数据。

首页的 4 份静音 H.264 文件共 4,984,954 字节，宽度 540px。保留 `public/assets/demos` 中的原始录屏供教程和旧版本使用。首页副本通过同名文件匹配九种语言的字幕。替换原片时同步检查帧数、字幕和封面，可用以下命令生成新副本（已存在的文件会询问是否覆盖）。

```sh
for src in public/assets/demos/*.mp4; do
  ffmpeg -i "$src" -an -vf scale=540:1170:flags=lanczos -c:v libx264 -threads 5 -preset slow \
    -pix_fmt yuv420p -crf 22 -maxrate 1000k -bufsize 500k -movflags +faststart "public/demos/$(basename "$src")"
done
```

更换首页录屏时，运行 `node scripts/prepare-media.mjs --demos`。它把四个 MP4 和清单打包到 `.deploy/demos/releases/<版本>/`。用 `npm run media:publish:r2 -- --demos --dry-run` 核对对象，去掉 `--dry-run` 可用 Wrangler 上传。也可在 R2 和香港 COS 两端的 `releases/` 目录上传整个版本文件夹。核对两个域名的清单、每个视频的完整 SHA-256、分段响应和 MIME 后，更新 `deployment.json` 的 `demoBaseUrl` 并运行 `npm run build:production`。请保留已发布版本，不要覆盖。

本次 R2 网页端上传的压缩视频响应为 `max-age=14400`，腾讯云为 `public, max-age=31536000, immutable`。两个版本分别校验。若镜像证书失效，正式构建将两个版本一起切回同源。浏览器播放失败时，第一段视频切到 CDN，其余三段切回主站。

## 2026-12-29 素材镜像证书故障

区域镜像 assets-cn.clipdock.video 的证书于 12 月 7 日到期。CDN 会按地区重定向，主域名地址也可能把访客带到这个镜像。构建仍须验证 R2 主清单、素材版本和原始文件。如果镜像清单的 TLS 证书校验失败（curl 60），本次页面使用 GitHub Pages 已随站发布的同源素材，并对 dist/assets 中的每个文件核对 SHA-256。禁止忽略证书错误。主清单校验失败、文件差异及其他镜像异常仍会中止发布。

镜像证书续期后，下一次正式构建会在两份清单均通过时恢复 CDN 地址。复核实际分流、视频 Range 请求和跨域响应。

## 2026-11-10 R2 迁移

- 当前素材版本为 `8a6f5e8619a1cdbc`，527 个对象（含清单），55,826,150 字节。图片已按免费额度优化；R2 与腾讯云香港镜像均逐文件校验 SHA-256。
- `assets.clipdock.video` 使用 R2；Cloudflare 负责大陆地区分流、527 条原当前版本地址跳转和 `www` 跳转。主站继续使用 GitHub Pages。
- 历史版本已离线备份，不迁入 R2。旧云资源暂留以兼容 DNS 缓存和回退，清理后仅保留离线历史；Vercel Pro 尚未取消。Vercel 临时兼容部署为 `dpl_BiBbbY1bcmc2njzMzpLKbqfpifPi`，包含切换前后两个当前版本。
- 真实 Chrome 已验证新旧地址、CORS、206 Range、视频拖动及播放；两端 HTTPS 正常。未进行中国大陆实际网络测速。

## 2026-09-10 法语上线

- 实现提交 [`073fa29`](https://github.com/Nightonke/ClipDock-Landing/commit/073fa297178b44e7a949d462fca13a786e024a72) 已推送 `main`；[Actions #22](https://github.com/Nightonke/ClipDock-Landing/actions/runs/34437271063) 构建与 GitHub Pages 部署成功。
- [法语首页](https://clipdock.video/fr/)、教程索引、41 篇教程和两页法律正文已上线。当前共九种语言，正式构建 406 页、sitemap 405 条 URL；保持素材版本 `c5dcf79585974e0e`，两端各 526 个素材清单校验一致。
- 45 个法语页面均返回 200，线上 HTML 与本地正式构建逐字节一致，两个 sitemap 文件也完全一致；手机与桌面显示、5 个视频元素、教程图片及语言切换复查通过。完整记录见[法语交付记录](localization-reports/fr.md)。

## 2026-09-10 德语上线

- 实现提交 [`8355be9`](https://github.com/Nightonke/ClipDock-Landing/commit/8355be97d9cbf9868eb697f29991a12610eb74f8) 已推送 `main`；[Actions #21](https://github.com/Nightonke/ClipDock-Landing/actions/runs/34433655622) 构建与 GitHub Pages 部署成功。
- [德语首页](https://clipdock.video/de/)、教程索引、41 篇教程和两页法律正文已上线。当前共八种语言，正式构建 361 页、sitemap 360 条 URL；保持素材版本 `c5dcf79585974e0e`，两端各 526 个素材清单校验一致。
- 45 个德语页面均返回 200，线上 HTML 与本地正式构建逐字节一致，两个 sitemap 文件也完全一致；手机与桌面布局、5 个视频元素、水印教程图片、手机导航及语言切换复查通过。完整记录见[德语交付记录](localization-reports/de.md)。

## 2026-09-10 巴西葡萄牙语上线

- 实现提交 [`5658a8c`](https://github.com/Nightonke/ClipDock-Landing/commit/5658a8cfaa414bbf13be0b954484158147a5a54a) 已推送 `main`；[Actions #20](https://github.com/Nightonke/ClipDock-Landing/actions/runs/34430159489) 构建与 GitHub Pages 部署成功。
- [巴葡首页](https://clipdock.video/pt-BR/)、教程索引、41 篇教程和两页法律正文已上线。当前共七种语言，正式构建 316 页、sitemap 315 条 URL；保持素材版本 `c5dcf79585974e0e`，两端各 526 个素材清单校验一致。
- 45 个巴葡页面均返回 200，线上 HTML 与本地正式构建逐字节一致，两个 sitemap 文件也完全一致；手机与桌面布局、5 个视频、教程图片及语言切换复查通过。完整记录见[巴葡交付记录](localization-reports/pt-BR.md)。

## 2026-09-10 西班牙语上线

- 实现提交 [`dc38511`](https://github.com/Nightonke/ClipDock-Landing/commit/dc385119676112b1b41d53f0ce4931b5f93fedc0) 已推送 `main`；[Actions #19](https://github.com/Nightonke/ClipDock-Landing/actions/runs/34421604721) 构建与 GitHub Pages 部署成功。
- [西语首页](https://clipdock.video/es/)、教程列表、41 篇教程和两页法律正文已上线。当前共六种语言，正式构建 271 页、sitemap 270 条 URL；保持素材版本 `c5dcf79585974e0e`，两端各 526 个素材清单校验一致。
- 45 个西语页面均返回 200，线上 HTML 与本地正式构建逐字节一致，语言标记、canonical、hreflang、元数据和 sitemap 通过检查；手机与桌面布局、5 个视频、教程图片及语言切换验证通过。完整记录见[西语交付记录](localization-reports/es.md)。

## 2026-09-09 素材校验连接中断修复

- 韩语提交 `916e3c1` 的 [Actions #17](https://github.com/Nightonke/ClipDock-Landing/actions/runs/34370908217) 通过语言与视频恢复检查后，在获取腾讯云 `manifest.json` 时遇到 `curl (56): Connection reset by peer`，因此未部署新页面。
- 两端 CDN 随后均返回 200，`c5dcf79585974e0e` 的 526 个素材清单完全相同；没有发现素材版本不同步。原脚本的 `curl --retry 2` 不覆盖接收数据时连接重置，参见 [curl 重试说明](https://curl.se/docs/manpage.html#--retry)。
- 正式构建统一使用 `scripts/download-published-media.mjs` 下载清单和响应式图片。连接重置、传输不完整、超时和可重试 HTTP 状态最多尝试 4 次，间隔 1 / 2 / 4 秒；连接超时为 10 秒，单次清单 / 图片请求上限分别为 30 / 60 秒。
- 每次尝试独立收集响应，丢弃失败尝试的残缺字节；404 等确定性错误直接失败。仍核对原素材、发布版本、两端清单及图片 SHA-256，不跳过腾讯云检查。
- 新增 `node --test tests/publishedMediaDownload.test.mjs` 并纳入 Actions，使用本地 TCP 服务复现连接重置、半途断流、跳转后 503、404、持续故障与请求超时。
- 本地 6 项故障测试和 `npm run build:production` 通过：226 个页面、225 个 sitemap URL、13,417 个本地引用，两端素材校验及五种语言检查均无错误。

## 2026-09-09 批量下载视频片尾修复

- `batch-playlist.mp4` 无损截取前 19 秒（456 帧），删除约 2.04 秒的黑屏及 CapCut 片尾；保留帧与原视频逐帧校验一致，字幕原有 19 秒结束时间保持不变。
- 素材版本更新为 `c5dcf79585974e0e`，526 个素材中仅此视频发生变化。腾讯云上传 527/527 成功，两端清单及视频 SHA-256 校验一致。
- Vercel 生产部署 `dpl_84YvM27Feb7te6T1KAhg2PCgTKKt` 已包含新版本以及 `1ce0d649b3537c86`、`5061412bf9a8eadd` 两个旧版本。
- 正式构建通过：136 个页面、135 个 sitemap URL、7657 处本地引用；7 项语言检查、4 项视频恢复和 2 项素材分流测试通过。本次仅发布视频修复和素材版本配置。

## 架构与域名

- `clipdock.video`：GitHub Pages；英文首页 `/`、教程 `/articles/`；简体中文首页 `/zh-Hans/`、教程 `/zh-Hans/articles/`；繁体中文首页 `/zh-Hant/`、教程 `/zh-Hant/articles/`。
- `www.clipdock.video`：Cloudflare Redirect Rules 提供 HTTPS 308 跳转到主域名，保留路径与查询参数。
- `assets.clipdock.video`：Cloudflare R2 存储桶 `clipdock-assets` 的自定义域名。
- `assets-cn.clipdock.video`：腾讯云香港 COS + 中国境外 CDN。Cloudflare 按访客地区分流，中国大陆素材请求转到此域名，其他地区由 R2 提供。
- Search Console 使用 `sc-domain:clipdock.video`，保留 DNS 中的 Google TXT 验证记录。

主站和素材是独立的发布目标。腾讯云只镜像官网公开素材，不能上传 `references/`、源码、环境变量或凭据。

## 素材版本与发布顺序

1. 在仓库根目录运行 `npm run media:prepare`。它生成响应式图片、素材清单和 `infrastructure/media-cdn/public/releases/<内容哈希>/`。
2. 将该版本完整上传至腾讯云，并保留相同的 `releases/<版本>/assets/...` 路径及 `manifest.json`。历史版本先做经过 SHA-256 校验的离线备份；本次迁移不向 R2 上传历史版本。
3. 运行 `npm run media:publish:r2 -- --dry-run` 核对待发布范围，再运行 `npm run media:publish:r2`。脚本只上传生成目录中的一个当前版本，设置 MIME 与不可变缓存，并下载每个对象验证 SHA-256。使用已授权的 Wrangler OAuth（系统凭据存储），或显式传入 `CLOUDFLARE_API_TOKEN`；不在仓库保存凭据。`--verify-only` 只检查已上传对象。
4. 确认 R2 正式域名与腾讯云的清单和文件一致，图片正常、视频返回正确 MIME、CORS 及 206 Range 响应。更新 `deployment.json` 的 `mediaBaseUrl`；腾讯云就绪后填入 `tencentOrigin`。更新素材路径时，应先为仍在使用的旧页面配置对应地址跳转，包含响应式图片改名映射。
5. 运行 `npm run build:production`。检查通过后提交并推送 `main`，由 GitHub Actions 发布页面。

普通文案更新不改变素材版本，推送后可直接自动部署。素材更新必须先完成镜像同步，否则流水线会明确失败。当前仓库不保存 COS 或 Cloudflare 密钥，也不创建长期云访问凭据。

正式构建会核对原始素材哈希，并下载、校验已发布的响应式图片后再构建。这样 Mac 与 Linux 使用完全相同的压缩图，避免图片编码器的平台差异引起版本变化。

## 分流与缓存

Cloudflare Single Redirect 仅匹配素材域名的 `/releases/`。地区为 `CN` 时，以 307 跳转到香港 CDN，保留路径和查询参数。迁移前的当前版本 `146bf303502befb6` 先经 Bulk Redirect 映射到优化后的 `8a6f5e8619a1cdbc`，避免旧页面引用失效；该旧前缀因此从地区规则中排除。其他地区使用 R2。规则定义及 527 条地址映射保存在 `infrastructure/media-cdn/`。

不可变素材版本使用 `public, max-age=31536000, immutable`；地区跳转使用 307，不设置缓存时长。Cloudflare 响应头规则为素材及跳转设置 `Access-Control-Allow-Origin: *`，R2 和腾讯云 CDN 也配置此跨域头，以支持视频跨域续传。主站保留本地素材副本；紧急时使用 `npm run build` 可构建不依赖素材子域名的版本。

## 上线检查

- `scripts/verify-site.py` 检查生成页面的本地链接、素材路径、canonical、教程索引、截图占位和 sitemap。
- 教程仅在 `screenshotsReady` 为真时开放索引。当前英语、简体中文、繁体中文各 41 篇教程截图齐备；保留各篇的实测限制说明。
- 发布语言为英语、简体中文和繁体中文，教程逐篇对应；旧功能/场景模板仍不生成。
- `scripts/verify-locales.py` 检查各语言文案完整性、41 篇三语覆盖、步骤/截图数量及双向 hreflang。
- `/privacy/`、`/terms/` 及各已发布语言的对应路径直接展示完整站内正文，具有对应语言的 canonical、hreflang，并收录到 sitemap。
- 上线后提交 `https://clipdock.video/sitemap-index.xml`，检查 Google 的抓取结果。提交不代表立即收录。

## 回退

腾讯云出现异常时，停用 Cloudflare 的大陆地区跳转规则，所有地区暂时使用 R2。历史版本以已校验的离线备份为长期保留方式；清理旧云资源后，回退到旧素材版本前，先恢复对应资源并校验，再发布页面。紧急时使用本地素材构建并发布 GitHub Pages。旧 Vercel 部署在 DNS 缓存过渡期间继续兼容旧解析；新解析使用 Cloudflare。确认缓存过渡结束后再清理旧云部署及评估取消 Pro。

## 维护事项

用户已确认 COS 及 CDN HTTPS 计费条款，HTTPS 与香港分流已开启。免费证书到期前需要重新申请并部署，不能仅申请而不下发。站内法律页发布后，App Store Connect 中登记的旧法律链接可更新到 clipdock.video，详见 [法律页面维护](legal-pages.md)。

## 2026-09-08 发布记录

- 正式部署提交 `ad4bde5`，GitHub Actions 构建及发布成功。主域名 HTTPS 有效，已开启 HTTP 到 HTTPS 跳转。
- Vercel `clipdock-assets` 已发布 448 个素材；`assets.clipdock.video` DNS 与 HTTPS 生效，视频 Range 请求返回 206。
- Search Console 域名所有权已验证；`sitemap-index.xml` 显示 Success；首页实时测试显示可供 Google 访问、可以编入索引，已请求收录。尚不表示已经收录。
- `www.clipdock.video` 的 DNS 健康检查通过，但 GitHub 当前证书仅覆盖裸域名。已按官方排障流程重新绑定域名触发证书处理，仍须复查 www 的 HTTPS。对外入口先使用 `https://clipdock.video/`。
- 腾讯云香港镜像与分流尚未启用；中国大陆素材访问体验仍待完成该配置后实测。

## 2026-09-08 香港镜像准备记录

- COS：`clipdock-landing-1257446936`，地域 `ap-hongkong`，单 AZ、公有读私有写。
- 已上传 `releases/5061412bf9a8eadd/`，含 448 个素材及 manifest.json。448 个素材远端大小全部匹配；全部 5 个 MP4 与三类图片样本的 SHA-256 匹配。
- CDN：`assets-cn.clipdock.video`，域名 ID `cdn-5hlmqava`，境外加速、音视频点播、HTTPS 回源到该 COS。CNAME 已设置为 `assets-cn.clipdock.video.cdn.dnsv1.com`。
- CDN 已配置并开启 `Access-Control-Allow-Origin: *`。推荐配置页面已准备保留大小写、分片回源、视频拖拽和 100 QPS 单 IP 限频；须与 HTTPS 确认后一起提交并复核。
- 免费证书 `ae4Ym4bz` 已签发给 `assets-cn.clipdock.video`，到期时间 `2026-12-07 20:59:59`（控制台显示）。DNS 验证记录已添加。证书已在推荐配置页面选中，尚待 HTTPS 服务确认与下发。
- 月度预算 `COS 与 CDN 月度预算（含 ClipDock）` 已保存：COS + CDN 产品合计 50 元，40/50 元阈值提醒；包含既有 Split Screen 用量，仅告警、不自动停服。
- 尚未启用主站素材香港分流。确认 CDN HTTPS 独立计费条款后，继续完成 HTTPS、Range、CORS、缓存和分流验证。

## 2026-09-08 HTTPS 与香港分流上线

- CDN HTTPS 服务及证书已下发，CNAME 显示已生效；HTTPS 清单与本地一致。视频 Range 返回 206，返回的 1024 字节与原视频一致，响应包含 `Access-Control-Allow-Origin: *`，缓存已命中。
- Vercel 生产环境 `TENCENT_CDN_ORIGIN=https://assets-cn.clipdock.video` 已生效。实际请求验证得到 307 香港跳转及 `private, no-store`；跳转后的文件能正常读取。
- `deployment.json` 已启用腾讯云清单校验。正式构建支持跟随区域跳转，43 个页面、37 个 sitemap URL、1748 处本地引用检查通过。
- `www` 的 DNS 改为 Vercel 推荐的 `A 76.76.21.21`，使用现有素材项目中的主机名匹配规则转到正式主域名。裸域名的 GitHub Pages 解析保持原配置。
- www 跳转中间件覆盖所有路径；已指定新解析地址验证有效 TLS、根路径及教程路径的 308，并保留查询参数。部分递归 DNS 仍可能缓存旧 GitHub 地址，需等待原 TTL 过期。
- 正式浏览器验证：首页 5 个演示视频均可加载，教程首屏及附近截图加载成功；最新主站自动部署检查成功。
- HTTPS 和请求链路已验收；尚未完成中国大陆三大运营商的多地速度测试。


## 2026-09-08 视频跨域续传修复

- Chrome 现场：视频先取得 Vercel 的缓存 206，后续 Range 收到跳转到 `assets-cn.clipdock.video` 的 307，目标请求立即被取消（0 字节、0 毫秒），播放器报 `PIPELINE_ERROR_READ`。未指定 CORS 的媒体缓冲区不能在已有数据后合并跨域续传。
- 全站视频使用 `crossorigin="anonymous"`，两端素材服务已提供 `Access-Control-Allow-Origin: *`。生产构建检查每个 video 标签，避免遗漏。
- 真实 Chrome 对照：`node tests/fixtures/video-range-server.mjs` 后访问 `http://localhost:4324/`。同一视频先返回前 2 MiB，再将后续 Range 跳到另一端口；旧配置复现相同错误，CORS 配置完整播放 34.5 秒、零错误。
- 自动恢复不再展示反复出现的提示；最终失败操作采用绝对定位浮层，避免增减卡片高度。

## 2026-09-09 英文版构建验收

- 首页及教程已采用共用模板，英文与中文各有 35 篇教程，合计 74 个可索引页面；包含跳转与 404 的构建输出为 79 页。
- 复用现有 132 处教程截图/演示说明，无素材文件变更，保持现有 CDN 版本。
- 正式构建检查两端 CDN 清单，并验证全站链接、教程完整性、语言标记和双向 hreflang；TypeScript 与 4 项视频恢复测试通过。
- 浏览器检查了英文目录、平台下载、复制即下载、批量下载、拼接及音视频工具；320/390 像素小屏与桌面显示正常。
- 英文首页为根路径，中文仍保留 `/zh-Hans/`，通过菜单选择语言。主站按现有 `main` 推送流程发布。

## 2026-09-09 繁体中文发布素材同步

- 修复主站发布被素材版本校验阻塞的问题：新增的 26 张教程原图及 52 张响应式图片现已包含在素材版本 `1ce0d649b3537c86`，共 526 个素材及 `manifest.json`。
- 腾讯云上传任务显示 527/527 成功；两端入口清单一致，78 个新增文件的 CDN SHA-256 全部匹配，5 个视频的 Range、MIME、CORS 及返回字节检查通过。
- Vercel 生产部署 `dpl_ErcG7fE7KvPNS6vz7uuUU9KVFJsk` 同时包含新版本和旧版本 `5061412bf9a8eadd`；腾讯云也保留旧版本。
- `deployment.json` 已切换到新版本。正式构建通过：136 个页面、135 个 sitemap URL、7657 处本地引用；三种语言各 41 篇教程，包含繁中首页、教程和法律页。
- 7 项语言完整性、4 项视频恢复和 2 项素材分流测试通过。推送本次配置后，由 GitHub Actions 发布主站。

Cloudflare 的 `Cache public R2 media` 规则只匹配上述公开素材域名和目录，将资源设为 Eligible for cache，并遵循对象的 Cache-Control。缓存后的完整视频和 206 分段响应需同时通过 SHA-256 与 CORS 检查。
