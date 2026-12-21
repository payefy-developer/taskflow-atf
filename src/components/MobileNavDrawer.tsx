"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { List, X, ArrowRight } from "@phosphor-icons/react";
import { BrandLogo } from "@/components/BrandLogo";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#workflow", label: "How it works" },
  { href: "#security", label: "Security" },
];

export function MobileNavDrawer() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        onClick={() => setOpen(true)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-100"
      >
        <List size={20} weight="bold" />
      </button>

      {open && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
          />

          {/* Slide-over panel */}
          <div className="relative z-10 flex h-full w-full max-w-xs flex-col justify-between border-l border-slate-200 bg-white p-5 shadow-xl">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <BrandLogo />
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  <X size={20} weight="bold" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-5 flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={15} className="text-slate-400" />
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-slate-200 pt-4">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Log in
              </Link>
              <Link
                href="/login?mode=signup"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Get started
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
