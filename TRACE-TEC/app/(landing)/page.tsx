import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  Clock3,
  Database,
  FileText,
  Hash,
  Layers,
  ListChecks,
  Lock,
  Route,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  Trophy,
} from "lucide-react";
import { TraceTecLogo } from "@/components/brand/TraceTecLogo";
import { YttLogo } from "@/components/brand/YttLogo";
import { ArtifactViewer } from "@/components/lab/ArtifactViewer";
import { FlowShowcase } from "@/components/landing/FlowShowcase";
import { ProgressBar } from "@/components/layout/ProgressBar";
import { ModuleGrid } from "@/components/modules/ModuleGrid";
import { getAllModules } from "@/lib/course/data";
import { highlightCode } from "@/lib/shiki";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Trace TEC — Visual Digital Forensics Course" },
  description:
    "Read the evidence. Reconstruct the story. Trace TEC is a visual, hands-on digital forensics course from YTT Global's Project TEC — start with Module 01 free.",
};

const HERO_TERMINAL = `$ sudo dcfldd if=/dev/sdb of=evidence-usb-01.img hash=sha256
records in:  8192   records out: 8192
[ok] Write blocker: source is read-only

$ sha256sum evidence-usb-01.img
017e84d2cdd5c32b0843e0cef332e362b39742184bf6f7f3eebc5ed0589f492e  evidence-usb-01.img
[ok] Digest matches chain-of-custody.txt`;

const WORKFLOW_POINTS = [
  "Collect the most volatile evidence first",
  "Acquire through a write blocker, never the original",
  "Verify SHA-256 hashes before you analyze a byte",
  "Document every custody transfer as it happens",
];

const LAB_STEPS = [
  {
    number: "01",
    label: "Briefing",
    detail: "Secure the scene and document the seized USB drive",
    Icon: FileText,
  },
  {
    number: "02",
    label: "Inspect artifact",
    detail: "Confirm the write-blocker wiring before acquisition",
    Icon: Lock,
  },
  {
    number: "03",
    label: "Run command",
    detail: "Compute the SHA-256 digest in a simulated terminal",
    Icon: Terminal,
  },
  {
    number: "04",
    label: "Checkpoint",
    detail: "Explain what a matching digest proves — and what it does not",
    Icon: Target,
  },
  {
    number: "05",
    label: "Explore workflow",
    detail: "Trace the acquisition into the full investigative DAG",
    Icon: Route,
  },
];

