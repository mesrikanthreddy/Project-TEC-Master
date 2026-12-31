"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CircleAlert, Lock, MemoryStick } from "lucide-react";
import { cn } from "@/lib/utils";

interface MemoryRegion {
  id: string;
  /** Compact label shown inside the bar. */
  short: string;
  name: string;
  start: number;
  end: number;
  color: string;
  protection: string;
  type: string;
  backing: string;
  description: string;
  suspicious?: boolean;
  concern?: string;
}

/**
 * A 64 MB slice of a user-space address space (0x00000000 – 0x04000000).
 * Segment widths in the bar are proportional to the real byte span of each
 * region, so the picture matches the offsets underneath it.
 */
const REGIONS: MemoryRegion[] = [
  {
    id: "reserved",
    short: "Null",
    name: "Null page & reserved",
    start: 0x00000000,
    end: 0x00100000,
    color: "#64748B",
    protection: "No access",
    type: "Reserved",
    backing: "—",
    description:
      "The lowest megabyte of the address space is intentionally left unmapped. A null-pointer dereference should crash cleanly here instead of silently reading or writing valid memory.",
  },
  {
    id: "explorer-image",
    short: "explorer.exe",
    name: "Image: explorer.exe",
    start: 0x00100000,
    end: 0x00a00000,
    color: "#73A8FF",
    protection: "R-X",
    type: "Mapped image",
    backing: "C:\\Windows\\explorer.exe",
    description:
      "Executable and read-only data sections of the Windows shell, mapped from disk. Read and execute is expected for a code image; writes are blocked by the protection.",
  },
  {
    id: "heap",
    short: "Heap",
    name: "Heap: session allocations",
    start: 0x00a00000,
    end: 0x01200000,
    color: "#32ADE0",
    protection: "RW-",
    type: "Private heap",
    backing: "—",
    description:
      "Private read/write heap memory holding objects, buffers and recently typed text. Non-executable, which is the normal default for data on modern Windows.",
  },
  {
    id: "kernel32-image",
    short: "kernel32.dll",
    name: "Image: kernel32.dll",
    start: 0x01200000,
    end: 0x01c00000,
    color: "#89C3F5",
    protection: "R-X",
    type: "Mapped image",
    backing: "C:\\Windows\\System32\\kernel32.dll",
    description:
      "Core Windows API image, read-only and executable. Its presence is expected in essentially every user process and gives the process access to file, memory and process APIs.",
  },
  {
    id: "injected-rwx",
    short: "RWX",
    name: "Private RWX — suspicious",
    start: 0x01c00000,
    end: 0x02400000,
    color: "#F87171",
    protection: "RWX",
    type: "Private memory (no file backing)",
    backing: "None",
    suspicious: true,
    description:
      "A private, writable and executable region with no file on disk behind it. Legitimate applications rarely need pages that are writable and executable at the same time — this is where injected code lives.",
    concern:
      "Classic shellcode staging. The region was allocated by explorer.exe (PID 4820) at 02:11 UTC, seconds before that same process opened an external connection. Dump these pages with windows.malfind and disassemble them.",
  },
  {
    id: "stacks",
    short: "Stacks",
    name: "Thread stacks",
    start: 0x02400000,
    end: 0x03000000,
    color: "#34D399",
    protection: "RW-",
    type: "Private stack",
    backing: "—",
    description:
      "Per-thread call stacks. They hold return addresses, local variables and arguments for active threads; recently returned frames may still be readable until overwritten.",
  },
  {
    id: "free",
    short: "Free",
    name: "Free / unallocated",
    start: 0x03000000,
    end: 0x04000000,
    color: "#475569",
    protection: "—",
    type: "Free",
    backing: "—",
    description:
      "Address space that is not currently committed. Freed allocations may leave residual data here until the pages are reused or the process exits.",
  },
];

const TOTAL_BYTES = REGIONS.reduce(
  (sum, region) => sum + (region.end - region.start),
  0,
);
const LOW_ADDRESS = REGIONS[0].start;
const HIGH_ADDRESS = REGIONS[REGIONS.length - 1].end;
const DEFAULT_SELECTED = "injected-rwx";

function hex(value: number): string {
  return `0x${value.toString(16).toUpperCase().padStart(8, "0")}`;
}

function formatSpan(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  return `${Number.isInteger(mb) ? mb : mb.toFixed(1)} MB`;
}

const AXIS_TICKS = [0x00000000, 0x01000000, 0x02000000, 0x03000000, 0x04000000];

export interface MemoryMapProps {
  className?: string;
  /** Fired when the learner selects a memory region. */
  onInteract?: () => void;
}

/**
 * Visual user-space memory layout with proportional region segments and
 * offset ticks. Selecting a region reveals its protection, backing store and
 * why an examiner should care about it.
 */
