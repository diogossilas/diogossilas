const YOUTUBE_EMBED_PARAMS = 'rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&enablejsapi=1';

function extractYouTubeId(videoIdOrUrl: string): string {
  const trimmed = videoIdOrUrl.trim();
  const embedMatch = trimmed.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) {
    return embedMatch[1];
  }
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) {
    return watchMatch[1];
  }
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) {
    return shortMatch[1];
  }
  return trimmed.split('?')[0];
}

export function toYouTubeEmbedUrl(videoIdOrUrl: string): string {
  const videoId = extractYouTubeId(videoIdOrUrl);
  return `https://www.youtube.com/embed/${videoId}?${YOUTUBE_EMBED_PARAMS}`;
}
