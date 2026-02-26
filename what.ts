import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * MIDDLEWARE: Next.js Security & Routing
 * 
 * This file runs on the server BEFORE a request reaches your pages.
 * It is the most secure way to handle redirects and protected routes.
 */

export function middleware(request: NextRequest) {
  // 1. Get the auth token from cookies
  // Note: Middleware cannot read LocalStorage because it runs on the server.
  const token = request.cookies.get('auth-token')?.value;

  // 2. Identify the current path
  const { pathname } = request.nextUrl;

  // 3. Define Protection Logic
  // Check if the user is trying to access manager or planter dashboards
  const isDashboardPage = pathname.startsWith('/managers') || pathname.startsWith('/planter');
  
  // Example: Redirect to login if they try to access a dashboard without a token
  if (isDashboardPage && !token) {
    // We create a new URL based on the request's base URL
    const loginUrl = new URL('/login', request.url);
    
    // Optional: Add a 'callbackUrl' so they return here after logging in
    loginUrl.searchParams.set('callbackUrl', pathname);
    
    return NextResponse.redirect(loginUrl);
  }

  // 4. Continue to the requested page if validation passes
  return NextResponse.next();
}

/**
 * CONFIG & MATCHER:
 * 
 * You do NOT need to store or register this variable anywhere else.
 * Next.js automatically looks for an exported 'config' object in this file.
 */
export const config = {
  /*
   * matcher allows you to filter which routes this middleware runs on.
   * This is critical for performance so it doesn't run on every image or CSS file.
   */
  matcher: [
    /*
     * Match all dashboard routes:
     * - /managers and everything under it (/managers/jobs, etc.)
     * - /planter and everything under it
     */
    '/managers/:path*',
    '/planter/:path*',
    
    /* 
     * You can also use a 'Negative Lookahead' regex to exclude static files 
     * if you want the middleware to run on EVERYTHING ELSE:
     * '/((?!api|_next/static|_next/image|favicon.ico).*)',
     */
  ],
};
