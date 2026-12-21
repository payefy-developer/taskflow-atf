import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { AuthForm } from "@/components/AuthForm";
import { BrandLogo } from "@/components/BrandLogo";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; error?: string }>;
}) {
  const { mode, error } = await searchParams;
  const initialMode = mode === "signup" ? "signup" : "login";

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4">
          <Link href="/" className="min-w-0 shrink-0">
            <BrandLogo />
          </Link>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 sm:text-sm"
          >
            <ArrowLeft size={15} weight="bold" />
            <span>Back to home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl items-center justify-center px-4 py-8 sm:px-6 sm:py-14">
        <AuthForm initialMode={initialMode} initialError={error} />
      </main>
    </div>
  );
}
