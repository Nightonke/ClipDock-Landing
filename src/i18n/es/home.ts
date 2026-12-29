export const capabilities = [
	"Descarga desde enlaces compartidos", "Descarga desde direcciones web", "Copia y descarga", "Sin cambiar de app constantemente",
	"Detecta y descarga vídeos web", "Descarga perfiles por lotes", "Descarga canales por lotes", "Descarga hashtags por lotes",
	"Descarga listas de reproducción por lotes", "Descarga colecciones por lotes", "Descargas en segundo plano", "Gestión de vídeos", "Guardar en Fotos",
	"Recortar", "Transcodificar", "Unir", "Cambiar el tamaño/lienzo", "Girar", "Reflejar", "Cambiar velocidad", "Extraer audio",
	"Fusionar audio y vídeo", "Reproducir al revés", "Agregar marca de agua", "Vídeo a GIF", "Vídeo a Live Photo",
	"Captura de video", "Cambiar MD5", "Extraer subtítulos de YouTube",
];

const supportedPlatforms = "YouTube, Sora (OpenAI), Instagram (incluidas las historias), X (Twitter), TikTok, Threads, Facebook, Vimeo, afreecatv, Tumblr, Triller, Likee, Twitch, Pinterest, Snapchat, Reddit, VK, Dailymotion, SoundCloud, Lemon8, Suno, AcFun, Bilibili, Tmall, Xianyu, Dianping, UC Video, Qutoutiao, Pipixia, Pipigaoxiao, Weibo, Miaopai, Oasis, Xiaokaxiu, Meitu, Meipai, NetEase Cloud Music, CCTV, Xinhuanet, Huxiu, Huya, Douyu, Tangdou, Ximalaya, Momo, Inke, Xunlei, WIDE, Zuiyou, Eyepetizer, Kuran, Jianying, Qiushibaike y Pear Video, entre otras plataformas. El contenido descargable depende del resultado de la extracción del enlace";

export const featureSections = [
	{
		number: "01",
		video: "share-link",
		kicker: "Del enlace al vídeo",
		title: "Descarga desde un enlace",
		description:
			"Pega un enlace compartido o una dirección web compatible y ClipDock extraerá los vídeos, imágenes o audios disponibles. Si la fuente ofrece versiones en HD o sin marca de agua, podrás elegirlas. La calidad, el formato y las marcas de agua dependen del recurso original.",
		points: ["Ver plataformas compatibles", "Elige entre las calidades que ofrece la fuente", "Vídeos, imágenes y audio", "Continúa descargando en segundo plano"],
		platformDetails: supportedPlatforms,
		placeholder: "Captura de la detección de enlaces",
		tone: "blue",
	},
	{
		number: "02",
		video: "copy-background",
		kicker: "Solo tienes que copiar",
		title: "Copia el enlace y sigue viendo",
		description:
			"Activa «Enlaces de descarga automática» y «Detectar en segundo plano» y mantén activa la imagen dentro de imagen. Al copiar un enlace compatible de YouTube, TikTok, X u otra plataforma, ClipDock creará la descarga en segundo plano. Activa las notificaciones de descarga y concede el permiso del sistema para recibir avisos de finalización o error.",
		points: ["Una vez activado, no hace falta volver a pegar el enlace", "Desliza la ventana flotante al borde para ocultarla"],
		placeholder: "Captura de las tareas de descarga",
		tone: "lime",
	},
	{
		number: "03",
		video: "web-long-press",
		kicker: "Reproduce y detecta recursos",
		title: "Mantén pulsado para descargar",
		description:
			"Si ves la pestaña de vídeos web, abre la página allí. Espera a que termine la publicidad y mantén pulsado el vídeo que quieres guardar. También puedes elegirlo en la lista de vídeos detectados.",
		points: ["Detecta vídeos descargables en la página", "Elige el recurso en la lista de detección", "Mantén pulsado el vídeo que se está reproduciendo"],
		placeholder: "Captura de una descarga desde el navegador integrado",
		tone: "coral",
	},
	{
		number: "04",
		video: "batch-playlist",
		kicker: "Descargas por lotes",
		title: "Elige una lista y descarga en lote",
		description: "Si ves la opción de descarga por lotes, pega el enlace de un perfil o una lista de reproducción. Carga la lista y añade a la cola los elementos que elijas. Puedes cargar gratis las dos primeras páginas. Para ver más necesitas VIP de pago.",
		points: ["Ver compatibilidad de las descargas por lotes"],
		platformDetails: "Compatible con YouTube (canales, Shorts, hashtags y listas de reproducción), Instagram y TikTok (perfiles y hashtags), Douyin y Bilibili (perfiles y colecciones), y perfiles de X (Twitter), Weibo y Haokan Video, entre otros. Los tipos de enlace y el alcance de las listas varían según la plataforma.",
		placeholder: "Captura de descargas por lotes de canales, perfiles y listas de reproducción",
		tone: "blue",
	},

	{
		number: "05",
		kicker: "Extraer subtítulos de YouTube",
		title: "Guarda los subtítulos por separado",
		description: "Si aparece la pestaña de subtítulos, pega el enlace de un vídeo de YouTube. Elige un idioma entre las pistas existentes y comprueba qué formatos admite la pista elegida.",
		points: ["Admite pistas existentes en varios idiomas y subtítulos autogenerados", "Selecciona varias pistas y elige entre siete formatos, como SRT y VTT", "Guarda en Archivos o comparte directamente"],
		carousel: true,
		tutorial: "extract-youtube-subtitles-iphone",
		tone: "lime",
	},
];

