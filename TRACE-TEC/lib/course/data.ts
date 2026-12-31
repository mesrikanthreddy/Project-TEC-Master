import type {
  CourseModule,
  DashboardData,
  LabDetail,
  LabStep,
  LessonDetail,
  ModuleDetail,
  ProgressResponse,
} from "@/lib/types";
import {
  CATALOG_LABS,
  CATALOG_LESSONS,
  LESSON_CONTENT_PATHS,
  MODULES_CATALOG,
  findCatalogLab,
  findCatalogLesson,
  getAllCatalogCourseModules,
  getCatalogCourseModule,
  getCatalogLabById,
  getCatalogLabSteps,
} from "./catalog";
import { readContentFile } from "./content";

function moduleDetailFromMeta(meta: {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  accent: ModuleDetail["accent"];
}): ModuleDetail {
  return {
    id: meta.id,
    slug: meta.slug,
    number: meta.number,
    title: meta.title,
    shortTitle: meta.shortTitle,
    accent: meta.accent,
  };
}

function emptyProgressResponse(): ProgressResponse {
  return {
    user: null,
    progress: [],
    submissions: [],
    summary: { lessonsCompleted: 0, labsCompleted: 0, submissionsCount: 0 },
    source: "browser-local",
  };
}

export async function getAllModules(): Promise<{
  modules: CourseModule[];
  source: "catalog";
}> {
  return { modules: getAllCatalogCourseModules(), source: "catalog" };
}

export async function getModuleByIdOrSlug(idOrSlug: string): Promise<{
  module: CourseModule | null;
  source: "catalog";
}> {
  return { module: getCatalogCourseModule(idOrSlug), source: "catalog" };
}

export async function getLesson(
  moduleIdOrSlug: string,
  lessonIdOrSlug: string,
): Promise<LessonDetail | null> {
  const match = findCatalogLesson(moduleIdOrSlug, lessonIdOrSlug);
  if (!match) return null;

  const contentPath = LESSON_CONTENT_PATHS[match.lesson.id];
  if (!contentPath) {
    throw new Error(`No bundled lesson content is configured for ${match.lesson.id}`);
  }

  return {
    lesson: match.lesson,
    module: moduleDetailFromMeta(match.meta),
    content: await readContentFile(contentPath),
    source: "catalog",
  };
}

export async function getLab(
  moduleIdOrSlug: string,
  labIdOrSlug: string,
): Promise<LabDetail | null> {
  const match = findCatalogLab(moduleIdOrSlug, labIdOrSlug);
  if (!match) return null;

  const steps = getCatalogLabSteps(match.lab.id);
  if (!steps) {
    throw new Error(`No bundled steps are configured for ${match.lab.id}`);
  }

  return {
    lab: match.lab,
    module: moduleDetailFromMeta(match.meta),
    steps,
    source: "catalog",
  };
}

export async function resolveLabForScoring(
  labIdOrSlug: string,
): Promise<{
  steps: LabStep[];
  source: "catalog";
} | null> {
  const match = getCatalogLabById(labIdOrSlug);
  if (!match) return null;

  const steps = getCatalogLabSteps(match.lab.id);
  if (!steps) {
    throw new Error(`No bundled steps are configured for ${match.lab.id}`);
  }

  return { steps, source: "catalog" };
}

export async function getProgressSnapshot(): Promise<ProgressResponse> {
  return emptyProgressResponse();
}

export async function getDashboardData(): Promise<DashboardData> {
  return { user: { name: "Learner" } };
}

export const TRACKABLE_ITEMS = {
  lessons: CATALOG_LESSONS.map((lesson) => lesson.id),
  labs: CATALOG_LABS.map((lab) => lab.id),
  quizzes: MODULES_CATALOG.map((module) => `quiz-${module.slug}`),
  total:
    CATALOG_LESSONS.length + CATALOG_LABS.length + MODULES_CATALOG.length,
} as const;
