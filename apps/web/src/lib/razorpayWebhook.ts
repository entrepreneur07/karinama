import { createHmac, timingSafeEqual } from 'crypto';

export function verifyRazorpayWebhookSignature(rawBody: string, signature: string | null) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim();
  if (!secret) {
    return { ok: false as const, reason: 'not_configured' as const };
  }
  if (!signature) {
    return { ok: false as const, reason: 'missing_signature' as const };
  }

  const expected = createHmac('sha256', secret).update(rawBody).digest('hex');
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(signature, 'utf8');
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { ok: false as const, reason: 'invalid_signature' as const };
  }
  return { ok: true as const };
}