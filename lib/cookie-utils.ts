import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || 'your-secret-key-at-least-32-characters'
);

export async function createLudusCookie(): Promise<string> {
  const token = await new SignJWT({ purpose: 'ludus_demo' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1m') // 1 minute expiration
    .sign(SECRET_KEY);
  
  return token;
}

export async function verifyLudusCookie(token: string): Promise<boolean> {
  try {
    await jwtVerify(token, SECRET_KEY);
    return true;
  } catch (error) {
    return false;
  }
}

export async function getCookieExpirationTime(token: string): Promise<number | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    return payload.exp ? payload.exp * 1000 : null; // Convert to milliseconds
  } catch (error) {
    return null;
  }
}

export async function setLudusCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set('ludus_cookie', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60, // 1 minute in seconds (fixed to match JWT expiration)
    path: '/',
  });
}

// Cookie options object for consistency across different contexts
export const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  maxAge: 60 * 60, // 1 minute in seconds
  path: '/',
} as const;

export async function getLudusCookie(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get('ludus_cookie')?.value;
}

export async function deleteLudusCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete('ludus_cookie');
}
