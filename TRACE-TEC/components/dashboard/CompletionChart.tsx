"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface CompletionDatum {
  label: string;
  shortLabel: string;
  completion: number;
  color: string;
}

interface CompletionChartProps {
  data: CompletionDatum[];
}

interface TooltipPayloadItem {
  payload?: CompletionDatum;
}

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  const datum = payload[0]?.payload;
  if (!datum) return null;

  return (
    <div className="rounded-xl border border-ytt-line-strong bg-ytt-mid px-3.5 py-2.5 shadow-[0_18px_40px_-18px_rgba(12,42,71,0.28)] dark:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)]">
      <p className="text-xs font-semibold text-ytt-text">{datum.label}</p>
      <p className="mt-1 font-mono text-[11px] text-ytt-sky">
        {datum.completion}% complete
      </p>
    </div>
  );
}

/**
 * Per-module completion bar chart. Loaded with next/dynamic (ssr: false) from
 * DashboardView so Recharts never runs during server rendering.
 */
export default function CompletionChart({ data }: CompletionChartProps) {
  return (
    <div
      className="scrollbar-slim overflow-x-auto pb-1"
      role="img"
      aria-label="Completion by module"
    >
      {/* Keep a minimum plot width so seven category labels never collide
          on narrow screens; the wrapper scrolls horizontally instead. */}
      <div className="h-[260px] w-full min-w-[540px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 12, right: 8, left: -20, bottom: 0 }}
            barCategoryGap="28%"
          >
            <CartesianGrid
              strokeDasharray="3 4"
              vertical={false}
              stroke="var(--ytt-chart-grid)"
            />
            <XAxis
              dataKey="shortLabel"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--ytt-chart-axis)", fontSize: 11 }}
              interval={0}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--ytt-chart-axis-muted)", fontSize: 10 }}
              tickFormatter={(value: number) => `${value}%`}
            />
            <Tooltip
              cursor={{ fill: "var(--ytt-chart-cursor)" }}
              content={<ChartTooltip />}
            />
            <Bar dataKey="completion" radius={[6, 6, 2, 2]} maxBarSize={44}>
              {data.map((entry) => (
                <Cell key={entry.label} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
