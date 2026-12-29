import type { Locale } from "../i18n/locales";

const coreTutorialSlugs = [
 "extract-youtube-subtitles-iphone",
 "download-youtube-video-iphone",
 "download-tiktok-video-iphone",
 "download-x-twitter-video-iphone",
 "copy-link-auto-download-iphone",
 "download-youtube-playlist-iphone",
 "video-to-gif-iphone",
 "video-to-live-photo-iphone",
 "transcode-video-iphone",
 "trim-video-iphone",
 "join-videos-iphone",
 "resize-video-iphone",
 "mirror-video-iphone",
 "reverse-video-iphone",
 "extract-audio-iphone",
] as const;

export const publishedTutorialSlugsByLocale: Partial<Record<Locale, readonly string[]>> = {
 "en-US": [
  ...coreTutorialSlugs,
  "rotate-video-iphone",
  "download-xiaohongshu-video-iphone",
  "batch-download-tiktok-profile-iphone",
 ],
 "zh-Hans": [
  ...coreTutorialSlugs,
  "download-xiaohongshu-video-iphone",
  "download-bilibili-video-iphone",
  "batch-download-tiktok-profile-iphone",
  "batch-download-bilibili-collection-iphone",
 ],
 de: [
  ...coreTutorialSlugs,
  "rotate-video-iphone",
 ],
 ja: [
  ...coreTutorialSlugs,
  "rotate-video-iphone",
  "batch-download-youtube-shorts-iphone",
 ],
};

const publishedSetsByLocale = new Map<Locale, ReadonlySet<string>>(
 Object.entries(publishedTutorialSlugsByLocale).map(([locale, slugs]) => [locale as Locale, new Set(slugs)]),
);
const emptySlugSet: ReadonlySet<string> = new Set();
const allPublishedSlugs: ReadonlySet<string> = new Set(Object.values(publishedTutorialSlugsByLocale).flat());

export function publishedTutorialSlugs(locale: Locale): ReadonlySet<string> {
 return publishedSetsByLocale.get(locale) ?? emptySlugSet;
}

/** One publication rule for the sitemap, navigation and language alternates. */
export const isPublishedTutorial = (
 article: { slug?: string; screenshotsReady?: boolean },
 locale?: Locale,
): boolean => {
 if (article.screenshotsReady !== true) return false;
 if (!article.slug) return false;
 return locale ? publishedTutorialSlugs(locale).has(article.slug) : allPublishedSlugs.has(article.slug);
};

export const isPublishedTutorialIndex = (locale: Locale): boolean =>
 publishedTutorialSlugs(locale).size > 0;

// Only redirect addresses that previously had a published translation.
const reels = { "download-instagram-reels-iphone": "download-tiktok-video-iphone" };
const facebook = { "download-facebook-video-iphone": "download-tiktok-video-iphone" };
const profile = { "batch-download-instagram-profile-iphone": "batch-download-tiktok-profile-iphone" };
export const guideRedirects: Partial<Record<Locale, Record<string, string>>> = {
 "en-US": { ...reels, ...facebook, ...profile },
 "zh-Hans": { ...reels, ...profile, "rotate-video-iphone": "mirror-video-iphone" },
 de: { ...reels, ...facebook },
 ja: { ...reels },
};

export function guideDestination(locale: Locale, slug: string): string {
 return guideRedirects[locale]?.[slug] ?? slug;
}

/** Resolve moved suggestions before filtering, so a card cannot point back to its own page. */
export function relatedGuides(locale: Locale, article: { slug: string; related: string[] }): string[] {
 const suggestions = article.related.map(slug => guideDestination(locale, slug));
 if (article.slug === "download-tiktok-video-iphone") {
  suggestions.unshift("download-x-twitter-video-iphone", "batch-download-tiktok-profile-iphone");
 }
 return [...new Set(suggestions)].filter(slug =>
  slug !== article.slug && publishedTutorialSlugs(locale).has(slug)
 ).slice(0, 3);
}
