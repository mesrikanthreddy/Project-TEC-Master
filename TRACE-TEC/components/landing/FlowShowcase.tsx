"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const InvestigationFlow = dynamic(
  () =>
    import("@/components/diagrams/InvestigationFlow").then(
      (module) => module.InvestigationFlow,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[430px] items-center justify-center gap-2 rounded-2xl border border-ytt-line bg-ytt-low/70 text-sm text-ytt-muted">
        <Loader2 className="size-4 animate-spin text-ytt-accent" aria-hidden="true" />
        Loading the investigative workflow…
      </div>
    ),
  },
);

/** Landing-page wrapper that keeps React Flow out of the server bundle. */
export function FlowShowcase() {
  return <InvestigationFlow defaultModule="disk" />;
}
