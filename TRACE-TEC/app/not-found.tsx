import Link from "next/link";
import { ArrowLeft, Compass, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="section-shell flex min-h-[62vh] items-center justify-center py-16">
      <div className="hero-gradient-container relative w-full max-w-2xl overflow-hidden rounded-[28px] border border-ytt-line p-8 text-center sm:p-12">
        <div
          className="hero-dots-overlay pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="relative">
          <span
            className="mx-auto grid size-14 place-items-center rounded-2xl border border-ytt-line-strong bg-ytt-pill text-ytt-accent"
            aria-hidden="true"
          >
            <SearchX className="size-6" />
          </span>
          <p className="mt-6 font-mono text-xs font-semibold tracking-[0.2em] text-ytt-accent uppercase">
            404 · Evidence not found
          </p>
          <h1 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-ytt-text sm:text-4xl">
            This artifact isn&apos;t in the case file.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ytt-body">
            The page you requested may have moved, or the module, lesson, lab
            or readiness check does not exist. Head back to the curriculum and
            pick up where you left off.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-ytt-accent px-5 text-sm font-semibold text-ytt-accent-ink shadow-[0_14px_34px_-16px_rgba(50,173,224,0.9)] transition-colors hover:bg-ytt-accent-hover focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-mid focus-visible:outline-none"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to Trace TEC
            </Link>
            <Link
              href="/modules/mod-01-foundations"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-ytt-line-strong bg-ytt-page/50 px-5 text-sm font-semibold text-ytt-text transition-colors hover:border-ytt-accent/50 hover:bg-ytt-high/60 focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
            >
              <Compass className="size-4 text-ytt-accent" aria-hidden="true" />
              Open Module 01
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
