import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    // If user is authenticated, allow access
    if (req.nextauth.token) {
      return NextResponse.next();
    }
    
    // If not authenticated, redirect to login
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('callbackUrl', req.url);
    return NextResponse.redirect(loginUrl);
  },
  {
    pages: {
      signIn: '/login',
    },
    callbacks: {
      authorized: ({ token }) => {
        // Must have a valid token to access admin routes
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: ['/admin/:path*'],
};