export default async function LandingPage() {
  const [{ modules }, terminalHtml] = await Promise.all([
    getAllModules(),
    highlightCode(HERO_TERMINAL, "bash"),
  ]);

  const availableModules = modules.filter(
    (module) => module.status === "available",
  ).length;
  const readinessQuestions = modules.reduce(
    (total, module) => total + module.quiz.questions.length,
    0,
  );

  const heroStats = [
    { value: String(modules.length), label: "Forensic disciplines" },
    { value: String(availableModules), label: "Guided labs available" },
    { value: "5", label: "Interactive step types" },
    { value: String(readinessQuestions), label: "Readiness questions" },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="section-shell pt-5 sm:pt-8">
        <div className="hero-gradient-container relative overflow-hidden rounded-[28px] border border-ytt-line">
          <div
            className="hero-dots-overlay pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-28 -right-20 size-[420px] rounded-full bg-ytt-accent/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-24 size-[360px] rounded-full bg-ytt-blue/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-12 px-5 py-12 sm:px-8 sm:py-14 md:px-11 md:py-16 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-10 lg:px-14 lg:py-20">
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-ytt-line-strong bg-ytt-pill/80 px-3.5 py-1.5 text-xs font-medium text-ytt-sky backdrop-blur">
                <Sparkles className="size-3.5 text-ytt-accent" aria-hidden="true" />
                Project TEC · Visual digital forensics
                <span className="text-ytt-muted">by YTT Global</span>
              </div>

              <h1 className="mt-6 text-[2.45rem] leading-[1.04] font-bold tracking-[-0.03em] text-ytt-text sm:text-5xl lg:text-[3.45rem]">
                Read the evidence.
                <span className="mt-1 block bg-gradient-to-r from-ytt-accent via-ytt-sky to-ytt-blue bg-clip-text text-transparent">
                  Reconstruct the story.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ytt-body sm:text-lg">
                Trace TEC teaches the forensic mindset before the tools. Work
                through bit-stream acquisitions, interactive memory maps,
                filesystem trees and investigative workflows — and prove every
                step you take.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/modules/mod-01-foundations"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-ytt-accent px-6 text-sm font-semibold text-ytt-accent-ink shadow-[0_18px_44px_-18px_rgba(50,173,224,0.95)] transition-all hover:-translate-y-0.5 hover:bg-ytt-accent-hover focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-page focus-visible:outline-none"
                >
                  Start Module 01
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/modules/mod-01-foundations/lab/lab-01-first-acquisition"
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-ytt-line-strong bg-ytt-page/50 px-5 text-sm font-semibold text-ytt-text backdrop-blur transition-colors hover:border-ytt-accent/50 hover:bg-ytt-high/60 focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-page focus-visible:outline-none"
                >
                  <Terminal className="size-4 text-ytt-accent" aria-hidden="true" />
                  Open the first lab
                </Link>
              </div>

              <dl className="mt-9 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="block font-mono text-2xl leading-none font-bold text-ytt-text">
                        {stat.value}
                      </span>
                      <span className="mt-1.5 block text-[11px] leading-snug text-ytt-muted">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Hero terminal mock */}
            <div className="relative lg:pl-4">
              <div className="animate-float-slow rounded-2xl border border-ytt-line-strong bg-[#050D1A]/95 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.95)] backdrop-blur">
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="size-2.5 rounded-full bg-[#FB7185]/80" />
                      <span className="size-2.5 rounded-full bg-[#FBBF24]/80" />
                      <span className="size-2.5 rounded-full bg-[#34D399]/80" />
                    </span>
                    <span className="font-mono text-[11px] tracking-wide text-zinc-400">
                      case-tec-042 — acquisition
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    verified
                  </span>
                </div>

                <div
                  className="hero-terminal px-4 py-4 sm:px-5"
                  // Shiki output is trusted, syntax-highlighted static text.
                  dangerouslySetInnerHTML={{ __html: terminalHtml }}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-white/[0.02] px-4 py-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-zinc-400">
                    <Hash className="size-3.5 text-[#32ADE0]" aria-hidden="true" />
                    SHA-256 · 017e84d2…589f492e
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-emerald-300/90">
                    <CheckCircle2 className="size-3.5" aria-hidden="true" />
                    Chain of custody sealed
                  </span>
                </div>
              </div>

              <div className="animate-float absolute -top-5 -right-2 hidden items-center gap-2 rounded-xl border border-ytt-line-strong bg-ytt-mid/95 px-3.5 py-2.5 shadow-[0_20px_50px_-22px_rgba(0,0,0,0.95)] backdrop-blur sm:flex">
                <span className="grid size-8 place-items-center rounded-lg border border-emerald-600/30 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
                  <ShieldCheck className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-ytt-text">
                    Integrity check passed
                  </p>
                  <p className="font-mono text-[10px] text-ytt-muted">
                    source hash = image hash
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Discipline strip */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-2 text-xs text-ytt-muted">
          <span className="inline-flex items-center gap-1.5">
            <Database className="size-3.5 text-ytt-blue" aria-hidden="true" />
            Disk &amp; file systems
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers className="size-3.5 text-violet-600 dark:text-[#A78BFA]" aria-hidden="true" />
            Volatile memory
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Route className="size-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            Network traffic
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Target className="size-3.5 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            Malware behaviour
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BadgeCheck className="size-3.5 text-ytt-accent" aria-hidden="true" />
            Reporting &amp; testimony
          </span>
        </div>
      </section>

      {/* ── Curriculum ───────────────────────────────────────────────── */}
      <section id="modules" className="section-shell scroll-mt-20 py-16 sm:py-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-ytt-accent uppercase">
              Curriculum
            </p>
            <h2 className="mt-3 text-3xl leading-[1.12] font-bold tracking-tight text-ytt-text sm:text-4xl">
              Seven disciplines.
              <span className="text-ytt-sky"> One investigative thread.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ytt-body">
              Begin with the foundations that make every later finding
              defensible. Each module pairs a focused theory lesson with a
              hands-on lab and a readiness check.
            </p>
          </div>

          <div className="w-full max-w-sm rounded-2xl border border-ytt-line bg-ytt-mid/70 p-4">
            <ProgressBar label="Your course progress" />
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="text-xs text-ytt-muted">
                Lessons, labs and passed readiness checks
              </span>
              <Link
                href="/dashboard"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-ytt-accent hover:text-ytt-sky"
              >
                Dashboard
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <ModuleGrid modules={modules} />
      </section>

      {/* ── Investigation workflow ───────────────────────────────────── */}
      <section className="border-y border-ytt-line bg-ytt-low/45">
        <div className="section-shell py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-ytt-accent uppercase">
                The investigative workflow
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl leading-[1.12] font-bold tracking-tight text-ytt-text sm:text-4xl">
                A path you can defend in court.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ytt-body">
                Forensics is not a single action. It is a repeatable sequence
                from seizure to testimony — and every step leaves a record.
                Click through the interactive flow to see what each stage
                demands, then compare how the same discipline holds across
                disk, memory, network and malware work.
              </p>
            </div>

            <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {WORKFLOW_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 rounded-xl border border-ytt-line bg-ytt-mid/60 px-3.5 py-2.5 text-[13px] leading-snug text-ytt-body"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-ytt-accent"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <FlowShowcase />
          </div>
        </div>
      </section>

      {/* ── Lab spotlight ────────────────────────────────────────────── */}
      <section className="section-shell py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-ytt-accent uppercase">
              Hands-on lab · Module 01
            </p>
            <h2 className="mt-3 text-3xl leading-[1.12] font-bold tracking-tight text-ytt-text sm:text-4xl">
              Your first acquisition,
              <span className="text-ytt-sky"> step by step.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ytt-body">
              A USB drive was seized from a finance workstation after an alert
              fired at 02:13 UTC. In five guided steps you will preserve it,
              verify its image and explain what the hash proves.
            </p>

            <ol className="mt-7 space-y-2.5">
              {LAB_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="group flex items-start gap-3.5 rounded-xl border border-ytt-line bg-ytt-mid/60 px-3.5 py-3 transition-colors hover:border-ytt-line-strong"
                >
                  <span
                    className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-ytt-line bg-ytt-pill font-mono text-[11px] font-semibold text-ytt-accent"
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-ytt-text">
                      <step.Icon
                        className="size-3.5 text-ytt-sky"
                        aria-hidden="true"
                      />
                      {step.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-ytt-body">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/modules/mod-01-foundations/lab/lab-01-first-acquisition"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-ytt-accent px-6 text-sm font-semibold text-ytt-accent-ink shadow-[0_18px_44px_-18px_rgba(50,173,224,0.95)] transition-all hover:-translate-y-0.5 hover:bg-ytt-accent-hover focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-page focus-visible:outline-none"
              >
                <Trophy className="size-4" aria-hidden="true" />
                Start the lab
              </Link>
              <Link
                href="/modules/mod-01-foundations/theory/lesson-01-intro"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-ytt-line bg-ytt-low px-5 text-sm font-semibold text-ytt-body transition-colors hover:border-ytt-line-strong hover:text-ytt-text focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
              >
                Read the theory first
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-ytt-muted">
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="size-3.5" aria-hidden="true" />
                20 minutes · guided
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ListChecks className="size-3.5" aria-hidden="true" />
                Graded checkpoint
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                No setup required
              </span>
            </div>
          </div>

          <div className="relative">
            <div
              className="pointer-events-none absolute -inset-6 rounded-[32px] bg-ytt-glow opacity-80"
              aria-hidden="true"
            />
            <ArtifactViewer
              className="relative"
              src="/artifacts/lab-01-write-blocker.svg"
              title="Write-blocker setup — Case TEC 042"
              eyebrow="Lab exhibit preview"
              caption="The seized drive connects to the blocked port; your workstation sees only the read-only port. Inspect the exhibit inside step 02 of the lab."
            />
          </div>
        </div>
      </section>

      {/* ── Project TEC band + final CTA ─────────────────────────────── */}
      <section className="section-shell pb-16 sm:pb-24">
        <div className="hero-gradient-container relative overflow-hidden rounded-[28px] border border-ytt-line px-5 py-12 text-center sm:px-10 sm:py-16">
          <div
            className="hero-dots-overlay pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-ytt-accent/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <TraceTecLogo size="md" />
              <span className="text-ytt-muted/70" aria-hidden="true">
                ×
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-ytt-line bg-ytt-page/50 px-3 py-1.5">
                <YttLogo className="h-auto w-[92px]" aria-label="YTT Global" />
              </span>
            </div>

            <p className="mt-6 text-[11px] font-semibold tracking-[0.2em] text-ytt-accent uppercase">
              Part of Project TEC at YTT Global
            </p>
            <h2 className="mt-3 text-3xl leading-[1.12] font-bold tracking-tight text-ytt-text sm:text-4xl">
              Start with the evidence in front of you.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ytt-body">
              Work through a focused lesson, a synthetic-data lab, and a
              readiness check in each module. Progress stays in this browser
              and is not synced or verified.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/modules/mod-01-foundations"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-ytt-accent px-6 text-sm font-semibold text-ytt-accent-ink shadow-[0_18px_44px_-18px_rgba(50,173,224,0.95)] transition-all hover:-translate-y-0.5 hover:bg-ytt-accent-hover focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ytt-page focus-visible:outline-none"
              >
                Begin Module 01
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-ytt-line-strong bg-ytt-page/50 px-5 text-sm font-semibold text-ytt-text backdrop-blur transition-colors hover:border-ytt-accent/50 hover:bg-ytt-high/60 focus-visible:ring-2 focus-visible:ring-ytt-accent focus-visible:outline-none"
              >
                View learner dashboard
              </Link>
            </div>

            <a
              href="https://ytt.global/project-tec"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-1.5 text-xs font-medium text-ytt-muted transition-colors hover:text-ytt-accent"
            >
              Explore the full Project TEC platform at ytt.global
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
