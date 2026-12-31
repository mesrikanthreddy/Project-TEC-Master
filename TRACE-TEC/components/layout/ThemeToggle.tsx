"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeProvider";
import { cn } from "@/lib/utils";

/**
 * Light/dark switch shown in the site header (desktop and mobile). Mirrors
 * YTT-Global's ThemeToggle — Sun in dark mode (click for light), Moon in light
 * mode (click for dark).
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-lg border border-ytt-line bg-ytt-low text-ytt-body transition-colors hover:border-ytt-line-strong hover:bg-ytt-pill hover:text-ytt-text focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-page focus-visible:outline-none",
        className,
      )}
    >
      {isDark ? (
        <Sun className="size-4.5" aria-hidden="true" />
      ) : (
        <Moon className="size-4.5" aria-hidden="true" />
      )}
    </button>
  );
}
