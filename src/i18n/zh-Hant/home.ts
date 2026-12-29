export const capabilities = [
	"透過分享連結下載", "透過網址下載", "複製即下載", "不必來回切換 App",
	"偵測並下載網頁影片", "個人頁面批次下載", "頻道頁批次下載", "話題頁批次下載",
	"播放清單批次下載", "合集批次下載", "背景下載", "影片管理", "儲存到相簿",
	"裁切", "轉碼", "拼接", "尺寸/畫布", "旋轉", "鏡像", "變速", "提取音訊",
	"影音合併", "倒放", "添加浮水印", "影片轉 GIF", "影片轉實況（Live Photo）",
	"影片截圖", "修改 MD5", "YouTube 字幕提取",
];

const supportedPlatforms = "YouTube、Sora（OpenAI）、Instagram（含限時動態）、X（Twitter）、TikTok、Threads、Facebook、Vimeo、afreecatv、Tumblr、Triller、Likee、Twitch、Pinterest、Snapchat、Reddit、VK、Dailymotion、SoundCloud、Lemon8、Suno 音樂、AcFun、嗶哩嗶哩（B 站）、天貓、閒魚、大眾點評、UC 視頻、趣頭條、皮皮蝦、皮皮搞笑、微博、秒拍、綠洲、小咖秀、美圖秀秀、美拍、網易雲音樂、央視網（CCTV）、新華網、虎嗅、虎牙、鬥魚、糖豆、喜馬拉雅、陌陌、映客、迅雷、WIDE 短視頻、最右、開眼、酷燃、剪映、糗事百科、梨視頻等平台。實際可下載的內容以連結解析結果為準";

export const featureSections = [
	{
		number: "01",
		video: "share-link",
		kicker: "從連結到影片",
		title: "從分享連結\n下載影片",
		description:
			"貼上支援的平台分享連結或網址，影隨存會提取可下載的影片、圖片或音訊。來源提供高畫質或無浮水印版本時，可依需要選擇；畫質、格式和浮水印情況以實際資源為準。",
		points: ["檢視支援的平台", "按來源選擇可用畫質", "支援影片、圖片和音訊", "切換到背景也可繼續下載"],
		platformDetails: supportedPlatforms,
		placeholder: "連結辨識畫面截圖",
		tone: "blue",
	},
	{
		number: "02",
		video: "copy-background",
		kicker: "不必貼上，只需複製",
		title: "複製連結\n背景下載",
		description:
			"開啟「後台識別並下載」，確認剪貼簿連結的自動填入與自動下載都已啟用，並讓子母畫面繼續播放。在 YouTube、TikTok、X 等平台複製支援的分享連結，影隨存就會在背景建立下載任務。開啟下載通知並允許通知權限後，可收到完成或失敗提醒。",
		points: ["開啟後，不必切回 App 貼上", "子母畫面可滑到螢幕邊緣收起"],
		placeholder: "下載任務畫面截圖",
		tone: "lime",
	},
	{
		number: "03",
		video: "web-long-press",
		kicker: "播放後偵測可下載資源",
		title: "播放網頁影片\n長按選擇下載",
		description:
			"若底部有「網頁影片」，請在這裡開啟網頁。等廣告結束、正片開始播放後再長按影片。偵測到多支影片時，可先查看預覽。",
		points: ["偵測頁面中的可下載影片", "從偵測清單選擇需要的資源", "長按定位正在播放的影片"],
		placeholder: "內建瀏覽器影片下載畫面截圖",
		tone: "coral",
	},
	{
		number: "04",
		video: "batch-playlist",
		kicker: "批次下載",
		title: "選好清單\n批次下載",
		description: "若畫面有批次下載功能，貼上頻道、個人首頁或播放清單連結，再勾選要下載的檔案。免費版最多載入前兩頁，繼續載入需要付費 VIP。",
		points: ["檢視批次下載支援範圍"],
		platformDetails: "支援 YouTube（頻道、Shorts、話題頁、播放清單）、Instagram（作者個人頁面、話題頁）、TikTok（作者個人頁面、話題頁）、抖音（個人頁面、合集）、嗶哩嗶哩（個人頁面、合集），以及 X（Twitter）、微博、好看視頻等平台的個人頁面。不同平台支援的連結類型和可載入範圍有所不同。",
		placeholder: "頻道、個人頁面與播放清單批次下載畫面截圖",
		tone: "blue",
	},

	{
		number: "05",
		kicker: "YouTube 字幕提取",
		title: "影片字幕\n單獨儲存",
		description: "若畫面有「字幕」，貼上單支 YouTube 影片的連結，選擇現有的字幕語言。不同字幕軌可用的格式可能不同。",
		points: ["支援已有的自動產生字幕與多語言軌道", "可多選字幕，支援 SRT、VTT 等七種格式", "儲存到「檔案」，或直接分享"],
		carousel: true,
		tutorial: "extract-youtube-subtitles-iphone",
		tone: "lime",
	},
];

