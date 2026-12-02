# ClipDock SEO 瘦身记录（第一步）— 2026-12-01

对应此前 Search Console 诊断（截至 2026-11-27，全站已知 423 页中已编入索引跌至 73 页、未编入索引 350 页，其中 301 页为“已抓取-尚未编入索引”），先执行**全站可索引范围瘦身**，清除低增量、高重合、语种×平台错配的模板页对整站质量信号的拖累。

## 一、前后对比

| 维度 | 瘦身前（线上基线） | 瘦身后（本次配置） | 变化 |
| --- | ---: | ---: | ---: |
| 生成静态 HTML 页面（含 `404.html`） | 430 | 430 | 保留全部 URL 直达，不破坏外链/历史访问 |
| **可索引页面 & Sitemap URL 总数** | **429** | **134** | **-295 页（-68.8%）** |
| 保留教程页的语种 | 9 语种 | 4 语种（`en-US`、`zh-Hans`、`de`、`ja`） | 聚焦核心 + GSC 已有自然展现语种 |
| 参与索引的教程页总数 | 369（9 × 41） | 79（21 + 22 + 18 + 18） | -290 篇 |
| 参与索引的 `/articles/` 目录页 | 9 | 4 | 暂停语种同步设为 `noindex, follow` |
| 核心产品/下载/Android/法律页 | 51 | 51 | 全部 9 语种保持索引 |

> **可逆性说明**：下线页面均保留静态路由，仅通过 `<meta name="robots" content="noindex, follow">` 退出索引，并从 `sitemap-0.xml`、导航栏、首页/下载页入口、相关推荐、任务卡和 `hreflang` 中移除。文案数据完整保留，后续完成第二步深度改写或补齐实测截图后，只需在 [publication.ts](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/content/publication.ts) 放开对应 slug 即可恢复索引。

---

## 二、分语种与分教程保留矩阵

### 1. 语种范围（9 语种）

- **保留精选教程（4 语种）**：
  - `en-US`：**21 篇**教程 + `/articles/`（+ 5 个核心页 = 27 页，另含英文 Android 法律 3 页）
  - `zh-Hans`：**22 篇**教程 + `/articles/`（+ 5 个核心页 = 28 页，另含简中 Android 法律 3 页）
  - `de`：**18 篇**教程 + `/articles/`（+ 5 个核心页 = 24 页，GSC 已有 `video rückwärts abspielen iphone`、`video in gif umwandeln iphone` 等自然展现/点击）
  - `ja`：**18 篇**教程 + `/articles/`（+ 5 个核心页 = 24 页，GSC 已有 `/ja/articles/batch-download-youtube-shorts-iphone/` 自然点击）
- **仅保留核心页，暂停全部教程（5 语种）**：`zh-Hant`、`ko`、`es`、`pt-BR`、`fr`
  - 仅保留 `/<locale>/`、`/download/`、`/android/`、`/privacy/`、`/terms/`（共 25 页）。
  - `/<locale>/articles/` 与全部 41 篇教程均设为 `noindex, follow`。

### 2. 41 篇教程的保留与暂停清单

#### A. 四语种共用的核心教程（17 篇）

| 分类 | Slug | 保留原因 |
| --- | --- | --- |
| 字幕（1） | `extract-youtube-subtitles-iphone` | 差异化独立功能（SRT/VTT 轨道提取） |
| 单平台下载（4） | `download-youtube-video-iphone`、`download-tiktok-video-iphone`、`download-instagram-reels-iphone`、`download-x-twitter-video-iphone` | 高频主流通用平台，均具备独立实测截图 |
| 剪贴板（1） | `copy-link-auto-download-iphone` | 核心特色工作流（PiP 后台识别） |
| 批量下载（1） | `download-youtube-playlist-iphone` | YouTube 批量类仅保留播放列表作核心代表 |
| 视频工具（10） | `video-to-gif-iphone`、`video-to-live-photo-iphone`、`transcode-video-iphone`、`trim-video-iphone`、`join-videos-iphone`、`resize-video-iphone`、`rotate-video-iphone`、`mirror-video-iphone`、`reverse-video-iphone`、`extract-audio-iphone` | 高搜索需求本地处理工具（含 GSC 已有展现的 GIF、反转、镜像、旋转等） |

