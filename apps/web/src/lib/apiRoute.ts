import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { AppError } from '@karinama/api/errors/AppError';

export function jsonData<T>(data: T, status = 200) {
  return NextResponse.json({ data }, { status });
}

export function handleRouteError(err: unknown) {
  if (err instanceof ZodError) {
    return NextResponse.json(
      { error: { code: 'VALIDATION_ERROR', message: err.flatten().fieldErrors } },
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