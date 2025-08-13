import { redirect } from 'next/navigation';
import { 
  createLudusCookie, 
  verifyLudusCookie, 
  setLudusCookie, 
  getLudusCookie,
  getCookieExpirationTime
} from '@/lib/cookie-utils';
import CountdownTimer from '@/components/CountdownTimer';

async function grabNewCookie() {
  'use server';
  
  // Create new JWT cookie
  const token = await createLudusCookie();
  await setLudusCookie(token);
  
  // Redirect to refresh the page and show the new state
  redirect('/cookie');
}

export default async function CookiePage() {
  const existingCookie = await getLudusCookie();
  
  let cookieStatus: 'none' | 'valid' | 'expired' = 'none';
  let expirationTime: number | null = null;
  
  if (existingCookie) {
    const isValid = await verifyLudusCookie(existingCookie);
    cookieStatus = isValid ? 'valid' : 'expired';
    
    if (isValid) {
      expirationTime = await getCookieExpirationTime(existingCookie);
    }
  }
  
  // First time visit - no cookie exists, redirect to API route to create one
  if (cookieStatus === 'none') {
    redirect('/api/create-cookie');
  }
  
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-100 p-8 flex items-center justify-center">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          🍪 API Route Cookie Demo
        </h1>
        
        <div className="bg-orange-100 border border-orange-400 text-orange-700 px-4 py-3 rounded mb-4">
          <strong>🚀 API Route Approach</strong>
          <p className="text-sm mt-2">Cookie created via /api/create-cookie route</p>
        </div>
        
        {cookieStatus === 'valid' && expirationTime && (
          <CountdownTimer expirationTime={expirationTime} />
        )}
        
        {cookieStatus === 'valid' && (
          <div className="space-y-4">
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              <strong>✅ You already have a cookie!</strong>
              <p className="text-sm mt-2">Your JWT cookie is valid and hasn't expired yet.</p>
            </div>
            <p className="text-gray-600 text-sm">
              The cookie will expire in 1 minute. Refresh the page after that to see the expired state.
            </p>
          </div>
        )}
        
        {cookieStatus === 'expired' && (
          <div className="space-y-4">
            <div className="bg-orange-100 border border-orange-400 text-orange-700 px-4 py-3 rounded">
              <strong>⏰ Your cookie has expired!</strong>
              <p className="text-sm mt-2">The JWT token is no longer valid.</p>
            </div>
            <form action={grabNewCookie}>
              <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                🍪 Grab Another Cookie
              </button>
            </form>
          </div>
        )}
        
        <div className="mt-8 pt-4 border-t border-gray-200">
          <h3 className="font-semibold text-gray-700 mb-2">API Route Approach:</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Page redirects to API route</li>
            <li>• API route sets cookie & redirects back</li>
            <li>• Requires separate route handler</li>
            <li>• More explicit control flow</li>
          </ul>
        </div>
        
        <div className="mt-6 space-x-4">
          <a 
            href="/middleware-cookie"
            className="text-green-600 hover:text-green-800 underline"
          >
            Compare with Middleware approach
          </a>
          <a 
            href="/arena"
            className="text-blue-600 hover:text-blue-800 underline"
          >
            ← Back to Arena
          </a>
        </div>
      </div>
    </main>
  );
}
