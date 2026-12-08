import { OrderStatus } from '@prisma/client';
import { z } from 'zod';
import * as orderService from '@karinama/api/services/orderService';
import { handleRouteError, jsonData, requireAdmin } from '@/lib/apiRoute';

const patchSchema = z.object({
  status: z.nativeEnum(OrderStatus).optional(),
  courierName: z.string().max(120).nullable().optional(),
  trackingId: z.string().max(120).nullable().optional(),
  trackingUrl: z.string().max(500).nullable().optional(),
  internalNotes: z.string().max(2000).nullable().optional(),
  markCodCollected: z.boolean().optional(),
});

type Props = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Props) {
  const auth = await requireAdmin(request);
  if (auth instanceof Response) return auth;
  try {
    const { id } = await params;
    const raw = patchSchema.parse(await request.json());

    const data = await orderService.updateOrderFulfillment(id, {
      status: raw.status,
      courierName: raw.courierName,
      trackingId: raw.trackingId,
      trackingUrl: raw.trackingUrl === '' ? null : raw.trackingUrl,
      internalNotes: raw.internalNotes,
      markCodCollected: raw.markCodCollected,
    });

    return jsonData(data);
  } catch (err) {
    return handleRouteError(err);
  }
}