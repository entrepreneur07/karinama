import 'server-only';

import * as artistService from '@karinama/api/services/artistService';
import * as categoryService from '@karinama/api/services/categoryService';
import * as productService from '@karinama/api/services/productService';

export type {
  Artist,
  Category,
  Product,
  ProductStatus,
} from '@/lib/api';

export async function getCategories() {
  return categoryService.listCategories();
}

export async function getCategory(slug: string) {
  return categoryService.getCategoryBySlug(slug);
}

export async function getArtists() {
  return artistService.listArtists();
}

export async function getArtist(slug: string) {
  return artistService.getArtistBySlug(slug);
}

export async function getProducts(params?: { category?: string; status?: string }) {
  return productService.listProducts(
    params?.category || params?.status
      ? {
          categorySlug: params.category,
          status: params.status as import('@prisma/client').ProductStatus | undefined,
        }
      : undefined,
  );
}

export async function getProduct(slug: string) {
  return productService.getProductBySlug(slug);
}