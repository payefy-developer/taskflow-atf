export function BrandLogo({ showTagline = false }: { showTagline?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-teal-500 shadow-md shadow-indigo-500/20">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5 text-white"
          aria-hidden="true"
        >
          <path
            d="M4 7h10M4 12h7M4 17h4"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M14.5 14.5l2 2 4-4.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div>
        <span className="block text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          Task<span className="text-indigo-600 dark:text-indigo-400">Flow</span>
        </span>
        {showTagline && (
          <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Organize clearly. Ship daily.
          </span>
        )}
      </div>
    </div>
  );
}
