import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Check if user is trying to access dashboard without authentication
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    // Check for token in localStorage (we'll handle this on client side)
    // For now, just allow access and let client-side handle authentication
    return NextResponse.next();
  }

  // Redirect root to dashboard
  if (request.nextUrl.pathname === '/') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};