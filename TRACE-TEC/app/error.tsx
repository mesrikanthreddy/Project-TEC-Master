"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CircleAlert, RotateCcw } from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Route-level error boundary. Shows a friendly message plus the digest
 * reference only — raw stack traces are never exposed in the browser.
 */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Surface the error to monitoring without leaking it into the UI.
    console.error("Trace TEC route error", error.digest ?? error.message);
  }, [error]);

  return (
    <div className="section-shell flex min-h-[62vh] items-center justify-center py-16">
      <div className="w-full max-w-xl rounded-[28px] border border-rose-500/25 dark:border-rose-400/25 bg-ytt-mid/85 p-8 text-center sm:p-10">
        <span
          className="mx-auto grid size-14 place-items-center rounded-2xl border border-rose-500/30 dark:border-rose-400/30 bg-rose-500/10 dark:bg-rose-400/10 text-rose-700 dark:text-rose-300"
          aria-hidden="true"
        >
          <CircleAlert className="size-6" />
        </span>
        <p className="mt-6 font-mono text-xs font-semibold tracking-[0.2em] text-rose-700 dark:text-rose-300 uppercase">
          Something went wrong
        </p>
        <h1 className="mt-3 text-2xl leading-tight font-bold tracking-tight text-ytt-text sm:text-3xl">
          We couldn&apos;t open this part of the course.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ytt-body">
          An unexpected error interrupted the page. Your saved progress is
          safe. Try again, or return to the curriculum if the problem keeps
          happening.
        </p>
        {error.digest && (
          <p className="mt-4 inline-flex rounded-full border border-ytt-line bg-ytt-page/70 px-3 py-1 font-mono text-[11px] text-ytt-muted">
            Reference: {error.digest}
          </p>
        )}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-ytt-accent px-5 text-sm font-semibold text-ytt-accent-ink transition-colors hover:bg-ytt-accent-hover focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-mid focus-visible:outline-none"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-ytt-line bg-ytt-low px-5 text-sm font-medium text-ytt-body transition-colors hover:border-ytt-line-strong hover:text-ytt-text focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
          >
            Back to curriculum
          </Link>
        </div>
      </div>
    </div>
  );
}
