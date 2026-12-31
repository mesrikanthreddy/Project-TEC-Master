/**
 * Client-safe list of every completable item in the course. Kept free of
 * catalog imports so client bundles (progress bar, store, dashboard) stay
 * small and never pull the full quiz bank into the browser.
 */

export const TRACKABLE_LESSON_IDS = [
  "lesson-01-intro",
  "lesson-02-disk",
  "lesson-03-memory",
  "lesson-04-network",
  "lesson-05-malware",
  "lesson-06-mobile",
  "lesson-07-reporting",
] as const;
export const TRACKABLE_LAB_IDS = [
  "lab-01-first-acquisition",
  "lab-02-disk-timeline",
  "lab-03-memory-triage",
  "lab-04-network-investigation",
  "lab-05-safe-malware-triage",
  "lab-06-mobile-artifact",
  "lab-07-evidence-report",
] as const;
export const TRACKABLE_QUIZ_IDS = [
  "quiz-foundations",
  "quiz-disk-forensics",
  "quiz-memory-forensics",
  "quiz-network-forensics",
  "quiz-malware",
  "quiz-mobile",
  "quiz-reporting",
] as const;

export const QUIZ_PASS_SCORE = 70;

export const TOTAL_TRACKABLE_ITEMS =
  TRACKABLE_LESSON_IDS.length +
  TRACKABLE_LAB_IDS.length +
  TRACKABLE_QUIZ_IDS.length;

export type TrackableKind = "lesson" | "lab" | "quiz";

export interface ProgressMaps {
  lessons: Record<string, boolean>;
  labs: Record<string, boolean>;
  quizzes: Record<string, number>;
}

export interface TrackableCounts {
  lessons: number;
  labs: number;
  quizzes: number;
  completed: number;
  total: number;
  percent: number;
}

/** Counts completed lessons, labs and passed quizzes (best score >= 70). */
export function countCompleted(maps: ProgressMaps): TrackableCounts {
  const lessons = TRACKABLE_LESSON_IDS.filter((id) => maps.lessons[id]).length;
  const labs = TRACKABLE_LAB_IDS.filter((id) => maps.labs[id]).length;
  const quizzes = TRACKABLE_QUIZ_IDS.filter(
    (id) => (maps.quizzes[id] ?? 0) >= QUIZ_PASS_SCORE,
  ).length;
  const completed = lessons + labs + quizzes;
  const total = TOTAL_TRACKABLE_ITEMS;

  return {
    lessons,
    labs,
    quizzes,
    completed,
    total,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}
