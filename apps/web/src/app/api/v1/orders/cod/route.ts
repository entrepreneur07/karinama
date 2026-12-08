import { z } from 'zod';
import { AppError } from '@karinama/api/errors/AppError';
import * as orderService from '@karinama/api/services/orderService';
import { getProduct } from '@/lib/serverData';
import { handleRouteError, jsonData } from '@/lib/apiRoute';
import { enforceRateLimit } from '@/lib/rateLimit';

const bodySchema = z.object({
  slug: z.string().min(1).max(120),
  customerName: z.string().min(2).max(120),
  customerPhone: z.string().min(10).max(20),
  customerEmail: z.string().email().optional().or(z.literal('')),
  addressLine1: z.string().min(5).max(200),
  addressLine2: z.string().max(200).optional(),
  city: z.string().min(2).max(80),
  state: z.string().min(2).max(80),
  pincode: z.string().regex(/^\d{6}$/, 'Pincode must be 6 digits'),
});

export async function POST(request: Request) {
  try {
    enforceRateLimit(request, 'orders-cod', 8, 60_000);

    const body = bodySchema.parse(await request.json());
    const product = await getProduct(body.slug);

    if (product.status !== 'AVAILABLE') {
      throw new AppError('This product is not available to order', {
        statusCode: 400,
        code: 'NOT_AVAILABLE',
        expose: true,
      });
    }

    const amount = product.priceInrPaise;
    if (amount == null || amount < 100) {
      throw new AppError('Price is not set for this product', {
        statusCode: 400,
        code: 'NO_PRICE',
        expose: true,
      });
    }

    const order = await orderService.createCodOrder({
      productSlug: body.slug,
      productName: product.name,
      amountInrPaise: amount,
      customerName: body.customerName,
      customerPhone: body.customerPhone,
      customerEmail: body.customerEmail || undefined,
      addressLine1: body.addressLine1,
      addressLine2: body.addressLine2,
      city: body.city,
      state: body.state,
      pincode: body.pincode,
    });

    return jsonData(
      {
        orderId: order.id,
        trackingToken: order.trackingToken,
        status: order.status,
        paymentMethod: order.paymentMethod,
      },
      201,
    );
  } catch (err) {
    return handleRouteError(err);
  }
}