export const tools = [
	{ mark: "CUT", slug: "trim-video-iphone", title: "Recortar video", description: "Conserva el fragmento del vídeo que te interesa." },
	{ mark: "CONV", slug: "transcode-video-iphone", title: "Transcodificar vídeo", description: "Convierte el formato del vídeo según el uso que quieras darle." },
	{ mark: "JOIN", slug: "join-videos-iphone", title: "Unir videos", description: "Combina varios clips en un solo vídeo, en el orden que elijas." },
	{ mark: "MIX", slug: "interleave-videos-iphone", title: "Intercalado", description: "Divide varios vídeos en segmentos y alterna sus fragmentos." },
	{ mark: "GRID", slug: "segment-grid-video-iphone", title: "Cuadrícula de segmentos", description: "Coloca distintos momentos de un vídeo en una cuadrícula." },
	{ mark: "SIZE", slug: "resize-video-iphone", title: "Cambiar el tamaño/lienzo", description: "Ajusta la proporción del lienzo y elige bordes, recorte para rellenar u otra distribución." },
	{ mark: "ROTATE", slug: "rotate-video-iphone", title: "Girar video", description: "Gira la imagen para orientarla como necesites." },
	{ mark: "MIRROR", slug: "mirror-video-iphone", title: "Vídeo espejo", description: "Invierte la imagen para crear un efecto de espejo." },
	{ mark: "SPEED", slug: "change-video-speed-iphone", title: "Cambiar velocidad", description: "Acelera o ralentiza la reproducción para ajustar el ritmo." },
	{ mark: "AUDIO", slug: "extract-audio-iphone", title: "Extraer audio", description: "Guarda el sonido del vídeo como un archivo de audio independiente." },
	{ mark: "SOUND", slug: "edit-video-audio-iphone", title: "Edición de audio", description: "Silencia el vídeo o ajusta su volumen." },
	{ mark: "MERGE", slug: "merge-audio-video-iphone", title: "Fusionar audio y vídeo", description: "Combina audio y vídeo en un solo archivo." },
	{ mark: "REVERSE", slug: "reverse-video-iphone", title: "Vídeo inverso", description: "Reproduce el vídeo desde el final hacia el principio." },
	{ mark: "MARK", slug: "add-watermark-video-iphone", title: "Agregar marca de agua", description: "Añade texto o una imagen como marca en tus vídeos." },
	{ mark: "GIF", slug: "video-to-gif-iphone", title: "Vídeo a GIF", description: "Convierte un fragmento en un GIF animado para compartirlo." },
	{ mark: "LIVE", slug: "video-to-live-photo-iphone", title: "Vídeo a Live Photo", description: "Convierte un vídeo en una Live Photo." },
	{ mark: "FRAMES", slug: "capture-video-frames-iphone", title: "Captura de video", description: "Guardar un fotograma es gratis. La captura por lotes, la captura inteligente y la hoja de vista previa requieren VIP." },
	{ mark: "MD5", slug: "change-video-md5-iphone", title: "Cambiar MD5", description: "Modifica el valor MD5 del archivo de vídeo." },
];

