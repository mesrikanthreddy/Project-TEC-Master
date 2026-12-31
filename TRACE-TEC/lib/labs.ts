import type {
  LabAnswers,
  LabScoreResult,
  LabStep,
} from "@/lib/types";

/** Normalizes a learner's free-text answer for comparison. */
export function normalizeAnswer(value: string): string {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, " ")
    .replace(/^[\s"'`]+|[\s"'`.!?;:]+$/g, "")
    .trim();
}

/**
 * Checkpoint answers can list accepted variants separated by "|".
 */
export function isAnswerCorrect(
  answer: string | undefined | null,
  expected: string,
): boolean {
  if (!answer) return false;
  const normalized = normalizeAnswer(answer);
  if (!normalized) return false;

  return expected
    .split("|")
    .map((variant) => normalizeAnswer(variant))
    .filter(Boolean)
    .includes(normalized);
}

/**
 * Scores a lab submission. Checkpoints are graded; command, diagram,
 * screenshot and instruction steps count as completion gates, not questions.
 */
export function scoreLabAnswers(
  steps: LabStep[],
  answers: LabAnswers,
): LabScoreResult {
  const checkpoints = steps.filter(
    (step) => step.type === "checkpoint" && step.checkpoint,
  );

  const results = checkpoints.map((step) => ({
    stepId: step.id,
    correct: isAnswerCorrect(
      answers[step.id],
      step.checkpoint?.answer ?? "",
    ),
  }));

  const total = results.length;
  const correct = results.filter((result) => result.correct).length;
  const score = total === 0 ? 100 : Math.round((correct / total) * 100);

  return { score, correct, total, results };
}

export function isLabPassed(score: number): boolean {
  return score >= 70;
}

/** Formats a 0–100 number as a whole percentage. */
export function formatPercent(value: number): string {
  const safe = Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;
  return `${Math.round(safe)}%`;
}
