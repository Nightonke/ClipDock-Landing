// The next clip is optional. Never compete with an incomplete or stalled clip.
export function canWarmNext(video, connection) {
  if (connection?.saveData || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType)) return false;
  if (video.paused || video.ended || video.seeking || !Number.isFinite(video.duration)
    || video.duration <= 0 || video.duration - video.currentTime > 3) return false;
  for (let i = 0; i < video.buffered.length; i++) {
    if (video.buffered.start(i) <= video.currentTime && video.buffered.end(i) >= video.duration - 0.1) return true;
  }
  return false;
}

// The poster can be fetched slightly ahead of scrolling. Assigning a video src,
// even with preload="metadata", can start a multi-megabyte range request.
export function observeDemo(video, recovery, onPause = () => {}) {
  const document = video.ownerDocument;
  const { IntersectionObserver } = document.defaultView;
  const loadPoster = () => {
    if (video.dataset.poster && !video.hasAttribute('poster')) video.poster = video.dataset.poster;
  };
  const loadSource = () => {
    loadPoster();
    if (video.dataset.src && !video.hasAttribute('src')) video.src = video.dataset.src;
  };
  if (!IntersectionObserver) {
    loadSource();
    video.controls = true;
    return;
  }
  if (video.dataset.poster) {
    const nearby = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      loadPoster();
      nearby.disconnect();
    }, { rootMargin: '320px 0px' });
    nearby.observe(video);
  }
  let visible = false;
  const sync = () => {
    if (visible && !document.hidden) {
      loadSource();
      recovery.resume();
    } else {
      recovery.suspend();
      onPause();
    }
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(video);
  document.addEventListener('visibilitychange', sync);
}
