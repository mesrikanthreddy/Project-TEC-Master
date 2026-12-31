"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Circle,
  ListChecks,
  Microscope,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { ACCENT_STYLES } from "@/lib/course/theme";
import { QUIZ_PASS_SCORE } from "@/lib/course/trackable";
import { useProgressStore } from "@/lib/store/progress-store";
import type { CourseModule } from "@/lib/types";
import { cn, percent } from "@/lib/utils";

interface ModuleSidebarProps {
  module: CourseModule;
  /** id of the currently open lesson, lab or quiz. */
  activeId?: string;
  className?: string;
}

interface SidebarBodyProps extends ModuleSidebarProps {
  onNavigate?: () => void;
}

function NavRow({
  href,
  active,
  done,
  icon,
  title,
  meta,
  onNavigate,
  accentText,
  accentSolid,
}: {
  href: string;
  active: boolean;
  done: boolean;
  icon: ReactNode;
  title: string;
  meta: string;
  onNavigate?: () => void;
  accentText: string;
  accentSolid: string;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex items-start gap-3 rounded-xl border px-3 py-2.5 transition-colors",
        active
          ? "border-ytt-line-strong bg-ytt-high/70 text-ytt-text"
          : "border-transparent text-ytt-body hover:border-ytt-line hover:bg-ytt-mid/70 hover:text-ytt-text",
      )}
    >
      <span
        className={cn(
          "mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg border",
          active
            ? "border-ytt-line-strong bg-ytt-pill text-ytt-accent"
            : "border-ytt-line bg-ytt-low text-ytt-muted group-hover:text-ytt-sky",
        )}
        aria-hidden="true"
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm leading-snug font-medium">{title}</span>
        <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-ytt-muted">
          {done ? (
            <CheckCircle2
              className="size-3.5 text-emerald-700 dark:text-emerald-400"
              aria-hidden="true"
            />
          ) : (
            <Circle className="size-3 text-ytt-muted/70" aria-hidden="true" />
          )}
          <span className={done ? "text-emerald-700 dark:text-emerald-300/90" : undefined}>
            {meta}
          </span>
        </span>
      </span>
      {active && (
        <span
          className={cn("mt-2 size-1.5 rounded-full", accentSolid)}
          aria-hidden="true"
        />
      )}
      <span className="sr-only">{accentText}</span>
    </Link>
  );
}

