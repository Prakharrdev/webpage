"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";
import FaultyTerminal from "../../components/FaultyTerminal";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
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
        options: {
          persistSession: rememberMe,
        }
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

  // Memoize the background to prevent re-renders
  const backgroundComponent = useMemo(() => (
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
        mouseReact={false}
        mouseStrength={0.2}
        pageLoadAnimation={false}
        brightness={1}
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

              {error && (
                <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-300 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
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
