import type { ReactNode } from "react";
import { CircleAlert, Info, Lightbulb, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutType = "info" | "tip" | "warning" | "danger";

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
  className?: string;
}

const CALLOUT_STYLES: Record<
  CalloutType,
  {
    container: string;
    iconWrap: string;
    icon: typeof Info;
    title: string;
  }
> = {
  info: {
    container: "border-ytt-line bg-ytt-pill/55",
    iconWrap: "border-ytt-line-strong bg-ytt-pill text-ytt-accent",
    icon: Info,
    title: "text-ytt-sky",
  },
  tip: {
    container: "border-emerald-600/25 dark:border-emerald-400/25 bg-emerald-500/[0.06] dark:bg-emerald-400/[0.06]",
    iconWrap: "border-emerald-600/30 dark:border-emerald-400/30 bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-300",
    icon: Lightbulb,
    title: "text-emerald-700 dark:text-emerald-200",
  },
  warning: {
    container: "border-amber-600/30 dark:border-amber-400/30 bg-amber-500/[0.07] dark:bg-amber-400/[0.07]",
    iconWrap: "border-amber-600/30 dark:border-amber-400/30 bg-amber-500/10 dark:bg-amber-400/10 text-amber-800 dark:text-amber-300",
    icon: TriangleAlert,
    title: "text-amber-800 dark:text-amber-200",
  },
  danger: {
    container: "border-rose-500/30 dark:border-rose-400/30 bg-rose-500/[0.07] dark:bg-rose-400/[0.07]",
    iconWrap: "border-rose-500/30 dark:border-rose-400/30 bg-rose-500/10 dark:bg-rose-400/10 text-rose-700 dark:text-rose-300",
    icon: CircleAlert,
    title: "text-rose-700 dark:text-rose-200",
  },
};

/**
 * MDX callout used in theory lessons. Keeps tone consistent with the YTT
 * navy surfaces and makes the warning/info distinction scannable.
 */
export function Callout({
  type = "info",
  title,
  children,
  className,
}: CalloutProps) {
  const styles = CALLOUT_STYLES[type];
  const Icon = styles.icon;

  return (
    <aside
      className={cn(
        "my-7 flex items-start gap-3.5 rounded-2xl border px-4 py-4 sm:px-5",
        styles.container,
        className,
      )}
    >
      <span
        className={cn(
          "mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl border",
          styles.iconWrap,
        )}
        aria-hidden="true"
      >
        <Icon className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        {title && (
          <p
            className={cn(
              "text-sm font-semibold tracking-tight",
              styles.title,
            )}
          >
            {title}
          </p>
        )}
        <div
          className={cn(
            "text-sm leading-relaxed text-ytt-body [&_p]:my-1 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0",
            title && "mt-1",
          )}
        >
          {children}
        </div>
      </div>
    </aside>
  );
}
