import { OrderStatus } from '@prisma/client';
import { z } from 'zod';
import * as orderService from '@karinama/api/services/orderService';
import { handleRouteError, jsonData, requireAdmin } from '@/lib/apiRoute';

const patchSchema = z.object({
  status: z.nativeEnum(OrderStatus),
});

type Props = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Props) {
  const auth = await requireAdmin(request);
  if (auth instanceof Response) return auth;
  try {
    const { id } = await params;
    const { status } = patchSchema.parse(await request.json());
    const data = await orderService.updateOrderStatus(id, status);
    return jsonData(data);
  } catch (err) {
    return handleRouteError(err);
  }
}