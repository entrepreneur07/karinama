import type { MetadataRoute } from 'next';
import { getSitemapEntries } from '@/lib/serverData';
import { absoluteUrl } from '@/lib/seo';

export const revalidate = 300;

const STATIC = [
  '',
  '/kitchen',
  '/dining',
  '/home-decors',
  '/objects',
  '/artists',
  '/blogs',
  '/connect',
  '/trade',
  '/craft-process',
  '/about/our-story',
  '/about/customers-love',
  '/shipping',
  '/returns',
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  let dynamic: MetadataRoute.Sitemap = [];

  try {
    const { products, categories, artists } = await getSitemapEntries();
    dynamic = [
      ...categories.map((c) => ({
        url: absoluteUrl(`/${c.slug}`),
        lastModified: c.updatedAt,
        changeFrequency: 'weekly' as const,
        priority: 0.85,
      })),
      ...products.map((p) => ({
        url: absoluteUrl(`/objects/${p.slug}`),
        lastModified: p.updatedAt,
        changeFrequency: 'weekly' as const,
        priority: 0.9,
      })),
      ...artists.map((a) => ({
        url: absoluteUrl(`/artists/${a.slug}`),
        lastModified: a.updatedAt,
        changeFrequency: 'monthly' as const,
        priority: 0.75,
      })),
    ];
  } catch {
    // DB unavailable at build — still publish static routes
  }

  const staticRoutes: MetadataRoute.Sitemap = STATIC.map((path) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency: path === '' ? 'daily' : 'weekly',
    priority: path === '' ? 1 : 0.7,
  }));

  return dedupeSitemapByUrl([...staticRoutes, ...dynamic]);
}

/** Categories also emit `/kitchen` etc. — keep one `<loc>` per URL (higher priority, then newer date). */
function dedupeSitemapByUrl(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  const byUrl = new Map<string, MetadataRoute.Sitemap[number]>();

  for (const entry of entries) {
    const prev = byUrl.get(entry.url);
    if (!prev) {
      byUrl.set(entry.url, entry);
      continue;
    }
    const pri = entry.priority ?? 0;
    const prevPri = prev.priority ?? 0;
    if (pri > prevPri) {
      byUrl.set(entry.url, entry);
      continue;
    }
    if (pri < prevPri) continue;
    const t = entry.lastModified ? new Date(entry.lastModified).getTime() : 0;
    const pt = prev.lastModified ? new Date(prev.lastModified).getTime() : 0;
    if (t > pt) byUrl.set(entry.url, entry);
  }

  return [...byUrl.values()];
}