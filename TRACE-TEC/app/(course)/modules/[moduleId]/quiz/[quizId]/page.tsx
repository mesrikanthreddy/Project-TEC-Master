import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ListChecks, Target } from "lucide-react";
import { ModuleSidebar } from "@/components/layout/ModuleSidebar";
import { QuizRunner } from "@/components/quiz/QuizRunner";
import { getAllModules, getModuleByIdOrSlug } from "@/lib/course/data";
import { ACCENT_STYLES } from "@/lib/course/theme";
import { cn } from "@/lib/utils";

interface QuizPageProps {
  params: Promise<{ moduleId: string; quizId: string }>;
}

export async function generateStaticParams() {
  const { modules } = await getAllModules();
  return modules.flatMap((module) =>
    [module.id, module.slug].flatMap((moduleId) => [
      { moduleId, quizId: module.quiz.id },
      { moduleId, quizId: module.quiz.slug },
    ]),
  );
}

export async function generateMetadata({
  params,
}: QuizPageProps): Promise<Metadata> {
  const { moduleId, quizId } = await params;
  const { module } = await getModuleByIdOrSlug(moduleId);
  if (!module || (module.quiz.id !== quizId && module.quiz.slug !== quizId)) {
    return { title: "Readiness check not found" };
  }
  return {
    title: `${module.quiz.title} · ${module.shortTitle}`,
    description: module.quiz.description,
  };
}

export default async function QuizPage({ params }: QuizPageProps) {
  const { moduleId, quizId } = await params;
  const { module } = await getModuleByIdOrSlug(moduleId);

  if (
    !module ||
    (module.quiz.id !== quizId && module.quiz.slug !== quizId)
  ) {
    notFound();
  }

  const accent = ACCENT_STYLES[module.accent];

  return (
    <div className="section-shell py-8 sm:py-10">
      <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]">
        <ModuleSidebar
          module={module}
          activeId={module.quiz.id}
          className="hidden lg:block"
        />

        <div className="min-w-0">
          <div className="mb-5 lg:hidden">
            <ModuleSidebar module={module} activeId={module.quiz.id} />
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
              href={`/modules/${module.id}`}
              className="transition-colors hover:text-ytt-accent"
            >
              Module {module.number} · {module.shortTitle}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ytt-body">Readiness check</span>
          </nav>

          <header className="mt-5 overflow-hidden rounded-2xl border border-ytt-line bg-ytt-mid/80">
            <div
              className={cn("h-1 w-full bg-gradient-to-r", accent.gradient)}
              aria-hidden="true"
            />
            <div className="flex flex-col gap-4 p-5 sm:p-7 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase",
                    accent.border,
                    accent.bg,
                    accent.text,
                  )}
                >
                  <ListChecks className="size-3" aria-hidden="true" />
                  Readiness check
                </span>
                <h1 className="mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-ytt-text sm:text-[2.15rem]">
                  {module.quiz.title}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-ytt-body sm:text-[15px]">
                  {module.quiz.description}
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-ytt-line bg-ytt-page/60 px-3 py-2 text-xs text-ytt-body">
                <Target
                  className="size-3.5 text-ytt-accent"
                  aria-hidden="true"
                />
                {module.quiz.questions.length} questions ·{" "}
                {module.quiz.passingScore}% to pass
              </span>
            </div>
          </header>

          <div className="mt-6">
            <QuizRunner
              quiz={module.quiz}
              moduleId={module.id}
              moduleTitle={module.shortTitle}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
