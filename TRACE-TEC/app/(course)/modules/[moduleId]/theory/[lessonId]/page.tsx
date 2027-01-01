import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Clock3 } from "lucide-react";
import { LessonFooter } from "@/components/course/LessonFooter";
import { ModuleSidebar } from "@/components/layout/ModuleSidebar";
import { LessonContent } from "@/components/mdx/LessonContent";
import { getAllModules, getLesson, getModuleByIdOrSlug } from "@/lib/course/data";
import { ACCENT_STYLES } from "@/lib/course/theme";
import { cn } from "@/lib/utils";

interface LessonPageProps {
  params: Promise<{ moduleId: string; lessonId: string }>;
}

export async function generateStaticParams() {
  const { modules } = await getAllModules();
  return modules.flatMap((module) =>
    [module.id, module.slug].flatMap((moduleId) =>
      module.lessons.flatMap((lesson) => [
        { moduleId, lessonId: lesson.id },
        { moduleId, lessonId: lesson.slug },
      ]),
    ),
  );
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { moduleId, lessonId } = await params;
  const detail = await getLesson(moduleId, lessonId);
  if (!detail) return { title: "Lesson not found" };
  return {
    title: `${detail.lesson.title} · ${detail.module.shortTitle}`,
    description: detail.lesson.summary,
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { moduleId, lessonId } = await params;
  const [detail, moduleResult] = await Promise.all([
    getLesson(moduleId, lessonId),
    getModuleByIdOrSlug(moduleId),
  ]);

  const courseModule = moduleResult.module;
  if (!detail || !courseModule || detail.module.id !== courseModule.id) notFound();

  const { lesson } = detail;
  const accent = ACCENT_STYLES[courseModule.accent];

  // Work out what the learner should do after this lesson.
  const lessonIndex = courseModule.lessons.findIndex((item) => item.id === lesson.id);
  const nextLesson =
    lessonIndex >= 0 ? courseModule.lessons[lessonIndex + 1] : undefined;
  const firstLab = courseModule.labs[0];

  let nextHref = `/modules/${courseModule.id}/quiz/${courseModule.quiz.id}`;
  let nextKind = "Readiness check";
  let nextTitle = courseModule.quiz.title;

  if (nextLesson) {
    nextHref = `/modules/${courseModule.id}/theory/${nextLesson.id}`;
    nextKind = "Theory";
    nextTitle = nextLesson.title;
  } else if (firstLab) {
    nextHref = `/modules/${courseModule.id}/lab/${firstLab.id}`;
    nextKind = "Guided lab";
    nextTitle = firstLab.title;
  }

  return (
    <div className="section-shell py-8 sm:py-10">
      <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]">
        <ModuleSidebar
          module={courseModule}
          activeId={lesson.id}
          className="hidden lg:block"
        />

        <div className="min-w-0">
          <div className="mb-5 lg:hidden">
            <ModuleSidebar module={courseModule} activeId={lesson.id} />
          </div>

          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ytt-muted"
          >
            <Link
              href="/#modules"
              className="inline-flex items-center gap-1 transition-colors hover:text-ytt-accent"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              All modules
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/modules/${courseModule.id}`}
              className="transition-colors hover:text-ytt-accent"
            >
              Module {courseModule.number} · {courseModule.shortTitle}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ytt-body">Theory</span>
          </nav>

          <header className="mt-5 overflow-hidden rounded-2xl border border-ytt-line bg-ytt-mid/80">
            <div
              className={cn(
                "h-1 w-full bg-gradient-to-r",
                accent.gradient,
              )}
              aria-hidden="true"
            />
            <div className="p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase",
                    accent.border,
                    accent.bg,
                    accent.text,
                  )}
                >
                  <BookOpen className="size-3" aria-hidden="true" />
                  Theory lesson
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ytt-line bg-ytt-pill px-2.5 py-1 text-[10px] font-medium text-ytt-sky">
                  <Clock3 className="size-3" aria-hidden="true" />
                  {lesson.estimatedMinutes ?? 10} min read
                </span>
              </div>

              <h1 className="mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-ytt-text sm:text-[2.15rem]">
                {lesson.title}
              </h1>
              {lesson.summary && (
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ytt-body sm:text-[15px]">
                  {lesson.summary}
                </p>
              )}
            </div>
          </header>

          <article className="mt-6 rounded-2xl border border-ytt-line bg-ytt-mid/70 px-5 py-7 sm:px-8 sm:py-9">
            {detail.content.trim().length > 0 ? (
              <LessonContent source={detail.content} />
            ) : (
              <div className="rounded-xl border border-dashed border-ytt-line bg-ytt-low/60 p-6 text-center text-sm text-ytt-body">
                This lesson&apos;s content is being written. Check back soon.
              </div>
            )}
          </article>

          <LessonFooter
            lessonId={lesson.id}
            nextHref={nextHref}
            nextKind={nextKind}
            nextTitle={nextTitle}
          />
        </div>
      </div>
    </div>
  );
}
