import 'server-only';

import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import * as artistService from '@karinama/api/services/artistService';
import * as catalogService from '@karinama/api/services/catalogService';
import * as categoryService from '@karinama/api/services/categoryService';
import * as productService from '@karinama/api/services/productService';

export type {
  Artist,
  Category,
  Product,
  ProductStatus,
} from '@/lib/api';

/** ISR window for catalog pages (seconds) */
export const CATALOG_REVALIDATE = 300;

function catalogCache<T>(key: string, tags: string[], loader: () => Promise<T>) {
  return unstable_cache(loader, [key], {
    revalidate: CATALOG_REVALIDATE,
    tags,
  })();
}

export const getCategories = cache(() =>
  catalogCache('categories', ['categories'], () => categoryService.listCategories()),
);

export const getCategory = cache((slug: string) =>
  catalogCache(`category-${slug}`, [`category-${slug}`, 'categories'], () =>
    categoryService.getCategoryBySlug(slug),
  ),
);

export const getArtists = cache(() =>
  catalogCache('artists', ['artists'], () => artistService.listArtists()),
);

export const getArtist = cache((slug: string) =>
  catalogCache(`artist-${slug}`, [`artist-${slug}`, 'artists'], () =>
    artistService.getArtistBySlug(slug),
  ),
);

export const getProducts = cache((params?: { category?: string; status?: string }) => {
  const key = `products-${params?.category ?? 'all'}-${params?.status ?? 'all'}`;
  return catalogCache(key, ['products', key], () =>
    productService.listProducts(
      params?.category || params?.status
        ? {
            categorySlug: params.category,
            status: params.status as import('@prisma/client').ProductStatus | undefined,
          }
        : undefined,
    ),
  );
});

export const getProduct = cache((slug: string) =>
  catalogCache(`product-${slug}`, [`product-${slug}`, 'products'], () =>
    productService.getProductBySlug(slug),
  ),
);

export const getSitemapEntries = cache(() =>
  catalogCache('sitemap', ['sitemap', 'products', 'categories', 'artists'], () =>
    catalogService.getSitemapEntries(),
  ),
);

export const getCatalogSlugs = cache(() =>
  catalogCache('catalog-slugs', ['products', 'artists'], () => catalogService.getCatalogSlugs()),
);