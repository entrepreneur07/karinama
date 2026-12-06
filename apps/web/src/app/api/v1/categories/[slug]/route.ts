import * as categoryService from '@karinama/api/services/categoryService';
import { handleRouteError, jsonData } from '@/lib/apiRoute';

type Props = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: Props) {
  try {
    const { slug } = await params;
    const data = await categoryService.getCategoryBySlug(slug);
    return jsonData(data);
  } catch (err) {
    return handleRouteError(err);
  }
}