import { z } from 'zod';
import { AppError } from '@karinama/api/errors/AppError';
import { getProduct } from '@/lib/serverData';
import { handleRouteError, jsonData } from '@/lib/apiRoute';
import { getOptionalCustomerUserId } from '@/lib/customerSession';
import { enforceRateLimit } from '@/lib/rateLimit';
import * as orderService from '@karinama/api/services/orderService';
import * as userService from '@karinama/api/services/userService';
import { razorpayKeyId } from '@/lib/razorpay';
import { assertCheckoutConfigured, createRazorpayOrder } from '@/lib/razorpayCheckout';
import {
  deliveryDetailsSchema,
  deliveryDetailsToRazorpayCustomerDetails,
} from '@/lib/deliveryDetailsSchema';
import { auth } from '@/auth';

const bodySchema = deliveryDetailsSchema.extend({
  slug: z.string().min(1).max(120),
});

const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 60_000;

export async function POST(request: Request) {
  try {
    enforceRateLimit(request, 'checkout-create', RATE_LIMIT, RATE_WINDOW_MS);
    assertCheckoutConfigured();

    const body = bodySchema.parse(await request.json());
    const product = await getProduct(body.slug);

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

    const session = await auth();
    const sessionEmail = session?.user?.email?.trim();
    const checkoutEmail = body.customerEmail?.trim() || sessionEmail;
    if (!checkoutEmail) {
      throw new AppError('Email is required for prepaid checkout', {
        statusCode: 400,
        code: 'EMAIL_REQUIRED',
        expose: true,
      });
    }

    const receipt = `km_${body.slug}_${Date.now()}`.slice(0, 40);
    const customerDetails = deliveryDetailsToRazorpayCustomerDetails(body, checkoutEmail);

    const order = await createRazorpayOrder({
      amount,
      currency: 'INR',
      receipt,
      notes: {
        product_slug: body.slug,
        product_name: product.name.slice(0, 200),
      },
      customerDetails,
    });

    const userId = await getOptionalCustomerUserId();

    await orderService.createPendingOrder({
      productSlug: body.slug,
      productName: product.name,
      amountInrPaise: amount,
      currency: 'INR',
      razorpayOrderId: order.id,
      userId: userId ?? undefined,
      shipping: {
        customerName: body.customerName,
        customerPhone: body.customerPhone,
        customerEmail: checkoutEmail,
        addressLine1: body.addressLine1,
        addressLine2: body.addressLine2 || undefined,
        city: body.city,
        state: body.state,
        pincode: body.pincode,
      },
    });

    if (userId) {
      await userService.claimOrdersByPhone(userId, body.customerPhone);
    }

    const digits = body.customerPhone.replace(/\D/g, '').slice(-10);

    return jsonData({
      orderId: order.id,
      keyId: razorpayKeyId(),
      amount: Number(order.amount),
      currency: order.currency,
      productName: product.name,
      productSlug: body.slug,
      prefill: {
        name: body.customerName,
        email: checkoutEmail,
        contact: `+91${digits}`,
      },
    });
  } catch (err) {
    return handleRouteError(err);
  }
}