import NextAuth from 'next-auth';
import { NextResponse } from 'next/server';
import { authConfig } from '@/auth.config';
import { isAdminEmail } from '@/lib/adminAllowlist';

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const session = req.auth;
  const email = session?.user?.email;
  const isLoggedIn = !!email;

  if (pathname === '/login') {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL('/account', req.url));
    }
    return;
  }

  if (pathname.startsWith('/account')) {
    if (!isLoggedIn) {
      const login = new URL('/login', req.url);
      login.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(login);
    }
    return;
  }

  const isAdminLogin = pathname === '/admin/login';
  const isAdminApi = pathname.startsWith('/api/v1/admin');
  const isAdminApp = pathname === '/admin' || pathname.startsWith('/admin/');

  if (isAdminLogin) {
    if (isLoggedIn && isAdminEmail(email)) {
      return NextResponse.redirect(new URL('/admin', req.url));
    }
    return;
  }

  if (isAdminApp || isAdminApi) {
    if (!isLoggedIn) {
      if (isAdminApi) {
        return NextResponse.json(
          { error: { code: 'UNAUTHORIZED', message: 'Unauthorized' } },
          { status: 401 },
        );
      }
      const login = new URL('/admin/login', req.url);
      login.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(login);
    }
    if (!isAdminEmail(email)) {
      if (isAdminApi) {
        return NextResponse.json(
          { error: { code: 'FORBIDDEN', message: 'Admin access required' } },
          { status: 403 },
        );
      }
      return NextResponse.redirect(new URL('/login?error=admin_only', req.url));
    }
  }
});

export const config = {
  matcher: [
    '/login',
    '/account',
    '/account/:path*',
    '/admin',
    '/admin/:path*',
    '/api/v1/admin/:path*',
  ],
};