#### B. 按语种补充的高需求教程（共 11 篇次）

| Slug | 保留语种 | 保留原因 |
| --- | --- | --- |
| `download-facebook-video-iphone` | `en-US`、`de` | 欧美常用主流平台，含 1080p WEBM/MP4 实测差异 |
| `download-xiaohongshu-video-iphone` | `en-US`、`zh-Hans` | GSC 已有真实点击（`xiaohongshu download video ios`）+ 中文核心需求 |
| `download-bilibili-video-iphone` | `zh-Hans` | 仅中文场景有稳定需求（含 `b23.tv` 实测） |
| `batch-download-tiktok-profile-iphone` | `en-US`、`zh-Hans` | TikTok 作者主页批量（有独立截图，后续合并话题场景） |
| `batch-download-instagram-profile-iphone` | `en-US`、`zh-Hans` | Instagram 主页批量（有独立截图与多图计数说明） |
| `batch-download-bilibili-collection-iphone` | `zh-Hans` | GSC 已有真实点击（`b站合集下载`），保留于简中 |
| `batch-download-youtube-shorts-iphone` | `ja` | GSC 已有真实点击（`/ja/articles/batch-download-youtube-shorts-iphone/` 4 次点击） |

#### C. 全部语种暂时下线（`noindex, follow`，共 17 篇）

| 分类 | Slug | 下线原因 |
| --- | --- | --- |
| 平台（1） | `download-douyin-video-iphone` | 复用 TikTok 截图，与 `download-tiktok-video-iphone` 重合度约 70%，无独立抖音实测证据 |
| 剪贴板（1） | `copy-tiktok-links-background` | 与 `copy-link-auto-download-iphone` 共用同一套 4 张截图与流程，直接合并入通用剪贴板教程 |
| 批量（7） | `batch-download-youtube-channel-iphone`、`batch-download-youtube-hashtag-iphone`、`batch-download-instagram-hashtag-iphone`、`batch-download-tiktok-hashtag-iphone`、`batch-download-douyin-profile-iphone`、`batch-download-weibo-profile-iphone`、`batch-download-bilibili-profile-iphone` | 批量类模板重合度达 30%–91%（抖音主页复用 TikTok 截图重合 91%）；先行收拢，待第二步合并或补真截图后再决定恢复 |
| 工具（8） | `change-video-md5-iphone`、`interleave-videos-iphone`、`segment-grid-video-iphone`、`change-video-speed-iphone`、`edit-video-audio-iphone`、`merge-audio-video-iphone`、`add-watermark-video-iphone`、`capture-video-frames-iphone` | 激进精简阶段先暂停偏小众或可被 iOS 原生/主工具替代的页面，集中权重到核心 10 项工具 |

---

## 三、代码与文案同步调整

1. **[publication.ts](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/content/publication.ts)**：升级为按 `(article, locale)` 判定的单一发布真相源，新增 `isPublishedTutorialIndex(locale)` 与 `publishedTutorialSlugs(locale)`。
2. **路由与 Sitemap**：[astro.config.mjs](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/astro.config.mjs)、[localized-tutorials.ts](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/content/localized-tutorials.ts)、[download-guides.ts](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/content/download-guides.ts) 统一按语种过滤可索引页面。
3. **防止已发布页指向 `noindex` 页**：
   - [TutorialIndex.astro](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/layouts/TutorialIndex.astro)、[TutorialArticle.astro](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/layouts/TutorialArticle.astro) 按语种设置 `noindex` 与条件渲染概览内链。
   - [SiteHeader.astro](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/components/sections/SiteHeader.astro)、[DownloadPage.astro](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/layouts/DownloadPage.astro)、[DownloadGuides.astro](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/components/DownloadGuides.astro)、[ClipDockLanding.astro](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/layouts/ClipDockLanding.astro) 对无公开教程的语种自动隐藏教程导航和空区块。
   - [task-guides.ts](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/i18n/task-guides.ts) 将简中首页任务卡的抖音链接调整为已发布的 `download-xiaohongshu-video-iphone` 与 `batch-download-tiktok-profile-iphone`。
