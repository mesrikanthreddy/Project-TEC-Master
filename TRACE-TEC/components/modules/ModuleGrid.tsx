"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Route,
  Sparkles,
} from "lucide-react";
import { getModuleIcon } from "@/lib/course/icons";
import { ACCENT_STYLES } from "@/lib/course/theme";
import { QUIZ_PASS_SCORE } from "@/lib/course/trackable";
import { useProgressStore } from "@/lib/store/progress-store";
import type { CourseModule } from "@/lib/types";
import { cn, percent } from "@/lib/utils";

interface ModuleGridProps {
  modules: CourseModule[];
}

/**
 * Landing-page curriculum grid with the available module featured as a
 * double-width card. Completion badges read from the browser-local progress
 * store once it hydrates.
 */
export function ModuleGrid({ modules }: ModuleGridProps) {
  const lessons = useProgressStore((state) => state.lessons);
  const labs = useProgressStore((state) => state.labs);
  const quizzes = useProgressStore((state) => state.quizzes);

  const ordered = [...modules].sort((a, b) => a.order - b.order);

  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {ordered.map((module) => {
        const Icon = getModuleIcon(module.icon);
        const accent = ACCENT_STYLES[module.accent];
        const featured = module.status === "available";

        const totalItems = module.lessons.length + module.labs.length + 1;
        const completedItems =
          module.lessons.filter((lesson) => lessons[lesson.id]).length +
          module.labs.filter((lab) => labs[lab.id]).length +
          ((quizzes[module.quiz.id] ?? 0) >= QUIZ_PASS_SCORE ? 1 : 0);
        const completion = percent(completedItems, totalItems);
        const moduleDone = completedItems === totalItems && totalItems > 0;

        return (
          <Link
            key={module.id}
            href={`/modules/${module.id}`}
            className={cn(
              "group relative flex flex-col overflow-hidden rounded-2xl border border-ytt-line bg-ytt-mid p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-ytt-line-strong hover:shadow-[0_28px_70px_-40px_rgba(50,173,224,0.4)] focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-page focus-visible:outline-none sm:p-6",
              featured && "md:col-span-2",
            )}
          >
            <div
              className={cn(
                "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-70",
                accent.gradient,
              )}
              aria-hidden="true"
            />

            <div className="relative flex flex-1 flex-col">
              <div className="flex items-start justify-between gap-3">
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-xl border",
                    accent.bg,
                    accent.border,
                    accent.text,
                  )}
                  aria-hidden="true"
                >
                  <Icon className="size-5" />
                </span>

                <div className="flex flex-wrap items-center justify-end gap-1.5">
                  {moduleDone && (
                    <span className="rounded-full border border-emerald-600/30 dark:border-emerald-400/30 bg-emerald-500/10 dark:bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-emerald-700 dark:text-emerald-200 uppercase">
                      Complete
                    </span>
                  )}
                  {completedItems > 0 && !moduleDone && (
                    <span className="rounded-full border border-ytt-line bg-ytt-pill px-2.5 py-1 text-[10px] font-semibold tracking-wide text-ytt-sky uppercase">
                      {completion}% done
                    </span>
                  )}
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase",
                      featured
                        ? "border-emerald-600/30 dark:border-emerald-400/30 bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-200"
                        : "border-ytt-line bg-ytt-low/70 text-ytt-muted",
                    )}
                  >
                    {featured ? "Lab live" : "Preview open"}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2">
                <span
                  className={cn(
                    "font-mono text-[11px] font-semibold tracking-[0.18em]",
                    accent.text,
                  )}
                >
                  MODULE {module.number}
                </span>
                <span className="h-px flex-1 bg-ytt-line" aria-hidden="true" />
                <span className="text-[11px] font-medium text-ytt-muted">
                  {module.level}
                </span>
              </div>

              <h3
                className={cn(
                  "mt-2.5 font-bold tracking-tight text-ytt-text",
                  featured
                    ? "text-2xl leading-tight sm:text-[1.75rem]"
                    : "text-lg leading-snug",
                )}
              >
                {module.title}
              </h3>

              <p
                className={cn(
                  "mt-2.5 text-sm leading-relaxed text-ytt-body",
                  featured ? "max-w-2xl" : "line-clamp-3",
                )}
              >
                {featured ? module.description : module.summary}
              </p>

              {featured && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {module.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-lg border border-ytt-line bg-ytt-low/60 px-2.5 py-1 text-[11px] font-medium text-ytt-sky"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-ytt-muted">
                  <Clock3 className="size-3.5" aria-hidden="true" />
                  {module.duration}
                  <span className="text-ytt-line-strong" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {featured
                      ? `${module.lessons.length} lesson · ${module.labs.length} lab · quiz`
                      : `${module.quiz.questions.length}-question check`}
                  </span>
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 text-sm font-semibold transition-colors",
                    featured
                      ? "text-ytt-accent group-hover:text-ytt-sky"
                      : "text-ytt-body group-hover:text-ytt-accent",
                  )}
                >
                  {featured ? "Start module" : "Open module"}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </div>
          </Link>
        );
      })}

      <Link
        href="/modules/mod-01-foundations/theory/lesson-01-intro"
        className="group relative flex min-h-[200px] flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-ytt-line-strong bg-ytt-low/50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-ytt-accent/50 hover:bg-ytt-mid/80 focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-page focus-visible:outline-none sm:p-6"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ytt-line bg-ytt-pill px-2.5 py-1 text-[10px] font-semibold tracking-wide text-ytt-sky uppercase">
            <Sparkles className="size-3 text-ytt-accent" aria-hidden="true" />
            New here?
          </span>
          <h3 className="mt-4 text-lg leading-snug font-bold tracking-tight text-ytt-text">
            Not sure where to begin?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ytt-body">
            Start with the 12-minute forensic mindset lesson, then preserve
            your first piece of evidence in the guided lab.
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ytt-muted">
            <Route className="size-3.5" aria-hidden="true" />
            Foundations first
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ytt-accent transition-colors group-hover:text-ytt-sky">
            Start reading
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </div>
  );
}
