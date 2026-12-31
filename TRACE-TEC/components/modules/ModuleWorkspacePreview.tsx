"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";
import { FilesystemTree } from "@/components/diagrams/FilesystemTree";
import { MemoryMap } from "@/components/diagrams/MemoryMap";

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
        Loading workflow…
      </div>
    ),
  },
);

const PREVIEW_META: Record<string, { title: string; description: string }> = {
  "disk-forensics": {
    title: "Explore a real filesystem tree",
    description:
      "This is the kind of read-only view you will work in during Module 02. Folders expand, deleted files are flagged, and every artifact carries examiner notes.",
  },
  "memory-forensics": {
    title: "Read a process memory map",
    description:
      "Module 03 teaches you to interpret regions like these. Select each segment to compare protection flags, backing files and the RWX region that should not be there.",
  },
  "network-forensics": {
    title: "Switch the workflow to network evidence",
    description:
      "The same investigative discipline applies to packets. Step through the network flow — from capture at a span port to beacon hunting and reporting.",
  },
  malware: {
    title: "Follow a malware sample safely",
    description:
      "Module 05 walks this path from first hash to sandbox detonation. Click each stage to see the tools, actions and evidence produced at every step.",
  },
};

interface ModuleWorkspacePreviewProps {
  /** Module slug, e.g. "disk-forensics". */
  slug: string;
}

/**
 * Preview workspace shown on in-development module pages so each preview
 * route demonstrates the kind of interactive artifact that module covers.
 */
export function ModuleWorkspacePreview({ slug }: ModuleWorkspacePreviewProps) {
  const meta = PREVIEW_META[slug];
  if (!meta) return null;

  return (
    <section>
      <div className="mb-4">
        <p className="text-[10px] font-semibold tracking-[0.18em] text-ytt-accent uppercase">
          Interactive preview
        </p>
        <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ytt-text">
          {meta.title}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ytt-body">
          {meta.description}
        </p>
      </div>

      {slug === "disk-forensics" && <FilesystemTree />}
      {slug === "memory-forensics" && <MemoryMap />}
      {slug === "network-forensics" && (
        <InvestigationFlow defaultModule="network" />
      )}
      {slug === "malware" && <InvestigationFlow defaultModule="malware" />}
    </section>
  );
}
