"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  ClipboardList,
  ImageIcon,
  Loader2,
  MousePointerClick,
  RotateCcw,
  Route,
  Target,
  Terminal,
  Trophy,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { ArtifactViewer } from "@/components/lab/ArtifactViewer";
import { Checkpoint } from "@/components/lab/Checkpoint";
import { StepText } from "@/components/lab/StepText";
import { TerminalSim } from "@/components/lab/TerminalSim";
import { useProgressStore } from "@/lib/store/progress-store";
import type {
  LabAnswers,
  LabStep,
  LabSubmitResponse,
  StepType,
} from "@/lib/types";
import { cn } from "@/lib/utils";

const InvestigationFlow = dynamic(
  () =>
    import("@/components/diagrams/InvestigationFlow").then(
      (module) => module.InvestigationFlow,
    ),
  {
    ssr: false,
    loading: () => <DiagramLoading label="Loading investigation flow…" />,
  },
);

const FilesystemTree = dynamic(
  () =>
    import("@/components/diagrams/FilesystemTree").then(
      (module) => module.FilesystemTree,
    ),
  {
    ssr: false,
    loading: () => <DiagramLoading label="Loading filesystem tree…" />,
  },
);

const MemoryMap = dynamic(
  () =>
    import("@/components/diagrams/MemoryMap").then(
      (module) => module.MemoryMap,
    ),
  {
    ssr: false,
    loading: () => <DiagramLoading label="Loading memory map…" />,
  },
);

function DiagramLoading({ label }: { label: string }) {
  return (
    <div className="mt-5 flex h-56 items-center justify-center gap-2 rounded-2xl border border-ytt-line bg-ytt-low/70 text-sm text-ytt-muted">
      <Loader2 className="size-4 animate-spin text-ytt-accent" aria-hidden="true" />
      {label}
    </div>
  );
}

const STEP_TYPE_META: Record<
  StepType,
  { label: string; Icon: LucideIcon; tint: string }
> = {
  instruction: { label: "Briefing", Icon: ClipboardList, tint: "text-ytt-sky" },
  screenshot: { label: "Inspect artifact", Icon: ImageIcon, tint: "text-ytt-sky" },
  command: { label: "Run command", Icon: Terminal, tint: "text-emerald-700 dark:text-emerald-300" },
  checkpoint: { label: "Checkpoint", Icon: Target, tint: "text-amber-800 dark:text-amber-200" },
  diagram: { label: "Explore workflow", Icon: Route, tint: "text-ytt-accent" },
};

const PRODUCT_NAME = "Trace TEC";

export interface StepPlayerProps {
  steps: LabStep[];
  /** Lab id or slug used for submissions and completion. */
  labId?: string;
  moduleId?: string;
  /** Optional URL of the raw evidence artifact, offered for download. */
  artifactUrl?: string | null;
}

interface ResultPanelProps {
  result: LabSubmitResponse;
  steps: LabStep[];
  moduleId: string;
  onRetry: () => void;
  onReview: () => void;
}

