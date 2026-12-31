"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { TraceTecLogo } from "@/components/brand/TraceTecLogo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/modules/mod-01-foundations", label: "Course", matches: "/modules" },
  { href: "/dashboard", label: "Dashboard", matches: "/dashboard" },
  { href: "/admin", label: "Course info", matches: "/admin" },
] as const;

const PROJECT_TEC_URL = "https://ytt.global/project-tec";

export function SiteHeader() {
  const pathname = usePathname();
  // Remember which route the mobile menu was opened on so navigating to a new
  // route closes it automatically without a setState-in-effect.
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;
  const setOpen = (next: boolean) => setOpenForPath(next ? pathname : null);

  const isActive = (matches: string) =>
    pathname === matches || pathname.startsWith(`${matches}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-ytt-line bg-ytt-page/85 backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-page"
            aria-label="Trace TEC home"
          >
            <TraceTecLogo size="lg" />
          </Link>
          <a
            href={PROJECT_TEC_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-ytt-line bg-ytt-pill px-2.5 py-1 text-[11px] font-medium text-ytt-body transition-colors hover:border-ytt-line-strong hover:text-ytt-text sm:inline-flex"
          >
            Project TEC
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        </div>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.matches);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-ytt-pill text-ytt-accent"
                    : "text-ytt-body hover:bg-ytt-high/60 hover:text-ytt-text",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/modules/mod-01-foundations/lab/lab-01-first-acquisition"
            className="hidden items-center gap-1.5 rounded-lg bg-ytt-accent px-4 py-2 text-sm font-semibold text-ytt-accent-ink shadow-[0_10px_30px_-12px_rgba(50,173,224,0.9)] transition-colors hover:bg-ytt-accent-hover sm:inline-flex"
          >
            Start lab
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="grid size-9 place-items-center rounded-lg border border-ytt-line bg-ytt-low text-ytt-text transition-colors hover:border-ytt-line-strong md:hidden"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-ytt-line bg-ytt-page/95 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <div className="section-shell !px-0 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.matches);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    active
                      ? "bg-ytt-pill text-ytt-accent"
                      : "text-ytt-body hover:bg-ytt-high/60 hover:text-ytt-text",
                  )}
                >
                  {item.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              );
            })}
            <Link
              href="/modules/mod-01-foundations/lab/lab-01-first-acquisition"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-ytt-accent px-4 py-3 text-sm font-semibold text-ytt-accent-ink"
            >
              Start lab
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={PROJECT_TEC_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-medium text-ytt-muted hover:text-ytt-body"
            >
              Part of Project TEC at YTT Global
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
