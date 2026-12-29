const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const ts = require('typescript');

// Load the same TypeScript catalogs used by Astro, without starting the website.
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(readFileSync(filename, 'utf8'), {
 compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, filename);
const { catalogs, getCatalog } = require('../src/i18n/catalog.ts');
const { assembleTutorials, getScreenshot } = require('../src/content/localized-tutorials.ts');
const { getDownloadGuides, downloadGuideSlugs } = require('../src/content/download-guides.ts');
const { downloadGuideCopy } = require('../src/i18n/download-guides.ts');
const { tutorialStructure } = require('../src/content/tutorial-structure.ts');
const { validateCopy } = require('../src/i18n/shared/validate.ts');
const { demoTimings } = require('../src/config/demo-timings.ts');
const { captionAt } = require('../src/config/demoCaptions.ts');
const { homeContent } = require('../src/i18n/home/index.ts');
const { publishedLocales, localeMeta, getLanguageLinks } = require('../src/i18n/locales.ts');
const { headingParts } = require('../src/lib/heading-parts.ts');
const { legalContent } = require('../src/i18n/legal.ts');
const { getTutorials, getPublishedTutorials, hasTutorial, tutorialLanguageLinks } = require('../src/content/localized-tutorials.ts');
const { isPublishedTutorial, isPublishedTutorialIndex, guideRedirects, relatedGuides } = require('../src/content/publication.ts');

test('withdrawing a tutorial removes download entrances and language alternates', () => {
 const slug = downloadGuideSlugs[0];
 const article = getTutorials('en-US').find(article => article.slug === slug);
 const original = article.screenshotsReady;
 try {
  article.screenshotsReady = false;
  assert.ok(!getPublishedTutorials('en-US').some(article => article.slug === slug));
  assert.ok(!getDownloadGuides('en-US').some(article => article.slug === slug));
  assert.equal(hasTutorial('en-US', slug), false);
  assert.ok(!tutorialLanguageLinks('zh-Hans', slug).some(link => link.locale === 'en-US'));
  assert.ok(getTutorials('en-US').some(article => article.slug === slug), 'draft remains available to the noindex route');
 } finally { article.screenshotsReady = original; }
});

test('every published catalog covers the same tutorials and uses its own screenshot titles', () => {
 for (const [locale, catalog] of Object.entries(catalogs)) {
  const articles = assembleTutorials(locale);
  assert.deepEqual(articles.map(a => a.slug), tutorialStructure.map(a => a.slug));
  for (const article of articles) for (const step of article.steps) if (step.image) assert.ok(catalog.screenshotCopy[step.image].title.trim());
 }
 assert.throws(() => getCatalog('__unregistered_test_locale__'), /No published language catalog/);
});

test('public tutorial and screenshot props exclude internal editorial evidence', () => {
 for (const [locale, catalog] of Object.entries(catalogs)) {
  const source = catalog.tutorialCopy[tutorialStructure[0].slug];
  const original = source.verificationNote;
  try {
   source.verificationNote = 'Internal verification status';
   for (const article of assembleTutorials(locale)) {
    assert.ok(!Object.hasOwn(article, 'exampleNote'), `${locale}/${article.slug}`);
    assert.ok(!Object.hasOwn(article, 'verificationNote'), `${locale}/${article.slug}`);
    for (const step of article.steps) if (step.image) {
     const shot = getScreenshot(locale, step.image);
     assert.ok(!Object.hasOwn(shot, 'brief'), `${locale}/${step.image}`);
     assert.equal(shot.title, catalog.screenshotCopy[step.image].title);
    }
   }
  } finally {
   if (original === undefined) delete source.verificationNote;
   else source.verificationNote = original;
  }
 }
});

test('download entrances point to published guides with complete copy in every language', () => {
 assert.equal(new Set(downloadGuideSlugs).size, 8);
 for (const locale of publishedLocales) {
  validateCopy(downloadGuideCopy['en-US'], downloadGuideCopy[locale], `${locale}/download-guides`);
  const guides = getDownloadGuides(locale);
  assert.deepEqual(guides.map(article => article.slug), downloadGuideSlugs.filter(slug => hasTutorial(locale, slug)));
  assert.ok(guides.every(article => isPublishedTutorial(article, locale) && article.category !== 'tools'));
 }
});

test('locale-aware publication manifest limits indexed tutorials and language alternates', () => {
 assert.equal(getPublishedTutorials('en-US').length, 18);
 assert.equal(getPublishedTutorials('zh-Hans').length, 19);
 assert.equal(getPublishedTutorials('de').length, 16);
 assert.equal(getPublishedTutorials('ja').length, 17);
 for (const locale of ['zh-Hant', 'ko', 'es', 'pt-BR', 'fr']) {
  assert.equal(getPublishedTutorials(locale).length, 0, locale);
  assert.equal(isPublishedTutorialIndex(locale), false, locale);
 }
 for (const locale of ['en-US', 'zh-Hans', 'de', 'ja']) {
  assert.equal(isPublishedTutorialIndex(locale), true, locale);
 }
 assert.equal(hasTutorial('zh-Hans', 'download-bilibili-video-iphone'), true);
 assert.equal(hasTutorial('en-US', 'download-bilibili-video-iphone'), false);
 assert.equal(hasTutorial('en-US', 'download-xiaohongshu-video-iphone'), true);
 assert.equal(hasTutorial('zh-Hans', 'download-xiaohongshu-video-iphone'), true);
 assert.equal(hasTutorial('de', 'download-xiaohongshu-video-iphone'), false);
 assert.equal(hasTutorial('ja', 'batch-download-youtube-shorts-iphone'), true);
 assert.equal(hasTutorial('en-US', 'batch-download-youtube-shorts-iphone'), false);
 for (const locale of publishedLocales) {
  assert.equal(hasTutorial(locale, 'download-douyin-video-iphone'), false);
  assert.equal(hasTutorial(locale, 'change-video-md5-iphone'), false);
 }
 assert.deepEqual(tutorialLanguageLinks('zh-Hans', 'download-bilibili-video-iphone').map(l => l.locale), ['zh-Hans']);
 assert.deepEqual(tutorialLanguageLinks('en-US', 'video-to-gif-iphone').map(l => l.locale), ['en-US', 'zh-Hans', 'ja', 'de']);
});

test('missing translation, verification limit, or screenshot title blocks assembly', () => {
 const catalog = catalogs['en-US'];
 const source = tutorialStructure[0];
 const required = source.requiresVerificationNote;
 const original = catalog.tutorialCopy[source.slug];
 try {
  delete catalog.tutorialCopy[source.slug];
  assert.throws(() => assembleTutorials('en-US'), /coverage differs/);
  catalog.tutorialCopy[source.slug] = { ...original, verificationNote: undefined };
  source.requiresVerificationNote = true;
  assert.throws(() => assembleTutorials('en-US'), /verification note/);
 } finally { catalog.tutorialCopy[source.slug] = original; source.requiresVerificationNote = required; }
 const image = source.steps.find(s => s.image).image;
 const screenshot = catalog.screenshotCopy[image];
 try {
  delete catalog.screenshotCopy[image];
  assert.throws(() => assembleTutorials('en-US'), /screenshot/);
 } finally { catalog.screenshotCopy[image] = screenshot; }
});

test('blank text and missing nested UI labels are rejected', () => {
 assert.throws(() => validateCopy({ nav: { home: 'Home' } }, { nav: {} }, 'copy'), /Missing key/);
 assert.throws(() => validateCopy({ heading: 'Title' }, { heading: '  ' }, 'copy'), /Missing text/);
});

test('optional tutorial overviews reject incomplete copy and unsafe links', () => {
 const source = catalogs['en-US'].tutorialCopy['mirror-video-iphone'];
 const original = source.overview;
 try {
  source.overview = { title: 'Choose a method', sections: [] };
  assert.throws(() => assembleTutorials('en-US'), /Missing list/);
  source.overview = { title: 'Choose a method', sections: [{ title: 'Photos', text: 'Use the editor.', link: { label: 'Read more', href: 'javascript:alert(1)' } }] };
  assert.throws(() => assembleTutorials('en-US'), /overview link URL/);
  source.overview.sections[0].link.href = '//example.com';
  assert.throws(() => assembleTutorials('en-US'), /overview link URL/);
  source.overview.sections[0].link.href = '/articles/rotate-video-iphone/';
  assert.doesNotThrow(() => assembleTutorials('en-US'));
  delete source.overview;
  assert.doesNotThrow(() => assembleTutorials('en-US'));
 } finally { source.overview = original; }
});

test('each language keeps caption timing and end boundaries on local and CDN URLs', () => {
 for (const [locale, catalog] of Object.entries(catalogs)) for (const [src, cues] of Object.entries(demoTimings)) {
  assert.equal(catalog.captions[src].length, cues.length);
  cues.forEach((cue, index) => assert.equal(captionAt(`https://cdn.example/releases/test${src}`, cue.start, 'fallback', locale), catalog.captions[src][index]));
  cues.forEach((cue, index) => assert.equal(captionAt(src.slice('/assets'.length), cue.start, 'fallback', locale), catalog.captions[src][index]));
  assert.equal(captionAt(src, cues.at(-1).end, 'fallback', locale), 'fallback');
 }
});


test('published locale registries and language links stay in sync', () => {
 assert.deepEqual(Object.keys(catalogs).sort(), [...publishedLocales].sort());
 assert.deepEqual(Object.keys(homeContent).sort(), [...publishedLocales].sort());
 for (const locale of publishedLocales) {
  assert.match(localeMeta[locale].ogLocale, /^[a-z]{2}_[A-Z]{2}$/);
  const links = getLanguageLinks(locale, 'articles/example');
  assert.equal(links.length, publishedLocales.length);
  assert.equal(links.filter(link => link.isActive).length, 1);
  assert.ok(links.every(link => link.href.endsWith('/articles/example/')));
  assert.deepEqual(homeContent[locale].tools.map(tool => tool.slug), homeContent['en-US'].tools.map(tool => tool.slug));
 }
 assert.equal(localeMeta['zh-Hant'].ogLocale, 'zh_TW');
 assert.equal(localeMeta['zh-Hant'].htmlLang, 'zh-Hant');
 assert.deepEqual(Object.keys(legalContent).sort(), [...publishedLocales].sort());
 assert.equal(localeMeta.ja.ogLocale, 'ja_JP');
 assert.equal(localeMeta.ja.htmlLang, 'ja');
 assert.equal(localeMeta.ja.label, '日本語');
 assert.equal(localeMeta.ko.ogLocale, 'ko_KR');
 assert.equal(localeMeta.ko.htmlLang, 'ko');
 assert.equal(localeMeta.ko.label, '한국어');
});

test('Korean copy covers prose, legal pages and actual App terms without source-language fallback', () => {
 const inspect = (value, path = '') => {
  if (typeof value === 'string') {
   const prose = value.replace(/背景音乐版|米娜舞蹈-大摆锤/g, '');
   assert.doesNotMatch(prose, /[\u3400-\u9fff\u3040-\u30ff]/, path);
  } else if (value && typeof value === 'object') {
   for (const [key, child] of Object.entries(value)) inspect(child, `${path}/${key}`);
  }
 };
 inspect(catalogs.ko, 'catalog');
 inspect(homeContent.ko, 'home');
 inspect(legalContent.ko, 'legal');
 const clipboard = catalogs.ko.tutorialCopy['copy-link-auto-download-iphone'];
 assert.ok(clipboard);
 const instructions = JSON.stringify(clipboard);
 for (const label of ['자동완성 클립보드 링크', '클립보드 링크 자동 다운로드', '백그라운드에서 인식 및 다운로드']) {
  assert.ok(instructions.includes(label), label);
 }
 for (const page of ['privacy', 'terms']) {
  assert.ok(legalContent.ko[page].content.length > 1000);
  assert.doesNotMatch(legalContent.ko[page].content, /\]\(\/(?:zh-|ja\/)/);
 }
 const batchSlugs = tutorialStructure.filter(article => article.category === 'batch').map(article => article.slug);
 assert.ok(batchSlugs.length > 0);
 for (const slug of batchSlugs) assert.match(JSON.stringify(catalogs.ko.tutorialCopy[slug]), /2페이지/, slug);
});

test('Japanese prose is translated independently, including captions and legal documents', () => {
 const check = (source, translated, path = '') => {
  if (typeof source === 'string') {
   // Japanese shares kanji with Chinese: compare whole source sentences, not characters.
   if (/[。？！]/.test(source) && /[\u3400-\u9fff]/.test(source)) assert.notEqual(translated, source, path);
  } else if (source && typeof source === 'object') {
   for (const [key, value] of Object.entries(source)) check(value, translated?.[key], `${path}/${key}`);
  }
 };
 check(catalogs['zh-Hans'], catalogs.ja, 'catalog');
 check(homeContent['zh-Hans'], homeContent.ja, 'home');
 check(legalContent['zh-Hans'], legalContent.ja, 'legal');
 for (const page of ['privacy', 'terms']) {
  assert.ok(legalContent.ja[page].content.length > 1000);
  assert.doesNotMatch(legalContent.ja[page].content, /\]\(\/zh-/);
 }
});

test('translations preserve placeholders and media UI list lengths', () => {
 const source = catalogs['en-US'].ui;
 for (const catalog of Object.values(catalogs)) {
  for (const key of ['toolCount']) {
   assert.deepEqual(catalog.ui[key].match(/\{[a-z]+\}/g), source[key].match(/\{[a-z]+\}/g));
  }
  for (const key of ['demoTitles', 'demoDescriptions', 'slideTitles']) assert.equal(catalog.ui[key].length, source[key].length);
 }
});

test('Chinese heading segmentation preserves text, spaces, punctuation and regional terms', () => {
 for (const [locale, texts] of Object.entries({
  'zh-Hans': ['如何将视频转为实况照片？', 'X（Twitter）与 B 站 UP 主', '（链接）  ClipDock'],
  'zh-Hant': ['如何將影片轉為實況照片？', 'X（Twitter）與 B 站 UP 主', '「影隨存」  連結與剪貼簿'],
 })) for (const text of texts) assert.equal(headingParts(text, locale).join(''), text);
 const words = headingParts('影隨存連結與實況照片', 'zh-Hant');
 for (const word of ['影隨存', '連結', '實況照片']) assert.ok(words.includes(word));
});

test('Spanish covers independent prose, App actions, limits and legal pages', () => {
 assert.equal(localeMeta.es.label, 'Español');
 assert.equal(localeMeta.es.htmlLang, 'es');
 assert.equal(localeMeta.es.hrefLang, 'es');
 assert.equal(localeMeta.es.ogLocale, 'es_ES');
 const inspect = (value, path = '') => {
  if (typeof value === 'string') {
   // These titles belong to the original screenshot, not untranslated instructions.
   assert.doesNotMatch(value.replace(/背景音乐版|米娜舞蹈-大摆锤/g, ''), /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/, path);
  } else if (value && typeof value === 'object') {
   for (const [key, child] of Object.entries(value)) inspect(child, `${path}/${key}`);
  }
 };
 inspect(catalogs.es, 'catalog');
 inspect(homeContent.es, 'home');
 inspect(legalContent.es, 'legal');
 const clipboard = JSON.stringify(catalogs.es.tutorialCopy['copy-link-auto-download-iphone']);
 for (const label of ['Rellenar desde el Portapapeles', 'Enlaces de descarga automática', 'Detectar en segundo plano']) assert.ok(clipboard.includes(label), label);
 for (const article of tutorialStructure.filter(a => a.category === 'batch')) {
  assert.match(JSON.stringify(catalogs.es.tutorialCopy[article.slug]), /primeras 2 páginas/, article.slug);
 }
 for (const page of ['privacy', 'terms']) {
  assert.ok(legalContent.es[page].content.length > 1000);
  assert.doesNotMatch(legalContent.es[page].content, /\]\(\/(?:zh-|ja\/|ko\/)/);
 }
 const source = catalogs['en-US'];
 const compareProse = (original, translated, path = '') => {
  if (typeof original === 'string' && original.length > 80 && !original.startsWith('https://')) assert.notEqual(translated, original, path);
  else if (original && typeof original === 'object') for (const [key, child] of Object.entries(original)) compareProse(child, translated?.[key], `${path}/${key}`);
 };
 compareProse(source, catalogs.es);
});

test('Brazilian Portuguese preserves regional metadata, App actions and functional limits', () => {
 const locale = 'pt-BR';
 assert.deepEqual(localeMeta[locale], {
  label: 'Português (Brasil)', hrefLang: locale, htmlLang: locale, ogLocale: 'pt_BR', dir: 'ltr',
 });
 const catalog = catalogs[locale];
 const inspect = (value, path = '') => {
  if (typeof value === 'string') {
   // Titles printed in the original media are quoted, not translated UI.
   assert.doesNotMatch(value.replace(/背景音乐版|米娜舞蹈-大摆锤/g, ''), /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/, path);
  } else if (value && typeof value === 'object') {
   for (const [key, child] of Object.entries(value)) inspect(child, `${path}/${key}`);
  }
 };
 inspect(catalog, 'catalog');
 inspect(homeContent[locale], 'home');
 inspect(legalContent[locale], 'legal');
 const clipboard = JSON.stringify(catalog.tutorialCopy['copy-link-auto-download-iphone']);
 for (const label of ['Preencher da área de transferência', 'Links para download automático', 'Detectar em segundo plano', 'Picture in Picture']) {
  assert.ok(clipboard.includes(label), label);
 }
 for (const article of tutorialStructure.filter(a => a.category === 'batch')) {
  const copy = JSON.stringify(catalog.tutorialCopy[article.slug]);
  assert.match(copy, /primeiras 2 páginas/, article.slug);
  assert.match(copy, /VIP pago/, article.slug);
 }
 const subtitles = catalog.tutorialCopy['extract-youtube-subtitles-iphone'];
 assert.ok(subtitles.faq.some(item => /não traduz automaticamente nem cria legendas/.test(item.answer)));
 assert.match(JSON.stringify(catalog.tutorialCopy['add-watermark-video-iphone']), /Reduzir o valor de “Opacidade” deixa a marca mais transparente/);
 for (const page of ['privacy', 'terms']) {
  assert.ok(legalContent[locale][page].content.length > 1000);
  assert.doesNotMatch(legalContent[locale][page].content, /\]\(\/(?!pt-BR\/)/);
 }
 const compareProse = (source, translated, path = '') => {
  if (typeof source === 'string' && source.length > 80 && !source.startsWith('https://')) assert.notEqual(translated, source, path);
  else if (source && typeof source === 'object') for (const [key, child] of Object.entries(source)) compareProse(child, translated?.[key], `${path}/${key}`);
 };
 for (const sourceLocale of ['en-US', 'es', 'zh-Hans']) compareProse(catalogs[sourceLocale], catalog, sourceLocale);
});

test('German preserves App terminology, independent copy and functional limits', () => {
 const locale = 'de';
 assert.deepEqual(localeMeta[locale], {
  label: 'Deutsch', hrefLang: 'de', htmlLang: 'de', ogLocale: 'de_DE', dir: 'ltr',
 });
 const catalog = catalogs[locale];
 const inspect = (value, path = '') => {
  if (typeof value === 'string') {
   // Exact titles printed in the reused screenshots remain quoted.
   assert.doesNotMatch(value.replace(/背景音乐版|米娜舞蹈-大摆锤/g, ''), /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/, path);
  } else if (value && typeof value === 'object') {
   for (const [key, child] of Object.entries(value)) inspect(child, `${path}/${key}`);
  }
 };
 inspect(catalog, 'catalog');
 inspect(homeContent[locale], 'home');
 inspect(legalContent[locale], 'legal');
 const clipboard = JSON.stringify(catalog.tutorialCopy['copy-link-auto-download-iphone']);
 for (const label of ['Aus Zwischenablage füllen', 'Links automatisch herunterladen', 'Im Hintergrund erkennen', 'Bild im Bild']) {
  assert.ok(clipboard.includes(label), label);
 }
 for (const article of tutorialStructure.filter(a => a.category === 'batch')) {
  const copy = JSON.stringify(catalog.tutorialCopy[article.slug]);
  for (const label of ['Stapel', 'Liste laden', 'Zur Download-Warteschlange']) assert.ok(copy.includes(label), `${article.slug}: ${label}`);
  assert.match(copy, /ersten 2 Seiten/, article.slug);
  assert.match(copy, /kostenpflichtiges VIP/, article.slug);
 }
 const subtitles = catalog.tutorialCopy['extract-youtube-subtitles-iphone'];
 assert.ok(subtitles.faq.some(item => /übersetzt nicht automatisch und erzeugt keine Untertitel/.test(item.answer)));
 assert.match(JSON.stringify(catalog.tutorialCopy['add-watermark-video-iphone']), /niedrigerer Wert bei „Deckkraft“ macht das Wasserzeichen blasser/);
 assert.match(catalog.tutorialCopy['change-video-md5-iphone'].exampleNote, /wurden nicht verglichen/);
 assert.match(catalog.tutorialCopy['merge-audio-video-iphone'].exampleNote, /noch nicht Abschnitt für Abschnitt angehört/);
 for (const label of ['Änderung Geschwindigkeit', 'Ändern MD5', 'Videoaufnahme', 'Größe/Leinwand ändern']) {
  assert.ok(homeContent[locale].tools.some(tool => tool.title === label), label);
 }
 for (const page of ['privacy', 'terms']) {
  assert.ok(legalContent[locale][page].content.length > 1000);
  assert.doesNotMatch(legalContent[locale][page].content, /\]\(\/(?!de\/)/);
 }
 const compareProse = (source, translated, path = '') => {
  if (typeof source === 'string' && source.length > 80 && !source.startsWith('https://')) assert.notEqual(translated, source, path);
  else if (source && typeof source === 'object') for (const [key, child] of Object.entries(source)) compareProse(child, translated?.[key], `${path}/${key}`);
 };
 for (const sourceLocale of ['en-US', 'zh-Hans']) compareProse(catalogs[sourceLocale], catalog, sourceLocale);
});

test('French preserves source evidence, App labels and locale-specific routes', () => {
 const locale = 'fr';
 assert.deepEqual(localeMeta[locale], { label: 'Français', hrefLang: 'fr', htmlLang: 'fr', ogLocale: 'fr_FR', dir: 'ltr' });
 const catalog = catalogs.fr;
 const normalized = value => JSON.stringify(value).replace(/[\u00a0\u202f]/g, ' ');
 const inspect = (value, path = '') => {
  if (typeof value === 'string') {
   assert.doesNotMatch(value.replace(/米娜舞蹈-大摆锤/g, ''), /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/, path);
  } else if (value && typeof value === 'object') {
   for (const [key, child] of Object.entries(value)) inspect(child, `${path}/${key}`);
  }
 };
 inspect(catalog, 'catalog');
 inspect(homeContent.fr, 'home');
 inspect(legalContent.fr, 'legal');
 assert.deepEqual(Object.keys(catalog.screenshotCopy).sort(), Object.keys(catalogs['zh-Hans'].screenshotCopy).sort());
 for (const article of tutorialStructure) {
  const source = catalogs['zh-Hans'].tutorialCopy[article.slug];
  const translated = catalog.tutorialCopy[article.slug];
  if (source.exampleNote) assert.ok(translated.exampleNote?.trim(), `${article.slug}: example note`);
  if (source.verificationNote) assert.ok(translated.verificationNote?.trim(), `${article.slug}: verification note`);
  source.steps.forEach((step, index) => assert.equal(translated.steps[index].exampleUrl, step.exampleUrl, `${article.slug}: example URL`));
  if (article.category === 'batch') {
   const prose = normalized(translated);
   for (const label of ['Lot', 'Charger la liste', 'Ajouter à la file', '2 premières pages', 'VIP payant']) assert.ok(prose.includes(label), `${article.slug}: ${label}`);
  }
 }
 const clipboard = normalized(catalog.tutorialCopy['copy-link-auto-download-iphone']);
 for (const label of ['Remplir à partir du Presse-papiers', 'Liens de téléchargement automatique', 'Détecter en arrière-plan', 'image dans l’image']) assert.ok(clipboard.includes(label), label);
 assert.match(normalized(catalog.tutorialCopy['extract-youtube-subtitles-iphone']), /ne traduit pas automatiquement et ne transcrit pas/);
 assert.match(normalized(catalog.tutorialCopy['add-watermark-video-iphone']), /Réduire la valeur du curseur « Opacité » rend le filigrane plus pâle/);
 assert.match(catalog.tutorialCopy['change-video-md5-iphone'].exampleNote, /n’ont pas été comparés/);
 assert.match(catalog.tutorialCopy['merge-audio-video-iphone'].exampleNote, /n’a pas été écoutée passage par passage/);
 for (const page of ['privacy', 'terms']) {
  assert.ok(legalContent.fr[page].content.length > 1000);
  assert.doesNotMatch(legalContent.fr[page].content, /\]\(\/(?!fr\/)/);
 }
 const compare = (source, translated, path = '') => {
  if (typeof source === 'string' && source.length > 80 && !source.startsWith('https://')) assert.notEqual(translated, source, path);
  else if (source && typeof source === 'object') for (const [key, child] of Object.entries(source)) compare(child, translated?.[key], `${path}/${key}`);
 };
 for (const sourceLocale of ['en-US', 'zh-Hans', 'de']) compare(catalogs[sourceLocale], catalog, sourceLocale);
});

test('merged tutorials use platform names and have one published destination per old address', () => {
 assert.equal(Object.values(guideRedirects).flatMap(Object.keys).length, 9);
 for (const [locale, moves] of Object.entries(guideRedirects)) {
  const published = getPublishedTutorials(locale);
  const article = published.find(a => a.slug === 'download-tiktok-video-iphone');
  for (const name of ['Twitter', 'Instagram', 'TikTok']) assert.ok(article.title.includes(name), locale);
  for (const [from, to] of Object.entries(moves)) {
   assert.equal(hasTutorial(locale, from), false);
   assert.ok(getTutorials(locale).some(a => a.slug === from));
   assert.ok(hasTutorial(locale, to));
   assert.equal(moves[to], undefined);
   if (from.includes('facebook')) assert.match(article.title, /Facebook/);
  }
  for (const page of published) {
   const related = relatedGuides(locale, page);
   assert.ok(related.every(slug => slug !== page.slug && hasTutorial(locale, slug)));
   assert.equal(new Set(related).size, related.length);
  }
 }
});