function ResultPanel({
  result,
  steps,
  moduleId,
  onRetry,
  onReview,
}: ResultPanelProps) {
  const passed = result.passed;

  return (
    <section className="overflow-hidden rounded-2xl border border-ytt-line bg-ytt-mid/80 shadow-[0_30px_80px_-48px_rgba(0,0,0,0.95)]">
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
                <CheckCircle2 className="size-3.5" aria-hidden="true" />
              ) : (
                <CircleAlert className="size-3.5" aria-hidden="true" />
              )}
              {passed ? "Lab passed" : "Needs another pass"}
            </span>
            <h2 className="mt-4 text-2xl leading-tight font-bold tracking-tight text-ytt-text sm:text-3xl">
              {passed
                ? "Lab complete — the evidence is preserved."
                : "Almost there — review the checkpoints and try again."}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ytt-body">
              {passed
                ? "You documented the scene, verified the SHA-256 digest of the acquired image, explained what that proves, and placed acquisition inside the investigative workflow."
                : "Your answers were graded. Review each checkpoint below, then re-run the lab when you are ready."}
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border border-ytt-line bg-ytt-page/75 px-5 py-4 text-center">
            <p
              className={cn(
                "font-mono text-4xl leading-none font-bold",
                passed ? "text-ytt-accent" : "text-amber-800 dark:text-amber-300",
              )}
            >
              {result.score}%
            </p>
            <p className="mt-2 text-[11px] tracking-wide text-ytt-muted uppercase">
              {result.correct} of {result.total} checkpoints
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        {result.results.length > 0 && (
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
              Checkpoint results
            </p>
            <ul className="mt-3 space-y-2">
              {result.results.map((item) => {
                const step = steps.find((candidate) => candidate.id === item.stepId);
                return (
                  <li
                    key={item.stepId}
                    className={cn(
                      "flex items-start gap-3 rounded-xl border px-3.5 py-3",
                      item.correct
                        ? "border-emerald-600/25 dark:border-emerald-400/25 bg-emerald-500/[0.06] dark:bg-emerald-400/[0.06]"
                        : "border-rose-500/30 dark:border-rose-400/30 bg-rose-500/[0.06] dark:bg-rose-400/[0.06]",
                    )}
                  >
                    {item.correct ? (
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
                      <p className="text-sm font-medium text-ytt-text">
                        {step?.title ?? item.stepId}
                      </p>
                      {step?.checkpoint && (
                        <p className="mt-0.5 text-xs leading-relaxed text-ytt-body">
                          {step.checkpoint.question}
                        </p>
                      )}
                    </div>
                    <span
                      className={cn(
                        "shrink-0 text-[11px] font-semibold",
                        item.correct ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300",
                      )}
                    >
                      {item.correct ? "Correct" : "Incorrect"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div
          className={cn(
            "mt-5 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed",
            "border-amber-600/25 dark:border-amber-400/25 bg-amber-500/[0.07] dark:bg-amber-400/[0.07] text-amber-800 dark:text-amber-100",
          )}
        >
          <CircleAlert
            className="mt-0.5 size-4 shrink-0 text-amber-800 dark:text-amber-300"
            aria-hidden="true"
          />
          <p>
            Your result was graded and saved in this browser only. It will not
            sync across devices or count as a verified assessment.
          </p>
        </div>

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
            onClick={onReview}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-ytt-line bg-ytt-low px-4 text-sm font-medium text-ytt-body transition-colors hover:border-ytt-line-strong hover:text-ytt-text focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
          >
            Review steps
          </button>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium text-ytt-body transition-colors hover:bg-ytt-high/60 hover:text-ytt-text focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Retry lab
          </button>
        </div>
      </div>
    </section>
  );
}

/**
 * Guided lab player. Presents one step at a time (fade/slide between steps),
 * routes commands to TerminalSim, checkpoints to Checkpoint and diagrams to
 * the matching visual component. Completion is persisted locally through the
 * Zustand store and submitted to `/api/labs/[labId]/submit` plus
 * `/api/progress` when the lab is finished.
 */
export function StepPlayer({
  steps,
  labId = "lab-01-first-acquisition",
  moduleId = "mod-01-foundations",
  artifactUrl,
}: StepPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [commandDone, setCommandDone] = useState<Record<string, boolean>>({});
  const [solvedCheckpoints, setSolvedCheckpoints] = useState<
    Record<string, boolean>
  >({});
  const [interactedSteps, setInteractedSteps] = useState<
    Record<string, boolean>
  >({});
  const [answers, setAnswers] = useState<LabAnswers>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<LabSubmitResponse | null>(null);

  const addSubmission = useProgressStore((state) => state.addSubmission);
  const completeLab = useProgressStore((state) => state.completeLab);

  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    containerRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [currentIndex, result, reduceMotion]);

  if (steps.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-ytt-line bg-ytt-low/60 p-8 text-center">
        <p className="text-sm text-ytt-body">
          This lab has no steps yet. Check back once the module content is
          published.
        </p>
      </div>
    );
  }

  const safeIndex = Math.min(currentIndex, steps.length - 1);
  const step = steps[safeIndex];
  const isLastStep = safeIndex === steps.length - 1;
  const meta = STEP_TYPE_META[step.type];
  const StepIcon = meta.Icon;

  const stepComplete =
    step.type === "command"
      ? Boolean(commandDone[step.id])
      : step.type === "checkpoint"
        ? Boolean(solvedCheckpoints[step.id])
        : true;

  const completedSteps = steps.filter((item) => {
    if (item.type === "command") return Boolean(commandDone[item.id]);
    if (item.type === "checkpoint") return Boolean(solvedCheckpoints[item.id]);
    return true;
  }).length;

  function markCommandDone(stepId: string) {
    setCommandDone((current) =>
      current[stepId] ? current : { ...current, [stepId]: true },
    );
  }

  function markInteracted(stepId: string) {
    setInteractedSteps((current) =>
      current[stepId] ? current : { ...current, [stepId]: true },
    );
  }

  function handleCheckpointSolved(stepId: string, value: string) {
    setSolvedCheckpoints((current) =>
      current[stepId] ? current : { ...current, [stepId]: true },
    );
    setAnswers((current) => ({ ...current, [stepId]: value }));
  }

  function handleBack() {
    if (safeIndex === 0 || submitting) return;
    setDirection(-1);
    setCurrentIndex(safeIndex - 1);
  }

  async function handleSubmit() {
    if (submitting) return;
    setSubmitting(true);

    try {
      const response = await fetch(
        `/api/labs/${encodeURIComponent(labId)}/submit`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers }),
        },
      );

      if (!response.ok) {
        let message = "The lab could not be submitted. Please try again.";
        try {
          const errorBody: unknown = await response.json();
          if (
            errorBody &&
            typeof errorBody === "object" &&
            "error" in errorBody &&
            typeof errorBody.error === "string"
          ) {
            message = errorBody.error;
          }
        } catch {
          // Keep the generic error message when the body is not JSON.
        }
        toast.error(message);
        return;
      }

      const data = (await response.json()) as LabSubmitResponse;
      setResult(data);
      addSubmission({
        id: data.submissionId ?? undefined,
        labId,
        score: data.score,
        createdAt: new Date().toISOString(),
      });

      if (data.passed) {
        completeLab(labId);
        toast.success("Lab complete — saved in this browser", {
          description: `${PRODUCT_NAME} recorded ${data.score}% · ${data.correct}/${data.total} checkpoints correct. This result is not a verified assessment.`,
        });
      } else {
        toast.warning("Not quite — review the checkpoints and try again.");
      }
    } catch {
      toast.error(
        "Network error while submitting the lab. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleNext() {
    if (!stepComplete || submitting) return;
    if (isLastStep) {
      void handleSubmit();
      return;
    }
    setDirection(1);
    setCurrentIndex(safeIndex + 1);
  }

  function resetLab(clearAnswers: boolean) {
    setResult(null);
    setSubmitting(false);
    setDirection(-1);
    setCurrentIndex(0);
    if (clearAnswers) {
      setAnswers({});
      setSolvedCheckpoints({});
      setCommandDone({});
      setInteractedSteps({});
    }
  }

  function renderInteractive() {
    switch (step.type) {
      case "instruction":
        return (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-ytt-line bg-ytt-pill/50 px-4 py-3 text-xs leading-relaxed text-ytt-body">
            <ClipboardList
              className="mt-0.5 size-4 shrink-0 text-ytt-sky"
              aria-hidden="true"
            />
            <p>
              Read the briefing carefully. Every detail here comes back later
              in the lab — when you are ready, continue to the next step.
            </p>
          </div>
        );

      case "screenshot":
        if (!step.screenshot) return null;
        return (
          <ArtifactViewer
            className="mt-5"
            src={step.screenshot}
            title={step.title}
            eyebrow="Lab exhibit"
            caption="Examine the exhibit and confirm the details described above. The raw evidence image is available below for independent verification."
            downloadHref={artifactUrl ?? undefined}
            downloadLabel="Download evidence image"
          />
        );

      case "command":
        if (!step.command) return null;
        return (
          <div className="mt-5">
            <TerminalSim
              key={step.id}
              input={step.command.input}
              expected={step.command.expected}
              onComplete={() => markCommandDone(step.id)}
            />
          </div>
        );

      case "checkpoint":
        if (!step.checkpoint) return null;
        return (
          <div className="mt-5">
            <Checkpoint
              key={step.id}
              stepId={step.id}
              question={step.checkpoint.question}
              answer={step.checkpoint.answer}
              hint={step.checkpoint.hint}
              initialValue={answers[step.id] ?? ""}
              onSolved={(value) => handleCheckpointSolved(step.id, value)}
            />
          </div>
        );

      case "diagram": {
        const handleInteract = () => markInteracted(step.id);
        let diagram: ReactNode;
        if (step.diagram === "investigation-flow") {
          diagram = (
            <InvestigationFlow
              defaultModule="disk"
              className="mt-5"
              onInteract={handleInteract}
            />
          );
        } else if (step.diagram === "filesystem-tree") {
          diagram = (
            <FilesystemTree className="mt-5" onInteract={handleInteract} />
          );
        } else if (step.diagram === "memory-map") {
          diagram = (
            <MemoryMap className="mt-5" onInteract={handleInteract} />
          );
        } else {
          diagram = (
            <div className="mt-5 rounded-xl border border-dashed border-ytt-line bg-ytt-low/60 p-5 text-sm text-ytt-body">
              This diagram is not available yet. Continue to the next step.
            </div>
          );
        }

        return (
          <div>
            {diagram}
            <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-ytt-muted">
              {interactedSteps[step.id] ? (
                <>
                  <CheckCircle2
                    className="mt-0.5 size-3.5 shrink-0 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>
                    Stage inspected. Keep exploring, or continue when you are
                    ready.
                  </span>
                </>
              ) : (
                <>
                  <MousePointerClick
                    className="mt-0.5 size-3.5 shrink-0 text-ytt-accent"
                    aria-hidden="true"
                  />
                  <span>
                    Select a stage or switch discipline to explore the flow.
                    You can continue at any time.
                  </span>
                </>
              )}
            </p>
          </div>
        );
      }

      default:
        return null;
    }
  }

  return (
    <div ref={containerRef} className="scroll-mt-24 space-y-4">
      {result ? (
        <motion.div
          key="result"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <ResultPanel
            result={result}
            steps={steps}
            moduleId={moduleId}
            onRetry={() => resetLab(true)}
            onReview={() => resetLab(false)}
          />
        </motion.div>
      ) : (
        <>
          <div className="rounded-2xl border border-ytt-line bg-ytt-low/70 px-4 py-4 sm:px-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-ytt-body">Lab progress</p>
              <p className="font-mono text-xs text-ytt-muted">
                Step {safeIndex + 1} of {steps.length}
                <span className="hidden sm:inline">
                  {" "}
                  · {completedSteps}/{steps.length} ready
                </span>
              </p>
            </div>
            <div
              className="mt-3 flex gap-1.5"
              role="progressbar"
              aria-label="Lab step progress"
              aria-valuemin={1}
              aria-valuemax={steps.length}
              aria-valuenow={safeIndex + 1}
            >
              {steps.map((item, index) => {
                const done =
                  index < safeIndex ||
                  (index === safeIndex && stepComplete) ||
                  (item.type === "command" && commandDone[item.id]) ||
                  (item.type === "checkpoint" && solvedCheckpoints[item.id]);
                return (
                  <span
                    key={item.id}
                    className={cn(
                      "h-1.5 flex-1 rounded-full transition-colors duration-300",
                      index === safeIndex
                        ? "bg-ytt-accent"
                        : done
                          ? "bg-ytt-accent/55"
                          : "bg-ytt-high",
                    )}
                  />
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.section
              key={step.id}
              initial={{
                opacity: 0,
                x: reduceMotion ? 0 : direction * 28,
              }}
              animate={{ opacity: 1, x: 0 }}
              exit={{
                opacity: 0,
                x: reduceMotion ? 0 : direction * -20,
              }}
              transition={{ duration: 0.26, ease: "easeOut" }}
              className="rounded-2xl border border-ytt-line bg-ytt-mid/80 p-5 shadow-[0_30px_80px_-52px_rgba(0,0,0,0.95)] sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-ytt-line bg-ytt-pill px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-ytt-sky uppercase">
                  <StepIcon
                    className={cn("size-3.5", meta.tint)}
                    aria-hidden="true"
                  />
                  {meta.label}
                </span>
                <span className="font-mono text-[11px] text-ytt-muted">
                  {String(safeIndex + 1).padStart(2, "0")} /{" "}
                  {String(steps.length).padStart(2, "0")}
                </span>
              </div>

              <h2 className="mt-4 text-2xl leading-tight font-bold tracking-tight text-ytt-text sm:text-[1.7rem]">
                {step.title}
              </h2>

              <StepText text={step.content} className="mt-3" />

              {renderInteractive()}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-ytt-line pt-5">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={safeIndex === 0 || submitting}
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-ytt-line bg-ytt-low px-4 text-sm font-medium text-ytt-body transition-colors hover:border-ytt-line-strong hover:text-ytt-text focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back
                </button>

                <div className="flex flex-col items-end gap-1.5">
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!stepComplete || submitting}
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-mid focus-visible:outline-none",
                      stepComplete && !submitting
                        ? "bg-ytt-accent text-ytt-accent-ink shadow-[0_14px_34px_-16px_rgba(50,173,224,0.9)] hover:bg-ytt-accent-hover"
                        : "cursor-not-allowed bg-ytt-high text-ytt-muted",
                    )}
                  >
                    {submitting ? (
                      <>
                        <Loader2
                          className="size-4 animate-spin"
                          aria-hidden="true"
                        />
                        Submitting…
                      </>
                    ) : isLastStep ? (
                      <>
                        <Trophy className="size-4" aria-hidden="true" />
                        Submit lab
                      </>
                    ) : (
                      <>
                        Continue
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  {!stepComplete && (
                    <p className="text-[11px] text-ytt-muted">
                      {step.type === "command"
                        ? "Run the command to unlock Continue."
                        : "Solve the checkpoint to unlock Continue."}
                    </p>
                  )}
                </div>
              </div>
            </motion.section>
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