4. **去掉英文标题模板后缀**：清理 [en-US/tutorials/batch.ts](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/i18n/en-US/tutorials/batch.ts)（7 处）和 [en-US/tutorials/platform.ts](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/i18n/en-US/tutorials/platform.ts)（5 处）标题中的 `" in 2026"`，并将 `batch-download-tiktok-profile-iphone` 的站内链接更新为保留的 `/articles/copy-link-auto-download-iphone/`。
5. **`lastmod` 与自动化校验**：同步更新 [sitemap-lastmod.mjs](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/scripts/sitemap-lastmod.mjs)、[export-locale-registry.cjs](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/scripts/export-locale-registry.cjs)、[verify-locales.py](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/scripts/verify-locales.py)、[localization.test.cjs](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/tests/localization.test.cjs) 和 [sitemapLastmod.test.mjs](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/tests/sitemapLastmod.test.mjs)。

---

## 四、本地验证结果（2026-12-01）

- `npm run check:i18n`：18 项测试全部通过。
- `node --test tests/sitemapLastmod.test.mjs`：14 项测试全部通过。
- `python3 -m unittest discover -s tests -p 'test_seo_verification.py'`：7 项测试全部通过。
- `node --test tests/videoRecovery.test.mjs tests/publishedMediaDownload.test.mjs`：10 项测试全部通过。
- `npm run build`：构建 430 个静态 HTML 页面（含 `404.html`），`sitemap-lastmod` 从 Git 历史解析 134 个可索引页面时间戳。
- `python3 scripts/verify-site.py`：`pages: 430`、`sitemap_urls: 134`、`sitemap_lastmod: 134`、`indexable_pages: 134`、`local_references_checked: 24036`、`max_click_depth: 3`、`errors: []`。
- `python3 scripts/verify-locales.py`：`localized_pages: 429`、`errors: []`。
- `python3 scripts/verify-platforms.py`：9 个语种首页、下载页、Android 页及 iOS 教程 CTA 全部通过。

---

## 五、第二步：核心教程深度改写（共 42 个语种条目，2026-12-02）

在瘦身基础上，按“先解答 iOS 原生能力边界、平台链接陷阱与参数取舍，再进入步骤”的原则，剔除千篇一律的模板套话，分两批完成了 **42 个高潜力条目** 的深度改写（并同步更新 [tutorial-structure.ts](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/content/tutorial-structure.ts) 的相关推荐链接至保留教程）：

- **首批（7 条目）**：
  - `en-US` & `de`：`video-to-gif-iphone`、`reverse-video-iphone`
  - `en-US` & `zh-Hans`：`download-xiaohongshu-video-iphone`
  - `ja`：`batch-download-youtube-shorts-iphone`
- **批次 A + B（35 条目）**：
  - `en-US`（9 篇）：`download-instagram-reels-iphone`、`download-tiktok-video-iphone`、`download-x-twitter-video-iphone`、`download-youtube-video-iphone`、`copy-link-auto-download-iphone`、`download-youtube-playlist-iphone`、`extract-audio-iphone`、`video-to-live-photo-iphone`、`rotate-video-iphone`
  - `zh-Hans`（16 篇）：`download-instagram-reels-iphone`、`download-tiktok-video-iphone`、`download-x-twitter-video-iphone`、`download-youtube-video-iphone`、`download-bilibili-video-iphone`、`copy-link-auto-download-iphone`、`download-youtube-playlist-iphone`、`batch-download-bilibili-collection-iphone`、`extract-audio-iphone`、`video-to-live-photo-iphone`、`video-to-gif-iphone`、`reverse-video-iphone`、`mirror-video-iphone`、`rotate-video-iphone`、`resize-video-iphone`、`trim-video-iphone`
  - `de`（4 篇）：`mirror-video-iphone`、`rotate-video-iphone`、`resize-video-iphone`、`trim-video-iphone`
  - `ja`（6 篇）：`video-to-gif-iphone`、`reverse-video-iphone`、`mirror-video-iphone`、`rotate-video-iphone`、`resize-video-iphone`、`trim-video-iphone`

