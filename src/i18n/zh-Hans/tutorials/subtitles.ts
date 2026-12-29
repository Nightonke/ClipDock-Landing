import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "extract-youtube-subtitles-iphone": {
    "title": "iPhone 如何提取 YouTube 视频字幕（支持 SRT / VTT 多语言导出）",
    "description": "查看 YouTube 已有字幕，选择语言，导出带时间码的 SRT 或 VTT 文件。",
    "intro": "把 YouTube 视频链接粘贴到「资源提取 → 字幕」，先看有没有需要的语言。给本地播放器配字幕时，按播放器支持的格式选择 SRT 或 VTT。",
    "overview": {
      "title": "字幕列表里有什么？",
      "sections": [
        {
          "title": "列表里没有中文",
          "text": "先在 YouTube 播放器里打开字幕菜单，看看有哪些语言。影随存读取视频已有的字幕轨道，无法从没有字幕的音频里生成新字幕。"
        },
        {
          "title": "看到 auto-generated 怎么选？",
          "text": "这是 YouTube 自动生成的字幕。如果同一语言有作者上传的版本，优先对照原声检查人名、地名和数字。"
        },
        {
          "title": "保存到「文件」",
          "text": "字幕是文本文件。导出时选「存储到文件」，可以和视频放在同一个文件夹，方便播放器读取。"
        },
        {
          "title": "还需要视频文件",
          "text": "要离线对照画面，可以单独保存获得下载授权的视频。",
          "link": {
            "href": "/zh-Hans/articles/download-youtube-video-iphone/",
            "label": "保存 YouTube 视频"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "点击提取后提示没有可用字幕怎么办？",
        "text": "先回 YouTube 原页面打开播放器，看看设置里是否真的有 CC 字幕。如果原视频本身无字幕、设为私密或已下架，影随存也提取不到轨道；确认原片有字幕时，再检查粘贴的是不是单条视频链接以及当前网络连通性。"
      },
      {
        "title": "自动生成的字幕里有错词或断句乱怎么办？",
        "text": "标有 auto-generated 的轨道来自 YouTube 语音识别，遇到人名、专业术语和快语速时容易听错或少标点。导出成 SRT 后建议对照原视频校对一遍，再拿去做双语整理或压制字幕。"
      }
    ],
    "faq": [
      {
        "question": "YouTube 自动生成的字幕也能一起提出来吗？",
        "answer": "可以，只要该视频在 YouTube 上提供了自动字幕就会列出来。提取结果里带有 auto-generated 标记的就是自动生成轨道。"
      },
      {
        "question": "能一次性把英语、日语等多国语言字幕一起导出吗？",
        "answer": "可以。在字幕列表勾选多条轨道，或直接点“全选”（Select all），再点“导出字幕”（Export captions）就能批量导出；具体能选哪些语言取决于原视频已有轨道。"
      },
      {
        "question": "能不能顺便把英文字幕自动翻译成中文，或给无字幕视频识别字幕？",
        "answer": "不能。当前功能只负责提取 YouTube 上已经存在的字幕轨道，不包含自动翻译，也不会对无字幕视频进行语音转写。"
      },
      {
        "question": "为什么导出之后在 iPhone“照片”相册里找不到字幕？",
        "answer": "因为字幕是纯文本时间轴文件，系统相册无法存储。请在导出菜单选“保存到文件”（Save to Files）存入“文件”App，或用“分享”（Share）传到其他 App。"
      }
    ],
    "steps": [
      {
        "title": "复制单条 YouTube 视频链接并切到“字幕”分页",
        "text": "在 YouTube 打开目标视频，点击播放器下方的分享按钮复制单条视频链接（别复制成频道主页）。切回影随存，点底部“资源提取”（Extract），再切换到顶部的“字幕”（Subtitles）分页，点“粘贴”（Paste）填入链接。"
      },
      {
        "title": "点击“提取”，等待字幕轨道拉取完成",
        "text": "核对链接无误后点“提取”（Extract），按钮变成“正在提取字幕…”（Extracting captions…）时稍等片刻即可。这里只会抓取视频本来就有的字幕轨道，没有字幕的视频不会自动听写生成。"
      },
      {
        "title": "勾选需要的字幕语言，区分人工与自动字幕",
        "text": "列表加载出轨道后，点选每条字幕左侧的小圆圈，或者直接用“全选”（Select all）。动手导出前看清语言标签以及是否带有 auto-generated（自动生成）标记，按需勾选你要的轨道。"
      },
      {
        "title": "选择导出格式（默认推荐 SRT）",
        "text": "点击“格式：SRT”（Format: SRT）打开“字幕格式”（Caption format）列表，按接收软件的要求从 SRT、VTT、TTML、JSON3、SRV1、SRV2、SRV3 中选定格式，并留意所选轨道下方显示的可用格式范围。",
        "sections": [
          {
            "title": "拿不准该选哪个格式？",
            "text": "剪辑软件、本地视频播放器和拿来做文本整理都优先选 SRT；要嵌进网页播放器播放则按播放器规范选 VTT；其余 TTML、JSON3、SRV1/2/3 留给有特定格式要求的工具。"
          }
        ]
      },
      {
        "title": "导出字幕并保存到“文件”或分享出去",
        "text": "轨道和格式都选妥后，点击底部的“导出字幕”（Export captions），括号里的数字代表本次已选轨道数；在弹出的“导出到”（Export to）菜单中选择“保存到文件”（Save to Files）或“分享”（Share）。",
        "sections": [
          {
            "title": "保存到“文件”App 方便后续管理",
            "text": "点“保存到文件”（Save to Files）后挑一个本机或 iCloud 文件夹确认保存，随后打开苹果自带“文件”App 就能看到并预览导出的字幕文件。"
          },
          {
            "title": "直接分享给笔记或翻译工具",
            "text": "选“分享”（Share）即可调出系统分享面板，直接发送给备忘录、Notion、文档编辑器或电脑隔空投送。导出的仅为字幕文件，请仅保存与使用自己拥有权利或已获授权的内容。"
          }
        ]
      }
    ],
    "exampleNote": "配图采用英文 App 界面，展示两条可用英语字幕轨道，操作展示到导出菜单，未展示文件保存完成。此流程提取已有字幕，不进行翻译或音频转写。"
  }
};
