/** Hand-tuned for luxury craft — higher than Next default (75), still compressed as AVIF/WebP on Vercel. */
export const HERO_IMAGE_QUALITY = 88;
export const CONTENT_IMAGE_QUALITY = 82;

/** Build same URL as `next/image` for `<link rel="prefetch">` (slideshow next slide). */
export function prefetchableNextImageUrl(path: string, width: number, quality = HERO_IMAGE_QUALITY) {
  return `/_next/image?url=${encodeURIComponent(path)}&w=${width}&q=${quality}`;
}