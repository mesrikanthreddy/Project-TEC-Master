"use client";

import { useMemo } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock3,
  FlaskConical,
  ListChecks,
  Loader2,
  MonitorSmartphone,
  Target,
  Trophy,
} from "lucide-react";
import {
  type CompletionDatum,
} from "@/components/dashboard/CompletionChart";
import { Progress } from "@/components/ui/progress";
import { useProgressStore } from "@/lib/store/progress-store";
import {
  QUIZ_PASS_SCORE,
  countCompleted,
} from "@/lib/course/trackable";
import { ACCENT_HEX } from "@/lib/course/theme";
import type { CourseModule, DashboardData } from "@/lib/types";
import {
  cn,
  formatDate,
  formatRelativeDate,
  percent,
  pluralize,
} from "@/lib/utils";

const CompletionChart = dynamic(
  () => import("@/components/dashboard/CompletionChart"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[260px] items-center justify-center gap-2 text-sm text-ytt-muted">
        <Loader2 className="size-4 animate-spin text-ytt-accent" aria-hidden="true" />
        Loading completion chart…
      </div>
    ),
  },
);

interface DashboardViewProps {
  data: DashboardData;
  modules: CourseModule[];
}

interface NextAction {
  key: string;
  moduleId: string;
  moduleLabel: string;
  kind: string;
  title: string;
  href: string;
  cta: string;
  Icon: typeof BookOpen;
}

function nextActionForModule(
  module: CourseModule,
  lessonsMap: Record<string, boolean>,
  labsMap: Record<string, boolean>,
  quizScores: Record<string, number>,
): NextAction | null {
  const label = `Module ${module.number} · ${module.shortTitle}`;

  const lesson = module.lessons.find((item) => !lessonsMap[item.id]);
  if (lesson) {
    return {
      key: `lesson-${lesson.id}`,
      moduleId: module.id,
      moduleLabel: label,
      kind: "Theory lesson",
      title: lesson.title,
      href: `/modules/${module.id}/theory/${lesson.id}`,
      cta: "Read lesson",
      Icon: BookOpen,
    };
  }

  const lab = module.labs.find((item) => !labsMap[item.id]);
  if (lab) {
    return {
      key: `lab-${lab.id}`,
      moduleId: module.id,
      moduleLabel: label,
      kind: "Guided lab",
      title: lab.title,
      href: `/modules/${module.id}/lab/${lab.id}`,
      cta: "Open lab",
      Icon: FlaskConical,
    };
  }

  const quizBest = quizScores[module.quiz.id] ?? 0;
  if (quizBest < QUIZ_PASS_SCORE) {
    return {
      key: `quiz-${module.quiz.id}`,
      moduleId: module.id,
      moduleLabel: label,
      kind: "Readiness check",
      title: module.quiz.title,
      href: `/modules/${module.id}/quiz/${module.quiz.id}`,
      cta: quizBest > 0 ? "Retake check" : "Start check",
      Icon: ListChecks,
    };
  }

  return null;
}

