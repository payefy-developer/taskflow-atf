import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Trash, CheckCircle, Circle } from "@phosphor-icons/react/dist/ssr";
import { createClient } from "@/lib/supabase/server";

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

  const { data: items } = await supabase
    .from("items")
    .select("id, body, is_done, due_date, position")
    .eq("list_id", id)
    .order("is_done", { ascending: true })
    .order("position", { ascending: true });

  async function addItem(formData: FormData) {
    "use server";
    const body = String(formData.get("body") ?? "").trim();
    if (!body) return;

    const sb = await createClient();
    const {
      data: { user: currentUser },
    } = await sb.auth.getUser();
    if (!currentUser) return;

    await sb.from("items").insert({
      list_id: id,
      user_id: currentUser.id,
      body,
    });
    redirect(`/lists/${id}`);
  }

  async function toggleItem(formData: FormData) {
    "use server";
    const itemId = String(formData.get("itemId") ?? "");
    const nextDone = String(formData.get("nextDone") ?? "false") === "true";
    if (!itemId) return;

    const sb = await createClient();
    await sb.from("items").update({ is_done: nextDone }).eq("id", itemId);
    redirect(`/lists/${id}`);
  }

  async function deleteItem(formData: FormData) {
    "use server";
    const itemId = String(formData.get("itemId") ?? "");
    if (!itemId) return;

    const sb = await createClient();
    await sb.from("items").delete().eq("id", itemId);
    redirect(`/lists/${id}`);
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-6">
        <Link
          href="/lists"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          <ArrowLeft size={16} />
          Back to lists
        </Link>
        <h1 className="mt-2 text-2xl font-semibold">{list.title}</h1>
      </div>

      <form action={addItem} className="mb-6 flex gap-2">
        <input
          type="text"
          name="body"
          required
          maxLength={500}
          placeholder="Add a task..."
          className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <button
          type="submit"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900"
        >
          Add
        </button>
      </form>

      <ul className="space-y-2">
        {(items ?? []).map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <form action={toggleItem} className="flex flex-1 items-center gap-3">
              <input type="hidden" name="itemId" value={item.id} />
              <input type="hidden" name="nextDone" value={String(!item.is_done)} />
              <button type="submit" aria-label="Toggle task status" className="text-zinc-600 dark:text-zinc-300">
                {item.is_done ? (
                  <CheckCircle size={20} weight="fill" className="text-emerald-600" />
                ) : (
                  <Circle size={20} />
                )}
              </button>
              <span
                className={
                  item.is_done
                    ? "text-sm text-zinc-400 line-through"
                    : "text-sm"
                }
              >
                {item.body}
              </span>
            </form>

            <form action={deleteItem}>
              <input type="hidden" name="itemId" value={item.id} />
              <button
                type="submit"
                aria-label="Delete task"
                className="rounded p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-red-600 dark:hover:bg-zinc-800"
              >
                <Trash size={16} />
              </button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}
