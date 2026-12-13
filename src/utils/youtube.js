/**
 * Extracts a YouTube video ID from common URL formats (watch, youtu.be, shorts, live, embed).
 * Returns null if the URL is empty or not a recognized YouTube URL.
 */
export function extractYouTubeId(url) {
  if (!url || typeof url !== 'string') return null;

  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    let candidate = null;

    if (host === 'youtu.be') {
      candidate = parsed.pathname.split('/').filter(Boolean)[0] || null;
    } else if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      if (parsed.pathname === '/watch') {
        candidate = parsed.searchParams.get('v');
      } else {
        const parts = parsed.pathname.split('/').filter(Boolean);
        if (['embed', 'shorts', 'live', 'v'].includes(parts[0])) {
          candidate = parts[1] || null;
        }
      }
    }

    if (candidate && /^[a-zA-Z0-9_-]{6,20}$/.test(candidate)) {
      return candidate;
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Returns an embeddable YouTube URL for iframe playback, or null if invalid.
 */
export function getYouTubeEmbedUrl(url) {
  const id = extractYouTubeId(url);
  if (!id) return null;
  return `https://www.youtube.com/embed/${id}?rel=0&autoplay=1`;
}

/**
 * Returns a clean watch URL suitable for opening directly on YouTube.
 */
export function getYouTubeWatchUrl(url) {
  const id = extractYouTubeId(url);
  if (id) return `https://www.youtube.com/watch?v=${id}`;
  return url && typeof url === 'string' && url.trim() ? url.trim() : null;
}

/**
 * Returns a YouTube thumbnail URL for the trailer preview card.
 */
export function getYouTubeThumbnailUrl(url) {
  const id = extractYouTubeId(url);
  if (!id) return null;
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}
