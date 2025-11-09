'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

function AuthDebugContent() {
  const searchParams = useSearchParams();
  const [session, setSession] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      const { data: { user } } = await supabase.auth.getUser();
      setSession(session);
      setUser(user);
      setLoading(false);
    };
    checkAuth();
  }, []);

  const code = searchParams.get('code');
  const error = searchParams.get('error');

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          🔍 OAuth Debug Info
        </h1>

        {/* URL Parameters */}
        <div className="mb-6 p-6 bg-gray-900 rounded-lg border border-purple-500/30">
          <h2 className="text-xl font-semibold mb-4 text-purple-400">URL Parameters</h2>
          <div className="space-y-2 text-sm font-mono">
            <p>
              <span className="text-gray-400">Full URL:</span>{' '}
              <span className="text-green-400 break-all">{typeof window !== 'undefined' ? window.location.href : ''}</span>
            </p>
            <p>
              <span className="text-gray-400">Code:</span>{' '}
              <span className={code ? "text-green-400" : "text-red-400"}>{code || 'Not found'}</span>
            </p>
            <p>
              <span className="text-gray-400">Error:</span>{' '}
              <span className={error ? "text-red-400" : "text-green-400"}>{error || 'None'}</span>
            </p>
          </div>
        </div>

        {/* Session Info */}
        <div className="mb-6 p-6 bg-gray-900 rounded-lg border border-purple-500/30">
          <h2 className="text-xl font-semibold mb-4 text-purple-400">Current Session</h2>
          {loading ? (
            <p className="text-gray-400">Loading...</p>
          ) : session ? (
            <div className="space-y-2 text-sm">
              <p className="text-green-400">✅ Active session found!</p>
              <p>
                <span className="text-gray-400">User ID:</span>{' '}
                <span className="text-white font-mono">{session.user?.id}</span>
              </p>
              <p>
                <span className="text-gray-400">Email:</span>{' '}
                <span className="text-white">{session.user?.email}</span>
              </p>
              <p>
                <span className="text-gray-400">Provider:</span>{' '}
                <span className="text-white">{session.user?.app_metadata?.provider}</span>
              </p>
            </div>
          ) : (
            <p className="text-red-400">❌ No active session</p>
          )}
        </div>

        {/* User Data */}
        <div className="mb-6 p-6 bg-gray-900 rounded-lg border border-purple-500/30">
          <h2 className="text-xl font-semibold mb-4 text-purple-400">User Data</h2>
          {loading ? (
            <p className="text-gray-400">Loading...</p>
          ) : user ? (
            <pre className="text-xs bg-black p-4 rounded overflow-auto">
              {JSON.stringify(user, null, 2)}
            </pre>
          ) : (
            <p className="text-red-400">❌ No user data</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <a
            href="/dashboard"
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:from-purple-500 hover:to-pink-500 transition-all"
          >
            Go to Dashboard
          </a>
          <a
            href="/login"
            className="px-6 py-3 bg-gray-700 rounded-lg font-semibold hover:bg-gray-600 transition-all"
          >
            Back to Login
          </a>
        </div>

        {/* Config Info */}
        <div className="mt-8 p-6 bg-gray-900 rounded-lg border border-yellow-500/30">
          <h2 className="text-xl font-semibold mb-4 text-yellow-400">⚠️ Common Issues</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <strong className="text-white">Redirected to Vercel?</strong><br/>
              Check Supabase Dashboard → Auth → URL Configuration<br/>
              <span className="text-yellow-300">Site URL should be: http://localhost:3000</span>
            </li>
            <li>
              <strong className="text-white">Session not found?</strong><br/>
              Make sure the callback route is working: /app/auth/callback/route.ts
            </li>
            <li>
              <strong className="text-white">Code parameter missing?</strong><br/>
              Check Google Cloud Console redirect URIs
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function AuthDebugPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-purple-400">Loading debug info...</div>
      </div>
    }>
      <AuthDebugContent />
    </Suspense>
  );
}
