import { AppError } from '@karinama/api/errors/AppError';
import * as orderService from '@karinama/api/services/orderService';
import { getProduct } from '@/lib/serverData';
import { handleRouteError, jsonData } from '@/lib/apiRoute';
import { getOptionalCustomerUserId } from '@/lib/customerSession';
import { enforceRateLimit } from '@/lib/rateLimit';
import * as userService from '@karinama/api/services/userService';
import { deliveryDetailsSchema } from '@/lib/deliveryDetailsSchema';
import { z } from 'zod';

const bodySchema = deliveryDetailsSchema.extend({
  slug: z.string().min(1).max(120),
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

    const userId = await getOptionalCustomerUserId();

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
      userId: userId ?? undefined,
    });

    if (userId) {
      await userService.claimOrdersByPhone(userId, body.customerPhone);
    }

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