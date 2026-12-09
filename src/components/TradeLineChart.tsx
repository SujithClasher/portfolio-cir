"use client";

import React, { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Info } from "lucide-react";
import { TradeLineVertical, portfolioData } from "@/data/portfolioData";
import { useAppContext } from "@/components/AppProviders";

type TooltipPayloadEntry = {
  name?: string;
  value?: number;
  color?: string;
  dataKey?: string;
  payload?: {
    period: string;
    primaryLabel: string;
    secondaryLabel: string;
  };
};

function CustomChartTooltip({
  active,
  payload,
  vertical,
}: {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  vertical: TradeLineVertical;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0]?.payload;
  if (!point) return null;

  return (
    <div className="rounded-xl border border-bureau-border bg-white/95 px-3 py-2 text-xs shadow-bureau-elevated backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/95">
      <p className="font-mono text-[11px] font-bold text-bureau-navy dark:text-cyan-300">
        CYCLE: {point.period}
      </p>
      <div className="mt-1 space-y-0.5 font-mono text-[11px]">
        <p className="flex items-center justify-between gap-3 text-slate-700 dark:text-slate-200">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-bureau-cyan" />
            {vertical.primarySeriesName}:
          </span>
          <span className="font-bold tabular-nums">{point.primaryLabel}</span>
        </p>
        <p className="flex items-center justify-between gap-3 text-slate-700 dark:text-slate-200">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-bureau-emerald" />
            {vertical.secondarySeriesName}:
          </span>
          <span className="font-bold tabular-nums">{point.secondaryLabel}</span>
        </p>
      </div>
    </div>
  );
}

export function TradeLineChart({ vertical }: { vertical: TradeLineVertical }) {
  const { theme } = useAppContext();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const gridStroke = theme === "dark" ? "#1E293B" : "#E2E8F0";
  const axisTickColor = theme === "dark" ? "#94A3B8" : "#64748B";

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-bureau-border bg-slate-50/75 p-4 dark:border-slate-800 dark:bg-slate-950/70 sm:p-5">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-bureau-blue dark:text-bureau-cyan">
              LIVE-STYLE MIS VISUALIZATION
            </span>
            <h4 className="mt-0.5 font-display text-sm font-bold text-bureau-navy dark:text-white">
              {vertical.chartTitle}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {vertical.chartSubtitle}
            </p>
          </div>
          <div className="flex items-center gap-3 font-mono text-[10px] text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-bureau-cyan" />
              {vertical.primarySeriesName}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-bureau-emerald" />
              {vertical.secondarySeriesName}
            </span>
          </div>
        </div>

        {/* Recharts container with safe mount guard */}
        <div className="mt-4 h-[230px] w-full min-w-0">
          {!mounted ? (
            <div className="h-full w-full animate-pulse rounded-xl bg-slate-200/70 dark:bg-slate-800/70" />
          ) : vertical.id === "mfi" ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={vertical.chartData}
                margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="mfiPrimaryFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00A6CA" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#00A6CA" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="mfiSecondaryFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={gridStroke}
                  vertical={false}
                />
                <XAxis
                  dataKey="period"
                  tick={{ fill: axisTickColor, fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  domain={[18, 26]}
                  tick={{ fill: axisTickColor, fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  hide
                  domain={[90, 140]}
                />
                <Tooltip
                  content={<CustomChartTooltip vertical={vertical} />}
                  cursor={{ stroke: "#00A6CA", strokeWidth: 1, strokeDasharray: "3 3" }}
                />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="primary"
                  name={vertical.primarySeriesName}
                  stroke="#00A6CA"
                  strokeWidth={2.4}
                  fill="url(#mfiPrimaryFill)"
                />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="secondary"
                  name={vertical.secondarySeriesName}
                  stroke="#10B981"
                  strokeWidth={2}
                  fill="url(#mfiSecondaryFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={vertical.chartData}
                margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={gridStroke}
                  vertical={false}
                />
                <XAxis
                  dataKey="period"
                  tick={{ fill: axisTickColor, fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  domain={[90, 160]}
                  tick={{ fill: axisTickColor, fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  hide
                  domain={[98, 100.5]}
                />
                <Tooltip
                  content={<CustomChartTooltip vertical={vertical} />}
                  cursor={{ fill: theme === "dark" ? "rgba(0,166,202,0.08)" : "rgba(2,132,199,0.06)" }}
                />
                <Bar
                  yAxisId="left"
                  dataKey="primary"
                  name={vertical.primarySeriesName}
                  fill="#00A6CA"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={24}
                />
                <Bar
                  yAxisId="right"
                  dataKey="secondary"
                  name={vertical.secondarySeriesName}
                  fill="#10B981"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={14}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Required Illustrative Data Disclaimer Footnote */}
      <div className="mt-3 flex items-start gap-1.5 border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
        <p className="font-mono text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
          {portfolioData.tradeLineExperience.chartDisclaimer}
        </p>
      </div>
    </div>
  );
}