export function DashboardView({ data, modules }: DashboardViewProps) {
  const storeLessons = useProgressStore((state) => state.lessons);
  const storeLabs = useProgressStore((state) => state.labs);
  const quizzes = useProgressStore((state) => state.quizzes);
  const localSubmissions = useProgressStore((state) => state.submissions);

  const ordered = useMemo(
    () => [...modules].sort((a, b) => a.order - b.order),
    [modules],
  );

  const lessons = storeLessons;
  const labs = storeLabs;

  const user = data.user;
  const submissions = localSubmissions;

  const counts = countCompleted({ lessons, labs, quizzes });

  const chartData: CompletionDatum[] = useMemo(
    () =>
      ordered.map((module) => {
        const totalItems =
          module.lessons.length + module.labs.length + 1;
        const doneItems =
          module.lessons.filter((item) => lessons[item.id]).length +
          module.labs.filter((item) => labs[item.id]).length +
          ((quizzes[module.quiz.id] ?? 0) >= QUIZ_PASS_SCORE ? 1 : 0);
        return {
          label: `Module ${module.number} · ${module.shortTitle}`,
          shortLabel: module.shortTitle
            .replace(" Forensics", "")
            .replace(" & File System", "")
            .split(" ")[0],
          completion: percent(doneItems, totalItems),
          color: ACCENT_HEX[module.accent],
        };
      }),
    [ordered, lessons, labs, quizzes],
  );

  const nextActions = useMemo(
    () =>
      ordered
        .map((module) => nextActionForModule(module, lessons, labs, quizzes))
        .filter((item): item is NextAction => item !== null)
        .slice(0, 3),
    [ordered, lessons, labs, quizzes],
  );

  const moduleRows = useMemo(
    () =>
      ordered.map((module) => {
        const totalItems = module.lessons.length + module.labs.length + 1;
        const lessonDone = module.lessons.filter(
          (item) => lessons[item.id],
        ).length;
        const labDone = module.labs.filter((item) => labs[item.id]).length;
        const quizScore = quizzes[module.quiz.id];
        const quizPassed = (quizScore ?? 0) >= QUIZ_PASS_SCORE;
        const doneItems = lessonDone + labDone + (quizPassed ? 1 : 0);
        return {
          module,
          totalItems,
          doneItems,
          completion: percent(doneItems, totalItems),
          quizScore,
          quizPassed,
          firstHref:
            module.lessons[0]
              ? `/modules/${module.id}/theory/${module.lessons[0].id}`
              : `/modules/${module.id}`,
        };
      }),
    [ordered, lessons, labs, quizzes],
  );

  const labTitles = useMemo(() => {
    const map = new Map<string, string>();
    for (const courseModule of ordered) {
      for (const lab of courseModule.labs) map.set(lab.id, lab.title);
    }
    if (ordered[0]?.labs[0]) {
      map.set("lab-01-first-acquisition", ordered[0].labs[0].title);
    }
    return map;
  }, [ordered]);

  const averageQuizScore =
    Object.values(quizzes).length > 0
      ? Math.round(
          Object.values(quizzes).reduce((sum, value) => sum + value, 0) /
            Object.values(quizzes).length,
        )
      : null;

  const sourceBadge = {
    label: "This browser only",
    detail:
      "Progress and attempts are stored in this browser and do not sync across devices.",
    Icon: MonitorSmartphone,
    className:
      "border-amber-600/30 dark:border-amber-400/30 bg-amber-500/10 dark:bg-amber-400/10 text-amber-800 dark:text-amber-200",
  };
  const SourceIcon = sourceBadge.Icon;
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="hero-gradient-container relative overflow-hidden rounded-[26px] border border-ytt-line p-5 sm:p-8">
        <div
          className="hero-dots-overlay pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <span
              className="grid size-14 shrink-0 place-items-center rounded-2xl border border-ytt-line-strong bg-ytt-pill font-mono text-base font-bold text-ytt-accent"
              aria-hidden="true"
            >
              {initials}
            </span>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-ytt-accent uppercase">
                Learner dashboard
              </p>
              <h1 className="mt-1.5 text-3xl leading-tight font-bold tracking-tight text-ytt-text sm:text-4xl">
                Welcome back, {user.name.split(" ")[0]}.
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ytt-body">
                {counts.completed === 0
                  ? "Your investigation starts with Module 01. Read the briefing, then preserve your first piece of evidence in the guided lab."
                  : counts.completed === counts.total
                    ? "Every lesson, lab and readiness check is complete. Outstanding work — your case file is closed."
                    : `You have completed ${counts.completed} of ${counts.total} trackable items across the course. Keep the thread going.`}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-2.5 sm:flex-row sm:items-center lg:flex-col lg:items-end">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold",
                sourceBadge.className,
              )}
            >
              <SourceIcon className="size-3.5" aria-hidden="true" />
              {sourceBadge.label}
            </span>
            <span className="text-[11px] text-ytt-muted">
              Anonymous learner · This browser
            </span>
          </div>
        </div>

        <div className="relative mt-7 rounded-2xl border border-ytt-line bg-ytt-page/55 p-4 backdrop-blur">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-ytt-muted uppercase">
                Course completion
              </p>
              <p className="mt-1 text-sm text-ytt-body">
                {counts.completed} of {counts.total} items · {sourceBadge.detail}
              </p>
            </div>
            <p className="font-mono text-3xl leading-none font-bold text-ytt-accent">
              {counts.percent}%
            </p>
          </div>
          <Progress
            value={counts.percent}
            aria-label={`Course completion: ${counts.percent}%`}
            className="mt-3 h-2 bg-ytt-pill [&>[data-slot=progress-indicator]]:bg-ytt-accent"
          />
        </div>
      </section>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Lessons completed",
            value: `${counts.lessons}/${counts.total > 0 ? 1 : 0}`,
            foot: "Forensic mindset briefing",
            Icon: BookOpen,
            tint: "text-ytt-sky",
          },
          {
            label: "Labs completed",
            value: `${counts.labs}/1`,
            foot: "Graded acquisition exercise",
            Icon: FlaskConical,
            tint: "text-ytt-accent",
          },
          {
            label: "Readiness checks passed",
            value: `${counts.quizzes}/7`,
            foot:
              averageQuizScore !== null
                ? `Average best score ${averageQuizScore}%`
                : "No attempts yet",
            Icon: Target,
            tint: "text-emerald-700 dark:text-emerald-300",
          },
          {
            label: "Submissions",
            value: String(submissions.length),
            foot: pluralize(submissions.length, "graded attempt"),
            Icon: Award,
            tint: "text-violet-600 dark:text-[#A78BFA]",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-ytt-line bg-ytt-mid/75 p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-semibold tracking-[0.16em] text-ytt-muted uppercase">
                {stat.label}
              </p>
              <stat.Icon
                className={cn("size-4", stat.tint)}
                aria-hidden="true"
              />
            </div>
            <p className="mt-3 font-mono text-3xl leading-none font-bold text-ytt-text">
              {stat.value}
            </p>
            <p className="mt-2 text-xs leading-snug text-ytt-muted">
              {stat.foot}
            </p>
          </div>
        ))}
      </section>

      {/* Continue learning + chart */}
      <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-2xl border border-ytt-line bg-ytt-mid/75 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
                Pick up where you left off
              </p>
              <h2 className="mt-1 text-lg font-bold tracking-tight text-ytt-text">
                Continue learning
              </h2>
            </div>
            <Trophy className="size-5 text-ytt-accent" aria-hidden="true" />
          </div>

          {nextActions.length === 0 ? (
            <div className="mt-4 rounded-xl border border-emerald-600/25 dark:border-emerald-400/25 bg-emerald-500/[0.06] dark:bg-emerald-400/[0.06] px-4 py-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-200">
                <CheckCircle2 className="size-4" aria-hidden="true" />
                Everything is complete
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ytt-body">
                You have finished every lesson, lab and readiness check
                available right now. New modules will appear here as they go
                live.
              </p>
            </div>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {nextActions.map((action) => (
                <li key={action.key}>
                  <Link
                    href={action.href}
                    className="group flex items-start gap-3.5 rounded-xl border border-ytt-line bg-ytt-low/55 p-3.5 transition-colors hover:border-ytt-line-strong hover:bg-ytt-low focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
                  >
                    <span
                      className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl border border-ytt-line bg-ytt-pill text-ytt-accent"
                      aria-hidden="true"
                    >
                      <action.Icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] font-semibold tracking-[0.14em] text-ytt-muted uppercase">
                        {action.kind}
                        <span className="mx-1.5 text-ytt-line-strong">·</span>
                        <span className="normal-case tracking-normal">
                          {action.moduleLabel}
                        </span>
                      </span>
                      <span className="mt-1 block text-sm leading-snug font-semibold text-ytt-text">
                        {action.title}
                      </span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 self-center text-xs font-semibold text-ytt-accent transition-colors group-hover:text-ytt-sky">
                      {action.cta}
                      <ArrowRight
                        className="size-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-ytt-line bg-ytt-mid/75 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
                Progress by discipline
              </p>
              <h2 className="mt-1 text-lg font-bold tracking-tight text-ytt-text">
                Completion by module
              </h2>
            </div>
            <Link
              href="/#modules"
              className="inline-flex items-center gap-1 text-xs font-semibold text-ytt-accent hover:text-ytt-sky"
            >
              All modules
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-4">
            <CompletionChart data={chartData} />
          </div>
        </div>
      </section>

      {/* Module progress rows */}
      <section className="rounded-2xl border border-ytt-line bg-ytt-mid/75 p-5 sm:p-6">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
            Curriculum tracker
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-ytt-text">
            Module progress
          </h2>
        </div>

        <ul className="mt-4 space-y-2.5">
          {moduleRows.map((row) => (
            <li key={row.module.id}>
              <div className="flex flex-col gap-3 rounded-xl border border-ytt-line bg-ytt-low/50 p-4 sm:flex-row sm:items-center sm:gap-4">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <span
                    className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl border border-ytt-line bg-ytt-pill font-mono text-xs font-semibold text-ytt-accent"
                    aria-hidden="true"
                  >
                    {row.module.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ytt-text">
                      {row.module.title}
                    </p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-ytt-muted">
                      <span>
                        {row.doneItems}/{row.totalItems} items complete
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={cn(
                          row.quizPassed
                            ? "text-emerald-700 dark:text-emerald-300"
                            : row.quizScore !== undefined
                              ? "text-amber-800 dark:text-amber-200"
                              : undefined,
                        )}
                      >
                        {row.quizPassed
                          ? `Readiness check passed (${row.quizScore}%)`
                          : row.quizScore !== undefined
                            ? `Readiness best ${row.quizScore}%`
                            : "Readiness check not attempted"}
                      </span>
                    </p>
                    <div className="mt-2.5 h-1.5 max-w-md overflow-hidden rounded-full bg-ytt-pill">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${row.completion}%`,
                          backgroundColor: ACCENT_HEX[row.module.accent],
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                  <span className="font-mono text-sm font-semibold text-ytt-body">
                    {row.completion}%
                  </span>
                  <Link
                    href={row.firstHref}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-ytt-line bg-ytt-mid px-3 text-xs font-medium text-ytt-sky transition-colors hover:border-ytt-line-strong hover:text-ytt-text focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
                  >
                    {row.completion === 100 ? "Review" : row.completion > 0 ? "Continue" : "Open"}
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Submissions */}
      <section className="rounded-2xl border border-ytt-line bg-ytt-mid/75 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
              Lab history
            </p>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-ytt-text">
              Submissions
            </h2>
          </div>
          <span className="rounded-full border border-ytt-line bg-ytt-pill px-2.5 py-1 font-mono text-[10.5px] text-ytt-sky">
            {submissions.length}{" "}
            {submissions.length === 1 ? "attempt" : "attempts"}
          </span>
        </div>

        {submissions.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-ytt-line bg-ytt-low/50 px-4 py-8 text-center">
            <Clock3
              className="mx-auto size-5 text-ytt-muted"
              aria-hidden="true"
            />
            <p className="mt-2.5 text-sm font-medium text-ytt-text">
              No lab submissions yet
            </p>
            <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-ytt-muted">
              Complete the first acquisition lab and your graded attempt will
              appear here with its score and timestamp.
            </p>
            <Link
              href="/modules/mod-01-foundations/lab/lab-01-first-acquisition"
              className="mt-4 inline-flex h-10 items-center gap-2 rounded-xl bg-ytt-accent px-4 text-xs font-semibold text-ytt-accent-ink transition-colors hover:bg-ytt-accent-hover"
            >
              Open the first lab
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="scrollbar-slim mt-4 overflow-x-auto rounded-xl border border-ytt-line">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ytt-line bg-ytt-low/70 text-[10px] tracking-[0.14em] text-ytt-muted uppercase">
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Lab
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Score
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Submitted
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((submission, index) => {
                  const passed = submission.score >= QUIZ_PASS_SCORE;
                  return (
                    <tr
                      key={submission.id ?? `${submission.labId}-${submission.createdAt}-${index}`}
                      className="border-b border-ytt-line/70 last:border-b-0"
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium text-ytt-text">
                          {labTitles.get(submission.labId) ?? submission.labId}
                        </p>
                        <p className="mt-0.5 font-mono text-[10.5px] text-ytt-muted">
                          {submission.labId}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "font-mono text-sm font-semibold",
                            passed ? "text-emerald-700 dark:text-emerald-300" : "text-amber-800 dark:text-amber-300",
                          )}
                        >
                          {submission.score}%
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-xs text-ytt-body">
                          {formatDate(submission.createdAt)}
                        </p>
                        <p className="mt-0.5 text-[10.5px] text-ytt-muted">
                          {formatRelativeDate(submission.createdAt)}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium",
                            "border-amber-600/30 dark:border-amber-400/30 bg-amber-500/10 dark:bg-amber-400/10 text-amber-800 dark:text-amber-200",
                          )}
                        >
                          <MonitorSmartphone className="size-2.5" aria-hidden="true" />
                          This device
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ytt-line bg-ytt-low/50 px-5 py-4">
        <p className="flex items-start gap-2 text-xs leading-relaxed text-ytt-muted">
          <Circle
            className="mt-0.5 size-3.5 shrink-0 text-amber-800 dark:text-amber-300"
            aria-hidden="true"
          />
          <span>
            {sourceBadge.detail} Best quiz scores and lesson/lab completion are
            shown together here.
          </span>
        </p>
        <Link
          href="/modules/mod-01-foundations"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ytt-accent hover:text-ytt-sky"
        >
          Go to Module 01
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
