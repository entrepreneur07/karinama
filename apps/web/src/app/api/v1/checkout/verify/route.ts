import { z } from 'zod';
import { AppError } from '@karinama/api/errors/AppError';
import * as orderService from '@karinama/api/services/orderService';
import { handleRouteError, jsonData } from '@/lib/apiRoute';
import * as userService from '@karinama/api/services/userService';
import { getOptionalCustomerUserId } from '@/lib/customerSession';
import { enforceRateLimit } from '@/lib/rateLimit';
import {
  assertRazorpayPaymentMatchesOrder,
  verifyRazorpayPaymentSignature,
} from '@/lib/razorpayCheckout';

const bodySchema = z.object({
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
  productSlug: z.string().min(1).max(120),
});

const RATE_LIMIT = 30;
const RATE_WINDOW_MS = 60_000;

export async function POST(request: Request) {
  try {
    enforceRateLimit(request, 'checkout-verify', RATE_LIMIT, RATE_WINDOW_MS);

    const body = bodySchema.parse(await request.json());
    verifyRazorpayPaymentSignature(body);

    const pending = await orderService.getOrderByRazorpayOrderId(body.razorpay_order_id);
    if (!pending) {
      throw new AppError('Order not found for this payment', {
        statusCode: 404,
        code: 'ORDER_NOT_FOUND',
        expose: true,
      });
    }

    if (pending.productSlug !== body.productSlug) {
      throw new AppError('Order does not match this product', {
        statusCode: 400,
        code: 'ORDER_PRODUCT_MISMATCH',
        expose: true,
      });
    }

    await assertRazorpayPaymentMatchesOrder({
      razorpay_order_id: body.razorpay_order_id,
      razorpay_payment_id: body.razorpay_payment_id,
      expectedAmountPaise: pending.amountInrPaise,
      expectedCurrency: pending.currency,
    });

    const order = await orderService.confirmOrderPayment({
      razorpayOrderId: body.razorpay_order_id,
      razorpayPaymentId: body.razorpay_payment_id,
      productSlug: body.productSlug,
    });

    const userId = await getOptionalCustomerUserId();
    let finalOrder = order;
    if (userId && !order.userId) {
      const linked = await userService.attachUserToOrder(order.id, userId);
      if (linked) finalOrder = linked;
      if (order.customerPhone) {
        await userService.claimOrdersByPhone(userId, order.customerPhone);
      }
    }

    return jsonData({
      ok: true,
      orderId: finalOrder.id,
      trackingToken: finalOrder.trackingToken,
      paymentId: body.razorpay_payment_id,
      razorpayOrderId: body.razorpay_order_id,
      productSlug: body.productSlug,
      status: order.status,
    });
  } catch (err) {
    return handleRouteError(err);
  }
}