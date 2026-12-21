export function BrandLogo({
  dark = false,
  showTagline = false,
}: {
  dark?: boolean;
  showTagline?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-lg ${
          dark ? "bg-teal-500 text-slate-950" : "bg-slate-900 text-white"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5"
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
      <div className="leading-none">
        <span
          className={`block text-[17px] font-bold tracking-tight ${
            dark ? "text-white" : "text-slate-900"
          }`}
        >
          TaskFlow
        </span>
        {showTagline && (
          <span
            className={`mt-1 block text-[11px] font-medium ${
              dark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Workspace &amp; Task System
          </span>
        )}
      </div>
    </div>
  );
}
