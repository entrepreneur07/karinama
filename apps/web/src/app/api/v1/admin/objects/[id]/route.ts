import { ProductStatus } from '@prisma/client';
import { z } from 'zod';
import * as productService from '@karinama/api/services/productService';
import { handleRouteError, jsonData, requireAdminKey } from '@/lib/apiRoute';

const productBodySchema = z.object({
  slug: z.string().min(1).max(80).regex(/^[a-z0-9-]+$/).optional(),
  name: z.string().min(1).max(200).optional(),
  chronicleId: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  materials: z.string().min(1).optional(),
  dimensionsIn: z.string().optional(),
  dimensionsCm: z.string().optional(),
  artisanName: z.string().optional(),
  clusterLocation: z.string().optional(),
  priceUsdCents: z.number().int().positive().optional(),
  status: z.nativeEnum(ProductStatus).optional(),
  images: z.array(z.string().min(1)).optional(),
  sortOrder: z.number().int().optional(),
});

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, ctx: Ctx) {
  const auth = requireAdminKey(request);
  if (auth instanceof Response) return auth;
  try {
    const { id } = await ctx.params;
    const body = productBodySchema.parse(await request.json());
    const data = await productService.updateProduct(id, body);
    return jsonData(data);
  } catch (err) {
    return handleRouteError(err);
  }
}

export async function DELETE(request: Request, ctx: Ctx) {
  const auth = requireAdminKey(request);
  if (auth instanceof Response) return auth;
  try {
    const { id } = await ctx.params;
    await productService.deleteProduct(id);
    return new Response(null, { status: 204 });
  } catch (err) {
    return handleRouteError(err);
  }
}