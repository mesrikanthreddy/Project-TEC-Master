import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Clock3,
  Download,
  FlaskConical,
  Gauge,
  ListChecks,
} from "lucide-react";
import { StepPlayer } from "@/components/lab/StepPlayer";
import { ModuleSidebar } from "@/components/layout/ModuleSidebar";
import { getAllModules, getLab, getModuleByIdOrSlug } from "@/lib/course/data";
import { ACCENT_STYLES } from "@/lib/course/theme";
import { cn } from "@/lib/utils";

interface LabPageProps {
  params: Promise<{ moduleId: string; labId: string }>;
}

export async function generateStaticParams() {
  const { modules } = await getAllModules();
  return modules.flatMap((module) =>
    [module.id, module.slug].flatMap((moduleId) =>
      module.labs.flatMap((lab) => [
        { moduleId, labId: lab.id },
        { moduleId, labId: lab.slug },
      ]),
    ),
  );
}

export async function generateMetadata({
  params,
}: LabPageProps): Promise<Metadata> {
  const { moduleId, labId } = await params;
  const detail = await getLab(moduleId, labId);
  if (!detail) return { title: "Lab not found" };
  return {
    title: `${detail.lab.title} · ${detail.module.shortTitle}`,
    description: detail.lab.summary,
  };
}

export default async function LabPage({ params }: LabPageProps) {
  const { moduleId, labId } = await params;
  const [detail, moduleResult] = await Promise.all([
    getLab(moduleId, labId),
    getModuleByIdOrSlug(moduleId),
  ]);

  const courseModule = moduleResult.module;
  if (!detail || !courseModule || detail.module.id !== courseModule.id) notFound();

  const { lab, steps } = detail;
  const accent = ACCENT_STYLES[courseModule.accent];

  return (
    <div className="section-shell py-8 sm:py-10">
      <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]">
        <ModuleSidebar
          module={courseModule}
          activeId={lab.id}
          className="hidden lg:block"
        />

        <div className="min-w-0">
          <div className="mb-5 lg:hidden">
            <ModuleSidebar module={courseModule} activeId={lab.id} />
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
            <span className="text-ytt-body">Guided lab</span>
          </nav>

          <header className="mt-5 overflow-hidden rounded-2xl border border-ytt-line bg-ytt-mid/80">
            <div
              className={cn("h-1 w-full bg-gradient-to-r", accent.gradient)}
              aria-hidden="true"
            />
            <div className="flex flex-col gap-5 p-5 sm:p-7 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase",
                    accent.border,
                    accent.bg,
                    accent.text,
                  )}
                >
                  <FlaskConical className="size-3" aria-hidden="true" />
                  Hands-on lab
                </span>
                <h1 className="mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-ytt-text sm:text-[2.15rem]">
                  {lab.title}
                </h1>
                {lab.summary && (
                  <p className="mt-3 text-sm leading-relaxed text-ytt-body sm:text-[15px]">
                    {lab.summary}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 flex-wrap gap-2 lg:flex-col lg:items-stretch">
                <span className="inline-flex items-center gap-2 rounded-xl border border-ytt-line bg-ytt-page/60 px-3 py-2 text-xs text-ytt-body">
                  <ListChecks
                    className="size-3.5 text-ytt-accent"
                    aria-hidden="true"
                  />
                  {steps.length} guided steps
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl border border-ytt-line bg-ytt-page/60 px-3 py-2 text-xs text-ytt-body">
                  <Clock3
                    className="size-3.5 text-ytt-accent"
                    aria-hidden="true"
                  />
                  {lab.estimatedMinutes ?? 20} minutes
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl border border-ytt-line bg-ytt-page/60 px-3 py-2 text-xs text-ytt-body">
                  <Gauge
                    className="size-3.5 text-ytt-accent"
                    aria-hidden="true"
                  />
                  {lab.difficulty ?? "Foundational"}
                </span>
                {lab.artifactUrl && (
                  <a
                    href={lab.artifactUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-xl border border-ytt-line-strong bg-ytt-pill px-3 py-2 text-xs font-medium text-ytt-sky transition-colors hover:border-ytt-accent/50 hover:text-ytt-text"
                  >
                    <Download
                      className="size-3.5 text-ytt-accent"
                      aria-hidden="true"
                    />
                    Evidence artifact
                  </a>
                )}
              </div>
            </div>
          </header>

          <div className="mt-6">
            <StepPlayer
              steps={steps}
              labId={lab.id}
              moduleId={courseModule.id}
              artifactUrl={lab.artifactUrl ?? null}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
