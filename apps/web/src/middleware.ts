import { NextResponse } from 'next/server';
import { auth } from '@/auth';

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth?.user?.email;
  const isLoginPage = pathname === '/admin/login';
  const isAdminApi = pathname.startsWith('/api/v1/admin');

  if (isLoginPage) {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL('/admin', req.url));
    }
    return;
  }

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
});

export const config = {
  matcher: ['/admin', '/admin/:path*', '/api/v1/admin/:path*'],
};