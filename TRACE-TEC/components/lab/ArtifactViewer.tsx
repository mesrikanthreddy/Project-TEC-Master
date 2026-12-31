"use client";

import Image from "next/image";
import { Download, ExternalLink, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArtifactViewerProps {
  /** Image URL (screenshot, diagram or exhibit rendered by the browser). */
  src: string;
  title: string;
  /** Optional short explanation shown below the image. */
  caption?: string;
  /** Small uppercase label above the title. */
  eyebrow?: string;
  /** Optional file to download alongside the exhibit. */
  downloadHref?: string;
  downloadLabel?: string;
  className?: string;
}

/**
 * Forensic artifact exhibit card. Displays a screenshot or exhibit inline with
 * an "open full size" link and an optional evidence download (for example the
 * raw bit-stream image that the lab asks the learner to hash).
 */
export function ArtifactViewer({
  src,
  title,
  caption,
  eyebrow = "Evidence exhibit",
  downloadHref,
  downloadLabel = "Download evidence file",
  className,
}: ArtifactViewerProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-ytt-line bg-ytt-mid shadow-[0_24px_60px_-40px_rgba(12,42,71,0.35)] dark:shadow-[0_24px_60px_-40px_rgba(0,0,0,0.95)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ytt-line bg-ytt-low/80 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-ytt-line bg-ytt-pill text-ytt-accent">
            <ImageIcon className="size-3.5" aria-hidden="true" />
          </span>
          <figcaption className="min-w-0">
            <span className="block text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
              {eyebrow}
            </span>
            <span className="block truncate text-sm font-medium text-ytt-text">
              {title}
            </span>
          </figcaption>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {downloadHref && (
            <a
              href={downloadHref}
              download
              className="inline-flex items-center gap-1.5 rounded-lg border border-ytt-line bg-ytt-mid px-2.5 py-1.5 text-xs font-medium text-ytt-sky transition-colors hover:border-ytt-line-strong hover:text-ytt-text"
            >
              <Download className="size-3.5" aria-hidden="true" />
              {downloadLabel}
            </a>
          )}
          <a
            href={src}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-ytt-line bg-ytt-mid px-2.5 py-1.5 text-xs font-medium text-ytt-sky transition-colors hover:border-ytt-line-strong hover:text-ytt-text"
          >
            <ExternalLink className="size-3.5" aria-hidden="true" />
            Full size
          </a>
        </div>
      </div>

      <div className="relative bg-[#050d1a] p-2 sm:p-3">
        <div className="overflow-hidden rounded-xl border border-white/[0.06]">
          <Image
            src={src}
            alt={title}
            width={1200}
            height={720}
            unoptimized
            className="h-auto w-full"
          />
        </div>
      </div>

      {caption && (
        <div className="border-t border-ytt-line bg-ytt-low/60 px-4 py-3 text-xs leading-relaxed text-ytt-body">
          {caption}
        </div>
      )}
    </figure>
  );
}
