import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bug,
  CheckCircle2,
  Clock3,
  Compass,
  FileText,
  HardDrive,
  MemoryStick,
  Microscope,
  Network,
  Smartphone,
  Target,
  Wrench,
} from "lucide-react";
import { ModuleOutline } from "@/components/modules/ModuleOutline";
import { ModuleSidebar } from "@/components/layout/ModuleSidebar";
import { ModuleWorkspacePreview } from "@/components/modules/ModuleWorkspacePreview";
import { getAllModules, getModuleByIdOrSlug } from "@/lib/course/data";
import { ACCENT_STYLES } from "@/lib/course/theme";
import { cn } from "@/lib/utils";

/** Static icon switch so the hero icon is never created during render. */
function ModuleHeroIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "hard-drive":
      return <HardDrive className={className} aria-hidden="true" />;
    case "memory-stick":
      return <MemoryStick className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "bug":
      return <Bug className={className} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "file-text":
      return <FileText className={className} aria-hidden="true" />;
    default:
      return <Compass className={className} aria-hidden="true" />;
  }
}

interface ModulePageProps {
  params: Promise<{ moduleId: string }>;
}

export async function generateStaticParams() {
  const { modules } = await getAllModules();
  return modules.flatMap((module) => [
    { moduleId: module.id },
    { moduleId: module.slug },
  ]);
}

