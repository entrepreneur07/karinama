import { ProductStatus } from '@prisma/client';
import { z } from 'zod';
import * as productService from '@karinama/api/services/productService';
import { handleRouteError, jsonData, requireAdminKey } from '@/lib/apiRoute';

const productBodySchema = z.object({
  slug: z.string().min(1).max(80).regex(/^[a-z0-9-]+$/),
  name: z.string().min(1).max(200),
  chronicleId: z.string().min(1),
  description: z.string().min(1),
  materials: z.string().min(1),
  dimensionsIn: z.string().optional(),
  dimensionsCm: z.string().optional(),
  artisanName: z.string().optional(),
  clusterLocation: z.string().optional(),
  priceUsdCents: z.number().int().positive().optional(),
  status: z.nativeEnum(ProductStatus).optional(),
  images: z.array(z.string().min(1)).optional(),
  sortOrder: z.number().int().optional(),
});

export async function POST(request: Request) {
  const auth = requireAdminKey(request);
  if (auth instanceof Response) return auth;
  try {
    const body = productBodySchema.parse(await request.json());
    const data = await productService.createProduct(body);
    return jsonData(data, 201);
  } catch (err) {
    return handleRouteError(err);
  }
}