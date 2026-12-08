import { createHmac, timingSafeEqual } from 'crypto';
import { z } from 'zod';
import { AppError } from '@karinama/api/errors/AppError';
import { handleRouteError, jsonData } from '@/lib/apiRoute';

const bodySchema = z.object({
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
  productSlug: z.string().min(1).max(120),
});

export async function POST(request: Request) {
  try {
    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) {
      throw new AppError('Checkout verification unavailable', {
        statusCode: 503,
        code: 'CHECKOUT_UNAVAILABLE',
        expose: true,
      });
    }

    const body = bodySchema.parse(await request.json());
    const payload = `${body.razorpay_order_id}|${body.razorpay_payment_id}`;
    const expected = createHmac('sha256', secret).update(payload).digest('hex');

    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(body.razorpay_signature, 'utf8');
    if (a.length !== b.length || !timingSafeEqual(a, b)) {
      throw new AppError('Payment verification failed', {
        statusCode: 400,
        code: 'INVALID_SIGNATURE',
        expose: true,
      });
    }

    return jsonData({
      ok: true,
      paymentId: body.razorpay_payment_id,
      orderId: body.razorpay_order_id,
      productSlug: body.productSlug,
    });
  } catch (err) {
    return handleRouteError(err);
  }
}