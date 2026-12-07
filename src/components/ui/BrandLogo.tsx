interface BrandLogoProps {
  variant?: "header" | "footer" | "compact";
  className?: string;
}

/**
 * Bespoke PITAARA by PREET Monogram & Wordmark
 * ---------------------------------------------------------------------------
 * Combines a minimalist Mughal jharokha arch & jewel clasp (symbolizing a
 * royal Indian "Pitaara" / heirloom treasure box) with an architectural "P"
 * monogram in deep burgundy and muted antique gold.
 */
export function BrandLogo({
  variant = "header",
  className = "",
}: BrandLogoProps) {
  const markSize =
    variant === "footer" ? "h-10 w-10" : variant === "compact" ? "h-7 w-7" : "h-8 w-8 sm:h-9 sm:w-9";

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={`${markSize} shrink-0`}
      >
        <rect width="64" height="64" rx="16" fill="#5E1D28" />
        <path
          d="M14 48V28C14 19.5 22 14 32 11C42 14 50 19.5 50 28V48"
          stroke="#C9B382"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M32 7L34.5 10.5L32 14L29.5 10.5L32 7Z" fill="#C9B382" />
        <path
          d="M25 46V22H33.5C38.2 22 41.5 24.8 41.5 29C41.5 33.2 38.2 36 33.5 36H25"
          stroke="#FAF7F2"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 48H46"
          stroke="#C9B382"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col text-left leading-none">
        <span
          className={`font-editorial font-medium tracking-[0.16em] text-[var(--text-espresso)] ${
            variant === "footer" ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
          }`}
        >
          PITAARA
        </span>
        <span className="mt-0.5 text-[8px] uppercase tracking-[0.34em] text-[var(--accent-gold)]">
          by Preet
        </span>
      </div>
    </div>
  );
}
