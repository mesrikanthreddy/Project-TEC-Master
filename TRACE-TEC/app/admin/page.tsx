import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical, ListChecks, ShieldCheck } from "lucide-react";
import { getAllModules } from "@/lib/course/data";

export const metadata: Metadata = {
  title: "Course overview",
  description: "Public course structure and learning content for Trace TEC.",
};

export default async function CourseOverviewPage() {
  const { modules } = await getAllModules();
  const ordered = [...modules].sort((a, b) => a.order - b.order);
  const lessonCount = ordered.reduce(
    (total, module) => total + module.lessons.length,
    0,
  );
  const labCount = ordered.reduce(
    (total, module) => total + module.labs.length,
    0,
  );
  const questionCount = ordered.reduce(
    (total, module) => total + module.quiz.questions.length,
    0,
  );

  return (
    <div className="section-shell py-8 sm:py-10">
      <header className="rounded-[26px] border border-ytt-line bg-ytt-mid/80 p-6 sm:p-8">
        <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-ytt-accent uppercase">
          <ShieldCheck className="size-4" aria-hidden="true" />
          Public course overview
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ytt-text sm:text-4xl">
          Trace TEC curriculum
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ytt-body sm:text-base">
          Explore seven digital forensics modules. Progress and practice
          submissions stay in this browser; they are not synced or verified
          credentials.
        </p>
      </header>

      <section
        className="mt-6 grid gap-4 sm:grid-cols-3"
        aria-label="Course content totals"
      >
        {[
          { label: "Modules", value: ordered.length, Icon: BookOpen },
          { label: "Lessons and labs", value: `${lessonCount} / ${labCount}`, Icon: FlaskConical },
          { label: "Readiness questions", value: questionCount, Icon: ListChecks },
        ].map(({ label, value, Icon }) => (
          <div
            key={label}
            className="rounded-2xl border border-ytt-line bg-ytt-mid/75 p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold tracking-[0.16em] text-ytt-muted uppercase">
                {label}
              </p>
              <Icon className="size-4 text-ytt-accent" aria-hidden="true" />
            </div>
            <p className="mt-3 font-mono text-2xl font-bold text-ytt-text">
              {value}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-6 overflow-hidden rounded-2xl border border-ytt-line bg-ytt-mid/75">
        <div className="border-b border-ytt-line px-5 py-4 sm:px-6">
          <h2 className="text-lg font-bold text-ytt-text">Course modules</h2>
          <p className="mt-1 text-xs text-ytt-muted">
            Every module includes a lesson, a guided synthetic-data lab, and a
            readiness check.
          </p>
        </div>
        <ul className="divide-y divide-ytt-line">
          {ordered.map((module) => (
            <li
              key={module.id}
              className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6"
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-ytt-accent uppercase">
                  Module {module.number} · {module.slug}
                </p>
                <h3 className="mt-1 font-semibold text-ytt-text">
                  {module.title}
                </h3>
                <p className="mt-1 text-xs text-ytt-muted">
                  {module.lessons.length} lesson · {module.labs.length} lab ·{" "}
                  {module.quiz.questions.length} questions
                </p>
              </div>
              <Link
                href={`/modules/${module.id}`}
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-ytt-accent hover:text-ytt-sky"
              >
                Open module
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-5 text-xs leading-relaxed text-ytt-muted">
        This overview is public and read-only. There are no learner accounts or
        server-side progress records.
      </p>
    </div>
  );
}
