/** Empty in local development; production builds use an immutable media release. */
const mediaBase = (import.meta.env.PUBLIC_MEDIA_BASE_URL ?? "").replace(/\/$/, "");
const demoBase = (import.meta.env.PUBLIC_DEMO_BASE_URL ?? "").replace(/\/$/, "");

export const demoOrigin = demoBase && new URL(demoBase).origin;

export function mediaUrl(src: string): string {
  if (demoBase && src.startsWith("/demos/")) return `${demoBase}/assets${src}`;
  return mediaBase && src.startsWith("/assets/") ? `${mediaBase}${src}` : src;
}

/** Use the existing page connection for the opening clip, avoiding a regional CDN redirect. */
export function demoSources(id: string) {
  const local = `/demos/${id}.mp4`;
  const cdn = mediaUrl(local);
  const poster = `/assets/demos/${id}.jpg`;
  return id === "share-link"
    ? { src: local, fallbackSrc: cdn, poster }
    : { src: cdn, fallbackSrc: local, poster: mediaUrl(poster) };
}
