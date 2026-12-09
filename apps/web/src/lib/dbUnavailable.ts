/** Detect Prisma / Neon failures that arrive as plain objects or DOM-style ErrorEvents. */
export function isDatabaseUnavailable(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;

  if ('code' in err) {
    const code = (err as { code?: string }).code;
    if (
      code === 'P1001' ||
      code === 'P1008' ||
      code === 'P1017' ||
      code === 'ENOTFOUND' ||
      code === 'ETIMEDOUT'
    ) {
      return true;
    }
  }

  if ('clientVersion' in err) return true;

  const message =
    'message' in err && typeof (err as { message?: unknown }).message === 'string'
      ? (err as { message: string }).message
      : '';
  if (/can't reach database|getaddrinfo|neon\.tech/i.test(message)) return true;

  if ('Symbol(kError)' in err || 'Symbol(kType)' in err) return true;

  return false;
}

export function databaseUnavailableMessage() {
  if (process.env.VERCEL) {
    return 'Our catalog is temporarily unavailable. Please refresh in a moment.';
  }
  return 'We could not reach the database. Wait a few seconds and refresh, or restart npm run dev.';
}