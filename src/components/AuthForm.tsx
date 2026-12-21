"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle,
  Eye,
  EyeSlash,
  ShieldCheck,
  SpinnerGap,
} from "@phosphor-icons/react";
import { createClient } from "@/lib/supabase/client";
import { BrandLogo } from "@/components/BrandLogo";

export function AuthForm({
  initialMode = "login",
  initialError,
}: {
  initialMode?: "login" | "signup";
  initialError?: string;
}) {
  const router = useRouter();
  const supabase = createClient();

  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(
    initialError === "auth_callback_failed"
      ? "Authentication link expired or invalid. Please try again."
      : null
  );
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  function switchMode(nextMode: "login" | "signup") {
    setMode(nextMode);
    setError(null);
    setMessage(null);
    const url = nextMode === "signup" ? "/login?mode=signup" : "/login";
    window.history.replaceState(null, "", url);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError("Please enter both your email address and password.");
      return;
    }

    if (mode === "signup" && password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "login") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });
        if (signInError) {
          setError(signInError.message);
          return;
        }
        router.push("/lists");
        router.refresh();
      } else {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (signUpError) {
          setError(signUpError.message);
          return;
        }
        if (data.session) {
          router.push("/lists");
          router.refresh();
        } else if (data.user && data.user.identities?.length === 0) {
          setError(
            "An account with this email already exists. Switch to Log in instead."
          );
        } else {
          setMessage(
            "Account created. Switch to Log in to access your workspace."
          );
        }
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid w-full grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
      {/* Left Institutional Panel */}
      <aside className="flex min-w-0 flex-col justify-between bg-slate-900 p-6 text-white sm:p-8 lg:col-span-5 lg:p-10">
        <div>
          <BrandLogo dark showTagline />

          <h2 className="mt-8 text-2xl font-bold leading-snug tracking-tight">
            {mode === "login"
              ? "Sign in to your workspace."
              : "Create a private task workspace."}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {mode === "login"
              ? "Access your lists, check off open items, and stay synced across every browser and device."
              : "Set up an account in seconds to organize lists, track open counts, and keep records isolated per user."}
          </p>

          <ul className="mt-6 space-y-3 text-sm text-slate-200">
            <li className="flex items-start gap-2.5">
              <CheckCircle
                size={18}
                weight="fill"
                className="mt-0.5 shrink-0 text-teal-400"
              />
              <span>Server-side PostgreSQL storage with Row Level Security</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle
                size={18}
                weight="fill"
                className="mt-0.5 shrink-0 text-teal-400"
              />
              <span>Persistent sessions across refreshes and devices</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle
                size={18}
                weight="fill"
                className="mt-0.5 shrink-0 text-teal-400"
              />
              <span>Responsive layout for phone and desktop</span>
            </li>
          </ul>
        </div>

        <div className="mt-8 flex items-center gap-2 border-t border-slate-800 pt-4 text-xs text-slate-400">
          <ShieldCheck size={16} className="shrink-0 text-teal-400" />
          <span>Protected by Supabase Auth &amp; HTTPS</span>
        </div>
      </aside>

      {/* Right Auth Form Panel */}
      <div className="min-w-0 p-6 sm:p-8 lg:col-span-7 lg:p-10">
        {/* Mode Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Authentication mode"
          className="grid grid-cols-2 rounded-lg border border-slate-200 bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            onClick={() => switchMode("login")}
            className={`rounded-md py-2 text-sm font-semibold transition ${
              mode === "login"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "signup"}
            onClick={() => switchMode("signup")}
            className={`rounded-md py-2 text-sm font-semibold transition ${
              mode === "signup"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Sign up
          </button>
        </div>

        <div className="mt-6">
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {mode === "login"
              ? "Enter your email and password to continue."
              : "Use an email and password to register your workspace."}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={
                  mode === "login"
                    ? "Enter your password"
                    : "At least 6 characters"
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pr-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              >
                {showPassword ? <EyeSlash size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          {message && (
            <div
              role="status"
              className="rounded-lg border border-teal-200 bg-teal-50 px-3.5 py-2.5 text-xs font-medium text-teal-800"
            >
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && <SpinnerGap size={16} className="animate-spin" />}
            {mode === "login" ? "Sign in" : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500">
          {mode === "login" ? (
            <>
              Don&apos;t have an account?{" "}
              <button
                type="button"
                onClick={() => switchMode("signup")}
                className="font-semibold text-teal-700 underline-offset-2 hover:underline"
              >
                Create one
              </button>
            </>
          ) : (
            <>
              Already registered?{" "}
              <button
                type="button"
                onClick={() => switchMode("login")}
                className="font-semibold text-teal-700 underline-offset-2 hover:underline"
              >
                Sign in instead
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
