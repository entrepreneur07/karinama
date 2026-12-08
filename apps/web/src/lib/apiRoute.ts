import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { AppError } from '@karinama/api/errors/AppError';
import { auth } from '@/auth';
import { isAdminEmail } from '@/lib/adminAllowlist';
import { UserRole } from '@prisma/client';

export function jsonData<T>(data: T, status = 200) {
  return NextResponse.json({ data }, { status });
}

function zodErrorMessage(err: ZodError) {
  const fieldErrors = err.flatten().fieldErrors;
  const parts = Object.entries(fieldErrors).flatMap(([field, messages]) =>
    (messages ?? []).map((m) => `${field}: ${m}`),
  );
  return parts.join(' ') || 'Validation failed';
}

export function handleRouteError(err: unknown) {
  if (err instanceof ZodError) {
    const fieldErrors = err.flatten().fieldErrors;
    return NextResponse.json(
      {
        error: {
          code: 'VALIDATION_ERROR',
          message: zodErrorMessage(err),
          details: fieldErrors,
        },
      },
      { status: 400 },
    );
  }
  if (err instanceof AppError) {
    return NextResponse.json(
      {
        error: {
          code: err.code,
          message: err.expose ? err.message : 'Internal server error',
        },
      },
      { status: err.statusCode },
    );
  }
  console.error(err);
  return NextResponse.json(
    { error: { code: 'INTERNAL_ERROR', message: 'Internal server error' } },
    { status: 500 },
  );
}

export function requireAdminKey(request: Request): string | NextResponse {
  const key =
    request.headers.get('x-admin-key') ??
    request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  const expected = process.env.ADMIN_API_KEY;
  if (!expected || key !== expected) {
    return NextResponse.json(
      { error: { code: 'UNAUTHORIZED', message: 'Unauthorized' } },
      { status: 401 },
    );
  }
  return key;
}

/** Logged-in customer (storefront account). */
export async function requireCustomer(): Promise<{ userId: string } | NextResponse> {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== UserRole.CUSTOMER) {
    return NextResponse.json(
      { error: { code: 'UNAUTHORIZED', message: 'Sign in to continue' } },
      { status: 401 },
    );
  }
  return { userId: session.user.id };
}

/** Session cookie (browser admin) or optional `x-admin-key` for scripts/CI. */
export async function requireAdmin(request: Request): Promise<true | NextResponse> {
  const session = await auth();
  if (session?.user?.email && isAdminEmail(session.user.email)) {
    return true;
  }

  const keyResult = requireAdminKey(request);
  if (typeof keyResult === 'string') {
    return true;
  }

  return NextResponse.json(
    { error: { code: 'UNAUTHORIZED', message: 'Unauthorized' } },
    { status: 401 },
  );
}