import { z } from 'zod';
import { AppError } from '@karinama/api/errors/AppError';
import { getProduct } from '@/lib/serverData';
import { handleRouteError, jsonData } from '@/lib/apiRoute';
import { enforceRateLimit } from '@/lib/rateLimit';
import * as orderService from '@karinama/api/services/orderService';
import { razorpayKeyId } from '@/lib/razorpay';
import { assertCheckoutConfigured, createRazorpayOrder } from '@/lib/razorpayCheckout';

const bodySchema = z.object({
  slug: z.string().min(1).max(120),
});

const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 60_000;

export async function POST(request: Request) {
  try {
    enforceRateLimit(request, 'checkout-create', RATE_LIMIT, RATE_WINDOW_MS);
    assertCheckoutConfigured();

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

    const receipt = `km_${slug}_${Date.now()}`.slice(0, 40);
    const order = await createRazorpayOrder({
      amount,
      currency: 'INR',
      receipt,
      notes: {
        product_slug: slug,
        product_name: product.name.slice(0, 200),
      },
    });

    await orderService.createPendingOrder({
      productSlug: slug,
      productName: product.name,
      amountInrPaise: amount,
      currency: 'INR',
      razorpayOrderId: order.id,
    });

    return jsonData({
      orderId: order.id,
      keyId: razorpayKeyId(),
      amount: Number(order.amount),
      currency: order.currency,
      productName: product.name,
      productSlug: slug,
    });
  } catch (err) {
    return handleRouteError(err);
  }
}