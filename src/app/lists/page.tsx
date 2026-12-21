import Link from "next/link";
import { redirect } from "next/navigation";
import { FolderPlus, SignOut, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { createClient } from "@/lib/supabase/server";

export default async function ListsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: lists, error } = await supabase
    .from("lists")
    .select("id, title, updated_at, items(id, is_done)")
    .order("updated_at", { ascending: false });

  async function createList(formData: FormData) {
    "use server";
    const title = String(formData.get("title") ?? "").trim();
    if (!title) return;

    const sb = await createClient();
    const {
      data: { user: currentUser },
    } = await sb.auth.getUser();
    if (!currentUser) return;

    await sb.from("lists").insert({ owner_id: currentUser.id, title });
    redirect("/lists");
  }

  async function signOut() {
    "use server";
    const sb = await createClient();
    await sb.auth.signOut();
    redirect("/login");
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Your Lists</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{user.email}</p>
        </div>
        <form action={signOut}>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-3 py-2 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            <SignOut size={16} />
            Sign out
          </button>
        </form>
      </header>

      <form action={createList} className="mb-6 flex gap-2">
        <input
          type="text"
          name="title"
          required
          maxLength={120}
          placeholder="New list name..."
          className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900"
        >
          <FolderPlus size={18} />
          Add list
        </button>
      </form>

      {error && (
        <p className="mb-4 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">
          {error.message}
        </p>
      )}

      <ul className="space-y-3">
        {(lists ?? []).map((list) => {
          const items = (list.items as Array<{ id: string; is_done: boolean }> | null) ?? [];
          const openCount = items.filter((i) => !i.is_done).length;
          return (
            <li key={list.id}>
              <Link
                href={`/lists/${list.id}`}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
              >
                <div>
                  <h2 className="font-medium">{list.title}</h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {openCount} open {openCount === 1 ? "item" : "items"}
                  </p>
                </div>
                <ArrowRight size={18} className="text-zinc-400" />
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
