# 2026-12-29 教程调整与复查

目录只显示下载和文件处理两个入口。各语言下保留独立发布清单。英语 18 篇、简中 19 篇、德语 16 篇、日语 17 篇，合计 70 篇。全站 sitemap 包含 125 个网址。

## 旧地址

保留原先可索引的 9 个旧入口。目标与来源使用同一种语言。下表省略路径中的语言、文章目录和共同后缀 `-iphone/`。

| 原教程 | 保留地址 | 语言 |
| --- | --- | --- |
| download-instagram-reels | download-tiktok-video | en-US、zh-Hans、de、ja |
| download-facebook-video | download-tiktok-video | en-US、de |
| batch-download-instagram-profile | batch-download-tiktok-profile | en-US、zh-Hans |
| rotate-video | mirror-video | zh-Hans |

GitHub Pages 在旧地址返回 HTML。零秒 meta refresh、canonical 和可点击链接指向同一目标。旧地址退出 sitemap、站内推荐和语言切换。若以后主站支持服务端路由，可按 `src/content/publication.ts` 映射改成 HTTP 301 或 308。不要给未发布的语言添加跳转。

## 校对方法

用 Humanizer 和 Humanizer-zh 逐项检查重复开场、笼统承诺和没有依据的产品比较。保留按钮名称、限制和截图里的数字。示例里的选中数和管理器里的总任务数不能用来推导该批次下载成功率。

德文教程使用原创 6 秒动画。原片 144 帧，倒放样例按相反帧序输出。两个 GIF 用 Apple Image I/O 从原片导出，360 px 版 48 帧、114047 字节，540 px 版 72 帧、333110 字节。帧间隔按百分之一秒分配，累计 6 秒。样例用于比较效果，不能据此预测其他视频的文件大小。应用内画面沿用已有截图。

正式构建后，安装 Vale CLI 和教程校对依赖，在项目根目录运行以下命令。也可以用 VALE_BIN 指定可执行文件的绝对路径。

```sh
npm --prefix scripts/editorial ci --ignore-scripts
npm --prefix scripts/editorial run check
```

输出位于 `.deploy/editorial`，有提示时命令返回非零。Vale 对 70 篇检查套话和绝对承诺。textlint 对 17 篇日文稿检查技术写作，5 条待评估提示均来自日语镜像观察页。保留原稿以便比较。工具不能判断 Google 是否会收录页面。

## 观察

第 7 天看子 sitemap 最近读取时间、发现网址数、旧地址的目标规范页和重点页重抓日期。第 14 天核对收录及 Google 选择的规范网址。第 28 天按语言对比非品牌曝光、点击和落地页。使用已结算数据，明确可用的日期范围，查询明细不包含全部匿名查询。合并组按新旧网址合计比较。

重点页为德语倒放、GIF，英语自动下载、小红书、YouTube 播放列表，简中 X 视频和日语 Shorts。观察页为英语裁剪、镜像、实况照片，德语和日语镜像、简中 YouTube 单条下载。观察页正文保留，目录、公共模板和推荐链接也影响这些页面，因此结果只能作为参考。
