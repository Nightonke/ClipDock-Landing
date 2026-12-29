export const categories = [
  {
    "id": "platform",
    "name": "下载教程",
    "description": "保存单集时用播放页链接。想从合集选几集，找「批量」入口。从不同平台逐条复制时，可开启自动下载。"
  },
  {
    "id": "clipboard",
    "name": "复制即下载",
    "description": "开启后台识别后，复制链接即可创建下载任务，减少切换 App。"
  },
  {
    "id": "batch",
    "name": "批量下载",
    "description": "按频道、主页或播放列表集中保存视频。"
  },
  {
    "id": "subtitles",
    "name": "字幕提取",
    "description": "提取 YouTube 已有字幕，选择语言与格式后保存或分享。"
  },
  {
    "id": "tools",
    "name": "文件处理教程",
    "description": "视频已经在相册或「文件」里？按要改的部分选工具，比如剪去片头、转正画面或单独保存声音。"
  }
];
export const platformNotes: Record<string, string> = {
  "platform": "YouTube、Sora（OpenAI）、Instagram（含快拍）、X（Twitter）、TikTok、Threads、Facebook、Vimeo、afreecatv、Tumblr、Triller、Likee、Twitch、Pinterest、Snapchat、Reddit、VK、Dailymotion、SoundCloud、Lemon8、Suno 音乐、AcFun、哔哩哔哩（B 站）、天猫、闲鱼、大众点评、UC 视频、趣头条、皮皮虾、皮皮搞笑、微博、秒拍、绿洲、小咖秀、美图秀秀、美拍、网易云音乐、央视网（CCTV）、新华网、虎嗅、虎牙、斗鱼、糖豆、喜马拉雅、陌陌、映客、迅雷、WIDE 短视频、最右、开眼、酷燃、剪映、糗事百科、梨视频等平台。具体可下载的内容以链接解析结果为准。",
  "batch": "支持 YouTube（频道、Shorts、话题页、播放列表）、Instagram（作者主页、话题页）、TikTok（作者主页、话题页）、抖音（主页、合集）、哔哩哔哩（主页、合集），以及 X（Twitter）、微博、好看视频等平台的主页。不同平台支持的链接类型和可加载范围有所不同。"
};