export const tools = [
	{ mark: "CUT", slug: "trim-video-iphone", title: "影片裁切", description: "拖曳時間軸兩端，選取要保留的片段。" },
	{ mark: "CONV", slug: "transcode-video-iphone", title: "影片轉碼", description: "為不同用途轉換影片格式。" },
	{ mark: "JOIN", slug: "join-videos-iphone", title: "視訊拼接", description: "把多個片段按順序合成為一部影片。" },
	{ mark: "MIX", slug: "interleave-videos-iphone", title: "交叉拼接", description: "將多個影片分段，交替拼接不同素材。" },
	{ mark: "GRID", slug: "segment-grid-video-iphone", title: "分段宮格", description: "將一部影片的不同時間片段排成網格。" },
	{ mark: "SIZE", slug: "resize-video-iphone", title: "尺寸/畫布", description: "調整畫布比例，選擇留邊、裁切填滿或其他佈局。" },
	{ mark: "ROTATE", slug: "rotate-video-iphone", title: "視訊旋轉", description: "旋轉影片畫面，調整到合適的方向。" },
	{ mark: "MIRROR", slug: "mirror-video-iphone", title: "視訊鏡像", description: "翻轉畫面，製作鏡像效果。" },
	{ mark: "SPEED", slug: "change-video-speed-iphone", title: "視訊變速", description: "加快或放慢播放速度，調整影片節奏。" },
	{ mark: "AUDIO", slug: "extract-audio-iphone", title: "提取音訊", description: "將影片中的聲音單獨儲存為音訊。" },
	{ mark: "SOUND", slug: "edit-video-audio-iphone", title: "音訊處理", description: "為影片靜音或調整音量，處理影片中的聲音。" },
	{ mark: "MERGE", slug: "merge-audio-video-iphone", title: "影音合併", description: "把音訊與影片合併為一個檔案。" },
	{ mark: "REVERSE", slug: "reverse-video-iphone", title: "影片倒放", description: "讓影片從結尾開始反向播放。" },
	{ mark: "MARK", slug: "add-watermark-video-iphone", title: "添加浮水印", description: "為自己的影片新增文字或影像標記。" },
	{ mark: "GIF", slug: "video-to-gif-iphone", title: "影片轉 GIF", description: "把影片片段轉換為便於分享的動圖。" },
	{ mark: "LIVE", slug: "video-to-live-photo-iphone", title: "影片轉實況", description: "將影片轉換為實況照片（Live Photo）。" },
	{ mark: "FRAMES", slug: "capture-video-frames-iphone", title: "影片截圖", description: "單張截圖免費。批次截圖、智慧截圖和預覽大圖需要 VIP。" },
	{ mark: "MD5", slug: "change-video-md5-iphone", title: "修改 MD5", description: "修改影片檔案的 MD5 值。" },
];