export function MemoryMap({ className, onInteract }: MemoryMapProps) {
  const [selectedId, setSelectedId] = useState(DEFAULT_SELECTED);
  const selected =
    REGIONS.find((region) => region.id === selectedId) ??
    REGIONS.find((region) => region.id === DEFAULT_SELECTED)!;
  const selectedSpan = selected.end - selected.start;

  return (
    <section
      className={cn(
        "overflow-hidden rounded-2xl border border-ytt-line bg-ytt-low/70",
        className,
      )}
      aria-label="Interactive memory map"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ytt-line px-4 py-3.5 sm:px-5">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
            Interactive memory map
          </p>
          <h3 className="mt-1 text-base font-bold text-ytt-text">
            explorer.exe — PID 4820
          </h3>
          <p className="mt-0.5 text-xs leading-relaxed text-ytt-body">
            User-space regions from {hex(LOW_ADDRESS)} to {hex(HIGH_ADDRESS)}{" "}
            ({formatSpan(TOTAL_BYTES)}). Select a region to inspect it.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-ytt-line bg-ytt-pill px-2.5 py-1 font-mono text-[10px] text-ytt-sky">
          <MemoryStick className="size-3.5 text-ytt-accent" aria-hidden="true" />
          memory.raw · 02:14 UTC
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-wide text-ytt-muted">
          <span>Low addresses</span>
          <span>High addresses</span>
        </div>

        <div
          className="mt-2 flex h-16 w-full overflow-hidden rounded-xl border border-ytt-line bg-ytt-page"
          role="group"
          aria-label="Memory regions by address"
        >
          {REGIONS.map((region) => {
            const active = region.id === selected.id;
            const span = region.end - region.start;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => {
                  setSelectedId(region.id);
                  onInteract?.();
                }}
                aria-pressed={active}
                aria-label={`${region.name}: ${hex(region.start)} to ${hex(region.end)}, ${formatSpan(span)}`}
                title={`${region.name} (${hex(region.start)} – ${hex(region.end)})`}
                style={{
                  flexGrow: span,
                  flexBasis: 0,
                  backgroundColor: active
                    ? `${region.color}5C`
                    : `${region.color}26`,
                  boxShadow: active
                    ? `inset 0 0 0 2px ${region.color}, inset 0 -18px 26px -16px ${region.color}`
                    : undefined,
                }}
                className={cn(
                  "group relative flex min-w-[10px] items-center justify-center border-r border-ytt-page px-1 transition-[background-color,box-shadow] duration-200 outline-none last:border-r-0 hover:brightness-125 focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-inset",
                  active && "z-10",
                )}
              >
                <span
                  className="hidden truncate text-[10px] font-semibold tracking-wide sm:inline"
                  style={{ color: region.color }}
                >
                  {region.short}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-2 flex justify-between font-mono text-[9.5px] text-ytt-muted sm:text-[10px]">
          {AXIS_TICKS.map((tick) => (
            <span key={tick}>{hex(tick)}</span>
          ))}
        </div>

        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="mt-4 rounded-xl border bg-ytt-mid/70 p-4 sm:p-5"
          style={{ borderColor: `${selected.color}44` }}
          aria-live="polite"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              <span
                className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl border"
                style={{
                  borderColor: `${selected.color}55`,
                  backgroundColor: `${selected.color}1F`,
                  color: selected.color,
                }}
                aria-hidden="true"
              >
                <MemoryStick className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold tracking-[0.16em] text-ytt-muted uppercase">
                  Selected region
                </p>
                <h4 className="mt-1 text-base leading-snug font-bold text-ytt-text">
                  {selected.name}
                </h4>
                <p className="mt-0.5 text-xs text-ytt-muted">{selected.type}</p>
              </div>
            </div>

            {selected.suspicious ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/35 dark:border-rose-400/35 bg-rose-500/10 dark:bg-rose-400/10 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-rose-700 dark:text-rose-200 uppercase">
                <CircleAlert className="size-3.5" aria-hidden="true" />
                Suspicious RWX
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ytt-line bg-ytt-pill px-2.5 py-1 text-[10px] font-semibold tracking-wide text-ytt-sky uppercase">
                <Lock className="size-3" aria-hidden="true" />
                Expected region
              </span>
            )}
          </div>

          <dl className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-ytt-line bg-ytt-page/60 px-3 py-2">
              <dt className="text-[9.5px] font-semibold tracking-[0.14em] text-ytt-muted uppercase">
                Address range
              </dt>
              <dd className="mt-1 font-mono text-[11px] text-ytt-text">
                {hex(selected.start)} – {hex(selected.end)}
              </dd>
            </div>
            <div className="rounded-lg border border-ytt-line bg-ytt-page/60 px-3 py-2">
              <dt className="text-[9.5px] font-semibold tracking-[0.14em] text-ytt-muted uppercase">
                Region size
              </dt>
              <dd className="mt-1 font-mono text-[11px] text-ytt-text">
                {formatSpan(selectedSpan)}
              </dd>
            </div>
            <div className="rounded-lg border border-ytt-line bg-ytt-page/60 px-3 py-2">
              <dt className="text-[9.5px] font-semibold tracking-[0.14em] text-ytt-muted uppercase">
                Protection
              </dt>
              <dd
                className="mt-1 font-mono text-[11px] font-semibold"
                style={{ color: selected.color }}
              >
                {selected.protection}
              </dd>
            </div>
            <div className="rounded-lg border border-ytt-line bg-ytt-page/60 px-3 py-2">
              <dt className="text-[9.5px] font-semibold tracking-[0.14em] text-ytt-muted uppercase">
                File backing
              </dt>
              <dd
                className="mt-1 font-mono text-[10.5px] leading-relaxed break-all text-ytt-text"
                title={selected.backing}
              >
                {selected.backing}
              </dd>
            </div>
          </dl>

          <p className="mt-4 text-[13px] leading-relaxed text-ytt-body">
            {selected.description}
          </p>

          {selected.suspicious && selected.concern && (
            <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-rose-500/30 dark:border-rose-400/30 bg-rose-500/10 dark:bg-rose-400/10 p-3.5 text-[13px] leading-relaxed text-rose-700 dark:text-rose-100">
              <CircleAlert
                className="mt-0.5 size-4 shrink-0 text-rose-700 dark:text-rose-300"
                aria-hidden="true"
              />
              <p>
                <span className="font-semibold text-rose-700 dark:text-rose-200">
                  Why it matters:{" "}
                </span>
                {selected.concern}
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
