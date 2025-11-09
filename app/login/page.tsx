"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";
import { GridScan } from "../../components/GridScan";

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

  // Memoize the background to prevent re-renders - Optimized matching signup page
  const backgroundComponent = useMemo(() => (
    <div className="absolute inset-0 z-0 opacity-40">
      <GridScan
        enableWebcam={false}
        showPreview={false}
        enablePost={true}
        linesColor="#a78bfa"
        scanColor="#f0abfc"
        gridScale={0.2}
        lineJitter={0.015}
        lineThickness={0.8}
        scanOpacity={0.3}
        scanGlow={0.8}
        bloomIntensity={0.5}
        noiseIntensity={0.012}
      />
    </div>
  ), []);

  const inputClassName = "w-full px-3 py-2 bg-black/60 border border-purple-500/30 rounded-xl text-purple-100 text-sm placeholder-purple-300/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all duration-200 ease-in-out backdrop-blur-sm hover:border-purple-500/50";

  return (
    <div className="fixed inset-0 w-full h-full bg-black overflow-hidden">
      {backgroundComponent}

      <div className="absolute inset-0 z-10 flex items-center justify-center p-3">
        <div className="w-full max-w-md h-full flex items-center justify-center py-4">
          <div className="w-full max-h-[96vh] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-500/30 scrollbar-track-transparent">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-purple-900/40 via-black/60 to-pink-900/40 rounded-2xl p-5 border border-purple-500/30 shadow-2xl shadow-purple-500/20">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/5 to-pink-500/5 pointer-events-none"></div>
            
            <div className="relative z-10">
              {/* Logo */}
          <div className="flex justify-center mb-3">
            <img 
              src="/logo.svg" 
              alt="SIGBED ACM Logo" 
              className="h-16 w-16 object-contain"
            />
          </div>              <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 mb-1 text-center drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                SIGBED ACM Login
              </h2>
              <p className="text-purple-300/60 text-center mb-4 text-xs">Access the dashboard</p>

              {/* Auth Mode Toggle */}
              <div className="flex gap-2 mb-4 p-1 bg-black/60 rounded-xl border border-purple-500/30">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("password");
                    setError("");
                    setSuccess("");
                    setOtpSent(false);
                  }}
                  className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ease-in-out ${
                    authMode === "password"
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30"
                      : "text-purple-400/60 hover:text-purple-400 hover:bg-purple-500/10"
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
                  className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ease-in-out ${
                    authMode === "otp"
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30"
                      : "text-purple-400/60 hover:text-purple-400 hover:bg-purple-500/10"
                  }`}
                >
                  OTP
                </button>
              </div>

              {error && (
                <div className="mb-3 p-2.5 bg-red-500/20 border border-red-500/50 rounded-xl text-red-300 text-xs">
                  {error}
                </div>
              )}

              {success && (
                <div className="mb-3 p-2.5 bg-purple-500/20 border border-purple-500/50 rounded-xl text-purple-200 text-xs">
                  {success}
                </div>
              )}

              {/* Password Login Form */}
              {authMode === "password" && (
                <form onSubmit={handlePasswordLogin} className="space-y-2.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClassName}
                    placeholder="Email Address"
                    required
                    disabled={loading}
                  />

                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClassName}
                    placeholder="Password"
                    required
                    disabled={loading}
                  />

                  <div className="flex items-center gap-2 px-1">
                    <input
                      type="checkbox"
                      id="rememberMe"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-3.5 h-3.5 bg-black/40 border-purple-500/30 rounded accent-purple-500 focus:ring-2 focus:ring-purple-500/50 cursor-pointer"
                      disabled={loading}
                    />
                    <label
                      htmlFor="rememberMe"
                      className="text-xs text-purple-300/80 cursor-pointer hover:text-purple-300 transition-colors select-none"
                    >
                      Remember me
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Logging in..." : "Sign In"}
                  </button>
                </form>
              )}

              {/* OTP Login Form */}
              {authMode === "otp" && !otpSent && (
                <form onSubmit={handleSendOtp} className="space-y-2.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClassName}
                    placeholder="Email Address"
                    required
                    disabled={loading}
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Sending OTP..." : "Send OTP"}
                  </button>
                </form>
              )}

              {/* OTP Verification Form */}
              {authMode === "otp" && otpSent && (
                <form onSubmit={handleVerifyOtp} className="space-y-2.5">
                  {/* Timer Display */}
                  <div className="flex items-center justify-between p-2.5 bg-black/60 border border-purple-500/30 rounded-xl">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-purple-300/80 text-xs">
                        {otpExpiryTime > 0 ? "Code expires in:" : "Code expired"}
                      </span>
                    </div>
                    <div className={`font-mono font-bold text-base ${
                      otpExpiryTime > 60 ? "text-purple-400" : 
                      otpExpiryTime > 30 ? "text-yellow-400" : 
                      otpExpiryTime > 0 ? "text-red-400 animate-pulse" : 
                      "text-red-500"
                    }`}>
                      {formatTime(otpExpiryTime)}
                    </div>
                  </div>

                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full px-3 py-3 bg-black/60 border border-purple-500/30 rounded-xl text-purple-100 placeholder-purple-300/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all backdrop-blur-sm text-center text-xl tracking-widest font-mono"
                    placeholder="000000"
                    required
                    disabled={loading || otpExpiryTime === 0}
                    maxLength={6}
                  />

                  <button
                    type="submit"
                    disabled={loading || otpExpiryTime === 0}
                    className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Verifying..." : otpExpiryTime === 0 ? "Code Expired" : "Verify OTP"}
                  </button>

                  {/* Resend OTP Button */}
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={resendCooldown > 0 || loading}
                    className="w-full py-2.5 bg-black/60 border border-purple-500/30 hover:border-purple-500/50 text-purple-400 hover:text-purple-300 text-sm font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend OTP"}
                  </button>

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
                    className="w-full py-1.5 text-purple-400/70 hover:text-purple-400 text-xs transition-colors"
                  >
                    ← Use different email
                  </button>
                </form>
              )}

              {/* Signup Link */}
              <p className="mt-3 text-center text-purple-300/60 text-xs">
                Don't have an account?{" "}
                <a href="/signup" className="text-purple-400 hover:text-purple-300 transition-colors font-semibold">
                  Sign up
                </a>
              </p>
              
              {/* Back to Home */}
              <p className="mt-2 text-center">
                <a href="/home" className="text-purple-500/70 hover:text-purple-400 text-xs transition-colors">
                  ← Back to Home
                </a>
              </p>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
