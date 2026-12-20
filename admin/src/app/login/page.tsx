"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Loader2, Mail, Lock, User, ArrowRight, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        const result = await signIn("credentials", {
          redirect: false,
          email,
          password,
        });

        if (result?.error) {
          setError(result.error || "Invalid email or password");
        } else {
          router.push("/");
          router.refresh();
        }
      } else {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, name }),
        });

        if (res.ok) {
          const loginResult = await signIn("credentials", {
            redirect: false,
            email,
            password,
          });
          if (loginResult?.error) {
            setError("Account created, but auto-login failed. Please sign in.");
            setIsLogin(true);
          } else {
            router.push("/");
            router.refresh();
          }
        } else {
          const data = await res.json();
          setError(data.error || "Failed to create account");
        }
      }
    } catch (err) {
      console.error(err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    await signIn("google", { callbackUrl: "/" });
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#f8f9fa] relative overflow-hidden p-6 sm:p-12">
      {/* Unified Ambient Background for entire screen */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute -top-1/4 -left-1/4 h-[1000px] w-[1000px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute -bottom-1/4 -right-1/4 h-[800px] w-[800px] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>

      {/* CENTRALIZED SAAS LOGIN CARD */}
      <div className="relative z-10 flex w-full max-w-5xl overflow-hidden rounded-[2rem] sm:rounded-[3rem] bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-zinc-100">
        
        {/* LEFT SIDE: BRANDING & LOGO */}
        <div className="relative hidden w-1/2 flex-col items-center justify-center p-12 lg:flex bg-zinc-50/50 border-r border-zinc-100">
          <div className="flex flex-col items-center text-center max-w-md w-full">
            {/* Massive Logo Container */}
            <div className="flex w-full items-center justify-center mb-10 transform hover:scale-105 transition-transform duration-500 ease-out">
               <img src="/logo.png" alt="Sairam Plastics Logo" className="h-56 w-56 object-contain drop-shadow-2xl" />
            </div>
            
            <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 leading-tight">
              Sairam Plastics
            </h1>
            <p className="mt-4 text-[17px] text-zinc-500 font-medium leading-relaxed">
              Secure Admin Portal for managing inventory, <br/>inquiries, and operations.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE: FORM */}
        <div className="flex w-full lg:w-1/2 flex-col justify-center p-8 sm:p-12 xl:p-16 bg-white relative">
          <div className="w-full max-w-sm mx-auto space-y-8">
            
            {/* Mobile Logo & Context */}
            <div className="flex flex-col items-center text-center gap-4 lg:hidden mb-8">
              <div className="flex w-full items-center justify-center">
                 <img src="/logo.png" alt="Logo" className="h-28 w-28 object-contain drop-shadow-md" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900">
                  Sairam Plastics
                </h1>
                <p className="mt-1.5 text-sm text-zinc-500 font-medium">
                  Manage your inventory and operations
                </p>
              </div>
            </div>

          <div className="text-center lg:text-left">
            <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-zinc-900">
              {isLogin ? "Welcome back" : "Request Access"}
            </h2>
            <p className="mt-2 text-sm text-zinc-500 font-medium">
              {isLogin 
                ? "Enter your credentials to sign in" 
                : "Register your details to request admin privileges"}
            </p>
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-600 border border-red-100 animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-zinc-700 mb-1.5">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                      <User className="h-5 w-5" />
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="block w-full pl-11 pr-4 py-3 border border-zinc-200 rounded-xl bg-zinc-50/50 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-zinc-900 text-sm transition-all"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-zinc-700 mb-1.5">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-11 pr-4 py-3 border border-zinc-200 rounded-xl bg-zinc-50/50 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-zinc-900 text-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-zinc-700 mb-1.5">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                    <Lock className="h-5 w-5" />
                  </div>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-11 pr-4 py-3 border border-zinc-200 rounded-xl bg-zinc-50/50 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-zinc-900 text-sm transition-all"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl text-[15px] font-bold text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all disabled:opacity-75 shadow-lg shadow-primary/20"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  {isLogin ? "Sign In" : "Request Access"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-200"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-4 text-zinc-400 font-bold tracking-wider">Or continue with</span>
            </div>
          </div>

          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full flex justify-center items-center gap-3 py-3 px-4 border border-zinc-200 rounded-xl bg-white text-[15px] font-bold text-zinc-700 hover:bg-zinc-50 hover:border-zinc-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all disabled:opacity-70 shadow-sm"
          >
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Continue with Google
          </button>

          <div className="text-center lg:text-left mt-8">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError(null);
              }}
              className="text-[14px] font-bold text-zinc-500 hover:text-primary transition-colors"
            >
              {isLogin 
                ? "Don't have an account? Request access" 
                : "Already approved? Sign in here"}
            </button>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
