"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  CheckCircle,
  Circle,
  PencilSimple,
  Plus,
  SpinnerGap,
  Trash,
  X,
  CalendarBlank,
} from "@phosphor-icons/react";
import { createClient } from "@/lib/supabase/client";

export type WorkspaceItem = {
  id: string;
  list_id: string;
  user_id: string;
  body: string;
  is_done: boolean;
  due_date: string | null;
  position: number;
  created_at: string;
};

type FilterMode = "all" | "open" | "done";

function isOverdue(dueDate: string | null, isDone: boolean): boolean {
  if (!dueDate || isDone) return false;
  const today = new Date().toISOString().slice(0, 10);
  return dueDate < today;
}

export function ListDetailWorkspace({
  listId,
  userId,
  initialItems,
}: {
  listId: string;
  userId: string;
  initialItems: WorkspaceItem[];
}) {
  const router = useRouter();
  const supabase = createClient();

  const [items, setItems] = useState<WorkspaceItem[]>(initialItems);
  const [filter, setFilter] = useState<FilterMode>("all");

  const [newBody, setNewBody] = useState("");
  const [newDueDate, setNewDueDate] = useState("");
  const [adding, setAdding] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editBody, setEditBody] = useState("");
  const [editDueDate, setEditDueDate] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  const [busyId, setBusyId] = useState<string | null>(null);
  const [clearingDone, setClearingDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openCount = useMemo(
    () => items.filter((item) => !item.is_done).length,
    [items]
  );
  const doneCount = items.length - openCount;

  const visibleItems = useMemo(() => {
    const filtered = items.filter((item) => {
      if (filter === "open") return !item.is_done;
      if (filter === "done") return item.is_done;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (a.is_done !== b.is_done) return a.is_done ? 1 : -1;
      if (a.position !== b.position) return a.position - b.position;
      return b.created_at.localeCompare(a.created_at);
    });
  }, [items, filter]);

  async function handleAddItem(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const trimmed = newBody.trim();
    if (!trimmed) {
      setError("Enter a task before adding.");
      return;
    }

    setAdding(true);
    try {
      const nextPosition =
        items.reduce((max, item) => Math.max(max, item.position), 0) + 1;

      const { data, error: insertError } = await supabase
        .from("items")
        .insert({
          list_id: listId,
          user_id: userId,
          body: trimmed,
          is_done: false,
          due_date: newDueDate || null,
          position: nextPosition,
        })
        .select("id, list_id, user_id, body, is_done, due_date, position, created_at")
        .single();

      if (insertError) {
        setError(insertError.message);
        return;
      }

      setItems((prev) => [data, ...prev]);
      setNewBody("");
      setNewDueDate("");
      router.refresh();
    } finally {
      setAdding(false);
    }
  }

  async function handleToggleDone(item: WorkspaceItem) {
    setError(null);
    setBusyId(item.id);
    const nextDone = !item.is_done;

    try {
      const { error: updateError } = await supabase
        .from("items")
        .update({ is_done: nextDone })
        .eq("id", item.id);

      if (updateError) {
        setError(updateError.message);
        return;
      }

      setItems((prev) =>
        prev.map((row) =>
          row.id === item.id ? { ...row, is_done: nextDone } : row
        )
      );
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  function beginEdit(item: WorkspaceItem) {
    setError(null);
    setEditingId(item.id);
    setEditBody(item.body);
    setEditDueDate(item.due_date ?? "");
  }

  async function handleSaveEdit(itemId: string) {
    setError(null);
    const trimmed = editBody.trim();
    if (!trimmed) {
      setError("Task text cannot be empty.");
      return;
    }

    setSavingEdit(true);
    try {
      const nextDueDate = editDueDate || null;
      const { error: updateError } = await supabase
        .from("items")
        .update({ body: trimmed, due_date: nextDueDate })
        .eq("id", itemId);

      if (updateError) {
        setError(updateError.message);
        return;
      }

      setItems((prev) =>
        prev.map((row) =>
          row.id === itemId
            ? { ...row, body: trimmed, due_date: nextDueDate }
            : row
        )
      );
      setEditingId(null);
      router.refresh();
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleDeleteItem(itemId: string) {
    setError(null);
    setBusyId(itemId);
    try {
      const { error: deleteError } = await supabase
        .from("items")
        .delete()
        .eq("id", itemId);

      if (deleteError) {
        setError(deleteError.message);
        return;
      }

      setItems((prev) => prev.filter((row) => row.id !== itemId));
      if (editingId === itemId) setEditingId(null);
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function handleClearCompleted() {
    if (doneCount === 0) return;
    setError(null);
    setClearingDone(true);
    try {
      const { error: deleteError } = await supabase
        .from("items")
        .delete()
        .eq("list_id", listId)
        .eq("is_done", true);

      if (deleteError) {
        setError(deleteError.message);
        return;
      }

      setItems((prev) => prev.filter((row) => !row.is_done));
      router.refresh();
    } finally {
      setClearingDone(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Summary Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-md bg-teal-50 px-2.5 py-1 font-semibold text-teal-800">
            {openCount} open
          </span>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
            {doneCount} completed
          </span>
        </div>

        {doneCount > 0 && (
          <button
            type="button"
            disabled={clearingDone}
            onClick={handleClearCompleted}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60 touch-manipulation"
          >
            {clearingDone && <SpinnerGap size={14} className="animate-spin" />}
            Clear completed
          </button>
        )}
      </div>

      {/* Add Task Form */}
      <form
        onSubmit={handleAddItem}
        className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 sm:flex-row sm:items-center"
      >
        <label htmlFor="new-task-body" className="sr-only">
          Add task
        </label>
        <input
          id="new-task-body"
          type="text"
          maxLength={500}
          value={newBody}
          onChange={(e) => setNewBody(e.target.value)}
          placeholder="Add a task to this list..."
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
        />
        <label htmlFor="new-task-due" className="sr-only">
          Due date
        </label>
        <input
          id="new-task-due"
          type="date"
          value={newDueDate}
          onChange={(e) => setNewDueDate(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 outline-none focus:border-slate-900"
        />
        <button
          type="submit"
          disabled={adding}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60 touch-manipulation"
        >
          {adding ? (
            <SpinnerGap size={16} className="animate-spin" />
          ) : (
            <Plus size={17} weight="bold" />
          )}
          <span>Add task</span>
        </button>
      </form>

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter tasks"
        className="inline-flex rounded-lg border border-slate-200 bg-white p-1 text-xs font-semibold"
      >
        {(
          [
            { id: "all", label: `All (${items.length})` },
            { id: "open", label: `Open (${openCount})` },
            { id: "done", label: `Done (${doneCount})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={filter === tab.id}
            onClick={() => setFilter(tab.id)}
            className={`rounded-md px-3 py-1.5 transition touch-manipulation ${
              filter === tab.id
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
        >
          {error}
        </div>
      )}

      {/* Items / Empty / All-Done States */}
      {items.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
          <h2 className="text-base font-bold text-slate-900">
            This list has no tasks yet
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Add your first item above to start tracking progress.
          </p>
        </div>
      ) : filter === "open" && openCount === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
          <img
            src="/illustrations/done-celebrate.svg"
            alt="All tasks completed"
            className="max-h-44 w-full max-w-xs object-contain"
          />
          <h2 className="mt-4 text-base font-bold text-slate-900">
            All tasks completed
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Nothing open in this list. Switch to Done to review or clear
            finished items.
          </p>
        </div>
      ) : visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-slate-600">
          No items match the current filter.
        </div>
      ) : (
        <ul className="space-y-2.5">
          {visibleItems.map((item) => {
            const isEditing = editingId === item.id;
            const overdue = isOverdue(item.due_date, item.is_done);
            const rowBusy = busyId === item.id;

            return (
              <li
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3.5"
              >
                {isEditing ? (
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <input
                      type="text"
                      maxLength={500}
                      value={editBody}
                      onChange={(e) => setEditBody(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleSaveEdit(item.id);
                        }
                        if (e.key === "Escape") setEditingId(null);
                      }}
                      autoFocus
                      className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-900"
                    />
                    <input
                      type="date"
                      value={editDueDate}
                      onChange={(e) => setEditDueDate(e.target.value)}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-700 outline-none focus:border-slate-900"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={savingEdit}
                        onClick={() => handleSaveEdit(item.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
                      >
                        <Check size={14} weight="bold" />
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <X size={14} weight="bold" />
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <button
                        type="button"
                        disabled={rowBusy}
                        aria-label={
                          item.is_done ? "Mark as open" : "Mark as completed"
                        }
                        onClick={() => handleToggleDone(item)}
                        className="mt-0.5 shrink-0 text-slate-600 transition hover:text-teal-700 disabled:opacity-60 touch-manipulation"
                      >
                        {item.is_done ? (
                          <CheckCircle
                            size={21}
                            weight="fill"
                            className="text-teal-600"
                          />
                        ) : (
                          <Circle size={21} />
                        )}
                      </button>

                      <div className="min-w-0 flex-1">
                        <p
                          data-selectable="true"
                          className={`break-words text-sm ${
                            item.is_done
                              ? "text-slate-400 line-through"
                              : "font-medium text-slate-900"
                          }`}
                        >
                          {item.body}
                        </p>
                        {item.due_date && (
                          <span
                            className={`mt-1.5 inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                              overdue
                                ? "bg-red-50 text-red-700"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            <CalendarBlank size={13} />
                            {overdue ? `Overdue · ${item.due_date}` : `Due ${item.due_date}`}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        aria-label="Edit task"
                        disabled={rowBusy}
                        onClick={() => beginEdit(item)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-60 touch-manipulation"
                      >
                        <PencilSimple size={16} />
                      </button>
                      <button
                        type="button"
                        aria-label="Delete task"
                        disabled={rowBusy}
                        onClick={() => handleDeleteItem(item.id)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-60 touch-manipulation"
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
