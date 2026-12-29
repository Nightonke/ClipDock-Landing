import type { HomeFeatures, HomeTools } from '../home/types';

export const capabilities = ['Shared link downloads', 'URL downloads', 'Copy to download', 'Stay in your app', 'Find videos on a webpage', 'Profile downloads', 'Channel downloads', 'Hashtag downloads', 'Playlist downloads', 'Collection downloads', 'Background downloads', 'Video library', 'Save to Photos', 'Trim', 'Convert', 'Join', 'Resize', 'Rotate', 'Mirror', 'Change speed', 'Extract audio', 'Merge audio and video', 'Reverse', 'Add watermarks', 'Create GIFs', 'Create Live Photos', 'Capture frames', 'Change MD5', 'YouTube captions'];

export const featureSections: HomeFeatures = [
 { number: '01', video: 'share-link', kicker: 'From link to library', title: 'Paste a link.\nSave the video.', description: 'Paste a shared link or webpage URL into ClipDock to extract available videos, images, or audio. Choose the quality and format offered by the source, then download.', points: ['Check supported sources', 'Compare the available resolutions', 'Video, image, and audio downloads', 'Keep downloads running in the background'], platformDetails: 'Supported sources include YouTube, Instagram, TikTok, X, Facebook, Vimeo, Reddit, Pinterest, and many more. Availability varies by link, region, and source platform.', tone: 'blue' },
 { number: '02', video: 'copy-background', kicker: 'Just copy the link', title: 'Download a link\nwhen you copy it', description: 'Turn on Auto-download Links and Detect in Background, and keep Picture in Picture active while you browse. Copy a supported link and ClipDock can start downloading in the background. Turn on notifications for completion and failure alerts.', points: ['Copy a link without switching back to ClipDock', 'Swipe the floating window to the edge of the screen'], tone: 'lime' },
 { number: '03', video: 'web-long-press', kicker: 'Save from the browser', title: 'Play it.\nPress and hold to save.', description: 'If your version has a Web Video tab, open the page there. Wait until the main video starts, then press and hold it. If several videos appear in the detector, check the preview before saving.', points: ['Find supported videos on webpages', 'Detect multiple media items on a page', 'Long-press to select the video you want'], tone: 'coral' },
 { number: '04', video: 'batch-playlist', kicker: 'Download in batches', title: 'Choose videos\nfrom a playlist', description: 'If you see Batch, paste a profile or playlist link. Load the list, check the items you want, and add them to the queue. The free version loads up to two pages. Loading more requires paid VIP.', points: ['Explore supported batch sources'], platformDetails: 'Batch sources include YouTube channels, Shorts, hashtags, and playlists; Instagram profiles and hashtags; X and TikTok profiles; and supported collections on other platforms. Available items depend on the source.', tone: 'blue' },
 { number: '05', kicker: 'YouTube captions', title: 'Save a separate\nsubtitle file', description: 'If you see Subtitles, paste a YouTube video link. Check which languages the video offers, then choose a format your player accepts. Available formats can differ by track.', points: ['Includes available auto-generated captions and language tracks', 'Select multiple tracks and choose from seven formats', 'Save to Files or share with another app'], carousel: true, tutorial: 'extract-youtube-subtitles-iphone', tone: 'lime' },
];

export const tools: HomeTools = [
 { mark: 'CUT', slug: 'trim-video-iphone', title: 'Trim video', description: 'Keep the part you want and cut away the rest.' },
 { mark: 'CONV', slug: 'transcode-video-iphone', title: 'Convert video', description: 'Use Transcode Video to change the file format or compress your video.' },
 { mark: 'JOIN', slug: 'join-videos-iphone', title: 'Join videos', description: 'Use Stitch Videos to join clips in sequence, starting with your main video.' },
 { mark: 'MIX', slug: 'interleave-videos-iphone', title: 'Interleave clips', description: 'Use Interleave to alternate segments from different videos.' },
 { mark: 'GRID', slug: 'segment-grid-video-iphone', title: 'Build a video grid', description: 'Use Segment Grid to split one video into time segments that play together in a grid.' },
 { mark: 'SIZE', slug: 'resize-video-iphone', title: 'Resize / Canvas', description: 'Change the aspect ratio and choose how your video fits the canvas.' },
 { mark: 'ROTATE', slug: 'rotate-video-iphone', title: 'Rotate video', description: 'Turn the picture to the orientation you need.' },
 { mark: 'MIRROR', slug: 'mirror-video-iphone', title: 'Mirror video', description: 'Flip the picture for a mirrored result.' },
 { mark: 'SPEED', slug: 'change-video-speed-iphone', title: 'Change speed', description: 'Speed up or slow down your video.' },
 { mark: 'AUDIO', slug: 'extract-audio-iphone', title: 'Extract audio', description: 'Save the sound from a video as an audio file.' },
 { mark: 'SOUND', slug: 'edit-video-audio-iphone', title: 'Edit video audio', description: 'Use Audio Editing to mute a video or adjust its volume.' },
 { mark: 'MERGE', slug: 'merge-audio-video-iphone', title: 'Merge audio and video', description: 'Combine an audio track and a video in one file.' },
 { mark: 'REVERSE', slug: 'reverse-video-iphone', title: 'Reverse video', description: 'Play a video from its end back to its beginning.' },
 { mark: 'MARK', slug: 'add-watermark-video-iphone', title: 'Add a watermark', description: 'Add text or an image to your own videos.' },
 { mark: 'GIF', slug: 'video-to-gif-iphone', title: 'Create a GIF', description: 'Use Video to GIF to turn a clip into a shareable animation.' },
 { mark: 'LIVE', slug: 'video-to-live-photo-iphone', title: 'Create a Live Photo', description: 'Use Video to Live Photo to turn a clip into a Live Photo.' },
 { mark: 'FRAMES', slug: 'capture-video-frames-iphone', title: 'Capture frames', description: 'Save a single frame for free. Batch capture, smart capture, and the preview sheet require VIP.' },
 { mark: 'MD5', slug: 'change-video-md5-iphone', title: 'Change MD5', description: 'Change the video file’s MD5 hash.' },
];

