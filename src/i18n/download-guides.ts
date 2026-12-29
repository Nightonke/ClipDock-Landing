import type { Locale } from './locales';

export const downloadGuideCopy: Record<Locale, { heading: string; intro: string; browse: string; jump: string }> = {
 'en-US': { heading: 'Video download guides', intro: 'Pick a platform, a playlist or a way to save several links.', browse: 'Browse all tutorials', jump: 'Explore video download guides' },
 'zh-Hans': { heading: '视频下载教程', intro: '按平台选教程，也可以查看如何批量下载或自动识别复制的链接。', browse: '查看全部教程', jump: '查看视频下载教程' },
 'zh-Hant': { heading: '依平台查看下載教學', intro: '選擇你使用的平台，了解如何複製連結、下載影片並儲存到相簿。', browse: '查看全部教學', jump: '查看影片下載教學' },
 ja: { heading: '動画のダウンロード方法', intro: 'サービスや保存したい動画の本数に合わせて手順を選べます。', browse: 'すべてのガイドを見る', jump: '動画ダウンロードガイドを見る' },
 ko: { heading: '플랫폼별 다운로드 안내', intro: '사용하는 플랫폼을 선택하고 링크 복사부터 동영상 다운로드, 사진 앱 저장까지 알아보세요.', browse: '모든 안내 보기', jump: '동영상 다운로드 안내 보기' },
 es: { heading: 'Guías de descarga por plataforma', intro: 'Elige tu plataforma para aprender a copiar un enlace, descargar un vídeo y guardarlo en Fotos.', browse: 'Ver todos los tutoriales', jump: 'Ver las guías de descarga de vídeo' },
 'pt-BR': { heading: 'Guias de download por plataforma', intro: 'Escolha sua plataforma e veja como copiar um link, baixar um vídeo e salvar no Fotos.', browse: 'Ver todos os tutoriais', jump: 'Ver os guias de download de vídeo' },
 de: { heading: 'Videos herunterladen', intro: 'Wähle die Plattform oder sieh nach, wie du mehrere Links speicherst.', browse: 'Alle Anleitungen ansehen', jump: 'Anleitungen zum Video-Download ansehen' },
 fr: { heading: 'Guides de téléchargement par plateforme', intro: 'Choisissez votre plateforme pour apprendre à copier un lien, télécharger une vidéo et l’enregistrer dans Photos.', browse: 'Voir tous les tutoriels', jump: 'Voir les guides de téléchargement vidéo' },
};
