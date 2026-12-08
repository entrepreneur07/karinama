import { NextResponse } from 'next/server';
import { AppError } from '@karinama/api/errors/AppError';
import * as orderService from '@karinama/api/services/orderService';
import { handleRouteError } from '@/lib/apiRoute';
import { enforceRateLimit } from '@/lib/rateLimit';
import { assertWebhookConfigured, isProductionDeployment } from '@/lib/razorpaySecurity';
import { assertRazorpayPaymentMatchesOrder } from '@/lib/razorpayCheckout';
import { verifyRazorpayWebhookSignature } from '@/lib/razorpayWebhook';

type RazorpayWebhookPayload = {
  event?: string;
  payload?: {
    payment?: {
      entity?: {
        id?: string;
        order_id?: string;
      };
    };
  };
};

export async function POST(request: Request) {
  try {
    enforceRateLimit(request, 'razorpay-webhook', 120, 60_000);
    assertWebhookConfigured();
  } catch (err) {
    return handleRouteError(err);
  }

  const rawBody = await request.text();
  const signature = request.headers.get('x-razorpay-signature');
  const verified = verifyRazorpayWebhookSignature(rawBody, signature);

  if (!verified.ok) {
    if (verified.reason === 'not_configured') {
      if (!isProductionDeployment()) {
        return NextResponse.json({ ok: true, skipped: 'webhook_secret_not_set' });
      }
      return NextResponse.json({ error: 'webhook_not_configured' }, { status: 503 });
    }
    return NextResponse.json({ error: verified.reason }, { status: 400 });
  }

  let body: RazorpayWebhookPayload;
  try {
    body = JSON.parse(rawBody) as RazorpayWebhookPayload;
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  const event = body.event ?? '';
  const payment = body.payload?.payment?.entity;
  const razorpayOrderId = payment?.order_id;
  const razorpayPaymentId = payment?.id;

  if (event === 'payment.failed' && razorpayOrderId) {
    await orderService.markOrderFailedByRazorpayOrderId(razorpayOrderId);
  }

  if (
    (event === 'payment.captured' || event === 'order.paid') &&
    razorpayOrderId &&
    razorpayPaymentId
  ) {
    try {
      const pending = await orderService.getOrderByRazorpayOrderId(razorpayOrderId);
      if (pending) {
        await assertRazorpayPaymentMatchesOrder({
          razorpay_order_id: razorpayOrderId,
          razorpay_payment_id: razorpayPaymentId,
          expectedAmountPaise: pending.amountInrPaise,
          expectedCurrency: pending.currency,
        });
      }
      await orderService.syncCapturedPayment(razorpayOrderId, razorpayPaymentId);
    } catch (err) {
      if (err instanceof AppError && err.code === 'ORDER_ALREADY_PAID') {
        // idempotent
      }
    }
  }

  return NextResponse.json({ ok: true });
}