import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  CheckCircle,
  ShieldCheck,
  DeviceMobile,
  Sparkle,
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/80 via-white to-teal-50/80 dark:from-slate-950 dark:via-slate-900 dark:to-teal-950/30">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <BrandLogo />
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Sign in
          </Link>
          <Link
            href="/login?mode=signup"
            className="rounded-lg bg-gradient-to-r from-indigo-600 to-teal-500 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-indigo-500/20 transition hover:opacity-95"
          >
            Get started
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-20 pt-10 md:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Sparkle size={14} weight="fill" />
              Focused task management
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Clear lists, calm minds,{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                done on time.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              TaskFlow keeps your personal and project lists organized, synced
              across every device, and strictly private with row-level database
              security.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/login?mode=signup"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:opacity-95"
              >
                Create free account
                <ArrowRight size={16} weight="bold" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Sign in
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-xl shadow-indigo-500/5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                Weekend Sprint
              </span>
              <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
                2 open
              </span>
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 rounded-xl bg-slate-50 px-3.5 py-3 dark:bg-slate-800/60">
                <CheckCircle size={20} weight="fill" className="text-teal-500" />
                <span className="text-slate-400 line-through">
                  Deploy TaskFlow to Vercel
                </span>
              </li>
              <li className="flex items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50/40 px-3.5 py-3 dark:border-indigo-900/50 dark:bg-indigo-950/30">
                <span className="h-4 w-4 rounded-full border-2 border-indigo-500" />
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  Add Storyset SVG illustrations
                </span>
              </li>
              <li className="flex items-center gap-3 rounded-xl border border-slate-100 px-3.5 py-3 dark:border-slate-800">
                <span className="h-4 w-4 rounded-full border-2 border-slate-300 dark:border-slate-600" />
                <span className="text-slate-700 dark:text-slate-200">
                  Share reviewer test account
                </span>
              </li>
            </ul>
          </div>
        </div>

        <section className="mt-20 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 dark:border-slate-800 dark:bg-slate-900/80">
            <ShieldCheck size={28} weight="duotone" className="text-indigo-600" />
            <h2 className="mt-3 font-semibold text-slate-900 dark:text-white">
              Private by design
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Every list and task is isolated with Supabase Row Level Security so
              only you can access your data.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 dark:border-slate-800 dark:bg-slate-900/80">
            <DeviceMobile size={28} weight="duotone" className="text-teal-600" />
            <h2 className="mt-3 font-semibold text-slate-900 dark:text-white">
              Synced everywhere
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Sign in from your phone or laptop and pick up right where you left
              off with server-side storage.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 dark:border-slate-800 dark:bg-slate-900/80">
            <CheckCircle size={28} weight="duotone" className="text-indigo-600" />
            <h2 className="mt-3 font-semibold text-slate-900 dark:text-white">
              Fast, clutter-free UI
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Create lists, track open counts, and check off tasks cleanly
              without distractions.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
