/** Canonical public origin (SEO, sitemap, robots, OG). */
export function getSiteUrl() {
  const normalize = (raw: string) => raw.trim().replace(/\/$/, '');

  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return normalize(process.env.NEXT_PUBLIC_SITE_URL);
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return normalize(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  if (process.env.VERCEL_URL) {
    return normalize(`https://${process.env.VERCEL_URL}`);
  }
  return 'http://localhost:3000';
}