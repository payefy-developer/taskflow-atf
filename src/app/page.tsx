import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  CheckCircle,
  ShieldCheck,
  DeviceMobile,
  ListChecks,
  LockKey,
  Database,
  Clock,
} from "@phosphor-icons/react/dist/ssr";
import { createClient } from "@/lib/supabase/server";
import { BrandLogo } from "@/components/BrandLogo";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/lists");
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="shrink-0">
            <BrandLogo />
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="transition hover:text-slate-900">
              Features
            </a>
            <a href="#workflow" className="transition hover:text-slate-900">
              How it works
            </a>
            <a href="#security" className="transition hover:text-slate-900">
              Security
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Log in
            </Link>
            <Link
              href="/login?mode=signup"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
              Task Management Platform
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.1]">
              Structured task lists built for clarity and reliable execution.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              TaskFlow gives individuals and teams a disciplined workspace to
              organize lists, track open deliverables, and keep every task
              synced across devices—backed by strict database-level access
              control.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/login?mode=signup"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Create free account
                <ArrowRight size={16} weight="bold" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
              >
                Sign in to workspace
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle size={15} weight="fill" className="text-teal-600" />
                Zero client-side only storage
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle size={15} weight="fill" className="text-teal-600" />
                Row-level data isolation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle size={15} weight="fill" className="text-teal-600" />
                Desktop &amp; mobile ready
              </span>
            </div>
          </div>

          {/* Real SVG Illustration Container */}
          <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <img
              src="/illustrations/tasks-hero.svg"
              alt="Organizing and completing task lists in TaskFlow"
              className="h-auto w-full max-w-md object-contain"
            />
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
            Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Everything required to run your daily workflow without clutter.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Designed around fast interactions, predictable state, and zero
            unnecessary distractions—whether you are tracking coursework,
            engineering sprints, or personal errands.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-900">
              <ListChecks size={22} weight="bold" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-900">
              Organized Multi-List System
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Group work into dedicated lists with live open-item counters.
              Create, rename, and remove lists with confirmation safeguards so
              nothing is lost accidentally.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-900">
              <DeviceMobile size={22} weight="bold" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-900">
              Cross-Device Persistence
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Every list and task is stored server-side in PostgreSQL. Sign in
              from your phone or laptop and pick up with the exact same state
              immediately.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-900">
              <ShieldCheck size={22} weight="bold" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-900">
              Strict Account Isolation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Supabase Auth and Row Level Security ensure one user can never
              read, edit, or delete another user&apos;s data—even through direct
              URL or API manipulation.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="workflow"
        className="border-y border-slate-200 bg-slate-50/70 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
              How It Works
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              From sign-up to completed tasks in three steps.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div>
              <span className="text-xs font-bold text-teal-700">STEP 01</span>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Create your account
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Register with your email and password. Sessions persist securely
                across page refreshes until you explicitly sign out.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-teal-700">STEP 02</span>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Build focused lists
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Separate projects, courses, or weekly priorities into clean
                lists. Each card shows how many open items still need attention.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-teal-700">STEP 03</span>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Track &amp; complete items
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Add tasks, toggle completion status, and review completed items
                neatly separated below your active queue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Architecture Strip */}
      <section id="security" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 rounded-2xl border border-slate-800 bg-slate-900 p-8 text-white md:grid-cols-2 md:p-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-400">
              Security &amp; Infrastructure
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              Built with production-grade security practices from day one.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              TaskFlow enforces HTTPS across all traffic, keeps API keys out of
              source control, and relies on database-level authorization rules
              rather than fragile frontend hiding.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-800/50 p-4">
              <LockKey size={20} className="text-teal-400" />
              <h3 className="mt-2 text-sm font-semibold">Protected Routes</h3>
              <p className="mt-1 text-xs text-slate-400">
                Signed-out visitors are automatically redirected to log in.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-800/50 p-4">
              <Database size={20} className="text-teal-400" />
              <h3 className="mt-2 text-sm font-semibold">Postgres RLS</h3>
              <p className="mt-1 text-xs text-slate-400">
                Every query is scoped to the authenticated user ID at the DB
                layer.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-800/50 p-4">
              <ShieldCheck size={20} className="text-teal-400" />
              <h3 className="mt-2 text-sm font-semibold">Hashed Passwords</h3>
              <p className="mt-1 text-xs text-slate-400">
                Passwords are never stored in plain text or exposed to clients.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-800/50 p-4">
              <Clock size={20} className="text-teal-400" />
              <h3 className="mt-2 text-sm font-semibold">Always Available</h3>
              <p className="mt-1 text-xs text-slate-400">
                Deployed globally on Vercel over HTTPS with zero local setup.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <BrandLogo showTagline />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-500">
              A secure, full-stack task management web app built with Next.js,
              TypeScript, Tailwind CSS, and Supabase.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900">
              Features
            </a>
            <a href="#workflow" className="hover:text-slate-900">
              How it works
            </a>
            <a href="#security" className="hover:text-slate-900">
              Security
            </a>
            <Link href="/login" className="hover:text-slate-900">
              Log in
            </Link>
            <Link href="/login?mode=signup" className="hover:text-slate-900">
              Sign up
            </Link>
          </div>
        </div>
        <div className="border-t border-slate-200">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-xs text-slate-500">
            <span>&copy; {new Date().getFullYear()} TaskFlow ATF</span>
            <span>ATF Warm-Up Exercise</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
