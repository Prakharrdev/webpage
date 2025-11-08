"use client";

import { useState } from "react";
import { GridScan } from "../../components/GridScan";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [usernameFocused, setUsernameFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login:", { username, password });
    window.location.href = '/home';
  };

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

      {/* Login Form Container */}
      <div className="absolute inset-0 z-10 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Login Card */}
          <div className="relative backdrop-blur-xl bg-white/5 rounded-3xl p-8 border border-white/10 shadow-2xl shadow-purple-500/20">
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10 pointer-events-none"></div>
            
            <div className="relative z-10">
              {/* Title */}
              <h2 className="text-4xl font-bold text-white mb-2 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Welcome Back
              </h2>
              <p className="text-white/60 text-center mb-8">Sign in to continue</p>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Username Field */}
                <div className="relative">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onFocus={() => setUsernameFocused(true)}
                    onBlur={() => setUsernameFocused(false)}
                    className="w-full px-6 py-4 bg-white/5 border border-white/20 rounded-2xl text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Username"
                    required
                  />
                  <label
                    className={`absolute left-6 transition-all duration-300 pointer-events-none ${
                      username || usernameFocused
                        ? 'top-1 text-xs text-purple-400'
                        : 'top-4 text-base text-white/60'
                    }`}
                  >
                    Username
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
                    className="w-full px-6 py-4 bg-white/5 border border-white/20 rounded-2xl text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Password"
                    required
                  />
                  <label
                    className={`absolute left-6 transition-all duration-300 pointer-events-none ${
                      password || passwordFocused
                        ? 'top-1 text-xs text-purple-400'
                        : 'top-4 text-base text-white/60'
                    }`}
                  >
                    Password
                  </label>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center cursor-pointer group">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-white/20 bg-white/5 text-purple-500 focus:ring-purple-500/50 focus:ring-offset-0 cursor-pointer"
                    />
                    <span className="ml-2 text-white/60 group-hover:text-white/80 transition-colors">
                      Remember me
                    </span>
                  </label>
                  <a href="#" className="text-purple-400 hover:text-purple-300 transition-colors">
                    Forgot password?
                  </a>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-2xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/50 active:scale-[0.98]"
                >
                  Sign In
                </button>
              </form>

              {/* Sign Up Link */}
              <p className="mt-6 text-center text-white/60 text-sm">
                Don't have an account?{' '}
                <a href="/signup" className="text-purple-400 hover:text-purple-300 transition-colors font-semibold">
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
