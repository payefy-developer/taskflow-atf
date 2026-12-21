"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  FolderPlus,
  PencilSimple,
  Trash,
  Warning,
  X,
  SpinnerGap,
} from "@phosphor-icons/react";
import { createClient } from "@/lib/supabase/client";

export type WorkspaceList = {
  id: string;
  title: string;
  updated_at: string;
  open_count: number;
  total_count: number;
};

export function ListsWorkspace({
  initialLists,
  userId,
}: {
  initialLists: WorkspaceList[];
  userId: string;
}) {
  const router = useRouter();
  const supabase = createClient();

  const [lists, setLists] = useState<WorkspaceList[]>(initialLists);
  const [newTitle, setNewTitle] = useState("");
  const [creating, setCreating] = useState(false);

  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [savingRename, setSavingRename] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<WorkspaceList | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState<string | null>(null);

  async function handleCreateList(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const trimmed = newTitle.trim();
    if (!trimmed) {
      setError("Enter a list name before creating.");
      return;
    }

    setCreating(true);
    try {
      const { data, error: insertError } = await supabase
        .from("lists")
        .insert({ owner_id: userId, title: trimmed })
        .select("id, title, updated_at")
        .single();

      if (insertError) {
        setError(insertError.message);
        return;
      }

      setLists((prev) => [
        { ...data, open_count: 0, total_count: 0 },
        ...prev,
      ]);
      setNewTitle("");
      router.refresh();
    } finally {
      setCreating(false);
    }
  }

  function startRename(list: WorkspaceList) {
    setError(null);
    setRenamingId(list.id);
    setRenameValue(list.title);
  }

  async function handleSaveRename(listId: string) {
    setError(null);
    const trimmed = renameValue.trim();
    if (!trimmed) {
      setError("List name cannot be empty.");
      return;
    }

    setSavingRename(true);
    try {
      const now = new Date().toISOString();
      const { error: updateError } = await supabase
        .from("lists")
        .update({ title: trimmed, updated_at: now })
        .eq("id", listId);

      if (updateError) {
        setError(updateError.message);
        return;
      }

      setLists((prev) =>
        prev
          .map((l) =>
            l.id === listId ? { ...l, title: trimmed, updated_at: now } : l
          )
          .sort((a, b) => b.updated_at.localeCompare(a.updated_at))
      );
      setRenamingId(null);
      router.refresh();
    } finally {
      setSavingRename(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setError(null);
    setDeleting(true);
    try {
      const { error: deleteError } = await supabase
        .from("lists")
        .delete()
        .eq("id", deleteTarget.id);

      if (deleteError) {
        setError(deleteError.message);
        return;
      }

      setLists((prev) => prev.filter((l) => l.id !== deleteTarget.id));
      setDeleteTarget(null);
      router.refresh();
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Create Form */}
      <form
        onSubmit={handleCreateList}
        className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
      >
        <label htmlFor="new-list-title" className="sr-only">
          New list name
        </label>
        <input
          id="new-list-title"
          type="text"
          maxLength={120}
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="New list name (e.g. Sprint Backlog, Coursework)"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
        />
        <button
          type="submit"
          disabled={creating}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60 touch-manipulation"
        >
          {creating ? (
            <SpinnerGap size={17} className="animate-spin" />
          ) : (
            <FolderPlus size={18} weight="bold" />
          )}
          <span>Create list</span>
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
        >
          {error}
        </div>
      )}

      {/* Empty State */}
      {lists.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
          <img
            src="/illustrations/empty-lists.svg"
            alt="No task lists yet"
            className="max-h-48 w-full max-w-xs object-contain"
          />
          <h2 className="mt-5 text-lg font-bold text-slate-900">
            No lists yet
          </h2>
          <p className="mt-1.5 max-w-sm text-sm text-slate-600">
            Create your first list above to start adding tasks, tracking open
            counts, and keeping everything synced.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {lists.map((list) => {
            const isRenaming = renamingId === list.id;

            return (
              <li
                key={list.id}
                className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 sm:p-5"
              >
                {isRenaming ? (
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <label htmlFor={`rename-${list.id}`} className="sr-only">
                      Rename list
                    </label>
                    <input
                      id={`rename-${list.id}`}
                      type="text"
                      maxLength={120}
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleSaveRename(list.id);
                        }
                        if (e.key === "Escape") {
                          setRenamingId(null);
                        }
                      }}
                      autoFocus
                      className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-900"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={savingRename}
                        onClick={() => handleSaveRename(list.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
                      >
                        <Check size={15} weight="bold" />
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setRenamingId(null)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <X size={15} weight="bold" />
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3">
                    <Link
                      href={`/lists/${list.id}`}
                      className="group flex min-w-0 flex-1 items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <h2 className="truncate text-base font-bold text-slate-900 group-hover:text-teal-700">
                          {list.title}
                        </h2>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="rounded-md bg-teal-50 px-2 py-0.5 font-semibold text-teal-800">
                            {list.open_count} open
                          </span>
                          <span>
                            {list.total_count}{" "}
                            {list.total_count === 1 ? "total item" : "total items"}
                          </span>
                        </div>
                      </div>
                      <ArrowRight
                        size={18}
                        className="shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-700"
                      />
                    </Link>

                    <div className="flex shrink-0 items-center gap-1 border-l border-slate-200 pl-2 sm:pl-3">
                      <button
                        type="button"
                        aria-label={`Rename ${list.title}`}
                        onClick={() => startRename(list)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 touch-manipulation"
                      >
                        <PencilSimple size={17} />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${list.title}`}
                        onClick={() => setDeleteTarget(list)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600 touch-manipulation"
                      >
                        <Trash size={17} />
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-list-title"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 select-none"
        >
          <button
            type="button"
            aria-label="Close delete confirmation"
            onClick={() => !deleting && setDeleteTarget(null)}
            className="fixed inset-0 bg-slate-950/60"
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                <Warning size={22} weight="fill" />
              </div>
              <div className="min-w-0">
                <h3
                  id="delete-list-title"
                  className="text-base font-bold text-slate-900"
                >
                  Delete &ldquo;{deleteTarget.title}&rdquo;?
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  This permanently deletes the list and all{" "}
                  {deleteTarget.total_count} of its tasks. This cannot be
                  undone.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleting && <SpinnerGap size={16} className="animate-spin" />}
                Delete list
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
