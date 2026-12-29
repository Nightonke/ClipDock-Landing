import type { Locale } from './locales';

interface TaskGuideCopy {
 heading: string;
 intro: string;
 tasks: Array<{ title: string; text: string; links: Array<{ slug: string; label: string }> }>;
}

export const taskGuideCopy: Partial<Record<Locale, TaskGuideCopy>> = {
 'zh-Hans': {
  heading: '按链接或文件选教程',
  intro: '同一部课程，播放页的分享链接通常指向一集，合集页的链接才适合选集。',
  tasks: [
   { title: '只有一条分享链接', text: '在「资源提取」里粘贴作品链接。要在「照片」里剪辑，下载后记得保存到相册。', links: [
    { slug: 'download-xiaohongshu-video-iphone', label: '保存一条小红书视频' },
    { slug: 'download-youtube-video-iphone', label: '保存一条 YouTube 视频' },
   ] },
   { title: '想保存一组作品', text: '有「批量」入口时，粘贴合集或作者主页链接。免费版最多加载前两页，勾选前先核对列表名称。', links: [
    { slug: 'batch-download-bilibili-collection-iphone', label: '批量保存 B 站合集' },
    { slug: 'batch-download-tiktok-profile-iphone', label: '从 TikTok 或 Instagram 主页选择作品' },
   ] },
   { title: '只需要视频中的文字', text: '有「字幕」入口时，用单条 YouTube 链接查看已有语言和格式。没有字幕的录音无法在这里转成文字。', links: [
    { slug: 'extract-youtube-subtitles-iphone', label: '提取 YouTube 字幕' },
   ] },
   { title: '视频已经在相册或文件里', text: '在「资源处理」里直接选文件。调整横竖比例用「尺寸/画布」，换格式或压缩用「视频转码」。部分选项需要 VIP。', links: [
    { slug: 'resize-video-iphone', label: '调整画面比例和留边' },
    { slug: 'transcode-video-iphone', label: '转换格式或压缩视频' },
   ] },
  ],
 },
};