export const faqs = [
 { question: 'Which links does ClipDock support?', answer: 'Copy the share link for a specific post, Reel, or video. If you have a playlist or profile link, look for Batch in ClipDock. The list of sources above gives examples.' },
 { question: 'Why does a link sometimes fail?', answer: 'Open the copied link in a browser. If it opens a profile, copy the link from the post itself. Sign-in requirements, regional restrictions, expired links, or a change on the site can prevent extraction.' },
 { question: 'Where do my downloads go?', answer: 'Downloaded videos appear in your ClipDock library, where you can preview, search, sort, and share them. You can also save videos to Photos.' },
 { question: 'Can downloads continue in the background?', answer: 'ClipDock supports background download tasks. iOS may adjust background activity based on system resources, network conditions, and power settings.' },
 { question: 'Does ClipDock collect my data?', answer: 'The App Store privacy label states that the developer does not collect data through this app. Third-party websites and resources may process network requests under their own privacy policies.' },
 { question: 'Can I download any online video?', answer: 'Only save content you own, have permission to use, or are otherwise allowed to save. Respect the content owner’s rights and the source platform’s rules. ClipDock does not bypass DRM or access controls.' },
];

export const ui = {
  "ogAlt": "ClipDock: Web Video Downloader for iPhone, iPad & Android",
  "eyebrow": "iPhone · iPad · Android",
  "heroLine1": "Save videos",
  "heroLine2": "from a link",
  "heroDescription": "Save videos, images, and audio from supported links. Organize your files and trim, convert, or resize local videos on iPhone, iPad, and Android. Features and available sources vary by platform.",
  "freeDownload": "Download free",
  "qrLabel": "Scan to choose ClipDock for iPhone, iPad, or Android",
  "qrAlt": "Scan to choose ClipDock for iPhone, iPad, or Android",
  "scan": "Scan with your phone",
  "getApp": "Get the app",
  "productInfo": "App information",
  "ratings": "ratings",
  "privacyProof": "iOS App Store: no data collected",
  "capabilities": "ClipDock features",
  "subtitleLink": "Read the captions tutorial",
  "demoSuffix": " demo",
  "progress": "Video playback progress",
  "toolsKicker": "After the download",
  "toolsTitle": "Edit a video on your device",
  "toolsDescription": "Pick a video from Photos, Files, or your downloads. Trim a recording, join clips, or change the format for another player.",
  "readTutorial": "Read tutorial",
  "trustKicker": "Know what to expect",
  "trustTitle": "Useful tools. Clear limits.",
  "trustDescription": "ClipDock is for content you have the right to save and edit. Download availability depends on the platform and the source media.",
  "trustValue1": "No collection",
  "trustLabel1": "App data",
  "trustText1": "The App Store privacy label states that the developer does not collect data through this app.",
  "trustLabel2": "iPhone and iPad",
  "trustText2": "Requires iOS 15 or iPadOS 15, or later, for the App Store edition; Android 8.0 or later for the Google Play edition.",
  "trustValue3": "Your rights",
  "trustLabel3": "Save responsibly",
  "trustText3": "Does not bypass DRM, paywalls, access controls, or platform restrictions.",
  "faqKicker": "Questions, answered",
  "faqTitle": "Links, downloads, and Photos",
  "closingKicker": "App Store or Google Play",
  "closingTitle": "Get ClipDock for your device",
  "closingDescription": "Available on the App Store and Google Play. Free to download, with in-app purchases; free allowances and features vary by platform.",
  "storeDownload": "Download on the App Store",
  "closingQr": "Scan to choose ClipDock for iPhone, iPad, or Android"
};
