'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function OTPTestPage() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      });

      if (error) throw error;

      setMessage('✅ OTP sent successfully! Check your email.');
      setStep('otp');
      console.log('OTP Response:', data);
    } catch (err: any) {
      setError('❌ Error: ' + err.message);
      console.error('OTP Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: 'email',
      });

      if (error) throw error;

      setMessage('✅ OTP verified successfully! User logged in.');
      console.log('Verify Response:', data);
    } catch (err: any) {
      setError('❌ Error: ' + err.message);
      console.error('Verify Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckSession = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    const { data: { user } } = await supabase.auth.getUser();
    
    console.log('Current Session:', session);
    console.log('Current User:', user);
    
    if (user) {
      setMessage(`✅ Logged in as: ${user.email}`);
    } else {
      setMessage('❌ No active session');
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setMessage('✅ Signed out successfully');
    setStep('email');
    setOtp('');
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          🔐 OTP Configuration Test
        </h1>

        {/* Configuration Info */}
        <div className="mb-8 p-6 bg-gray-900 rounded-lg border border-purple-500/30">
          <h2 className="text-xl font-semibold mb-4 text-purple-400">Configuration Status</h2>
          <div className="space-y-2 text-sm font-mono">
            <p>
              <span className="text-gray-400">Supabase URL:</span>{' '}
              <span className="text-green-400">{process.env.NEXT_PUBLIC_SUPABASE_URL}</span>
            </p>
            <p>
              <span className="text-gray-400">Anon Key:</span>{' '}
              <span className="text-green-400">
                {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 30)}...
              </span>
            </p>
          </div>
        </div>

        {/* Messages */}
        {message && (
          <div className="mb-6 p-4 bg-green-900/30 border border-green-500 rounded-lg text-green-300">
            {message}
          </div>
        )}
        
        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-500 rounded-lg text-red-300">
            {error}
          </div>
        )}

        {/* OTP Forms */}
        <div className="space-y-6">
          {step === 'email' && (
            <form onSubmit={handleSendOTP} className="p-6 bg-gray-900 rounded-lg border border-purple-500/30">
              <h3 className="text-lg font-semibold mb-4 text-purple-400">Step 1: Send OTP</h3>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full p-3 bg-black border border-purple-500/50 rounded-lg mb-4 text-white placeholder-gray-500"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:from-purple-500 hover:to-pink-500 disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send OTP'}
              </button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOTP} className="p-6 bg-gray-900 rounded-lg border border-purple-500/30">
              <h3 className="text-lg font-semibold mb-4 text-purple-400">Step 2: Verify OTP</h3>
              <p className="text-sm text-gray-400 mb-4">
                Email sent to: <span className="text-white">{email}</span>
              </p>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter 6-digit OTP"
                className="w-full p-3 bg-black border border-purple-500/50 rounded-lg mb-4 text-white placeholder-gray-500"
                maxLength={6}
                required
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:from-purple-500 hover:to-pink-500 disabled:opacity-50"
                >
                  {loading ? 'Verifying...' : 'Verify OTP'}
                </button>
                <button
                  type="button"
                  onClick={() => setStep('email')}
                  className="px-6 py-3 bg-gray-700 rounded-lg font-semibold hover:bg-gray-600"
                >
                  Back
                </button>
              </div>
            </form>
          )}

          {/* Utility Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleCheckSession}
              className="flex-1 py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-500"
            >
              Check Session
            </button>
            <button
              onClick={handleSignOut}
              className="flex-1 py-3 bg-red-600 rounded-lg font-semibold hover:bg-red-500"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 p-6 bg-gray-900 rounded-lg border border-purple-500/30">
          <h3 className="text-lg font-semibold mb-4 text-purple-400">Testing Instructions</h3>
          <ol className="space-y-2 text-sm text-gray-300 list-decimal list-inside">
            <li>Enter your email address and click "Send OTP"</li>
            <li>Check your email inbox for the OTP code</li>
            <li>Enter the 6-digit code in the verification form</li>
            <li>Click "Verify OTP" to complete authentication</li>
            <li>Use "Check Session" to verify you're logged in</li>
            <li>Open browser console (F12) to see detailed logs</li>
          </ol>
        </div>

        {/* Supabase Dashboard Settings */}
        <div className="mt-8 p-6 bg-gray-900 rounded-lg border border-yellow-500/30">
          <h3 className="text-lg font-semibold mb-4 text-yellow-400">⚙️ Supabase Dashboard Checklist</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>✅ Authentication → Providers → Email (enabled)</li>
            <li>✅ Authentication → Email Templates → Magic Link configured</li>
            <li>✅ Authentication → Settings → OTP expiry set to 3600s</li>
            <li>✅ Authentication → URL Configuration → Redirect URLs added</li>
            <li className="mt-4">
              <a 
                href="https://supabase.com/dashboard/project/ugudennfdfyoagudauyk/auth/providers"
                target="_blank"
                className="text-purple-400 hover:text-purple-300 underline"
              >
                Open Supabase Dashboard →
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
