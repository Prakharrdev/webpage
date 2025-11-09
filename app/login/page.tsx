"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";
import FaultyTerminal from "../../components/FaultyTerminal";

type AuthMode = "password" | "otp";

export default function LoginPage() {
  const [authMode, setAuthMode] = useState<AuthMode>("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpExpiryTime, setOtpExpiryTime] = useState<number>(0);
  const [resendCooldown, setResendCooldown] = useState<number>(0);
  const router = useRouter();
  const supabase = createClient();

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      // Store remember me preference
      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      } else {
        localStorage.removeItem('rememberMe');
      }

      router.refresh();
      window.location.href = "/dashboard";
    } catch (error: any) {
      setError(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      });

      if (error) throw error;

      setOtpSent(true);
      setOtpExpiryTime(120); // 2 minutes in seconds
      setResendCooldown(30); // 30 seconds cooldown
      setSuccess("OTP sent! Check your email for the verification code.");
    } catch (error: any) {
      setError(error.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;
    
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      });

      if (error) throw error;

      setOtpExpiryTime(120); // Reset to 2 minutes
      setResendCooldown(30); // Reset cooldown to 30 seconds
      setOtp(""); // Clear previous OTP input
      setSuccess("New OTP sent! Check your email.");
    } catch (error: any) {
      setError(error.message || "Failed to resend OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: 'email',
      });

      if (error) throw error;

      router.refresh();
      window.location.href = "/dashboard";
    } catch (error: any) {
      setError(error.message || "Invalid OTP code");
    } finally {
      setLoading(false);
    }
  };

  // Countdown timers effect
  useEffect(() => {
    if (!otpSent) return;

    const interval = setInterval(() => {
      setOtpExpiryTime((prev) => {
        if (prev <= 0) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });

      setResendCooldown((prev) => {
        if (prev <= 0) return 0;
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [otpSent]);

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Memoize the background to prevent re-renders - Optimized for performance
  const backgroundComponent = useMemo(() => (
    <div className="absolute inset-0 z-0">
      <FaultyTerminal
        scale={0.5}
        gridMul={[1, 1]}
        digitSize={1}
        timeScale={0.5}
        scanlineIntensity={0.2}
        glitchAmount={0.3}
        flickerAmount={0.3}
        noiseAmp={0.5}
        chromaticAberration={0.5}
        dither={0.5}
        curvature={0.1}
        tint="#00ff88"
        mouseReact={false}
        mouseStrength={0}
        pageLoadAnimation={false}
        brightness={0.7}
      />
    </div>
  ), []);

  return (
    <div className="fixed inset-0 w-full h-full bg-black">
      {backgroundComponent}

      <div className="absolute inset-0 z-10 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="relative backdrop-blur-xl bg-black/60 rounded-3xl p-8 border border-emerald-500/30 shadow-2xl shadow-emerald-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-green-500/5 rounded-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-emerald-400 mb-2 text-center">
                Admin Login
              </h2>
              <p className="text-emerald-300/60 text-center mb-8">Access the dashboard</p>

              {/* Auth Mode Toggle */}
              <div className="flex gap-2 mb-6 p-1 bg-black/40 rounded-xl border border-emerald-500/30">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("password");
                    setError("");
                    setSuccess("");
                    setOtpSent(false);
                  }}
                  className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all duration-300 ${
                    authMode === "password"
                      ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/30"
                      : "text-emerald-400/60 hover:text-emerald-400"
                  }`}
                >
                  Password
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("otp");
                    setError("");
                    setSuccess("");
                    setOtpSent(false);
                  }}
                  className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all duration-300 ${
                    authMode === "otp"
                      ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/30"
                      : "text-emerald-400/60 hover:text-emerald-400"
                  }`}
                >
                  OTP
                </button>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-300 text-sm">
                  {error}
                </div>
              )}

              {success && (
                <div className="mb-6 p-4 bg-emerald-500/20 border border-emerald-500/50 rounded-xl text-emerald-300 text-sm">
                  {success}
                </div>
              )}

              {/* Password Login Form */}
              {authMode === "password" && (
                <form onSubmit={handlePasswordLogin} className="space-y-6">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-emerald-500/30 rounded-xl text-emerald-100 placeholder-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300 backdrop-blur-sm"
                      placeholder="Email Address"
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-emerald-500/30 rounded-xl text-emerald-100 placeholder-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300 backdrop-blur-sm"
                      placeholder="Password"
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="rememberMe"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 bg-black/40 border-emerald-500/30 rounded accent-emerald-500 focus:ring-2 focus:ring-emerald-500/50 cursor-pointer"
                      disabled={loading}
                    />
                    <label
                      htmlFor="rememberMe"
                      className="text-sm text-emerald-300/80 cursor-pointer hover:text-emerald-300 transition-colors select-none"
                    >
                      Remember me
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Logging in..." : "Sign In"}
                  </button>
                </form>
              )}

              {/* OTP Login Form */}
              {authMode === "otp" && !otpSent && (
                <form onSubmit={handleSendOtp} className="space-y-6">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-emerald-500/30 rounded-xl text-emerald-100 placeholder-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300 backdrop-blur-sm"
                      placeholder="Email Address"
                      required
                      disabled={loading}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Sending OTP..." : "Send OTP"}
                  </button>
                </form>
              )}

              {/* OTP Verification Form */}
              {authMode === "otp" && otpSent && (
                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  {/* Timer Display */}
                  <div className="flex items-center justify-between p-4 bg-black/40 border border-emerald-500/30 rounded-xl">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-emerald-300/80 text-sm">
                        {otpExpiryTime > 0 ? "Code expires in:" : "Code expired"}
                      </span>
                    </div>
                    <div className={`font-mono font-bold text-lg ${
                      otpExpiryTime > 60 ? "text-emerald-400" : 
                      otpExpiryTime > 30 ? "text-yellow-400" : 
                      otpExpiryTime > 0 ? "text-red-400 animate-pulse" : 
                      "text-red-500"
                    }`}>
                      {formatTime(otpExpiryTime)}
                    </div>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-emerald-500/30 rounded-xl text-emerald-100 placeholder-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300 backdrop-blur-sm text-center text-2xl tracking-widest"
                      placeholder="000000"
                      required
                      disabled={loading || otpExpiryTime === 0}
                      maxLength={6}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading || otpExpiryTime === 0}
                    className="w-full py-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Verifying..." : otpExpiryTime === 0 ? "Code Expired" : "Verify OTP"}
                  </button>

                  {/* Resend OTP Button */}
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={resendCooldown > 0 || loading}
                      className="w-full py-3 bg-black/40 border border-emerald-500/30 hover:border-emerald-500/50 text-emerald-400 hover:text-emerald-300 font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-emerald-500/30 disabled:hover:text-emerald-400"
                    >
                      {resendCooldown > 0 ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                          Resend in {resendCooldown}s
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                          Resend OTP
                        </span>
                      )}
                    </button>
                    
                    {resendCooldown > 0 && (
                      <p className="text-center text-emerald-400/60 text-xs">
                        Wait {resendCooldown} seconds before requesting a new code
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setOtp("");
                      setError("");
                      setSuccess("");
                      setOtpExpiryTime(0);
                      setResendCooldown(0);
                    }}
                    className="w-full py-2 text-emerald-400/70 hover:text-emerald-400 text-sm transition-colors"
                  >
                    ← Use different email
                  </button>
                </form>
              )}

              <p className="mt-6 text-center text-emerald-300/60 text-sm">
                Don't have an account?{" "}
                <a href="/signup" className="text-emerald-400 hover:text-emerald-300 transition-colors font-semibold">
                  Sign up
                </a>
              </p>
              
              <p className="mt-4 text-center">
                <a href="/home" className="text-emerald-500/70 hover:text-emerald-400 text-sm transition-colors">
                  ← Back to Home
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
