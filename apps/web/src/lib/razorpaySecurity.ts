import { AppError } from '@karinama/api/errors/AppError';

export function isProductionDeployment() {
  if (process.env.VERCEL_ENV === 'production') return true;
  return process.env.NODE_ENV === 'production';
}

/** Generic `/api/create-order` & `/api/verify-payment` are off unless explicitly enabled. */
export function assertGenericRazorpayApiAllowed() {
  if (process.env.RAZORPAY_ALLOW_GENERIC_ROUTES === 'true') return;
  throw new AppError('Not found', { statusCode: 404, code: 'NOT_FOUND', expose: false });
}

export function assertWebhookConfigured() {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim();
  if (secret) return;
  if (isProductionDeployment()) {
    throw new AppError('Webhook endpoint is not configured', {
      statusCode: 503,
      code: 'WEBHOOK_NOT_CONFIGURED',
      expose: false,
    });
  }
}