export async function generateMetadata({
  params,
}: ModulePageProps): Promise<Metadata> {
  const { moduleId } = await params;
  const { module } = await getModuleByIdOrSlug(moduleId);
  if (!module) return { title: "Module not found" };
  return {
    title: `${module.title}`,
    description: module.description,
  };
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { moduleId } = await params;
  const [{ module }, { modules }] = await Promise.all([
    getModuleByIdOrSlug(moduleId),
    getAllModules(),
  ]);

  if (!module) notFound();

  const ordered = [...modules].sort((a, b) => a.order - b.order);
  const currentIndex = ordered.findIndex((item) => item.id === module.id);
  const previous = currentIndex > 0 ? ordered[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < ordered.length - 1
      ? ordered[currentIndex + 1]
      : null;

  const accent = ACCENT_STYLES[module.accent];
  const isAvailable = module.status === "available";
  const lesson = module.lessons[0];
  const lab = module.labs[0];
  const primaryHref = lesson
    ? `/modules/${module.id}/theory/${lesson.id}`
    : null;

  return (
    <div className="section-shell py-8 sm:py-10">
      <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]">
        <ModuleSidebar module={module} className="hidden lg:block" />

        <div className="min-w-0 space-y-6">
          <div className="lg:hidden">
            <ModuleSidebar module={module} />
          </div>

          {/* Hero */}
          <section
            className={cn(
              "relative overflow-hidden rounded-[26px] border border-ytt-line bg-ytt-mid",
            )}
          >
            <div
              className={cn(
                "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-90",
                accent.gradient,
              )}
              aria-hidden="true"
            />
            <div
              className="hero-dots-overlay pointer-events-none absolute inset-0 opacity-60"
              aria-hidden="true"
            />
            <div className="relative p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/#modules"
                  className="inline-flex items-center gap-1.5 rounded-full border border-ytt-line bg-ytt-page/50 px-3 py-1 text-[11px] font-medium text-ytt-body transition-colors hover:border-ytt-line-strong hover:text-ytt-text"
                >
                  <ArrowLeft className="size-3" aria-hidden="true" />
                  All modules
                </Link>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide uppercase",
                    isAvailable
                      ? "border-emerald-600/30 dark:border-emerald-400/30 bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-200"
                      : "border-ytt-line bg-ytt-pill text-ytt-sky",
                  )}
                >
                  {isAvailable ? "Lab live" : "Readiness check open"}
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "grid size-12 shrink-0 place-items-center rounded-2xl border",
                        accent.bg,
                        accent.border,
                        accent.text,
                      )}
                      aria-hidden="true"
                    >
                      <ModuleHeroIcon
                        name={module.icon}
                        className="size-6"
                      />
                    </span>
                    <div>
                      <p
                        className={cn(
                          "font-mono text-[11px] font-semibold tracking-[0.2em] uppercase",
                          accent.text,
                        )}
                      >
                        Module {module.number}
                      </p>
                      <p className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] text-ytt-muted">
                        <span className="inline-flex items-center gap-1">
                          <Clock3 className="size-3.5" aria-hidden="true" />
                          {module.duration}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{module.level}</span>
                      </p>
                    </div>
                  </div>

                  <h1 className="mt-5 text-3xl leading-[1.08] font-bold tracking-tight text-ytt-text sm:text-[2.6rem]">
                    {module.title}
                  </h1>
                  <p className="mt-4 text-base leading-relaxed text-ytt-body">
                    {module.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {isAvailable && primaryHref ? (
                      <Link
                        href={primaryHref}
                        className="inline-flex h-11 items-center gap-2 rounded-xl bg-ytt-accent px-5 text-sm font-semibold text-ytt-accent-ink shadow-[0_14px_34px_-16px_rgba(50,173,224,0.9)] transition-all hover:-translate-y-0.5 hover:bg-ytt-accent-hover focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-mid focus-visible:outline-none"
                      >
                        <BookOpen className="size-4" aria-hidden="true" />
                        Start the lesson
                      </Link>
                    ) : null}
                    {isAvailable && lab ? (
                      <Link
                        href={`/modules/${module.id}/lab/${lab.id}`}
                        className="inline-flex h-11 items-center gap-2 rounded-xl border border-ytt-line-strong bg-ytt-page/50 px-5 text-sm font-semibold text-ytt-text backdrop-blur transition-colors hover:border-ytt-accent/50 hover:bg-ytt-high/60 focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
                      >
                        <Microscope
                          className="size-4 text-ytt-accent"
                          aria-hidden="true"
                        />
                        Open the guided lab
                      </Link>
                    ) : (
                      <Link
                        href={`/modules/${module.id}/quiz/${module.quiz.id}`}
                        className="inline-flex h-11 items-center gap-2 rounded-xl bg-ytt-accent px-5 text-sm font-semibold text-ytt-accent-ink shadow-[0_14px_34px_-16px_rgba(50,173,224,0.9)] transition-all hover:-translate-y-0.5 hover:bg-ytt-accent-hover focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-mid focus-visible:outline-none"
                      >
                        <Target className="size-4" aria-hidden="true" />
                        Take the readiness check
                      </Link>
                    )}
                    <Link
                      href={`/modules/${module.id}/quiz/${module.quiz.id}`}
                      className="inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium text-ytt-body transition-colors hover:bg-ytt-high/60 hover:text-ytt-text focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
                    >
                      Readiness check
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <dl className="grid shrink-0 grid-cols-3 gap-2 md:w-[230px] md:grid-cols-1">
                  <div className="rounded-xl border border-ytt-line bg-ytt-page/55 px-3.5 py-3 backdrop-blur">
                    <dt className="text-[10px] font-semibold tracking-[0.16em] text-ytt-muted uppercase">
                      Lessons
                    </dt>
                    <dd className="mt-1 font-mono text-xl leading-none font-bold text-ytt-text">
                      {module.lessons.length}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-ytt-line bg-ytt-page/55 px-3.5 py-3 backdrop-blur">
                    <dt className="text-[10px] font-semibold tracking-[0.16em] text-ytt-muted uppercase">
                      Guided labs
                    </dt>
                    <dd className="mt-1 font-mono text-xl leading-none font-bold text-ytt-text">
                      {module.labs.length}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-ytt-line bg-ytt-page/55 px-3.5 py-3 backdrop-blur">
                    <dt className="text-[10px] font-semibold tracking-[0.16em] text-ytt-muted uppercase">
                      Check questions
                    </dt>
                    <dd className="mt-1 font-mono text-xl leading-none font-bold text-ytt-text">
                      {module.quiz.questions.length}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          {/* Outline */}
          <ModuleOutline module={module} />

          {/* Objectives / topics / tools */}
          <section className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-ytt-line bg-ytt-mid/70 p-5 sm:p-6">
              <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
                <Target className="size-3.5 text-ytt-accent" aria-hidden="true" />
                What you will be able to do
              </p>
              <h2 className="mt-1.5 text-lg font-bold tracking-tight text-ytt-text">
                Learning objectives
              </h2>
              <ul className="mt-4 space-y-3">
                {module.objectives.map((objective) => (
                  <li
                    key={objective}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ytt-body"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-ytt-accent"
                      aria-hidden="true"
                    />
                    {objective}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-ytt-line bg-ytt-mid/70 p-5 sm:p-6">
                <p className="text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
                  Topics covered
                </p>
                <h2 className="mt-1.5 text-lg font-bold tracking-tight text-ytt-text">
                  Syllabus focus
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {module.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-lg border border-ytt-line bg-ytt-low/60 px-2.5 py-1 text-xs font-medium text-ytt-sky"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-ytt-line bg-ytt-mid/70 p-5 sm:p-6">
                <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
                  <Wrench className="size-3.5 text-ytt-sky" aria-hidden="true" />
                  Tools you will meet
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {module.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-ytt-line bg-ytt-pill px-2.5 py-1 font-mono text-[11px] text-ytt-sky"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Preview workspace for in-development modules */}
          {!isAvailable && <ModuleWorkspacePreview slug={module.slug} />}

          {/* Prev / next */}
          <nav
            aria-label="Module navigation"
            className="grid gap-3 sm:grid-cols-2"
          >
            {previous ? (
              <Link
                href={`/modules/${previous.id}`}
                className="group flex items-center gap-3 rounded-2xl border border-ytt-line bg-ytt-low/60 p-4 transition-colors hover:border-ytt-line-strong hover:bg-ytt-mid/70 focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
              >
                <ArrowLeft
                  className="size-4 shrink-0 text-ytt-muted transition-transform group-hover:-translate-x-0.5 group-hover:text-ytt-accent"
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-[0.16em] text-ytt-muted uppercase">
                    Previous · Module {previous.number}
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-semibold text-ytt-text">
                    {previous.title}
                  </span>
                </span>
              </Link>
            ) : (
              <span aria-hidden="true" className="hidden sm:block" />
            )}
            {next ? (
              <Link
                href={`/modules/${next.id}`}
                className="group flex items-center justify-end gap-3 rounded-2xl border border-ytt-line bg-ytt-low/60 p-4 text-right transition-colors hover:border-ytt-line-strong hover:bg-ytt-mid/70 focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
              >
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-[0.16em] text-ytt-muted uppercase">
                    Next · Module {next.number}
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-semibold text-ytt-text">
                    {next.title}
                  </span>
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-ytt-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ytt-accent"
                  aria-hidden="true"
                />
              </Link>
            ) : null}
          </nav>
        </div>
      </div>
    </div>
  );
}
