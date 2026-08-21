type LogoProps = {
  className?: string;
  /** Renders only the mark, without the wordmark */
  markOnly?: boolean;
};

/**
 * Sanctify identity mark: a Portuguese-colonial arch (Goa's chapel windows)
 * enclosing a setting sun. Reads as a sanctuary and as a sunset.
 */
export function Logo({ className, markOnly = false }: LogoProps) {
  return (
    <span
      className={["inline-flex items-center gap-2.5", className].filter(Boolean).join(" ")}
    >
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="h-7 w-7 shrink-0 text-brass"
        fill="none"
      >
        {/* Arch */}
        <path
          d="M5 29V14a11 11 0 0 1 22 0v15"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* Sun, half-set behind the horizon */}
        <path d="M11.5 21.5a4.5 4.5 0 0 1 9 0z" fill="currentColor" />
        {/* Horizon */}
        <path
          d="M7 21.5h18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M10.5 25.5h11"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.32"
        />
      </svg>

      {!markOnly && (
        <span className="font-display text-[1.35rem] leading-none tracking-tight text-sand">
          Sanctify
        </span>
      )}
    </span>
  );
}
