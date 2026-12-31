"use client";

import { Progress } from "@/components/ui/progress";
import { countCompleted } from "@/lib/course/trackable";
import { useProgressStore } from "@/lib/store/progress-store";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  /** Optional label override. Pass an empty string to hide the label row. */
  label?: string;
  className?: string;
  /** Track the whole course (default). */
  showCount?: boolean;
}

export function ProgressBar({
  label = "Course progress",
  className,
  showCount = true,
}: ProgressBarProps) {
  const lessons = useProgressStore((state) => state.lessons);
  const labs = useProgressStore((state) => state.labs);
  const quizzes = useProgressStore((state) => state.quizzes);
  const counts = countCompleted({ lessons, labs, quizzes });

  return (
    <div className={cn("w-full", className)}>
      {(label || showCount) && (
        <div className="mb-2 flex items-center justify-between gap-3 text-xs">
          {label ? (
            <span className="font-medium text-ytt-body">{label}</span>
          ) : (
            <span />
          )}
          {showCount && (
            <span className="font-mono tabular-nums text-ytt-muted">
              {counts.completed} / {counts.total} complete
            </span>
          )}
        </div>
      )}
      <Progress
        value={counts.percent}
        aria-label={`${label || "Course progress"}: ${counts.percent}%`}
        className="h-2 bg-ytt-pill [&>[data-slot=progress-indicator]]:bg-gradient-to-r [&>[data-slot=progress-indicator]]:from-ytt-accent [&>[data-slot=progress-indicator]]:to-ytt-blue"
      />
    </div>
  );
}
