"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  ListChecks,
  Microscope,
  type LucideIcon,
} from "lucide-react";
import { ACCENT_STYLES } from "@/lib/course/theme";
import { QUIZ_PASS_SCORE } from "@/lib/course/trackable";
import { useProgressStore } from "@/lib/store/progress-store";
import type { CourseModule } from "@/lib/types";
import { cn, percent } from "@/lib/utils";

interface ModuleOutlineProps {
  module: CourseModule;
}

interface OutlineItem {
  key: string;
  href: string;
  kindLabel: string;
  Icon: LucideIcon;
  title: string;
  description?: string;
  meta: string;
  status: "done" | "attempted" | "todo";
  statusLabel: string;
}

/**
 * Rich table of contents for a module page. Sidebar navigation shows the
 * compact list; this card adds descriptions and per-item completion state.
 */
export function ModuleOutline({ module }: ModuleOutlineProps) {
  const lessonsDone = useProgressStore((state) => state.lessons);
  const labsDone = useProgressStore((state) => state.labs);
  const quizzes = useProgressStore((state) => state.quizzes);
  const accent = ACCENT_STYLES[module.accent];

  const items: OutlineItem[] = [];

  for (const lesson of module.lessons) {
    const done = Boolean(lessonsDone[lesson.id]);
    items.push({
      key: `lesson-${lesson.id}`,
      href: `/modules/${module.id}/theory/${lesson.id}`,
      kindLabel: "Theory",
      Icon: BookOpen,
      title: lesson.title,
      description: lesson.summary,
      meta: `${lesson.estimatedMinutes ?? 10} min read`,
      status: done ? "done" : "todo",
      statusLabel: done ? "Completed" : "Not started",
    });
  }

  for (const lab of module.labs) {
    const done = Boolean(labsDone[lab.id]);
    items.push({
      key: `lab-${lab.id}`,
      href: `/modules/${module.id}/lab/${lab.id}`,
      kindLabel: "Guided lab",
      Icon: Microscope,
      title: lab.title,
      description: lab.summary,
      meta: `${lab.stepCount ?? 5} steps · ${lab.estimatedMinutes ?? 20} min${lab.difficulty ? ` · ${lab.difficulty}` : ""}`,
      status: done ? "done" : "todo",
      statusLabel: done ? "Completed" : "Not started",
    });
  }

  const quizScore = quizzes[module.quiz.id];
  const quizDone = (quizScore ?? 0) >= QUIZ_PASS_SCORE;
  items.push({
    key: `quiz-${module.quiz.id}`,
    href: `/modules/${module.id}/quiz/${module.quiz.id}`,
    kindLabel: "Readiness check",
    Icon: ListChecks,
    title: module.quiz.title,
    description: module.quiz.description,
    meta: `${module.quiz.questions.length} questions · ${module.quiz.passingScore}% to pass`,
    status: quizDone ? "done" : typeof quizScore === "number" ? "attempted" : "todo",
    statusLabel: quizDone
      ? `Passed · ${quizScore}%`
      : typeof quizScore === "number"
        ? `Best ${quizScore}%`
        : "Not started",
  });

  const completed = items.filter((item) => item.status === "done").length;
  const hasCore = module.lessons.length > 0 || module.labs.length > 0;

  return (
    <section className="rounded-2xl border border-ytt-line bg-ytt-mid/70 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
            Inside this module
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-ytt-text">
            Module outline
          </h2>
        </div>
        <span className="shrink-0 rounded-full border border-ytt-line bg-ytt-pill px-2.5 py-1 font-mono text-[10.5px] text-ytt-sky">
          {completed}/{items.length} complete
        </span>
      </div>

      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ytt-pill">
        <div
          className={cn("h-full rounded-full transition-all duration-500", accent.solid)}
          style={{ width: `${percent(completed, items.length)}%` }}
        />
      </div>

      {!hasCore && (
        <p className="mt-4 rounded-xl border border-dashed border-ytt-line bg-ytt-low/60 px-3.5 py-3 text-xs leading-relaxed text-ytt-body">
          The theory lesson and guided lab for this module are in production.
          The readiness check below is open now so you can benchmark your
          current understanding.
        </p>
      )}

      <ol className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item.key}>
            <Link
              href={item.href}
              className="group flex items-start gap-3.5 rounded-2xl border border-ytt-line bg-ytt-low/55 p-3.5 transition-colors hover:border-ytt-line-strong hover:bg-ytt-low focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
            >
              <span
                className={cn(
                  "mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl border",
                  item.status === "done"
                    ? "border-emerald-600/30 dark:border-emerald-400/30 bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-300"
                    : cn(accent.bg, accent.border, accent.text),
                )}
                aria-hidden="true"
              >
                <item.Icon className="size-4" />
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold tracking-[0.14em] text-ytt-muted uppercase">
                  {item.kindLabel}
                  <span className="mx-1.5 text-ytt-line-strong">·</span>
                  <span className="normal-case tracking-normal">{item.meta}</span>
                </p>
                <p className="mt-1 text-sm leading-snug font-semibold text-ytt-text">
                  {item.title}
                </p>
                {item.description && (
                  <p className="mt-1 text-xs leading-relaxed text-ytt-body">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 flex-col items-end gap-2 pl-1">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium whitespace-nowrap",
                    item.status === "done"
                      ? "border-emerald-600/30 dark:border-emerald-400/30 bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-200"
                      : item.status === "attempted"
                        ? "border-amber-600/30 dark:border-amber-400/30 bg-amber-500/10 dark:bg-amber-400/10 text-amber-800 dark:text-amber-200"
                        : "border-ytt-line bg-ytt-pill text-ytt-muted",
                  )}
                >
                  {item.status === "done" && (
                    <CheckCircle2 className="size-3" aria-hidden="true" />
                  )}
                  {item.status === "attempted" && (
                    <Circle className="size-3" aria-hidden="true" />
                  )}
                  {item.statusLabel}
                </span>
                <ArrowRight
                  className="size-4 text-ytt-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ytt-accent"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
