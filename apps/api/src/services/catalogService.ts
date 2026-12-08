import { prisma } from '../lib/prisma';

/** Lightweight rows for sitemap generation */
export async function getSitemapEntries() {
  const [products, categories, artists] = await Promise.all([
    prisma.product.findMany({ select: { slug: true, updatedAt: true } }),
    prisma.category.findMany({ select: { slug: true, updatedAt: true } }),
    prisma.artist.findMany({ select: { slug: true, updatedAt: true } }),
  ]);
  return { products, categories, artists };
}

/** Slugs only — used for `generateStaticParams` at build time. */
export async function getCatalogSlugs() {
  const [products, artists] = await Promise.all([
    prisma.product.findMany({ select: { slug: true }, orderBy: { slug: 'asc' } }),
    prisma.artist.findMany({ select: { slug: true }, orderBy: { slug: 'asc' } }),
  ]);
  return { products, artists };
}