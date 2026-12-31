/**
 * Shared domain types for Trace TEC.
 * These types are intentionally free of server-only imports so they can be
 * used from client components, route handlers, and MDX pages.
 */

export type StepType =
  | "instruction"
  | "screenshot"
  | "command"
  | "checkpoint"
  | "diagram";

export type DiagramKey =
  | "investigation-flow"
  | "filesystem-tree"
  | "memory-map";

export interface LabCommand {
  /** The command the learner runs in the simulated terminal. */
  input: string;
  /** Expected terminal output, revealed line by line. */
  expected: string;
}

export interface LabCheckpoint {
  question: string;
  /** Use "|" to separate accepted answers, e.g. "integrity|evidence integrity". */
  answer: string;
  hint?: string;
}

export interface LabStep {
  id: string;
  title: string;
  type: StepType;
  content: string;
  screenshot?: string;
  command?: LabCommand;
  checkpoint?: LabCheckpoint;
  diagram?: DiagramKey | string;
}

export type LabAnswers = Record<string, string>;

export interface LabScoreResult {
  score: number;
  correct: number;
  total: number;
  results: Array<{ stepId: string; correct: boolean }>;
}

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export interface Quiz {
  id: string;
  slug: string;
  moduleSlug: string;
  title: string;
  description: string;
  passingScore: number;
  questions: QuizQuestion[];
}

export type ModuleStatus = "available" | "in-development";

export type ModuleAccent =
  | "cyan"
  | "blue"
  | "violet"
  | "emerald"
  | "rose"
  | "amber"
  | "slate";

export type FlowModule = "disk" | "memory" | "network" | "malware";

export interface ModuleMeta {
  /** Stable id, e.g. "mod-01-foundations". */
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  order: number;
  description: string;
  summary: string;
  status: ModuleStatus;
  level: string;
  duration: string;
  accent: ModuleAccent;
  /** Lucide icon key resolved by the UI. */
  icon: string;
  objectives: string[];
  tools: string[];
  topics: string[];
}

export interface LessonSummary {
  id: string;
  moduleId: string;
  moduleSlug?: string;
  slug: string;
  title: string;
  order: number;
  summary?: string;
  estimatedMinutes?: number;
}

export interface LabSummary {
  id: string;
  moduleId: string;
  moduleSlug?: string;
  slug: string;
  title: string;
  order: number;
  artifactUrl?: string | null;
  summary?: string;
  estimatedMinutes?: number;
  difficulty?: string;
  stepCount?: number;
}

export interface CourseModule extends ModuleMeta {
  lessons: LessonSummary[];
  labs: LabSummary[];
  quiz: Quiz;
}

export interface ModuleDetail {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  accent: ModuleAccent;
}

export interface LessonDetail {
  lesson: LessonSummary;
  module: ModuleDetail;
  content: string;
  source: DataSource;
}

export interface LabDetail {
  lab: LabSummary;
  module: ModuleDetail;
  steps: LabStep[];
  source: DataSource;
}

export type DataSource = "catalog" | "browser-local";

export interface ProgressRecord {
  id: string;
  lessonId: string | null;
  labId: string | null;
  completed: boolean;
  completedAt: string | null;
}

export interface SubmissionRecord {
  id: string;
  labId: string;
  score: number | null;
  createdAt: string;
}

export interface ProgressSummary {
  lessonsCompleted: number;
  labsCompleted: number;
  submissionsCount: number;
}

export interface ProgressResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: "STUDENT" | "INSTRUCTOR";
  } | null;
  progress: ProgressRecord[];
  submissions: SubmissionRecord[];
  summary: ProgressSummary;
  source: DataSource;
}

export interface DashboardData {
  user: { name: string };
}

export interface LabSubmitResponse {
  submissionId: string | null;
  persisted: false;
  score: number;
  correct: number;
  total: number;
  results: Array<{ stepId: string; correct: boolean }>;
  passed: boolean;
  source: "catalog";
}

/** Shape returned by GET /api/modules. */
export interface ModulesApiResponse {
  modules: CourseModule[];
  source: "catalog";
  count: number;
}
