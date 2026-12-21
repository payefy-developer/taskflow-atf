import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { BrandLogo } from "@/components/BrandLogo";
import { SignOutButton } from "@/components/SignOutButton";
import { ListsWorkspace, type WorkspaceList } from "@/components/ListsWorkspace";

export default async function ListsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: rawLists, error } = await supabase
    .from("lists")
    .select("id, title, updated_at, items(id, is_done)")
    .order("updated_at", { ascending: false });

  const initialLists: WorkspaceList[] = (rawLists ?? []).map((list) => {
    const items =
      (list.items as Array<{ id: string; is_done: boolean }> | null) ?? [];
    return {
      id: list.id,
      title: list.title,
      updated_at: list.updated_at,
      total_count: items.length,
      open_count: items.filter((item) => !item.is_done).length,
    };
  });

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4">
          <Link href="/lists" className="min-w-0 shrink-0">
            <BrandLogo />
          </Link>

          <div className="flex min-w-0 items-center gap-3">
            <span className="hidden max-w-[220px] truncate text-xs font-medium text-slate-500 sm:inline">
              {user.email}
            </span>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-6 flex flex-col gap-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-700">
            Workspace
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Your Lists
          </h1>
          <p className="text-xs text-slate-500 sm:hidden">{user.email}</p>
        </div>

        {error ? (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            Failed to load lists: {error.message}
          </div>
        ) : (
          <ListsWorkspace initialLists={initialLists} userId={user.id} />
        )}
      </main>
    </div>
  );
}
