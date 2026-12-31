import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Lightweight renderer for the small subset of markdown used in lab step
 * content: paragraphs, "- " bullets, "1. " lists, inline `code` and **bold**.
 * Lesson pages use full MDX; lab steps intentionally stay dependency-free.
 */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("`")) {
      nodes.push(
        <code
          key={`${keyPrefix}-${index}`}
          className="rounded-md border border-ytt-line bg-ytt-pill px-1.5 py-0.5 font-mono text-[0.86em] text-ytt-sky"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else {
      nodes.push(
        <strong
          key={`${keyPrefix}-${index}`}
          className="font-semibold text-ytt-text"
        >
          {token.slice(2, -2)}
        </strong>,
      );
    }
    lastIndex = pattern.lastIndex;
    index += 1;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export function StepText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const blocks = text
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div
      className={cn(
        "space-y-4 text-[0.975rem] leading-relaxed text-ytt-body",
        className,
      )}
    >
      {blocks.map((block, blockIndex) => {
        const lines = block
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean);

        if (lines.every((line) => /^[-*]\s+/.test(line))) {
          return (
            <ul key={blockIndex} className="space-y-2.5">
              {lines.map((line, lineIndex) => (
                <li key={lineIndex} className="relative pl-5">
                  <span
                    className="absolute top-[0.68em] left-0 size-1.5 rounded-sm bg-ytt-accent shadow-[0_0_0_3px_rgba(50,173,224,0.12)]"
                    aria-hidden="true"
                  />
                  {renderInline(
                    line.replace(/^[-*]\s+/, ""),
                    `${blockIndex}-${lineIndex}`,
                  )}
                </li>
              ))}
            </ul>
          );
        }

        if (lines.every((line) => /^\d+[.)]\s+/.test(line))) {
          return (
            <ol key={blockIndex} className="space-y-2.5 pl-5">
              {lines.map((line, lineIndex) => (
                <li
                  key={lineIndex}
                  className="list-decimal pl-1 marker:font-semibold marker:text-ytt-accent"
                >
                  {renderInline(
                    line.replace(/^\d+[.)]\s+/, ""),
                    `${blockIndex}-${lineIndex}`,
                  )}
                </li>
              ))}
            </ol>
          );
        }

        return (
          <p key={blockIndex}>
            {lines.map((line, lineIndex) => (
              <span key={lineIndex}>
                {lineIndex > 0 && " "}
                {renderInline(line, `${blockIndex}-${lineIndex}`)}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}
