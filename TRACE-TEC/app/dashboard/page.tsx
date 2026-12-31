import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DashboardView } from "@/components/dashboard/DashboardView";
import { getAllModules, getDashboardData } from "@/lib/course/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Learner dashboard",
  description:
    "Track your Trace TEC progress across lessons, guided labs and readiness checks.",
};

export default async function DashboardPage() {
  const [data, { modules }] = await Promise.all([
    getDashboardData(),
    getAllModules(),
  ]);

  return (
    <div className="relative overflow-hidden">
      <div
        className="bg-ytt-grid pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div className="section-shell relative py-8 sm:py-10">
        <Link
          href="/#modules"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ytt-muted transition-colors hover:text-ytt-accent"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to curriculum
        </Link>
        <div className="mt-5">
          <DashboardView data={data} modules={modules} />
        </div>
      </div>
    </div>
  );
}
