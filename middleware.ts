import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createLudusCookie, COOKIE_OPTIONS } from './lib/cookie-utils';

export async function middleware(request: NextRequest) {
  // No need for path check - matcher already filters this
  const existingCookie = request.cookies.get('ludus_cookie');
  
  // If no cookie exists, create one and redirect
  if (!existingCookie) {
    const token = await createLudusCookie();
    const response = NextResponse.redirect(request.url);
    response.cookies.set('ludus_cookie', token, COOKIE_OPTIONS);
    return response;
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: '/middleware-cookie',
};