function SidebarBody({
  module,
  activeId,
  onNavigate,
  className,
}: SidebarBodyProps) {
  const lessons = useProgressStore((state) => state.lessons);
  const labs = useProgressStore((state) => state.labs);
  const quizzes = useProgressStore((state) => state.quizzes);
  const accent = ACCENT_STYLES[module.accent];

  const quizDone = (quizzes[module.quiz.id] ?? 0) >= QUIZ_PASS_SCORE;
  const quizScore = quizzes[module.quiz.id];
  const lessonDone = module.lessons.filter((lesson) => lessons[lesson.id]).length;
  const labDone = module.labs.filter((lab) => labs[lab.id]).length;
  const doneCount = lessonDone + labDone + (quizDone ? 1 : 0);
  const totalCount = module.lessons.length + module.labs.length + 1;
  const modulePercent = percent(doneCount, totalCount);
  const hasCoreContent = module.lessons.length > 0 || module.labs.length > 0;

  return (
    <div
      className={cn(
        "rounded-2xl border border-ytt-line bg-ytt-mid/80 p-4 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.9)]",
        className,
      )}
    >
      <Link
        href="/#modules"
        onClick={onNavigate}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-ytt-muted transition-colors hover:text-ytt-accent"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        All modules
      </Link>

      <div className="mt-4 flex items-center gap-3">
        <span
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-xl border font-mono text-xs font-semibold",
            accent.bg,
            accent.border,
            accent.text,
          )}
          aria-hidden="true"
        >
          {module.number}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ytt-text">
            {module.shortTitle}
          </p>
          <p className="text-[11px] text-ytt-muted">
            {module.status === "available" ? "Hands-on module" : "Readiness check open"}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-[11px]">
          <span className="font-semibold tracking-[0.14em] text-ytt-muted uppercase">
            Module progress
          </span>
          <span className="font-mono tabular-nums text-ytt-body">
            {doneCount}/{totalCount}
          </span>
        </div>
        <Progress
          value={modulePercent}
          aria-label={`${module.shortTitle} progress: ${modulePercent}%`}
          className="h-1.5 bg-ytt-pill [&>[data-slot=progress-indicator]]:bg-ytt-accent"
        />
      </div>

      <div className="mt-5 space-y-4">
        {module.lessons.length > 0 && (
          <div>
            <p className="px-1 text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
              Theory
            </p>
            <div className="mt-2 space-y-1">
              {module.lessons.map((lesson) => {
                const done = Boolean(lessons[lesson.id]);
                return (
                  <NavRow
                    key={lesson.id}
                    href={`/modules/${module.id}/theory/${lesson.id}`}
                    active={activeId === lesson.id}
                    done={done}
                    icon={
                      <BookOpen className="size-3.5" aria-hidden="true" />
                    }
                    title={lesson.title}
                    meta={
                      done
                        ? "Completed"
                        : `${lesson.estimatedMinutes ?? 10} min read`
                    }
                    onNavigate={onNavigate}
                    accentText={accent.text}
                    accentSolid={accent.solid}
                  />
                );
              })}
            </div>
          </div>
        )}

        {module.labs.length > 0 && (
          <div>
            <p className="px-1 text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
              Hands-on lab
            </p>
            <div className="mt-2 space-y-1">
              {module.labs.map((lab) => {
                const done = Boolean(labs[lab.id]);
                return (
                  <NavRow
                    key={lab.id}
                    href={`/modules/${module.id}/lab/${lab.id}`}
                    active={activeId === lab.id}
                    done={done}
                    icon={
                      <Microscope className="size-3.5" aria-hidden="true" />
                    }
                    title={lab.title}
                    meta={
                      done
                        ? "Completed"
                        : `${lab.stepCount ?? 0} guided steps`
                    }
                    onNavigate={onNavigate}
                    accentText={accent.text}
                    accentSolid={accent.solid}
                  />
                );
              })}
            </div>
          </div>
        )}

        <div>
          <p className="px-1 text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
            Readiness check
          </p>
          <div className="mt-2 space-y-1">
            <NavRow
              href={`/modules/${module.id}/quiz/${module.quiz.id}`}
              active={activeId === module.quiz.id}
              done={quizDone}
              icon={<ListChecks className="size-3.5" aria-hidden="true" />}
              title={module.quiz.title}
              meta={
                typeof quizScore === "number"
                  ? `Best score ${quizScore}%${quizDone ? " · passed" : ""}`
                  : `${module.quiz.questions.length} questions · ${module.quiz.passingScore}% to pass`
              }
              onNavigate={onNavigate}
              accentText={accent.text}
              accentSolid={accent.solid}
            />
          </div>
        </div>
      </div>

      {!hasCoreContent && (
        <div className="mt-5 rounded-xl border border-dashed border-ytt-line bg-ytt-low/60 p-3.5">
          <p className="text-xs leading-relaxed text-ytt-body">
            Lessons and labs for this module are being finalized. The
            readiness check is open now to benchmark where you stand.
          </p>
        </div>
      )}
    </div>
  );
}

export function ModuleSidebar(props: ModuleSidebarProps) {
  const { className } = props;

  return (
    <div className={cn("lg:sticky lg:top-24", className)}>
      <aside className="hidden lg:block" aria-label="Module navigation">
        <SidebarBody {...props} />
      </aside>

      <details className="group rounded-2xl border border-ytt-line bg-ytt-mid/80 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-medium text-ytt-text [&::-webkit-details-marker]:hidden">
          <span className="inline-flex items-center gap-2">
            <ListChecks className="size-4 text-ytt-accent" aria-hidden="true" />
            Module outline
          </span>
          <span className="text-xs text-ytt-muted transition-transform group-open:rotate-180">
            ▾
          </span>
        </summary>
        <div className="border-t border-ytt-line p-3">
          <SidebarBody {...props} className="border-0 bg-transparent p-1 shadow-none" />
        </div>
      </details>
    </div>
  );
}
