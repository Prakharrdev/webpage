"use client";

import { useState, useEffect } from "react";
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

  const [focused, setFocused] = useState({
    name: false,
    registrationNumber: false,
    email: false,
    mobile: false,
    password: false,
    confirmPassword: false,
  });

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
    } else {
      alert("Incorrect captcha answer. Please try again.");
      generateCaptcha();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    if (formData.name.length === 0 || formData.name.length > 32) {
      alert("Name must be between 1 and 32 characters");
      return;
    }

    if (formData.mobile.length !== 10) {
      alert("Mobile number must be exactly 10 digits");
      return;
    }

    if (!Object.values(passwordValidation).every(Boolean)) {
      alert("Password does not meet all requirements");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!captchaVerified) {
      alert("Please verify the captcha");
      return;
    }

    // Success - redirect to login
    alert("Registration successful! Redirecting to login...");
    window.location.href = "/login";
  };

  const allPasswordValid = Object.values(passwordValidation).every(Boolean);
  const passwordsMatch = formData.password && formData.password === formData.confirmPassword;

  return (
    <div className="fixed inset-0 w-full h-full bg-black">
      {/* GridScan Background */}
      <div className="absolute inset-0 z-0">
        <GridScan
          enableWebcam={false}
          showPreview={false}
          enablePost={true}
          linesColor="#8b5cf6"
          scanColor="#ff66cc"
          gridScale={0.2}
          lineJitter={0.02}
          lineThickness={1}
          scanOpacity={0.6}
          scanGlow={1.0}
          bloomIntensity={0.5}
        />
      </div>

      {/* Signup Form Container */}
      <div className="absolute inset-0 z-10 flex items-center justify-center p-4 overflow-y-auto">
        <div className="w-full max-w-sm my-4">
          {/* Signup Card - 4:3 ratio container */}
          <div className="relative backdrop-blur-xl bg-white/5 rounded-2xl p-5 border border-white/10 shadow-2xl shadow-purple-500/20">
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10 pointer-events-none"></div>

            <div className="relative z-10">
              {/* Title */}
              <h2 className="text-2xl font-bold text-white mb-1 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Create Account
              </h2>
              <p className="text-white/60 text-center mb-4 text-xs">Sign up to get started</p>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Name Field */}
                <div className="relative">
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    onFocus={() => setFocused({ ...focused, name: true })}
                    onBlur={() => setFocused({ ...focused, name: false })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-xs placeholder-transparent focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Name"
                    required
                  />
                  <label
                    className={`absolute left-3 transition-all duration-300 pointer-events-none ${
                      formData.name || focused.name
                        ? "top-0.5 text-[10px] text-purple-400"
                        : "top-2 text-xs text-white/60"
                    }`}
                  >
                    Name (max 32)
                  </label>
                  <span className="absolute right-3 top-2 text-[10px] text-white/40">
                    {formData.name.length}/32
                  </span>
                </div>

                {/* Registration Number */}
                <div className="relative">
                  <input
                    type="text"
                    value={formData.registrationNumber}
                    onChange={(e) => handleChange("registrationNumber", e.target.value)}
                    onFocus={() => setFocused({ ...focused, registrationNumber: true })}
                    onBlur={() => setFocused({ ...focused, registrationNumber: false })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-xs placeholder-transparent focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Registration Number"
                    required
                  />
                  <label
                    className={`absolute left-3 transition-all duration-300 pointer-events-none ${
                      formData.registrationNumber || focused.registrationNumber
                        ? "top-0.5 text-[10px] text-purple-400"
                        : "top-2 text-xs text-white/60"
                    }`}
                  >
                    Registration Number
                  </label>
                </div>

                {/* Email */}
                <div className="relative">
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onFocus={() => setFocused({ ...focused, email: true })}
                    onBlur={() => setFocused({ ...focused, email: false })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-xs placeholder-transparent focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Email"
                    required
                  />
                  <label
                    className={`absolute left-3 transition-all duration-300 pointer-events-none ${
                      formData.email || focused.email
                        ? "top-0.5 text-[10px] text-purple-400"
                        : "top-2 text-xs text-white/60"
                    }`}
                  >
                    Email
                  </label>
                </div>

                {/* Mobile Number */}
                <div className="relative">
                  <input
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => handleChange("mobile", e.target.value)}
                    onFocus={() => setFocused({ ...focused, mobile: true })}
                    onBlur={() => setFocused({ ...focused, mobile: false })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-xs placeholder-transparent focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Mobile Number"
                    required
                  />
                  <label
                    className={`absolute left-3 transition-all duration-300 pointer-events-none ${
                      formData.mobile || focused.mobile
                        ? "top-0.5 text-[10px] text-purple-400"
                        : "top-2 text-xs text-white/60"
                    }`}
                  >
                    Mobile (10 digits)
                  </label>
                  <span className="absolute right-3 top-2 text-[10px] text-white/40">
                    {formData.mobile.length}/10
                  </span>
                </div>

                {/* Password */}
                <div className="relative">
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    onFocus={() => setFocused({ ...focused, password: true })}
                    onBlur={() => setFocused({ ...focused, password: false })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-xs placeholder-transparent focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Password"
                    required
                  />
                  <label
                    className={`absolute left-3 transition-all duration-300 pointer-events-none ${
                      formData.password || focused.password
                        ? "top-0.5 text-[10px] text-purple-400"
                        : "top-2 text-xs text-white/60"
                    }`}
                  >
                    Password
                  </label>
                </div>

                {/* Password Requirements */}
                {formData.password && (
                  <div className="space-y-0.5 text-[10px] px-2">
                    <div className={`flex items-center gap-2 transition-colors ${passwordValidation.length ? "text-green-400" : "text-white/60"}`}>
                      <span>{passwordValidation.length ? "✓" : "○"}</span>
                      <span>8-32 characters</span>
                    </div>
                    <div className={`flex items-center gap-2 transition-colors ${passwordValidation.uppercase ? "text-green-400" : "text-white/60"}`}>
                      <span>{passwordValidation.uppercase ? "✓" : "○"}</span>
                      <span>One uppercase letter</span>
                    </div>
                    <div className={`flex items-center gap-2 transition-colors ${passwordValidation.lowercase ? "text-green-400" : "text-white/60"}`}>
                      <span>{passwordValidation.lowercase ? "✓" : "○"}</span>
                      <span>One lowercase letter</span>
                    </div>
                    <div className={`flex items-center gap-2 transition-colors ${passwordValidation.number ? "text-green-400" : "text-white/60"}`}>
                      <span>{passwordValidation.number ? "✓" : "○"}</span>
                      <span>One number</span>
                    </div>
                    <div className={`flex items-center gap-2 transition-colors ${passwordValidation.special ? "text-green-400" : "text-white/60"}`}>
                      <span>{passwordValidation.special ? "✓" : "○"}</span>
                      <span>One special character (!@#$%^&*...)</span>
                    </div>
                  </div>
                )}

                {/* Confirm Password */}
                <div className="relative">
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleChange("confirmPassword", e.target.value)}
                    onFocus={() => setFocused({ ...focused, confirmPassword: true })}
                    onBlur={() => setFocused({ ...focused, confirmPassword: false })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white text-xs placeholder-transparent focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Confirm Password"
                    required
                  />
                  <label
                    className={`absolute left-3 transition-all duration-300 pointer-events-none ${
                      formData.confirmPassword || focused.confirmPassword
                        ? "top-0.5 text-[10px] text-purple-400"
                        : "top-2 text-xs text-white/60"
                    }`}
                  >
                    Confirm Password
                  </label>
                </div>

                {/* Password Match Indicator */}
                {formData.confirmPassword && (
                  <div className="px-2">
                    {passwordsMatch ? (
                      <p className="text-green-400 text-[10px] flex items-center gap-1">
                        <span>✓</span>
                        <span>Passwords match</span>
                      </p>
                    ) : (
                      <p className="text-red-400 text-[10px] flex items-center gap-1">
                        <span>✗</span>
                        <span>Passwords don't match</span>
                      </p>
                    )}
                  </div>
                )}

                {/* Captcha */}
                <div className="mt-3 p-3 bg-white/5 rounded-lg border border-white/20">
                  <p className="text-white/80 mb-2 text-center text-xs">Verify you're human</p>
                  <div className="flex items-center gap-2 justify-center">
                    <div className="text-base font-bold text-white bg-white/10 px-3 py-1.5 rounded-md border border-white/20">
                      {captcha.num1} + {captcha.num2} = ?
                    </div>
                    <input
                      type="number"
                      value={captchaInput}
                      onChange={(e) => setCaptchaInput(e.target.value)}
                      disabled={captchaVerified}
                      className="w-16 px-2 py-1.5 bg-white/5 border border-white/20 rounded-md text-white text-xs text-center focus:outline-none focus:ring-2 focus:ring-purple-500/50 disabled:opacity-50 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      placeholder="?"
                    />
                    {!captchaVerified ? (
                      <button
                        type="button"
                        onClick={verifyCaptcha}
                        className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-md transition-all"
                      >
                        Verify
                      </button>
                    ) : (
                      <div className="text-green-400 flex items-center gap-1 text-xs">
                        <span className="text-sm">✓</span>
                        <span>OK</span>
                      </div>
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

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!captchaVerified || !allPasswordValid || !passwordsMatch}
                  className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-semibold rounded-lg transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  Sign Up
                </button>
              </form>

              {/* Login Link */}
              <p className="mt-3 text-center text-white/60 text-[10px]">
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
  );
}
