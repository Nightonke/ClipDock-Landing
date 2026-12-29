export const categories = [
  {
    "id": "platform",
    "name": "ダウンロード",
    "description": "投稿のリンクから動画を1本選び、iPhoneの「写真」に保存します。"
  },
  {
    "id": "clipboard",
    "name": "コピーでダウンロード",
    "description": "ほかのアプリで動画を見ながら、リンクのコピーでダウンロードを始めます。"
  },
  {
    "id": "batch",
    "name": "一括ダウンロード",
    "description": "「一括」タブがある場合は、YouTubeの再生リストやショートの一覧から複数の動画を選べます。"
  },
  {
    "id": "subtitles",
    "name": "字幕抽出",
    "description": "「字幕」タブがある場合は、YouTube動画の字幕を言語別に書き出せます。"
  },
  {
    "id": "tools",
    "name": "ファイルの編集",
    "description": "動画の一部を切り出す、複数の動画をつなぐ、GIFやLive Photoを作るなど、目的に合わせて選べます。"
  }
];
export const platformNotes: Record<string, string> = {
  "platform": "YouTube、Sora（OpenAI）、Instagram（ストーリーズを含む）、X（Twitter）、TikTok、Threads、Facebook、Vimeo、afreecatv、Tumblr、Triller、Likee、Twitch、Pinterest、Snapchat、Reddit、VK、Dailymotion、SoundCloud、Lemon8、Suno、AcFun、Bilibili、天猫、闲鱼、大众点评、UC 视频、趣头条、皮皮虾、皮皮搞笑、Weibo、秒拍、绿洲、小咖秀、美图秀秀、美拍、网易云音乐、CCTV、新华网、虎嗅、虎牙、斗鱼、糖豆、喜马拉雅、陌陌、映客、迅雷、WIDE 短视频、最右、开眼、酷燃、剪映、糗事百科、梨视频などに対応しています。ダウンロードできる内容は、リンクの解析結果によって異なります。",
  "batch": "YouTube（チャンネル、Shorts、ハッシュタグ、再生リスト）、Instagram と TikTok（プロフィール、ハッシュタグ）、Douyin と Bilibili（プロフィール、コレクション）、X（Twitter）、Weibo、好看视频などのプロフィールに対応しています。対応するリンクの種類と読み込める範囲は、プラットフォームによって異なります。"
};