export const faqs = [
	{
		question: "影隨存支援哪些連結？",
		answer:
			"儲存一支影片時，請從影片的分享選單複製連結。作者首頁或播放清單要用「批次下載」。同一平台上，每支影片可選的畫質也可能不同。",
	},
	{
		question: "為什麼有些連結無法辨識？",
		answer:
			"先用瀏覽器開啟連結。如果只看到作者首頁，請回到原貼文重新複製。需要登入、受地區限制或已下架的影片可能無法擷取。",
	},
	{
		question: "下載完成的影片儲存在哪裡？",
		answer:
			"下載完成後，可在「資源管理」的「完成」清單中預覽、搜尋、排序或分享影片。點一下「儲存到相簿」可手動儲存；也可在「下載設定」中開啟「下載完成後自動儲存到相簿」。儲存需要相簿權限和支援的檔案格式。",
	},
	{
		question: "可以在背景下載嗎？",
		answer:
			"影隨存支援背景下載任務。不過 iOS 可能根據系統資源、網路狀態和省電策略調整背景執行時間。",
	},
	{
		question: "影隨存會收集我的資料嗎？",
		answer:
			"目前 App Store 隱私標籤顯示為「不收集資料」。當你瀏覽第三方網站或資源時，對方仍可能按照自己的隱私權政策處理標準網路請求資訊。",
	},
	{
		question: "我可以下載任何線上影片嗎？",
		answer:
			"不可以。請只儲存你擁有權利、獲得授權或法律允許使用的內容，並遵守內容所有者、網站和所在地區的相關規則。",
	},
];


export const ui = {
  "ogAlt": "ClipDock 影隨存｜iPhone、iPad 與 Android 影片下載工具",
  "eyebrow": "iPhone · iPad · Android",
  "heroLine1": "用連結下載影片",
  "heroLine2": "直接在手機剪輯",
  "heroDescription": "從支援的連結儲存影片、圖片或音訊，管理檔案，並裁剪、轉碼或調整本機影片比例。支援 iPhone、iPad 和 Android；功能與可用來源依平台而異。",
  "freeDownload": "免費下載",
  "qrLabel": "掃碼選擇 iPhone、iPad 或 Android 版本",
  "qrAlt": "掃碼選擇 iPhone、iPad 或 Android 版本",
  "scan": "用手機掃碼",
  "getApp": "下載 App",
  "productInfo": "產品資訊",
  "ratings": "個評分",
  "privacyProof": "iOS App Store：不收集資料",
  "capabilities": "ClipDock 影隨存核心能力",
  "subtitleLink": "檢視字幕提取教學",
  "demoSuffix": "操作示範",
  "progress": "影片播放進度",
  "toolsKicker": "下載之後",
  "toolsTitle": "剪輯和轉檔",
  "toolsDescription": "從「照片」、「檔案」或下載清單選取影片。剪掉錄影前的空白，或將幾段影片接成一支。",
  "readTutorial": "閱讀教學",
  "trustKicker": "下載前，先了解使用範圍",
  "trustTitle": "安心使用，先了解下載限制。",
  "trustDescription": "請使用影隨存儲存和處理你有權使用的內容。連結是否可用，也會受到來源平台和資源本身的限制。",
  "trustValue1": "不收集",
  "trustLabel1": "App 資料",
  "trustText1": "目前 App Store 隱私標籤顯示，開發者不會透過此 App 收集資料。",
  "trustLabel2": "iPhone 與 iPad",
  "trustText2": "App Store 版本需要 iOS 15 / iPadOS 15 或以上；Google Play 版本需要 Android 8.0 或以上。",
  "trustValue3": "合法使用",
  "trustLabel3": "儲存有權使用的內容",
  "trustText3": "不繞過 DRM、付費內容、存取控制或平台限制。",
  "faqKicker": "常見問題",
  "faqTitle": "下載方式與儲存位置",
  "closingKicker": "App Store 與 Google Play",
  "closingTitle": "選擇裝置，下載影隨存",
  "closingDescription": "可從 App Store 或 Google Play 免費下載，包含 App 內購買。兩個平台的免費額度與功能有所不同。",
  "storeDownload": "在 App Store 下載",
  "closingQr": "掃碼選擇 iPhone、iPad 或 Android 版本"
};