export const faqs = [
	{
		question: "¿Qué enlaces admite ClipDock?",
		answer:
			"Para guardar un vídeo, copia el enlace de la propia publicación. Si tienes el enlace de un perfil o una lista de reproducción, busca la opción de descarga por lotes.",
	},
	{
		question: "¿Por qué no se detectan algunos enlaces?",
		answer:
			"Abre el enlace en el navegador. Si te lleva al perfil, copia el enlace desde la publicación. El acceso puede fallar si el vídeo exige iniciar sesión, tiene restricciones regionales o ya no está disponible.",
	},
	{
		question: "¿Dónde se guardan los vídeos descargados?",
		answer:
			"Al terminar la descarga, puedes ver, buscar, ordenar o compartir el vídeo en «Gestión» → «Completadas». Toca «Guardar en Fotos» para guardarlo manualmente o activa «Guardar automáticamente las descargas completadas en Fotos» en «Configuración de descarga». Se requiere permiso para Fotos y un formato compatible.",
	},
	{
		question: "¿Se puede descargar en segundo plano?",
		answer:
			"Sí, ClipDock admite tareas de descarga en segundo plano. iOS puede ajustar su tiempo de ejecución según los recursos del sistema, la conexión y el ahorro de energía.",
	},
	{
		question: "¿ClipDock recopila mis datos?",
		answer:
			"La etiqueta de privacidad actual del App Store indica que no se recopilan datos. Al acceder a sitios o recursos de terceros, estos pueden tratar la información habitual de las solicitudes de red según sus propias políticas de privacidad.",
	},
	{
		question: "¿Puedo descargar cualquier vídeo de Internet?",
		answer:
			"No. Guarda solo contenido que te pertenezca, para el que tengas autorización o cuyo uso permita la ley, y respeta las normas del titular, del sitio y de tu región.",
	},
];


export const ui = {
  "ogAlt": "ClipDock: descargador de vídeos para iPhone, iPad y Android",
  "eyebrow": "iPhone · iPad · Android",
  "heroLine1": "Descarga vídeos",
  "heroLine2": "desde un enlace",
  "heroDescription": "Guarda vídeos, imágenes y audio de enlaces compatibles. Organiza archivos y recorta, convierte o redimensiona vídeos locales en iPhone, iPad y Android. Las funciones y fuentes disponibles varían por plataforma.",
  "freeDownload": "Descargar gratis",
  "qrLabel": "Escanea para elegir ClipDock para iPhone, iPad o Android",
  "qrAlt": "Escanea para elegir ClipDock para iPhone, iPad o Android",
  "scan": "Escanea con tu móvil",
  "getApp": "Descargar app",
  "productInfo": "Información del producto",
  "ratings": "valoraciones",
  "privacyProof": "iOS App Store: sin recopilación de datos",
  "capabilities": "Funciones principales de ClipDock",
  "subtitleLink": "Ver tutorial de subtítulos",
  "demoSuffix": " · Demostración",
  "progress": "Progreso de reproducción del vídeo",
  "toolsKicker": "Después de descargar",
  "toolsTitle": "Edita tus vídeos en el móvil",
  "toolsDescription": "Elige un vídeo de Fotos, Archivos o tus descargas. Recorta el inicio de una grabación o une varias tomas en un solo vídeo.",
  "readTutorial": "Leer tutorial",
  "trustKicker": "Funciones y límites claros",
  "trustTitle": "Descarga con los límites claros.",
  "trustDescription": "ClipDock está pensado para contenido que tienes derecho a guardar y procesar. La disponibilidad de cada enlace también depende de la plataforma y del propio recurso.",
  "trustValue1": "Sin recopilar",
  "trustLabel1": "Datos de la app",
  "trustText1": "La etiqueta de privacidad actual del App Store indica que el desarrollador no recopila datos a través de esta app.",
  "trustLabel2": "iPhone y iPad",
  "trustText2": "La versión de App Store requiere iOS 15 / iPadOS 15 o posterior; la de Google Play, Android 8.0 o posterior.",
  "trustValue3": "Uso legítimo",
  "trustLabel3": "Guarda contenido que puedas usar",
  "trustText3": "No elude DRM, pagos, controles de acceso ni restricciones de las plataformas.",
  "faqKicker": "Preguntas frecuentes",
  "faqTitle": "Enlaces, descargas y archivos guardados",
  "closingKicker": "App Store y Google Play",
  "closingTitle": "Elige tu versión de ClipDock",
  "closingDescription": "Disponible gratis en App Store y Google Play, con compras dentro de la app. Los límites gratuitos y las funciones varían por plataforma.",
  "storeDownload": "Descargar en el App Store",
  "closingQr": "Escanea para elegir ClipDock para iPhone, iPad o Android"
};
