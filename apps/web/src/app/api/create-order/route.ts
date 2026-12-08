import { z } from 'zod';
import { handleRouteError, jsonData } from '@/lib/apiRoute';
import { enforceRateLimit } from '@/lib/rateLimit';
import { assertGenericRazorpayApiAllowed } from '@/lib/razorpaySecurity';
import { assertCheckoutConfigured, createRazorpayOrder } from '@/lib/razorpayCheckout';

const bodySchema = z.object({
  amount: z.number().int(),
  currency: z.string().length(3).optional(),
  receipt: z.string().min(1).max(40).optional(),
});

/** Disabled by default — set RAZORPAY_ALLOW_GENERIC_ROUTES=true to enable. */
export async function POST(request: Request) {
  try {
    assertGenericRazorpayApiAllowed();
    enforceRateLimit(request, 'create-order', 10, 60_000);
    assertCheckoutConfigured();
    const body = bodySchema.parse(await request.json());
    const receipt = body.receipt ?? `rcpt_${Date.now()}`;

    const order = await createRazorpayOrder({
      amount: body.amount,
      currency: body.currency,
      receipt,
    });

    return jsonData({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (err) {
    return handleRouteError(err);
  }
}