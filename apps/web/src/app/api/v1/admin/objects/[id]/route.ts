import { ProductStatus } from '@prisma/client';
import { z } from 'zod';
import * as productService from '@karinama/api/services/productService';
import { handleRouteError, jsonData, requireAdmin } from '@/lib/apiRoute';

const productBodySchema = z.object({
  slug: z.string().min(1).max(80).regex(/^[a-z0-9-]+$/).optional(),
  name: z.string().min(1).max(200).optional(),
  categoryId: z.string().min(1).optional(),
  artistId: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  materials: z.string().min(1).optional(),
  artform: z.string().min(1).optional(),
  provenance: z.string().min(1).optional(),
  authenticityNotes: z.string().min(1).optional(),
  storyExcerpt: z.string().optional(),
  giTag: z.string().optional(),
  careInstructions: z.string().optional(),
  complianceNotes: z.string().optional(),
  dimensionsIn: z.string().optional(),
  dimensionsCm: z.string().optional(),
  weightGrams: z.number().int().positive().optional(),
  clusterLocation: z.string().optional(),
  priceUsdCents: z.number().int().positive().optional(),
  status: z.nativeEnum(ProductStatus).optional(),
  leadTimeDays: z.number().int().positive().optional(),
  leadTimeNote: z.string().optional(),
  specifications: z.record(z.string()).optional(),
  images: z.array(z.string().min(1)).optional(),
  sortOrder: z.number().int().optional(),
});

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, ctx: Ctx) {
  const auth = await requireAdmin(request);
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
  const auth = await requireAdmin(request);
  if (auth instanceof Response) return auth;
  try {
    const { id } = await ctx.params;
    await productService.deleteProduct(id);
    return new Response(null, { status: 204 });
  } catch (err) {
    return handleRouteError(err);
  }
}