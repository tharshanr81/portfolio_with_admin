export type ProjectThumbnail = {
  src: string;
  kind: 'image' | 'video';
  poster?: string;
};

/** Read the existing admin thumbnail field without requiring a schema change. */
export function getProjectThumbnail(value?: string | null): ProjectThumbnail | null {
  const src = value?.trim();
  if (!src) return null;
  if ((!/^https?:\/\//i.test(src) && !src.startsWith('/')) || src.startsWith('//') || src.includes('\\')) return null;

  try {
    const url = new URL(src, 'https://portfolio.invalid');
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return null;

    const cloudinaryVideo = url.hostname === 'res.cloudinary.com' && /\/video\/upload\//i.test(url.pathname);
    const isVideo = cloudinaryVideo || /\.(?:mp4|webm|ogg|ogv|mov|m4v|avi|mkv|mpeg|mpg)$/i.test(url.pathname);
    if (!isVideo) return { src, kind: 'image' };

    // Cloudinary can provide a lightweight still frame instead of loading the video on cards.
    let poster: string | undefined;
    if (cloudinaryVideo) {
      const frame = new URL(url);
      frame.pathname = frame.pathname
        .replace('/video/upload/', '/video/upload/so_0,f_jpg/')
        .replace(/(?:\.[^/.]+)?$/, '.jpg');
      poster = frame.href;
    }
    return { src, kind: 'video', poster };
  } catch {
    return null;
  }
}
