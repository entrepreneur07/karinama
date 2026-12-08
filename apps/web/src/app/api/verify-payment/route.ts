import { z } from 'zod';
import { handleRouteError, jsonData } from '@/lib/apiRoute';
import { enforceRateLimit } from '@/lib/rateLimit';
import { assertGenericRazorpayApiAllowed } from '@/lib/razorpaySecurity';
import { verifyRazorpayPaymentSignature } from '@/lib/razorpayCheckout';

const bodySchema = z.object({
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});

/** Disabled by default — set RAZORPAY_ALLOW_GENERIC_ROUTES=true to enable. */
export async function POST(request: Request) {
  try {
    assertGenericRazorpayApiAllowed();
    enforceRateLimit(request, 'verify-payment', 30, 60_000);
    const body = bodySchema.parse(await request.json());
    verifyRazorpayPaymentSignature(body);
    return jsonData({ success: true });
  } catch (err) {
    return handleRouteError(err);
  }
}