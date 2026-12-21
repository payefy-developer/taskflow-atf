"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SignOut, SpinnerGap } from "@phosphor-icons/react";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);

  async function handleSignOut() {
    setLoading(true);
    try {
      await supabase.auth.signOut();
      router.push("/login");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      disabled={loading}
      onClick={handleSignOut}
      className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 disabled:opacity-60 sm:text-sm touch-manipulation"
    >
      {loading ? (
        <SpinnerGap size={16} className="animate-spin" />
      ) : (
        <SignOut size={16} weight="bold" />
      )}
      <span>Sign out</span>
    </button>
  );
}
