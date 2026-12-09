"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { Database, Layers, Sparkles, Timer } from "lucide-react";
import { KpiMetric, portfolioData } from "@/data/portfolioData";

const KPI_ICONS = {
  "records-analyzed": Database,
  "automation-gain": Timer,
  "core-verticals": Layers,
  "unified-domains": Sparkles,
} as const;

function CountUpValue({ metric }: { metric: KpiMetric }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  // Always start at 0 on SSR & client so React hydration never mismatches
  const [val, setVal] = useState<number>(0);

  useEffect(() => {
    if (!metric.countTarget || !inView) return;

    const controls = animate(0, metric.countTarget, {
      duration: 1.25,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setVal(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, metric.countTarget]);

  if (!metric.countTarget) {
    return (
      <span ref={ref} className="tabular-nums">
        {metric.displayValue}
      </span>
    );
  }

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {metric.countSuffix ?? ""}
    </span>
  );
}

export function KpiSummaryStrip() {
  return (
    <section aria-label="Bureau KPI Summary Strip" className="pb-12 pt-2">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            SECTION 01 // BUREAU KPI SUMMARY STRIP
          </span>
          <span className="hidden font-mono text-[11px] text-slate-400 dark:text-slate-500 sm:inline">
            ACCOUNT SUMMARY TELEMETRY
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioData.kpiMetrics.map((metric, idx) => {
            const Icon =
              KPI_ICONS[metric.id as keyof typeof KPI_ICONS] ?? Database;
            return (
              <motion.article
                key={metric.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-bureau-border bg-white p-5 shadow-bureau-card transition-all duration-200 hover:-translate-y-0.5 hover:border-bureau-cyan/60 hover:shadow-bureau-elevated dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-cyan-500/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-slate-600 dark:bg-slate-800 dark:text-cyan-300">
                      {metric.tag}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-50 text-bureau-blue transition group-hover:bg-bureau-cyan/15 dark:bg-cyan-500/10 dark:text-bureau-cyan">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-4 font-mono text-2xl font-bold tracking-tight text-bureau-navy dark:text-white">
                    <CountUpValue metric={metric} />
                  </div>
                </div>

                <div className="mt-2">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {metric.sublabel}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
