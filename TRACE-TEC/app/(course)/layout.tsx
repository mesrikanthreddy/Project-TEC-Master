import type { ReactNode } from "react";

/**
 * Shared shell for course routes (module overview, theory, lab and quiz).
 * The global SiteHeader and SiteFooter come from the root layout; this adds
 * only the subtle YTT grid and glow backdrop behind the learning workspace.
 */
export default function CourseLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-[70vh] overflow-hidden">
      <div
        className="bg-ytt-grid pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] max-w-[120vw] -translate-x-1/2 rounded-full bg-ytt-accent/[0.07] blur-3xl"
        aria-hidden="true"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
