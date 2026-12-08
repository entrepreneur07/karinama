import { AppError } from '@karinama/api/errors/AppError';

type Bucket = { count: number; resetAt: number };

const store = new Map<string, Bucket>();

/** Best-effort per-instance limiter; use Vercel WAF for strict production limits. */
export function getClientIp(request: Request): string {
  const xff = request.headers.get('x-forwarded-for');
  if (xff) {
    const first = xff.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

export function enforceRateLimit(
  request: Request,
  scope: string,
  limit: number,
  windowMs: number,
): void {
  const key = `${scope}:${getClientIp(request)}`;
  const now = Date.now();
  const bucket = store.get(key);

  if (!bucket || now >= bucket.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    pruneStore(now);
    return;
  }

  if (bucket.count >= limit) {
    throw new AppError('Too many requests. Please wait a moment and try again.', {
      statusCode: 429,
      code: 'RATE_LIMITED',
      expose: true,
    });
  }

  bucket.count += 1;
}

function pruneStore(now: number) {
  if (store.size < 5000) return;
  for (const [k, b] of store) {
    if (now >= b.resetAt) store.delete(k);
  }
}