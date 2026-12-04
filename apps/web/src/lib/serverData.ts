import 'server-only';

import * as chronicleService from '@karinama/api/services/chronicleService';
import * as productService from '@karinama/api/services/productService';

export type { Chronicle, Product, ProductStatus } from '@/lib/api';

/** Server components call Prisma via services — no HTTP self-fetch on Vercel. */
export async function getChronicles() {
  return chronicleService.listChronicles();
}

export async function getChronicle(slug: string) {
  return chronicleService.getChronicleBySlug(slug);
}

export async function getProducts(params?: { chronicle?: string }) {
  return productService.listProducts(
    params?.chronicle ? { chronicleSlug: params.chronicle } : undefined,
  );
}

export async function getProduct(slug: string) {
  return productService.getProductBySlug(slug);
}