import * as productService from '@karinama/api/services/productService';
import { handleRouteError, jsonData } from '@/lib/apiRoute';

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, ctx: Ctx) {
  try {
    const { slug } = await ctx.params;
    const data = await productService.getProductBySlug(slug);
    return jsonData(data);
  } catch (err) {
    return handleRouteError(err);
  }
}