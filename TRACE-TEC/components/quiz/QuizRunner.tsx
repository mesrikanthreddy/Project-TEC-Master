"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  ListChecks,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import { useProgressStore } from "@/lib/store/progress-store";
import { percent } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Quiz } from "@/lib/types";

interface QuizRunnerProps {
  quiz: Quiz;
  /** Module the quiz belongs to, used for navigation after finishing. */
  moduleId: string;
  moduleTitle: string;
}

const DEFAULT_PASSING_SCORE = 70;

function scoreColor(value: number): string {
  if (value >= 85) return "text-emerald-700 dark:text-emerald-300";
  if (value >= 70) return "text-ytt-accent";
  return "text-amber-800 dark:text-amber-300";
}

/**
 * One-question-at-a-time readiness check. Answers are locked once submitted,
 * each question explains itself, and the best score is kept locally in the
 * progress store under the quiz id.
 */
export function QuizRunner({ quiz, moduleId, moduleTitle }: QuizRunnerProps) {
  const passingScore = quiz.passingScore || DEFAULT_PASSING_SCORE;
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [locked, setLocked] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const recordQuiz = useProgressStore((state) => state.recordQuiz);
  const bestScore = useProgressStore((state) => state.quizzes[quiz.id]);
  const reduceMotion = useReducedMotion();

  const questions = quiz.questions;
  const total = questions.length;
  const question = questions[Math.min(index, total - 1)];

  const results = useMemo(
    () =>
      questions.map((item) => ({
        id: item.id,
        correct: answers[item.id] === item.answerIndex,
      })),
    [questions, answers],
  );

  const correctCount = results.filter((item) => item.correct).length;
  const score = total > 0 ? percent(correctCount, total) : 0;
  const passed = total > 0 && score >= passingScore;

  if (total === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-ytt-line bg-ytt-low/60 p-8 text-center">
        <p className="text-sm text-ytt-body">
          This readiness check does not have questions yet. Check back soon.
        </p>
      </div>
    );
  }

  const optionState = (optionIndex: number) => {
    if (!locked) return selected === optionIndex ? "selected" : "idle";
    if (optionIndex === question.answerIndex) return "correct";
    if (optionIndex === selected) return "wrong";
    return "muted";
  };

  function choose(optionIndex: number) {
    if (locked) return;
    setSelected(optionIndex);
  }

  function check() {
    if (selected === null || locked) return;
    setAnswers((current) => ({ ...current, [question.id]: selected }));
    setLocked(true);
  }

  function next() {
    if (!locked) return;
    if (index >= total - 1) {
      const finalAnswers = {
        ...answers,
        [question.id]: selected as number,
      };
      const finalCorrect = questions.filter(
        (item) => finalAnswers[item.id] === item.answerIndex,
      ).length;
      const finalScore = percent(finalCorrect, total);
      recordQuiz(quiz.id, finalScore);
      setFinished(true);
      if (finalScore >= passingScore) {
        toast.success(`Readiness check passed — ${finalScore}%`, {
          description: `${moduleTitle} · best score updated.`,
        });
      } else {
        toast.message(`Readiness check complete — ${finalScore}%`, {
          description: `You need ${passingScore}% to pass. Review the explanations and try again.`,
        });
      }
      return;
    }
    setIndex((current) => current + 1);
    setSelected(null);
    setLocked(false);
  }

  function retry() {
    setIndex(0);
    setSelected(null);
    setLocked(false);
    setAnswers({});
    setFinished(false);
    setAttempt((current) => current + 1);
  }

  if (finished) {
    return (
      <section
        key={`result-${attempt}`}
        className="overflow-hidden rounded-2xl border border-ytt-line bg-ytt-mid/80 shadow-[0_30px_80px_-48px_rgba(0,0,0,0.95)]"
      >
        <div className="bg-ytt-glow border-b border-ytt-line p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-xl">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase",
                  passed
                    ? "border-emerald-600/35 dark:border-emerald-400/35 bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-200"
                    : "border-amber-600/35 dark:border-amber-400/35 bg-amber-500/10 dark:bg-amber-400/10 text-amber-800 dark:text-amber-200",
                )}
              >
                {passed ? (
                  <Trophy className="size-3.5" aria-hidden="true" />
                ) : (
                  <CircleAlert className="size-3.5" aria-hidden="true" />
                )}
                {passed ? "Passed" : "Keep practising"}
              </span>
              <h2 className="mt-4 text-2xl leading-tight font-bold tracking-tight text-ytt-text sm:text-3xl">
                {passed
                  ? "You're ready for the next module."
                  : "Not quite there yet — review and retry."}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ytt-body">
                You answered {correctCount} of {total} questions correctly. The
                passing score is {passingScore}%. Explanations for every
                question are listed below so you can close any gaps before
                moving on.
              </p>
            </div>
            <div className="shrink-0 rounded-2xl border border-ytt-line bg-ytt-page/75 px-5 py-4 text-center">
              <p
                className={cn(
                  "font-mono text-4xl leading-none font-bold",
                  scoreColor(score),
                )}
              >
                {score}%
              </p>
              <p className="mt-2 text-[11px] tracking-wide text-ytt-muted uppercase">
                {correctCount} of {total} correct
              </p>
              {typeof bestScore === "number" && (
                <p className="mt-1 text-[10.5px] text-ytt-muted">
                  Best on this device · {bestScore}%
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
            Answer review
          </p>
          <ol className="mt-3 space-y-2.5">
            {questions.map((item, itemIndex) => {
              const picked = answers[item.id];
              const correct = picked === item.answerIndex;
              return (
                <li
                  key={item.id}
                  className={cn(
                    "rounded-xl border px-4 py-3.5",
                    correct
                      ? "border-emerald-600/25 dark:border-emerald-400/25 bg-emerald-500/[0.05] dark:bg-emerald-400/[0.05]"
                      : "border-rose-500/30 dark:border-rose-400/30 bg-rose-500/[0.05] dark:bg-rose-400/[0.05]",
                  )}
                >
                  <div className="flex items-start gap-3">
                    {correct ? (
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="mt-0.5 size-4 shrink-0 text-rose-700 dark:text-rose-400"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm leading-snug font-semibold text-ytt-text">
                        {itemIndex + 1}. {item.prompt}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-ytt-body">
                        Correct answer:{" "}
                        <span className="font-medium text-ytt-text">
                          {item.options[item.answerIndex]}
                        </span>
                        {!correct && typeof picked === "number" && (
                          <>
                            {" "}
                            · You chose:{" "}
                            <span className="text-rose-700 dark:text-rose-200">
                              {item.options[picked]}
                            </span>
                          </>
                        )}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-ytt-muted">
                        {item.explanation}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Link
              href={`/modules/${moduleId}`}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-ytt-accent px-5 text-sm font-semibold text-ytt-accent-ink shadow-[0_14px_34px_-16px_rgba(50,173,224,0.9)] transition-colors hover:bg-ytt-accent-hover focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-mid focus-visible:outline-none"
            >
              Back to module
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={retry}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-ytt-line bg-ytt-low px-4 text-sm font-medium text-ytt-body transition-colors hover:border-ytt-line-strong hover:text-ytt-text focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Retake check
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-ytt-line bg-ytt-low/70 px-4 py-4 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-xs font-medium text-ytt-body">
            <ListChecks className="size-4 text-ytt-accent" aria-hidden="true" />
            Question {index + 1} of {total}
          </p>
          <p className="font-mono text-xs text-ytt-muted">
            {passingScore}% to pass
          </p>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ytt-pill">
          <div
            className="h-full rounded-full bg-ytt-accent transition-all duration-500"
            style={{ width: `${percent(index + 1, total)}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.section
          key={`${attempt}-${question.id}`}
          initial={{ opacity: 0, x: reduceMotion ? 0 : 22 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: reduceMotion ? 0 : -18 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="rounded-2xl border border-ytt-line bg-ytt-mid/80 p-5 shadow-[0_30px_80px_-52px_rgba(0,0,0,0.95)] sm:p-7"
        >
          <p className="text-[10px] font-semibold tracking-[0.18em] text-ytt-accent uppercase">
            {moduleTitle} · Readiness check
          </p>
          <h2 className="mt-3 text-xl leading-snug font-bold tracking-tight text-ytt-text sm:text-2xl">
            {question.prompt}
          </h2>

          <div
            role="radiogroup"
            aria-label="Answer options"
            className="mt-5 space-y-2.5"
          >
            {question.options.map((option, optionIndex) => {
              const state = optionState(optionIndex);
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected === optionIndex}
                  disabled={locked}
                  onClick={() => choose(optionIndex)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-all focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none sm:text-[15px]",
                    state === "idle" &&
                      "cursor-pointer border-ytt-line bg-ytt-low/60 text-ytt-body hover:border-ytt-line-strong hover:bg-ytt-low hover:text-ytt-text",
                    state === "selected" &&
                      "border-ytt-accent/70 bg-ytt-pill text-ytt-text ring-1 ring-ytt-accent/40",
                    state === "correct" &&
                      "border-emerald-600/50 dark:border-emerald-400/50 bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-100",
                    state === "wrong" &&
                      "border-rose-500/50 dark:border-rose-400/50 bg-rose-500/10 dark:bg-rose-400/10 text-rose-700 dark:text-rose-100",
                    state === "muted" &&
                      "border-ytt-line bg-ytt-low/40 text-ytt-muted opacity-70",
                    locked && "cursor-default",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg border font-mono text-[11px] font-semibold",
                      state === "selected"
                        ? "border-ytt-accent/60 bg-ytt-accent/15 text-ytt-accent"
                        : state === "correct"
                          ? "border-emerald-600/50 dark:border-emerald-400/50 bg-emerald-500/15 dark:bg-emerald-400/15 text-emerald-700 dark:text-emerald-200"
                          : state === "wrong"
                            ? "border-rose-500/50 dark:border-rose-400/50 bg-rose-500/15 dark:bg-rose-400/15 text-rose-700 dark:text-rose-200"
                            : "border-ytt-line bg-ytt-mid text-ytt-muted",
                    )}
                    aria-hidden="true"
                  >
                    {String.fromCharCode(65 + optionIndex)}
                  </span>
                  <span className="min-w-0 flex-1 leading-relaxed">
                    {option}
                  </span>
                  {state === "correct" && (
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  )}
                  {state === "wrong" && (
                    <XCircle
                      className="mt-0.5 size-4 shrink-0 text-rose-700 dark:text-rose-400"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence initial={false}>
            {locked && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <div
                  className={cn(
                    "mt-5 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-[13px] leading-relaxed",
                    selected === question.answerIndex
                      ? "border-emerald-600/30 dark:border-emerald-400/30 bg-emerald-500/[0.07] dark:bg-emerald-400/[0.07] text-emerald-700 dark:text-emerald-100"
                      : "border-rose-500/30 dark:border-rose-400/30 bg-rose-500/[0.07] dark:bg-rose-400/[0.07] text-rose-700 dark:text-rose-100",
                  )}
                  aria-live="polite"
                >
                  {selected === question.answerIndex ? (
                    <Sparkles
                      className="mt-0.5 size-4 shrink-0 text-emerald-700 dark:text-emerald-300"
                      aria-hidden="true"
                    />
                  ) : (
                    <CircleAlert
                      className="mt-0.5 size-4 shrink-0 text-rose-700 dark:text-rose-300"
                      aria-hidden="true"
                    />
                  )}
                  <p>
                    <span className="font-semibold">
                      {selected === question.answerIndex
                        ? "Correct. "
                        : "Not quite. "}
                    </span>
                    {question.explanation}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ytt-line pt-5">
            <span className="text-[11px] text-ytt-muted">
              {locked
                ? "Explanation recorded — continue when you're ready."
                : "Choose one answer to continue."}
            </span>
            {!locked ? (
              <button
                type="button"
                onClick={check}
                disabled={selected === null}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-mid focus-visible:outline-none",
                  selected !== null
                    ? "bg-ytt-accent text-ytt-accent-ink shadow-[0_14px_34px_-16px_rgba(50,173,224,0.9)] hover:bg-ytt-accent-hover"
                    : "cursor-not-allowed bg-ytt-high text-ytt-muted",
                )}
              >
                Check answer
              </button>
            ) : (
              <button
                type="button"
                onClick={next}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-ytt-accent px-5 text-sm font-semibold text-ytt-accent-ink shadow-[0_14px_34px_-16px_rgba(50,173,224,0.9)] transition-all hover:bg-ytt-accent-hover focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-mid focus-visible:outline-none"
              >
                {index >= total - 1 ? "See results" : "Next question"}
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </motion.section>
      </AnimatePresence>

      <Link
        href={`/modules/${moduleId}`}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-ytt-muted transition-colors hover:text-ytt-accent"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Back to {moduleTitle}
      </Link>
    </div>
  );
}
