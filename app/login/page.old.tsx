"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";
import FaultyTerminal from "../../components/FaultyTerminal";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      // Redirect to dashboard on successful login
      router.push("/dashboard");
    } catch (error: any) {
      setError(error.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full bg-black">
      {/* FaultyTerminal Background */}
      <div className="absolute inset-0 z-0">
        <FaultyTerminal
          scale={1}
          gridMul={[2, 1]}
          digitSize={1.5}
          timeScale={0.3}
          scanlineIntensity={0.3}
          glitchAmount={1}
          flickerAmount={1}
          noiseAmp={1}
          chromaticAberration={2}
          dither={1}
          curvature={0.2}
          tint="#00ff88"
          mouseReact={true}
          mouseStrength={0.2}
          pageLoadAnimation={true}
          brightness={1}
        />
      </div>

      {/* Login Form Container */}
      <div className="absolute inset-0 z-10 flex items-center justify-center p-8">
                <div className="w-full max-w-md">
          {/* Login Card */}
          <div className="relative backdrop-blur-xl bg-black/60 rounded-3xl p-8 border border-emerald-500/30 shadow-2xl shadow-emerald-500/20">
            {/* Decorative Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-green-500/5 rounded-3xl"></div>
            
            <div className="relative z-10">
              {/* Title */}
              <h2 className="text-4xl font-bold text-emerald-400 mb-2 text-center">
                Login
              </h2>
              <p className="text-emerald-300/60 text-center mb-8">Welcome back to the terminal</p>

              {/* Form */}
                            {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Username/Email Field */}
                <div className="relative">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onFocus={() => setUsernameFocused(true)}
                    onBlur={() => setUsernameFocused(false)}
                    className="w-full px-4 py-3 bg-black/40 border border-emerald-500/30 rounded-xl text-emerald-100 placeholder-transparent focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Username or Email"
                    required
                  />
                  <label
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      username || usernameFocused
                        ? "top-1 text-xs text-emerald-400"
                        : "top-3 text-sm text-emerald-300/60"
                    }`}
                  >
                    Username or Email
                  </label>
                </div>

                {/* Password Field */}
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                    className="w-full px-4 py-3 bg-black/40 border border-emerald-500/30 rounded-xl text-emerald-100 placeholder-transparent focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Password"
                    required
                  />
                  <label
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      password || passwordFocused
                        ? "top-1 text-xs text-emerald-400"
                        : "top-3 text-sm text-emerald-300/60"
                    }`}
                  >
                    Password
                  </label>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center text-emerald-300/80 cursor-pointer">
                    <input type="checkbox" className="mr-2 accent-emerald-500" />
                    Remember me
                  </label>
                  <a href="#" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                    Forgot password?
                  </a>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-500/50 active:scale-[0.98]"
                >
                  Sign In
                </button>
              </form>

              {/* Signup Link */}
              <p className="mt-6 text-center text-emerald-300/60 text-sm">
                Don't have an account?{" "}
                <a href="/signup" className="text-emerald-400 hover:text-emerald-300 transition-colors font-semibold">
                  Sign up
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
