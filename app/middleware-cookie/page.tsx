import { 
  verifyLudusCookie, 
  setLudusCookie, 
  getLudusCookie,
  getCookieExpirationTime
} from '@/lib/cookie-utils';
import CountdownTimer from '@/components/CountdownTimer';

async function grabNewCookie() {
  'use server';
  
  // Create new JWT cookie
  const { createLudusCookie } = await import('@/lib/cookie-utils');
  const token = await createLudusCookie();
  await setLudusCookie(token);
  
  // Redirect to refresh the page and show the new state
  const { redirect } = await import('next/navigation');
  redirect('/middleware-cookie');
}

export default async function MiddlewareCookiePage() {
  const existingCookie = await getLudusCookie();
  
  // Note: We can assume cookie exists here because middleware handles first visit
  let cookieStatus: 'valid' | 'expired' = 'valid';
  let expirationTime: number | null = null;
  
  if (existingCookie) {
    const isValid = await verifyLudusCookie(existingCookie);
    cookieStatus = isValid ? 'valid' : 'expired';
    
    if (isValid) {
      expirationTime = await getCookieExpirationTime(existingCookie);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-blue-100 p-8 flex items-center justify-center">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          🍪 Middleware Cookie Demo
        </h1>
        
        <div className="bg-purple-100 border border-purple-400 text-purple-700 px-4 py-3 rounded mb-4">
          <strong>🔧 Middleware Approach</strong>
          <p className="text-sm mt-2">Cookie created automatically by middleware on first visit</p>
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
          <h3 className="font-semibold text-gray-700 mb-2">Middleware Approach:</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Cookie created in middleware.ts</li>
            <li>• Runs before page component</li>
            <li>• No API route needed</li>
            <li>• Automatic first-visit handling</li>
          </ul>
        </div>
        
        <div className="mt-6 space-x-4">
          <a 
            href="/cookie"
            className="text-blue-600 hover:text-blue-800 underline"
          >
            Compare with API Route approach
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
