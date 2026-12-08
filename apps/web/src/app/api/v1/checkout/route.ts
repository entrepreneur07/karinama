import { z } from 'zod';
import { AppError } from '@karinama/api/errors/AppError';
import { getProduct } from '@/lib/serverData';
import { handleRouteError, jsonData } from '@/lib/apiRoute';
import {
  assertRazorpayKeyAlignment,
  getRazorpayClient,
  isRazorpayConfigured,
  toRazorpayAppError,
} from '@/lib/razorpay';

const bodySchema = z.object({
  slug: z.string().min(1).max(120),
});

export async function POST(request: Request) {
  try {
    if (!isRazorpayConfigured()) {
      throw new AppError(
        'Online checkout is not configured. Set RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, and NEXT_PUBLIC_RAZORPAY_KEY_ID (Key ID must match) in apps/web/.env.local.',
        {
          statusCode: 503,
          code: 'CHECKOUT_UNAVAILABLE',
          expose: true,
        },
      );
    }
    assertRazorpayKeyAlignment();

    const { slug } = bodySchema.parse(await request.json());
    const product = await getProduct(slug);

    if (product.status !== 'AVAILABLE') {
      throw new AppError('This object is not available to buy online', {
        statusCode: 400,
        code: 'NOT_AVAILABLE',
        expose: true,
      });
    }

    const amount = product.priceInrPaise;
    if (amount == null || amount < 100) {
      throw new AppError('Price is not set for online checkout', {
        statusCode: 400,
        code: 'NO_PRICE',
        expose: true,
      });
    }

    const razorpay = getRazorpayClient();
    const receipt = `km_${slug}_${Date.now()}`.slice(0, 40);
    let order;
    try {
      order = await razorpay.orders.create({
        amount,
        currency: 'INR',
        receipt,
        notes: {
          product_slug: slug,
          product_name: product.name.slice(0, 200),
        },
      });
    } catch (err) {
      console.error('[checkout] Razorpay orders.create failed', err);
      throw toRazorpayAppError(err);
    }

    return jsonData({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      productName: product.name,
      productSlug: slug,
    });
  } catch (err) {
    return handleRouteError(err);
  }
}