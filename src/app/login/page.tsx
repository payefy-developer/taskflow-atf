import { AuthForm } from "@/components/AuthForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  const { mode } = await searchParams;
  const initialMode = mode === "signup" ? "signup" : "login";

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-teal-50 px-4 py-10 dark:from-slate-950 dark:via-slate-900 dark:to-teal-950/30">
      <div className="mx-auto flex min-h-[82vh] max-w-4xl items-center justify-center">
        <AuthForm initialMode={initialMode} />
      </div>
    </main>
  );
}
