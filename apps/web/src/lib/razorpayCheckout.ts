import { createHmac, timingSafeEqual } from 'crypto';
import { AppError } from '@karinama/api/errors/AppError';
import {
  assertRazorpayKeyAlignment,
  getRazorpayClient,
  isRazorpayConfigured,
  razorpayKeySecret,
  toRazorpayAppError,
} from '@/lib/razorpay';

const MIN_AMOUNT_PAISE = 100;

export function assertCheckoutConfigured() {
  if (!isRazorpayConfigured()) {
    throw new AppError(
      'Online checkout is not configured. Set RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, and NEXT_PUBLIC_RAZORPAY_KEY_ID (Key ID must match) in apps/web/.env.local.',
      { statusCode: 503, code: 'CHECKOUT_UNAVAILABLE', expose: true },
    );
  }
  assertRazorpayKeyAlignment();
}

export type RazorpayCustomerDetails = {
  name: string;
  contact: string;
  email: string;
  shipping_address: {
    line1: string;
    line2: string;
    city: string;
    country: string;
    state: string;
    zipcode: string;
  };
};

export async function createRazorpayOrder(params: {
  amount: number;
  currency?: string;
  receipt: string;
  notes?: Record<string, string>;
  customerDetails?: RazorpayCustomerDetails;
}) {
  const amount = params.amount;
  if (!Number.isInteger(amount) || amount < MIN_AMOUNT_PAISE) {
    throw new AppError(`Amount must be at least ${MIN_AMOUNT_PAISE} paise`, {
      statusCode: 400,
      code: 'INVALID_AMOUNT',
      expose: true,
    });
  }

  const currency = params.currency ?? 'INR';
  const razorpay = getRazorpayClient();

  try {
    const payload: Parameters<typeof razorpay.orders.create>[0] = {
      amount,
      currency,
      receipt: params.receipt.slice(0, 40),
      notes: params.notes,
    };
    if (params.customerDetails) {
      (payload as { customer_details?: RazorpayCustomerDetails }).customer_details =
        params.customerDetails;
    }
    const order = await razorpay.orders.create(payload);
    return order;
  } catch (err) {
    console.error('[razorpay] orders.create failed', err);
    throw toRazorpayAppError(err);
  }
}

type RazorpayPaymentEntity = {
  id?: string;
  order_id?: string;
  amount?: number;
  currency?: string;
  status?: string;
  captured?: boolean;
};

/** After HMAC verify — confirm payment with Razorpay API (amount, order, captured). */
export async function assertRazorpayPaymentMatchesOrder(params: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  expectedAmountPaise: number;
  expectedCurrency?: string;
}) {
  const razorpay = getRazorpayClient();
  let payment: RazorpayPaymentEntity;
  try {
    payment = (await razorpay.payments.fetch(params.razorpay_payment_id)) as RazorpayPaymentEntity;
  } catch (err) {
    console.error('[razorpay] payments.fetch failed', err);
    throw toRazorpayAppError(err);
  }

  if (payment.order_id !== params.razorpay_order_id) {
    throw new AppError('Payment does not match this order', {
      statusCode: 400,
      code: 'PAYMENT_ORDER_MISMATCH',
      expose: true,
    });
  }

  const amount = Number(payment.amount);
  if (!Number.isFinite(amount) || amount !== params.expectedAmountPaise) {
    throw new AppError('Payment amount does not match the order', {
      statusCode: 400,
      code: 'PAYMENT_AMOUNT_MISMATCH',
      expose: true,
    });
  }

  const currency = params.expectedCurrency ?? 'INR';
  if (payment.currency !== currency) {
    throw new AppError('Payment currency does not match the order', {
      statusCode: 400,
      code: 'PAYMENT_CURRENCY_MISMATCH',
      expose: true,
    });
  }

  const captured =
    payment.status === 'captured' || (payment.status === 'authorized' && payment.captured === true);
  if (!captured) {
    throw new AppError('Payment is not completed', {
      statusCode: 400,
      code: 'PAYMENT_NOT_CAPTURED',
      expose: true,
    });
  }
}

export function verifyRazorpayPaymentSignature(params: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}) {
  const secret = razorpayKeySecret();
  if (!secret) {
    throw new AppError('Checkout verification unavailable', {
      statusCode: 503,
      code: 'CHECKOUT_UNAVAILABLE',
      expose: true,
    });
  }

  const payload = `${params.razorpay_order_id}|${params.razorpay_payment_id}`;
  const expected = createHmac('sha256', secret).update(payload).digest('hex');

  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(params.razorpay_signature, 'utf8');
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    throw new AppError('Payment verification failed', {
      statusCode: 400,
      code: 'INVALID_SIGNATURE',
      expose: true,
    });
  }
}