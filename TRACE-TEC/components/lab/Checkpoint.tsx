"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, CircleAlert, Lightbulb, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { isAnswerCorrect } from "@/lib/labs";
import { cn } from "@/lib/utils";

interface CheckpointProps {
  stepId: string;
  question: string;
  /** Accepted answers separated by "|". */
  answer: string;
  hint?: string;
  initialValue?: string;
  /** Called with the learner's answer the first time it is correct. */
  onSolved?: (value: string) => void;
  className?: string;
}

/**
 * Free-text knowledge checkpoint. A wrong answer surfaces the hint (if one
 * was provided) and keeps Continue locked; a correct answer shows the green
 * check state that unlocks the step player's Continue button.
 */
export function Checkpoint({
  stepId,
  question,
  answer,
  hint,
  initialValue = "",
  onSolved,
  className,
}: CheckpointProps) {
  const [value, setValue] = useState(initialValue);
  const [solved, setSolved] = useState(() =>
    isAnswerCorrect(initialValue, answer),
  );
  const [wrongAttempts, setWrongAttempts] = useState(0);

  const wrong = wrongAttempts > 0 && !solved;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (solved) return;

    if (isAnswerCorrect(value, answer)) {
      setSolved(true);
      setWrongAttempts(0);
      onSolved?.(value.trim());
    } else {
      setWrongAttempts((count) => count + 1);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-2xl border border-ytt-line bg-ytt-low/70 p-4 sm:p-5",
        solved && "border-emerald-600/30 dark:border-emerald-400/30 bg-emerald-500/[0.04] dark:bg-emerald-400/[0.04]",
        className,
      )}
      aria-describedby={wrong ? `checkpoint-hint-${stepId}` : undefined}
    >
      <label
        htmlFor={`checkpoint-${stepId}`}
        className="block text-[0.975rem] leading-relaxed font-medium text-ytt-text"
      >
        {question}
      </label>

      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
        <Input
          id={`checkpoint-${stepId}`}
          name={`checkpoint-${stepId}`}
          type="text"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (wrongAttempts > 0) setWrongAttempts(0);
          }}
          disabled={solved}
          autoComplete="off"
          spellCheck={false}
          placeholder="Type your answer…"
          aria-invalid={wrong || undefined}
          className={cn(
            "h-11 flex-1 rounded-xl border-ytt-line bg-ytt-page/80 px-3.5 text-[0.95rem] text-ytt-text placeholder:text-ytt-muted focus-visible:border-ytt-accent",
            solved &&
              "border-emerald-600/40 dark:border-emerald-400/40 text-emerald-700 dark:text-emerald-200 disabled:opacity-100",
            wrong && "border-rose-500/60 dark:border-rose-400/60",
          )}
        />
        <button
          type="submit"
          disabled={solved || value.trim().length === 0}
          className={cn(
            "inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl px-5 text-sm font-semibold transition-all",
            "focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-low focus-visible:outline-none",
            solved
              ? "cursor-default bg-emerald-500/15 dark:bg-emerald-400/15 text-emerald-700 dark:text-emerald-300"
              : "bg-ytt-accent text-ytt-accent-ink hover:bg-ytt-accent-hover disabled:cursor-not-allowed disabled:bg-ytt-high disabled:text-ytt-muted",
          )}
        >
          {solved ? (
            <>
              <CheckCircle2 className="size-4" aria-hidden="true" />
              Solved
            </>
          ) : (
            <>
              <Send className="size-3.5" aria-hidden="true" />
              Submit
            </>
          )}
        </button>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {solved && (
          <motion.div
            key="solved"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="status"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-600/30 dark:border-emerald-400/30 bg-emerald-500/10 dark:bg-emerald-400/10 px-3.5 py-3 text-sm text-emerald-700 dark:text-emerald-200"
          >
            <CheckCircle2
              className="mt-0.5 size-4 shrink-0 text-emerald-700 dark:text-emerald-400"
              aria-hidden="true"
            />
            <p>
              <span className="font-semibold text-emerald-700 dark:text-emerald-300">Correct.</span>{" "}
              Checkpoint cleared — Continue is now unlocked below.
            </p>
          </motion.div>
        )}

        {wrong && (
          <motion.div
            key="wrong"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0, x: [0, -5, 5, -3, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            id={`checkpoint-hint-${stepId}`}
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-600/30 dark:border-amber-400/30 bg-amber-500/10 dark:bg-amber-400/10 px-3.5 py-3 text-sm text-amber-800 dark:text-amber-100"
          >
            {hint ? (
              <Lightbulb
                className="mt-0.5 size-4 shrink-0 text-amber-800 dark:text-amber-300"
                aria-hidden="true"
              />
            ) : (
              <CircleAlert
                className="mt-0.5 size-4 shrink-0 text-amber-800 dark:text-amber-300"
                aria-hidden="true"
              />
            )}
            <div>
              <p className="font-semibold text-amber-800 dark:text-amber-200">
                Not quite yet — try again.
              </p>
              {hint && <p className="mt-1 text-amber-800 dark:text-amber-100/85">{hint}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
