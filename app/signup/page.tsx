"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";
import { GridScan } from "../../components/GridScan";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    registrationNumber: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0, answer: 0 });
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  
  // OTP states
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpExpiryTime, setOtpExpiryTime] = useState<number>(0);
  const [resendCooldown, setResendCooldown] = useState<number>(0);

  const router = useRouter();
  const supabase = createClient();

  // Password validation states
  const [passwordValidation, setPasswordValidation] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });

  const handleGoogleSignUp = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });

      if (error) throw error;
      
      // OAuth redirect happens automatically
    } catch (error: any) {
      setError(error.message || "Google sign-up failed");
      setLoading(false);
    }
  };

  // Generate new captcha
  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 10);
    const num2 = Math.floor(Math.random() * 10);
    setCaptcha({ num1, num2, answer: num1 + num2 });
    setCaptchaInput("");
    setCaptchaVerified(false);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  // Validate password in real-time
  useEffect(() => {
    const password = formData.password;
    setPasswordValidation({
      length: password.length >= 8 && password.length <= 32,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
    });
  }, [formData.password]);

  const handleChange = (field: string, value: string) => {
    // Validation for specific fields
    if (field === "name" && value.length > 32) return;
    if (field === "mobile" && (value.length > 10 || !/^\d*$/.test(value))) return;
    if (field === "password" && value.length > 32) return;
    if (field === "confirmPassword" && value.length > 32) return;

    setFormData({ ...formData, [field]: value });
  };

  const verifyCaptcha = () => {
    if (parseInt(captchaInput) === captcha.answer) {
      setCaptchaVerified(true);
      setError("");
    } else {
      setError("Incorrect captcha answer. Please try again.");
      generateCaptcha();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validate all fields
    if (formData.name.length === 0 || formData.name.length > 32) {
      setError("Name must be between 1 and 32 characters");
      return;
    }

    if (formData.mobile.length !== 10) {
      setError("Mobile number must be exactly 10 digits");
      return;
    }

    if (!Object.values(passwordValidation).every(Boolean)) {
      setError("Password does not meet all requirements");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!captchaVerified) {
      setError("Please verify the captcha");
      return;
    }

    setLoading(true);

    try {
      // Sign up with Supabase - this creates the user account with password
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
          data: {
            name: formData.name,
            registration_number: formData.registrationNumber,
            mobile: formData.mobile,
          }
        }
      });

      if (error) throw error;

      // After successful signup, send OTP for verification (2FA)
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email: formData.email,
      });

      if (otpError) throw otpError;

      setOtpSent(true);
      setOtpExpiryTime(120); // 2 minutes
      setResendCooldown(30); // 30 seconds
      setSuccess("Account created! Please verify your email with the OTP we sent.");
    } catch (error: any) {
      setError(error.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // OTP-based verification (removed separate OTP signup - now used as 2FA)
  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;
    
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: formData.email,
      });

      if (error) throw error;

      setOtpExpiryTime(120);
      setResendCooldown(30);
      setOtp("");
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
        email: formData.email,
        token: otp,
        type: 'email',
      });

      if (error) throw error;

      setSuccess("Email verified successfully! Redirecting to login...");
      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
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
      setOtpExpiryTime((prev) => Math.max(0, prev - 1));
      setResendCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [otpSent]);

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const allPasswordValid = Object.values(passwordValidation).every(Boolean);
  const passwordsMatch = formData.password && formData.password === formData.confirmPassword;

  // Optimized background matching home page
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
        lineThickness={1}
        scanOpacity={0.35}
        scanGlow={0.8}
        bloomIntensity={0.4}
        noiseIntensity={0.01}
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
          </div>                <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 mb-1 text-center drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                  Join SIGBED ACM
                </h2>
                <p className="text-purple-300/60 text-center mb-4 text-xs">Sign up to get started</p>

              {/* Messages */}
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

              {/* Signup Form - Only shows if OTP not sent yet */}
              {!otpSent && (
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className={inputClassName}
                    placeholder="Full Name"
                    required
                    maxLength={32}
                  />

                  <input
                    type="text"
                    value={formData.registrationNumber}
                    onChange={(e) => handleChange("registrationNumber", e.target.value)}
                    className={inputClassName}
                    placeholder="Registration Number"
                    required
                  />

                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className={inputClassName}
                    placeholder="Email Address"
                    required
                  />

                  <input
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => handleChange("mobile", e.target.value)}
                    className={inputClassName}
                    placeholder="Mobile Number (10 digits)"
                    required
                    maxLength={10}
                  />

                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    className={inputClassName}
                    placeholder="Password"
                    required
                    maxLength={32}
                  />

                  {formData.password && (
                    <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[10px] px-2 py-1">
                      <div className={passwordValidation.length ? "text-pink-400" : "text-purple-300/40"}>
                        {passwordValidation.length ? "✓" : "○"} 8-32 chars
                      </div>
                      <div className={passwordValidation.uppercase ? "text-pink-400" : "text-purple-300/40"}>
                        {passwordValidation.uppercase ? "✓" : "○"} Uppercase
                      </div>
                      <div className={passwordValidation.lowercase ? "text-pink-400" : "text-purple-300/40"}>
                        {passwordValidation.lowercase ? "✓" : "○"} Lowercase
                      </div>
                      <div className={passwordValidation.number ? "text-pink-400" : "text-purple-300/40"}>
                        {passwordValidation.number ? "✓" : "○"} Number
                      </div>
                      <div className={passwordValidation.special ? "text-pink-400 col-span-2" : "text-purple-300/40 col-span-2"}>
                        {passwordValidation.special ? "✓" : "○"} Special char
                      </div>
                    </div>
                  )}

                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleChange("confirmPassword", e.target.value)}
                    className={inputClassName}
                    placeholder="Confirm Password"
                    required
                    maxLength={32}
                  />

                  {formData.confirmPassword && (
                    <div className="px-2 -mt-1">
                      {passwordsMatch ? (
                        <p className="text-pink-400 text-[10px]">✓ Passwords match</p>
                      ) : (
                        <p className="text-red-400 text-[10px]">✗ Passwords don't match</p>
                      )}
                    </div>
                  )}

                  {/* Captcha */}
                  <div className="p-3 bg-black/60 rounded-xl border border-purple-500/30">
                    <p className="text-purple-300/80 mb-2 text-center text-xs">Verify you're human</p>
                    <div className="flex items-center gap-2 justify-center">
                      <div className="text-base font-bold text-purple-400 bg-black/60 px-3 py-1.5 rounded-lg border border-purple-500/30">
                        {captcha.num1} + {captcha.num2} = ?
                      </div>
                      <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        value={captchaInput}
                        onChange={(e) => {
                          const value = e.target.value.replace(/[^0-9]/g, '');
                          setCaptchaInput(value);
                        }}
                        disabled={captchaVerified}
                        className="w-16 px-2 py-1.5 bg-black/60 border border-purple-500/30 rounded-lg text-purple-100 text-center text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 disabled:opacity-50"
                        placeholder="?"
                      />
                      {!captchaVerified ? (
                        <button
                          type="button"
                          onClick={verifyCaptcha}
                          className="px-3 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-semibold rounded-lg transition-all"
                        >
                          Verify
                        </button>
                      ) : (
                        <div className="text-pink-400 text-base">✓</div>
                      )}
                    </div>
                    {!captchaVerified && (
                      <button
                        type="button"
                        onClick={generateCaptcha}
                        className="mt-1.5 text-purple-400 hover:text-purple-300 text-[10px] mx-auto block"
                      >
                        New question
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={!captchaVerified || !allPasswordValid || !passwordsMatch || loading}
                    className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {loading ? "Creating account..." : "Sign Up"}
                  </button>

                  {/* Divider */}
                  <div className="relative flex items-center justify-center my-3">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-purple-500/30"></div>
                    </div>
                    <div className="relative px-3 bg-gradient-to-br from-purple-900/40 via-black/60 to-pink-900/40">
                      <span className="text-xs text-purple-400/60">or continue with</span>
                    </div>
                  </div>

                  {/* Google Sign-Up Button */}
                  <button
                    type="button"
                    onClick={handleGoogleSignUp}
                    disabled={loading}
                    className="w-full py-2.5 px-4 bg-white hover:bg-gray-100 text-gray-800 text-sm font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 border border-gray-200"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    {loading ? "Connecting..." : "Sign up with Google"}
                  </button>
                </form>
              )}

              {/* OTP Verification Form - Shows after account is created */}
              {otpSent && (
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
                    <div className={`font-mono font-bold text-lg ${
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
                    {loading ? "Verifying..." : otpExpiryTime === 0 ? "Code Expired" : "Verify Email"}
                  </button>

                  {/* Resend Button */}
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
                    ← Change information
                  </button>
                </form>
              )}

              {/* Login Link */}
              <p className="mt-3 text-center text-purple-300/60 text-xs">
                Already have an account?{" "}
                <a href="/login" className="text-purple-400 hover:text-purple-300 transition-colors font-semibold">
                  Sign in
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
