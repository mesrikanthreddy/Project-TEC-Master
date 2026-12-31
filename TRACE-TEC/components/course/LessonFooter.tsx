"use client";

import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useProgressStore } from "@/lib/store/progress-store";
import { cn } from "@/lib/utils";

interface LessonFooterProps {
  lessonId: string;
  nextHref: string;
  nextKind: string;
  nextTitle: string;
}

/**
 * End-of-lesson actions: mark completion in this browser and continue through
 * the module.
 */
export function LessonFooter({
  lessonId,
  nextHref,
  nextKind,
  nextTitle,
}: LessonFooterProps) {
  const lessonDone = useProgressStore((state) => Boolean(state.lessons[lessonId]));
  const completeLesson = useProgressStore((state) => state.completeLesson);

  function handleComplete() {
    if (lessonDone) return;
    completeLesson(lessonId);
    toast.success("Lesson marked complete", {
      description: "Saved in this browser only; it will not sync to other devices.",
    });
  }

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-ytt-line bg-ytt-mid/70 p-5">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
            Lesson progress
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ytt-body">
            {lessonDone
              ? "Nice work — this lesson is marked complete in this browser."
              : "Finished reading? Mark this lesson complete so your dashboard and module progress stay accurate."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleComplete}
          disabled={lessonDone}
          className={cn(
            "inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-mid focus-visible:outline-none",
            lessonDone
              ? "cursor-default border border-emerald-600/30 dark:border-emerald-400/30 bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-200"
              : "bg-ytt-accent text-ytt-accent-ink shadow-[0_14px_34px_-16px_rgba(50,173,224,0.9)] hover:bg-ytt-accent-hover disabled:opacity-70",
          )}
        >
          {lessonDone ? (
            <>
              <CheckCircle2 className="size-4" aria-hidden="true" />
              Lesson completed
            </>
          ) : (
            <>
              <CheckCircle2 className="size-4" aria-hidden="true" />
              Mark lesson complete
            </>
          )}
        </button>
      </div>

      <Link
        href={nextHref}
        className="group flex flex-col justify-between gap-4 rounded-2xl border border-ytt-line bg-ytt-low/70 p-5 transition-colors hover:border-ytt-line-strong hover:bg-ytt-mid/80 focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
      >
        <div>
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-ytt-accent uppercase">
            <Sparkles className="size-3" aria-hidden="true" />
            Next up · {nextKind}
          </p>
          <p className="mt-2 text-base leading-snug font-semibold text-ytt-text">
            {nextTitle}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ytt-accent transition-colors group-hover:text-ytt-sky">
          Continue
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </Link>
    </div>
  );
}
