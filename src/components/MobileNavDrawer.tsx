"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    const html = document.documentElement;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      html.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="md:hidden select-none">
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        onClick={() => setOpen(true)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-100 touch-manipulation"
      >
        <List size={20} weight="bold" />
      </button>

      {open &&
        mounted &&
        createPortal(
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-[9999] flex justify-end overscroll-contain select-none"
            style={{ isolation: "isolate" }}
          >
            {/* Solid dim backdrop */}
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
              className="fixed inset-0 h-full w-full bg-slate-950/60 touch-manipulation"
            />

            {/* Opaque slide-over panel */}
            <div className="relative z-10 flex h-dvh w-full max-w-xs flex-col justify-between overflow-y-auto overscroll-contain border-l border-slate-200 bg-white p-5 text-slate-900 shadow-2xl">
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <BrandLogo />
                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setOpen(false)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 touch-manipulation"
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
                      className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 touch-manipulation"
                    >
                      <span>{item.label}</span>
                      <ArrowRight size={15} className="text-slate-400" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="flex flex-col gap-2.5 border-t border-slate-200 bg-white pt-4">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 touch-manipulation"
                >
                  Log in
                </Link>
                <Link
                  href="/login?mode=signup"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 touch-manipulation"
                >
                  Get started
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
