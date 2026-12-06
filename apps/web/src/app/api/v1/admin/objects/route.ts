import { ProductStatus } from '@prisma/client';
import { z } from 'zod';
import * as productService from '@karinama/api/services/productService';
import { handleRouteError, jsonData, requireAdmin } from '@/lib/apiRoute';

const productBodySchema = z.object({
  slug: z.string().min(1).max(80).regex(/^[a-z0-9-]+$/),
  name: z.string().min(1).max(200),
  categoryId: z.string().min(1),
  artistId: z.string().min(1),
  description: z.string().min(1),
  materials: z.string().min(1),
  artform: z.string().min(1),
  provenance: z.string().min(1),
  authenticityNotes: z.string().min(1),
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

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof Response) return auth;
  try {
    const body = productBodySchema.parse(await request.json());
    const data = await productService.createProduct(body);
    return jsonData(data, 201);
  } catch (err) {
    return handleRouteError(err);
  }
}