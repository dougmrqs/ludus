import { NextRequest, NextResponse } from 'next/server';
import { 
  createLudusCookie,
  COOKIE_OPTIONS
} from '@/lib/cookie-utils';

export async function GET(request: NextRequest) {
  // Create new JWT cookie
  const token = await createLudusCookie();
  
  // Create response that redirects to /cookie
  const response = NextResponse.redirect(new URL('/cookie', request.url));
  
  // Set the cookie on the response using unified options
  response.cookies.set('ludus_cookie', token, COOKIE_OPTIONS);
  
  return response;
}
