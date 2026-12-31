import { cn } from "@/lib/utils";

interface TraceTecLogoProps {
  className?: string;
  /** Hide the wordmark and show only the trace mark. */
  markOnly?: boolean;
  /** Size of the mark tile. */
  size?: "sm" | "md" | "lg";
}

const TILE_SIZE: Record<NonNullable<TraceTecLogoProps["size"]>, string> = {
  sm: "size-8 rounded-[9px]",
  md: "size-9 rounded-[11px]",
  lg: "size-12 rounded-[14px]",
};

const MARK_SIZE: Record<NonNullable<TraceTecLogoProps["size"]>, string> = {
  sm: "size-5",
  md: "size-6",
  lg: "size-8",
};

/**
 * Trace TEC identity, drawn in the same single-line, three-node language as
 * Project TEC's TecLogo. Three connected points on a trace line under an arc.
 */
export function TraceTecLogo({
  className,
  markOnly = false,
  size = "md",
}: TraceTecLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative grid shrink-0 place-items-center border border-ytt-accent/40 bg-ytt-pill shadow-[0_0_24px_-8px_rgba(50,173,224,0.65)]",
          TILE_SIZE[size],
        )}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={MARK_SIZE[size]}
        >
          <path
            d="M7 11.5C11 6.8 25 6.8 29 11.5"
            stroke="#32ADE0"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="10.5"
            y1="21"
            x2="25.5"
            y2="21"
            stroke="#73A8FF"
            strokeOpacity="0.55"
            strokeWidth="1.6"
            strokeDasharray="2 2.4"
          />
          <circle
            cx="9.5"
            cy="21"
            r="3.4"
            fill="#070F1D"
            stroke="#32ADE0"
            strokeWidth="2"
          />
          <circle cx="18" cy="21" r="3.7" fill="#32ADE0" />
          <circle
            cx="26.5"
            cy="21"
            r="3.4"
            fill="#070F1D"
            stroke="#73A8FF"
            strokeWidth="2"
          />
        </svg>
      </span>

      {!markOnly && (
        <span className="font-heading text-[1.06rem] leading-none font-bold tracking-[-0.02em] whitespace-nowrap text-ytt-text">
          Trace TEC
        </span>
      )}
    </span>
  );
}
