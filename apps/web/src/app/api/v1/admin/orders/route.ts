import * as orderService from '@karinama/api/services/orderService';
import { handleRouteError, jsonData, requireAdmin } from '@/lib/apiRoute';

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof Response) return auth;
  try {
    const { searchParams } = new URL(request.url);
    const limit = Number(searchParams.get('limit') ?? '50');
    const data = await orderService.listOrders(limit);
    return jsonData(data);
  } catch (err) {
    return handleRouteError(err);
  }
}