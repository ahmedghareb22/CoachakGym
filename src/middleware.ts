import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { ADMIN_SESSION_COOKIE, verifyAdminTokenForMiddleware } from '@/lib/auth-edge';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

const ADMIN_PATH_RE = /^\/(?:(en|ar)\/)?admin(?:\/|$)/;
const ADMIN_LOGIN_RE = /^\/(?:(en|ar)\/)?admin\/login(?:\/|$)/;

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/api/admin')) {
    const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    const valid = await verifyAdminTokenForMiddleware(token);
    if (!valid) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.next();
  }

  const adminMatch = pathname.match(ADMIN_PATH_RE);
  if (adminMatch && !ADMIN_LOGIN_RE.test(pathname)) {
    const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    const valid = await verifyAdminTokenForMiddleware(token);
    if (!valid) {
      const locale = adminMatch[1] ?? routing.defaultLocale;
      const loginUrl = new URL(`/${locale}/admin/login`, request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    '/api/admin/:path*',
    '/((?!api|trpc|_next|_vercel|sitemap\\.xml|robots\\.txt|manifest\\.webmanifest|opengraph-image|.*\\..*).*)',
  ],
};
