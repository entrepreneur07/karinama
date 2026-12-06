import type { ProductStatus } from '@prisma/client';
import * as productService from '@karinama/api/services/productService';
import { handleRouteError, jsonData } from '@/lib/apiRoute';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categorySlug = searchParams.get('category') ?? undefined;
    const status = searchParams.get('status') as ProductStatus | undefined;
    const data = await productService.listProducts({ categorySlug, status });
    return jsonData(data);
  } catch (err) {
    return handleRouteError(err);
  }
}