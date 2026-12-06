import * as categoryService from '@karinama/api/services/categoryService';
import { handleRouteError, jsonData } from '@/lib/apiRoute';

export async function GET() {
  try {
    const data = await categoryService.listCategories();
    return jsonData(data);
  } catch (err) {
    return handleRouteError(err);
  }
}