export function toYouTubeEmbedUrl(videoIdOrUrl: string): string {
  const trimmed = videoIdOrUrl.trim();
  if (trimmed.startsWith('https://www.youtube.com/embed/')) {
    return trimmed;
  }
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) {
    return `https://www.youtube.com/embed/${watchMatch[1]}`;
  }
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) {
    return `https://www.youtube.com/embed/${shortMatch[1]}`;
  }
  return `https://www.youtube.com/embed/${trimmed}`;
}
