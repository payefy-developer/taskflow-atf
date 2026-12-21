import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { createClient } from "@/lib/supabase/server";
import { BrandLogo } from "@/components/BrandLogo";
import { SignOutButton } from "@/components/SignOutButton";
import {
  ListDetailWorkspace,
  type WorkspaceItem,
} from "@/components/ListDetailWorkspace";

export default async function ListDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: list } = await supabase
    .from("lists")
    .select("id, title")
    .eq("id", id)
    .single();

  if (!list) {
    notFound();
  }

  const { data: rawItems, error } = await supabase
    .from("items")
    .select("id, list_id, user_id, body, is_done, due_date, position, created_at")
    .eq("list_id", id)
    .order("is_done", { ascending: true })
    .order("position", { ascending: true })
    .order("created_at", { ascending: false });

  const initialItems: WorkspaceItem[] = (rawItems ?? []) as WorkspaceItem[];

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4">
          <Link href="/lists" className="min-w-0 shrink-0">
            <BrandLogo />
          </Link>
          <SignOutButton />
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-6">
          <Link
            href="/lists"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-slate-900"
          >
            <ArrowLeft size={16} weight="bold" />
            <span>Back to lists</span>
          </Link>
          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {list.title}
          </h1>
        </div>

        {error ? (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            Failed to load tasks: {error.message}
          </div>
        ) : (
          <ListDetailWorkspace
            listId={list.id}
            userId={user.id}
            initialItems={initialItems}
          />
        )}
      </main>
    </div>
  );
}
