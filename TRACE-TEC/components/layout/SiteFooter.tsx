import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { TraceTecLogo } from "@/components/brand/TraceTecLogo";
import { YttLogo } from "@/components/brand/YttLogo";

const PROJECT_TEC_URL = "https://ytt.global/project-tec";

const COURSE_LINKS = [
  { href: "/modules/mod-01-foundations", label: "Module 01 · Foundations" },
  {
    href: "/modules/mod-01-foundations/theory/lesson-01-intro",
    label: "Forensic mindset lesson",
  },
  {
    href: "/modules/mod-01-foundations/lab/lab-01-first-acquisition",
    label: "First Acquisition lab",
  },
  {
    href: "/modules/mod-01-foundations/quiz/quiz-foundations",
    label: "Foundations readiness check",
  },
];

const PLATFORM_LINKS = [
  { href: "/dashboard", label: "Learner dashboard" },
  { href: "/admin", label: "Course admin" },
  { href: "/modules/mod-02-disk-forensics", label: "Disk forensics preview" },
  { href: "/modules/mod-03-memory-forensics", label: "Memory forensics preview" },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-ytt-line bg-ytt-low/60">
      <div className="section-shell py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <TraceTecLogo size="md" />
            <p className="mt-4 text-sm leading-relaxed text-ytt-body">
              A visual, hands-on digital forensics course that teaches the
              investigative mindset before the tools — built for the way
              evidence actually behaves.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-ytt-line bg-ytt-pill px-3 py-1.5 text-xs font-medium text-ytt-sky">
              <ShieldCheck className="size-3.5 text-ytt-accent" aria-hidden="true" />
              A Project TEC course by YTT Global
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
              Course
            </h3>
            <ul className="mt-4 space-y-2.5">
              {COURSE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ytt-body transition-colors hover:text-ytt-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ytt-body transition-colors hover:text-ytt-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.18em] text-ytt-muted uppercase">
              Project TEC
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ytt-body">
              Trace TEC lives inside YTT Global&apos;s Project TEC learning
              platform for working engineers.
            </p>
            <a
              href={PROJECT_TEC_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ytt-accent transition-colors hover:text-ytt-sky"
            >
              ytt.global/project-tec
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <div className="mt-6">
              <YttLogo className="h-auto w-[116px]" aria-label="YTT Global" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ytt-line pt-6 text-xs text-ytt-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} YTT Global. All rights reserved.</p>
          <p className="font-mono tracking-wide">
            CASE TEC 042 · EVIDENCE USB-042-9F2A · SHA-256 VERIFIED
          </p>
        </div>
      </div>
    </footer>
  );
}
