import { z } from 'zod';
import * as orderService from '@karinama/api/services/orderService';
import { handleRouteError, jsonData } from '@/lib/apiRoute';
import { enforceRateLimit } from '@/lib/rateLimit';

const bodySchema = z.object({
  orderId: z.string().min(1).max(40),
  phone: z.string().min(10).max(20).optional(),
  trackingToken: z.string().min(1).max(80).optional(),
});

export async function POST(request: Request) {
  try {
    enforceRateLimit(request, 'orders-track', 20, 60_000);
    const body = bodySchema.parse(await request.json());

    const order = await orderService.lookupOrderForCustomer({
      orderId: body.orderId,
      phone: body.phone,
      trackingToken: body.trackingToken,
    });

    return jsonData(order);
  } catch (err) {
    return handleRouteError(err);
  }
}