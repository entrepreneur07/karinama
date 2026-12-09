import type { Metadata } from 'next';
import { buildPageMetadata, truncateMetaDescription } from '@/lib/seo';
import { getCategory } from '@/lib/serverData';

const CATEGORY_META_FALLBACK: Record<
  string,
  { title: string; description: string; path: string }
> = {
  kitchen: {
    title: 'Kitchen',
    path: '/kitchen',
    description:
      'Traditional Indian kitchen craft — brass, copper, kansa, and hand-forged cookware from named artisan clusters. Documented specs and pan-India delivery.',
  },
  dining: {
    title: 'Dining',
    path: '/dining',
    description:
      'Handcrafted dining and serveware from Indian artisans — kansa trays, serve sets, and table objects with maker stories, materials, and care guidance.',
  },
  'home-decors': {
    title: 'Decor',
    path: '/home-decors',
    description:
      'Traditional Indian home decor — lacquer, textiles, lamps, and ritual objects from documented clusters for modern living and pooja spaces.',
  },
};

export async function buildCategoryPageMetadata(slug: keyof typeof CATEGORY_META_FALLBACK): Promise<Metadata> {
  const fallback = CATEGORY_META_FALLBACK[slug];
  try {
    const category = await getCategory(slug);
    const description = truncateMetaDescription(category.description?.trim() || fallback.description);
    return buildPageMetadata({
      title: category.name,
      description,
      path: fallback.path,
    });
  } catch {
    return buildPageMetadata({
      title: fallback.title,
      description: fallback.description,
      path: fallback.path,
    });
  }
}