### 二次全量构建与质量审计结果

- **英文保留页最短篇幅**：由改写前 308 词提升至 **538 词**；21 篇英文保留页最高 5-gram Jaccard 相似度由 0.909 降至 **0.254**。
- **简中保留页最短篇幅**：由改写前 1,049 字符提升至 **1,597 字符**。
- **全量校验通过**：`npm run check:i18n`（18/18）、`tests/sitemapLastmod.test.mjs`（14/14）、`tests/test_seo_verification.py`（7/7）、`videoRecovery` + `publishedMediaDownload`（10/10）、`npm run build`（430 页 / 134 `lastmod`）、`verify-site.py`（134 可索引页、24,148 引用检查零错）、`verify-locales.py`（零错）、`verify-platforms.py`（通过）。

---

## 六、剩余 33 篇补齐：实现全部 79/79 公开教程 100% 升级（2026-12-02）

进一步完成最后 **33 个未升级的公开教程条目** 改写，并清理 [tutorial-structure.ts](file:///Users/viktorhuang/Desktop/iOS/ClipDock-Landing/src/content/tutorial-structure.ts) 中剩余 4 篇的相关推荐链接：

- `en-US`（补齐最后 5 篇，达到 **21/21**）：`extract-youtube-subtitles-iphone`、`download-facebook-video-iphone`、`batch-download-instagram-profile-iphone`、`transcode-video-iphone`、`join-videos-iphone`
- `zh-Hans`（补齐最后 5 篇，达到 **22/22**）：`extract-youtube-subtitles-iphone`、`batch-download-tiktok-profile-iphone`、`batch-download-instagram-profile-iphone`、`transcode-video-iphone`、`join-videos-iphone`
- `de`（补齐最后 12 篇，达到 **18/18**）：`extract-youtube-subtitles-iphone`、`download-youtube-video-iphone`、`download-tiktok-video-iphone`、`download-instagram-reels-iphone`、`download-x-twitter-video-iphone`、`download-facebook-video-iphone`、`copy-link-auto-download-iphone`、`download-youtube-playlist-iphone`、`video-to-live-photo-iphone`、`transcode-video-iphone`、`join-videos-iphone`、`extract-audio-iphone`
- `ja`（补齐最后 11 篇，达到 **18/18**）：`extract-youtube-subtitles-iphone`、`download-youtube-video-iphone`、`download-tiktok-video-iphone`、`download-instagram-reels-iphone`、`download-x-twitter-video-iphone`、`copy-link-auto-download-iphone`、`download-youtube-playlist-iphone`、`video-to-live-photo-iphone`、`transcode-video-iphone`、`join-videos-iphone`、`extract-audio-iphone`

### 79/79 覆盖与最终验证结果

- **全站 `overview` 覆盖率**：**79 / 79（100%）**（`en-US` 21/21、`zh-Hans` 22/22、`de` 18/18、`ja` 18/18）。
- **最短篇幅**：`en-US` **574 词**、`de` **529 词**、`zh-Hans` **1,673 字符**、`ja` **1,957 字符**。
- **英文保留页最高 5-gram Jaccard 相似度**：已降至 **0.163**。
- **全量校验通过**：`npm run check:i18n`（18/18）、`tests/sitemapLastmod.test.mjs`（14/14）、`tests/test_seo_verification.py`（7/7）、`videoRecovery` + `publishedMediaDownload`（10/10）、`npm run build`（430 页 / 134 `lastmod`）、`verify-site.py`（134 可索引页、24,220 引用检查零错）、`verify-locales.py`（零错）、`verify-platforms.py`（通过）。
