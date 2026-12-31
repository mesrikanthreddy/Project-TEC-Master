"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Play, RotateCcw, SquareTerminal } from "lucide-react";
import { cn } from "@/lib/utils";

interface TerminalSimProps {
  /** The command shown prefilled in the prompt. */
  input: string;
  /** Expected output, revealed one line at a time after Run. */
  expected: string;
  /** Called once the full output has been revealed. */
  onComplete?: () => void;
  /** Prompt working directory label. */
  prompt?: string;
  className?: string;
}

const LINE_DELAY_MS = 260;

/**
 * Simulated evidence-workstation terminal. The command is prefilled and
 * read-only so learners focus on reading the output, not typing syntax.
 * Each expected-output line is revealed in sequence after Run.
 */
export function TerminalSim({
  input,
  expected,
  onComplete,
  prompt = "analyst@tracetec:~/cases/TEC 042$",
  className,
}: TerminalSimProps) {
  const outputLines = useMemo(
    () => expected.split("\n").filter((line) => line.length > 0),
    [expected],
  );

  const [visibleCount, setVisibleCount] = useState(0);
  const [hasRun, setHasRun] = useState(false);
  const [running, setRunning] = useState(false);

  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!running || visibleCount >= outputLines.length) return;

    const timer = window.setTimeout(() => {
      const nextCount = visibleCount + 1;
      setVisibleCount(nextCount);

      if (nextCount >= outputLines.length) {
        setRunning(false);
        if (!completedRef.current) {
          completedRef.current = true;
          onCompleteRef.current?.();
        }
      }
    }, LINE_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [running, visibleCount, outputLines.length]);

  function handleRun() {
    setVisibleCount(0);
    setHasRun(true);

    if (outputLines.length === 0) {
      setRunning(false);
      if (!completedRef.current) {
        completedRef.current = true;
        onCompleteRef.current?.();
      }
      return;
    }

    setRunning(true);
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-ytt-line bg-zinc-900 shadow-[0_24px_60px_-36px_rgba(0,0,0,0.95)]",
        className,
      )}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-black/25 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#FB7185]/80" />
            <span className="size-2.5 rounded-full bg-[#FBBF24]/80" />
            <span className="size-2.5 rounded-full bg-[#34D399]/80" />
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-zinc-400">
            <SquareTerminal className="size-3.5 text-emerald-400" aria-hidden="true" />
            evidence-workstation — bash
          </span>
        </div>
        <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] tracking-wide text-emerald-300 uppercase">
          simulated
        </span>
      </div>

      {/* Terminal body */}
      <div className="space-y-3 px-4 py-4 font-mono text-[12.5px] leading-relaxed sm:px-5 sm:text-[13px]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
          <label htmlFor="terminal-command" className="sr-only">
            Lab command
          </label>
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-emerald-400/20 bg-black/35 px-3 py-2 focus-within:border-emerald-400/45">
            <span className="shrink-0 text-emerald-400/90 select-none">
              {prompt}
            </span>
            <input
              id="terminal-command"
              type="text"
              value={input}
              readOnly
              spellCheck={false}
              autoComplete="off"
              aria-describedby="terminal-hint"
              className="min-w-0 flex-1 bg-transparent text-emerald-200 outline-none selection:bg-emerald-400/25"
            />
          </div>
          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className={cn(
              "inline-flex h-[38px] shrink-0 items-center gap-1.5 rounded-lg px-4 text-sm font-semibold transition-all",
              "bg-emerald-400 text-emerald-950 hover:bg-emerald-300",
              "focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 focus-visible:outline-none",
              "disabled:cursor-not-allowed disabled:opacity-70",
            )}
          >
            {running ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : hasRun ? (
              <RotateCcw className="size-3.5" aria-hidden="true" />
            ) : (
              <Play className="size-3.5 fill-current" aria-hidden="true" />
            )}
            {running ? "Running" : hasRun ? "Re-run" : "Run"}
          </button>
        </div>

        <div
          className="min-h-[92px] rounded-lg border border-white/[0.06] bg-black/30 px-3.5 py-3"
          aria-live="polite"
          aria-label="Terminal output"
        >
          {!hasRun ? (
            <p className="text-zinc-500">
              <span className="text-emerald-400/80">$</span>{" "}
              <span className="text-zinc-400">waiting for input…</span>
              <span className="ml-1 inline-block h-[1.05em] w-[7px] translate-y-[2px] animate-pulse bg-emerald-400/80 align-middle" />
            </p>
          ) : (
            <div className="space-y-1">
              <p className="break-all text-zinc-500 select-none">
                <span className="text-emerald-400/80">$</span>{" "}
                <span className="text-emerald-200">{input}</span>
              </p>
              {outputLines.slice(0, visibleCount).map((line, index) => {
                const isStatus = line.startsWith("[ok]");
                return (
                  <motion.p
                    key={`${index}-${line}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className={cn(
                      "break-all whitespace-pre-wrap",
                      isStatus
                        ? "font-semibold text-emerald-300"
                        : "text-emerald-200/95",
                    )}
                  >
                    {line}
                  </motion.p>
                );
              })}
              {running && (
                <p className="text-emerald-400/70">
                  <span className="inline-block h-[1.05em] w-[7px] translate-y-[2px] animate-pulse bg-emerald-400/80 align-middle" />
                </p>
              )}
              {!running && visibleCount >= outputLines.length && (
                <p className="pt-1 text-[11px] tracking-wide text-zinc-500">
                  process exited with code 0
                </p>
              )}
            </div>
          )}
        </div>

        <p id="terminal-hint" className="text-[11px] text-zinc-500">
          Click <span className="font-semibold text-emerald-300">Run</span> to
          execute the prefilled command in the simulated evidence workstation.
        </p>
      </div>
    </div>
  );
}
