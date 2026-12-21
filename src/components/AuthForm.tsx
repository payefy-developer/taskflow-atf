"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle,
  Eye,
  EyeSlash,
  SpinnerGap,
} from "@phosphor-icons/react";
import { createClient } from "@/lib/supabase/client";
import { BrandLogo } from "@/components/BrandLogo";

export function AuthForm({
  initialMode = "login",
}: {
  initialMode?: "login" | "signup";
}) {
  const router = useRouter();
  const supabase = createClient();

  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!email.trim() || !password) {
      setError("Please enter both an email and a password.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "login") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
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
          email: email.trim(),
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
        } else {
          setMessage(
            "Account created. Check your email to confirm, or sign in if confirmation is disabled."
          );
        }
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-indigo-500/5 md:grid-cols-2 dark:border-slate-800 dark:bg-slate-900">
      {/* Left Brand Panel */}
      <div className="hidden flex-col justify-between bg-gradient-to-br from-indigo-600 via-indigo-700 to-teal-600 p-8 text-white md:flex">
        <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-indigo-100">
          TASKFLOW ATF
        </div>
        <div>
          <h2 className="text-2xl font-bold leading-snug">
            {mode === "login"
              ? "Welcome back. Your lists are ready."
              : "Start organizing in under a minute."}
          </h2>
          <p className="mt-3 text-sm text-indigo-100/90">
            Keep personal goals, study tasks, and project sprints neatly separated
            and synced across devices.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-white/95">
            <li className="flex items-center gap-2">
              <CheckCircle size={18} weight="fill" className="text-teal-300" />
              Private lists protected by Row Level Security
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle size={18} weight="fill" className="text-teal-300" />
              Live open-task counters on every list
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle size={18} weight="fill" className="text-teal-300" />
              Responsive on phone and desktop
            </li>
          </ul>
        </div>
        <p className="text-xs text-indigo-100/80">
          Built with Next.js, Tailwind CSS &amp; Supabase
        </p>
      </div>

      {/* Right Form Panel */}
      <div className="p-7 sm:p-9">
        <BrandLogo showTagline />

        <h1 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">
          {mode === "login" ? "Sign in to your account" : "Create your account"}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {mode === "login"
            ? "Enter your credentials to view your lists."
            : "Sign up free to start creating task lists."}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-transparent px-3.5 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-transparent px-3.5 py-2.5 pr-10 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700"
                placeholder="At least 6 characters"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                {showPassword ? <EyeSlash size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {error}
            </p>
          )}

          {message && (
            <p className="rounded-xl bg-teal-500/10 px-3.5 py-2.5 text-xs font-medium text-teal-700 dark:text-teal-300">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:opacity-95 disabled:opacity-60"
          >
            {loading && <SpinnerGap size={16} className="animate-spin" />}
            {mode === "login" ? "Sign in" : "Create account"}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
          {mode === "login" ? (
            <>
              Need an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setError(null);
                  setMessage(null);
                }}
                className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError(null);
                  setMessage(null);
                }}
                className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
