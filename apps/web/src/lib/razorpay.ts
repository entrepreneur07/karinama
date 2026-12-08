import Razorpay from 'razorpay';
import { AppError } from '@karinama/api/errors/AppError';

function trimEnv(value: string | undefined) {
  return value?.trim() ?? '';
}

export function razorpayKeyId() {
  return trimEnv(process.env.RAZORPAY_KEY_ID);
}

export function razorpayKeySecret() {
  return trimEnv(process.env.RAZORPAY_KEY_SECRET);
}

export function razorpayPublicKeyId() {
  return trimEnv(process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) || razorpayKeyId();
}

/** Keys present and public Key ID matches server Key ID (required for Checkout). */
export function isRazorpayConfigured() {
  const keyId = razorpayKeyId();
  const keySecret = razorpayKeySecret();
  const publicKey = razorpayPublicKeyId();
  if (!keyId || !keySecret || !publicKey) return false;
  return publicKey === keyId;
}

export function razorpayPublicKey() {
  return razorpayPublicKeyId();
}

export function getRazorpayClient() {
  const key_id = razorpayKeyId();
  const key_secret = razorpayKeySecret();
  if (!key_id || !key_secret) {
    throw new AppError('Razorpay is not configured', {
      statusCode: 503,
      code: 'CHECKOUT_UNAVAILABLE',
      expose: true,
    });
  }
  return new Razorpay({ key_id, key_secret });
}

export function assertRazorpayKeyAlignment() {
  const keyId = razorpayKeyId();
  const publicKey = trimEnv(process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID);
  if (keyId && publicKey && publicKey !== keyId) {
    throw new AppError(
      'NEXT_PUBLIC_RAZORPAY_KEY_ID must exactly match RAZORPAY_KEY_ID (same Test or Live key from the Razorpay dashboard).',
      { statusCode: 503, code: 'RAZORPAY_CONFIG', expose: true },
    );
  }
}

type RazorpayApiError = {
  statusCode?: number;
  error?: { code?: string; description?: string; reason?: string };
};

export function toRazorpayAppError(err: unknown): AppError {
  if (err instanceof AppError) return err;

  const api = err as RazorpayApiError;
  const description = api?.error?.description ?? api?.error?.reason;
  const statusCode = api?.statusCode;

  if (
    statusCode === 401 ||
    description?.toLowerCase().includes('authentication failed')
  ) {
    return new AppError(
      'Razorpay rejected your API keys. In apps/web/.env.local use Key ID + Key Secret from the same mode (Test or Live) under Settings → API Keys, set NEXT_PUBLIC_RAZORPAY_KEY_ID to that Key ID, then restart the dev server.',
      { statusCode: 401, code: 'RAZORPAY_AUTH', expose: true },
    );
  }

  if (description) {
    return new AppError(description, {
      statusCode: statusCode && statusCode >= 400 && statusCode < 600 ? statusCode : 502,
      code: api?.error?.code ?? 'RAZORPAY_ERROR',
      expose: true,
    });
  }

  const message = err instanceof Error ? err.message : 'Payment provider error';
  return new AppError(message, {
    statusCode: 502,
    code: 'RAZORPAY_ERROR',
    expose: false,
  });
}