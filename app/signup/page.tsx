"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";
import { GridScan } from "../../components/GridScan";

type AuthMode = "password" | "otp";

export default function SignupPage() {
  const [authMode, setAuthMode] = useState<AuthMode>("password");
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
      // Sign up with Supabase
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            name: formData.name,
            registration_number: formData.registrationNumber,
            mobile: formData.mobile,
          }
        }
      });

      if (error) throw error;

      // Success - redirect to login
      setSuccess("Registration successful! Please check your email to confirm your account.");
      setTimeout(() => router.push("/login"), 2000);
    } catch (error: any) {
      setError(error.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // OTP-based signup
  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError("");
    setSuccess("");

    // Validate basic fields for OTP signup
    if (formData.name.length === 0 || formData.name.length > 32) {
      setError("Name must be between 1 and 32 characters");
      return;
    }

    if (formData.mobile.length !== 10) {
      setError("Mobile number must be exactly 10 digits");
      return;
    }

    if (!captchaVerified) {
      setError("Please verify the captcha");
      return;
    }

    setLoading(true);

    try {
      // Send OTP for signup
      const { error } = await supabase.auth.signInWithOtp({
        email: formData.email,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
          data: {
            name: formData.name,
            registration_number: formData.registrationNumber,
            mobile: formData.mobile,
          }
        },
      });

      if (error) throw error;

      setOtpSent(true);
      setOtpExpiryTime(120); // 2 minutes
      setResendCooldown(30); // 30 seconds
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
        email: formData.email,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
          data: {
            name: formData.name,
            registration_number: formData.registrationNumber,
            mobile: formData.mobile,
          }
        },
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

      setSuccess("Account created successfully! Redirecting...");
      setTimeout(() => {
        router.refresh();
        window.location.href = "/dashboard";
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
        scanOpacity={0.4}
        scanGlow={0.8}
        bloomIntensity={0.4}
        noiseIntensity={0.012}
      />
    </div>
  ), []);

  const inputClassName = "w-full px-4 py-2.5 bg-black/60 border border-purple-500/30 rounded-xl text-purple-100 text-sm placeholder-purple-300/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all duration-200 ease-in-out backdrop-blur-sm hover:border-purple-500/50";

  return (
    <div className="fixed inset-0 w-full h-full bg-black overflow-hidden">
      {backgroundComponent}

      <div className="absolute inset-0 z-10 flex items-center justify-center p-4">
        <div className="w-full max-w-md h-full flex items-center justify-center">
          <div className="w-full max-h-[95vh] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-500/30 scrollbar-track-transparent">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-purple-900/40 via-black/60 to-pink-900/40 rounded-2xl p-6 border border-purple-500/30 shadow-2xl shadow-purple-500/20 my-4">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/5 to-pink-500/5 pointer-events-none"></div>

              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 mb-2 text-center drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                  Create Account
                </h2>
                <p className="text-purple-300/60 text-center mb-5 text-sm">Sign up to get started</p>

              {/* Auth Mode Toggle */}
              <div className="flex gap-2 mb-5 p-1 bg-black/60 rounded-xl border border-purple-500/30">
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

              {/* Messages */}
              {error && (
                <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-xl text-red-300 text-sm">
                  {error}
                </div>
              )}

              {success && (
                <div className="mb-4 p-3 bg-purple-500/20 border border-purple-500/50 rounded-xl text-purple-200 text-sm">
                  {success}
                </div>
              )}

              {/* Password Signup Form */}
              {authMode === "password" && !otpSent && (
                <form onSubmit={handleSubmit} className="space-y-3">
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
                    <div className="space-y-1 text-xs px-2">
                      <div className={passwordValidation.length ? "text-pink-400" : "text-purple-300/40"}>
                        {passwordValidation.length ? "✓" : "○"} 8-32 characters
                      </div>
                      <div className={passwordValidation.uppercase ? "text-pink-400" : "text-purple-300/40"}>
                        {passwordValidation.uppercase ? "✓" : "○"} One uppercase
                      </div>
                      <div className={passwordValidation.lowercase ? "text-pink-400" : "text-purple-300/40"}>
                        {passwordValidation.lowercase ? "✓" : "○"} One lowercase
                      </div>
                      <div className={passwordValidation.number ? "text-pink-400" : "text-purple-300/40"}>
                        {passwordValidation.number ? "✓" : "○"} One number
                      </div>
                      <div className={passwordValidation.special ? "text-pink-400" : "text-purple-300/40"}>
                        {passwordValidation.special ? "✓" : "○"} One special character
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
                    <div className="px-2">
                      {passwordsMatch ? (
                        <p className="text-pink-400 text-xs">✓ Passwords match</p>
                      ) : (
                        <p className="text-red-400 text-xs">✗ Passwords don't match</p>
                      )}
                    </div>
                  )}

                  {/* Captcha */}
                  <div className="p-4 bg-black/60 rounded-xl border border-purple-500/30">
                    <p className="text-purple-300/80 mb-3 text-center text-sm">Verify you're human</p>
                    <div className="flex items-center gap-2 justify-center">
                      <div className="text-lg font-bold text-purple-400 bg-black/60 px-4 py-2 rounded-lg border border-purple-500/30">
                        {captcha.num1} + {captcha.num2} = ?
                      </div>
                      <input
                        type="number"
                        value={captchaInput}
                        onChange={(e) => setCaptchaInput(e.target.value)}
                        disabled={captchaVerified}
                        className="w-20 px-3 py-2 bg-black/60 border border-purple-500/30 rounded-lg text-purple-100 text-center focus:outline-none focus:ring-2 focus:ring-purple-500/50 disabled:opacity-50"
                        placeholder="?"
                      />
                      {!captchaVerified ? (
                        <button
                          type="button"
                          onClick={verifyCaptcha}
                          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-sm font-semibold rounded-lg transition-all"
                        >
                          Verify
                        </button>
                      ) : (
                        <div className="text-pink-400 text-lg">✓</div>
                      )}
                    </div>
                    {!captchaVerified && (
                      <button
                        type="button"
                        onClick={generateCaptcha}
                        className="mt-2 text-purple-400 hover:text-purple-300 text-xs mx-auto block"
                      >
                        New question
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={!captchaVerified || !allPasswordValid || !passwordsMatch || loading}
                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {loading ? "Creating account..." : "Sign Up"}
                  </button>
                </form>
              )}

              {/* OTP Signup Form */}
              {authMode === "otp" && !otpSent && (
                <form onSubmit={handleSendOtp} className="space-y-3">
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className={inputClassName}
                    placeholder="Full Name"
                    required
                    disabled={loading}
                    maxLength={32}
                  />

                  <input
                    type="text"
                    value={formData.registrationNumber}
                    onChange={(e) => handleChange("registrationNumber", e.target.value)}
                    className={inputClassName}
                    placeholder="Registration Number"
                    required
                    disabled={loading}
                  />

                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className={inputClassName}
                    placeholder="Email Address"
                    required
                    disabled={loading}
                  />

                  <input
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => handleChange("mobile", e.target.value)}
                    className={inputClassName}
                    placeholder="Mobile Number (10 digits)"
                    required
                    disabled={loading}
                    maxLength={10}
                  />

                  {/* Captcha */}
                  <div className="p-4 bg-black/60 rounded-xl border border-purple-500/30">
                    <p className="text-purple-300/80 mb-3 text-center text-sm">Verify you're human</p>
                    <div className="flex items-center gap-2 justify-center">
                      <div className="text-lg font-bold text-purple-400 bg-black/60 px-4 py-2 rounded-lg border border-purple-500/30">
                        {captcha.num1} + {captcha.num2} = ?
                      </div>
                      <input
                        type="number"
                        value={captchaInput}
                        onChange={(e) => setCaptchaInput(e.target.value)}
                        disabled={captchaVerified}
                        className="w-20 px-3 py-2 bg-black/60 border border-purple-500/30 rounded-lg text-purple-100 text-center focus:outline-none focus:ring-2 focus:ring-purple-500/50 disabled:opacity-50"
                        placeholder="?"
                      />
                      {!captchaVerified ? (
                        <button
                          type="button"
                          onClick={verifyCaptcha}
                          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-sm font-semibold rounded-lg transition-all"
                        >
                          Verify
                        </button>
                      ) : (
                        <div className="text-pink-400 text-lg">✓</div>
                      )}
                    </div>
                    {!captchaVerified && (
                      <button
                        type="button"
                        onClick={generateCaptcha}
                        className="mt-2 text-purple-400 hover:text-purple-300 text-xs mx-auto block"
                      >
                        New question
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={!captchaVerified || loading}
                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Sending OTP..." : "Send OTP"}
                  </button>
                </form>
              )}

              {/* OTP Verification Form */}
              {authMode === "otp" && otpSent && (
                <form onSubmit={handleVerifyOtp} className="space-y-3">
                  {/* Timer Display */}
                  <div className="flex items-center justify-between p-3 bg-black/60 border border-purple-500/30 rounded-xl">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-purple-300/80 text-sm">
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
                    className="w-full px-4 py-4 bg-black/60 border border-purple-500/30 rounded-xl text-purple-100 placeholder-purple-300/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all backdrop-blur-sm text-center text-2xl tracking-widest font-mono"
                    placeholder="000000"
                    required
                    disabled={loading || otpExpiryTime === 0}
                    maxLength={6}
                  />

                  <button
                    type="submit"
                    disabled={loading || otpExpiryTime === 0}
                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Verifying..." : otpExpiryTime === 0 ? "Code Expired" : "Verify & Sign Up"}
                  </button>

                  {/* Resend Button */}
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={resendCooldown > 0 || loading}
                    className="w-full py-3 bg-black/60 border border-purple-500/30 hover:border-purple-500/50 text-purple-400 hover:text-purple-300 font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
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
                    className="w-full py-2 text-purple-400/70 hover:text-purple-400 text-sm transition-colors"
                  >
                    ← Change information
                  </button>
                </form>
              )}

              {/* Login Link */}
              <p className="mt-5 text-center text-purple-300/60 text-sm">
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
