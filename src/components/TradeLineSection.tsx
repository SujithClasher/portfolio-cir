"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MapPin,
} from "lucide-react";
import { portfolioData, TradeLineVerticalId } from "@/data/portfolioData";
import { TradeLineChart } from "@/components/TradeLineChart";

export function TradeLineSection() {
  const [expanded, setExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState<TradeLineVerticalId>("mfi");

  const exp = portfolioData.tradeLineExperience;
  const currentVertical =
    exp.verticals.find((v) => v.id === activeTab) ?? exp.verticals[0];

  return (
    <section id="trade-line" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-bureau-blue dark:text-bureau-cyan">
            <Briefcase className="h-3.5 w-3.5" />
            SECTION 03 // ACTIVE TRADE LINE &amp; ANALYTICS EXPOSURE
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-bureau-navy dark:text-white sm:text-3xl">
            Credit Bureau Trade Line (Experience)
          </h2>
        </div>

        {/* Official Expandable Bureau Trade Line Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-2xl border border-bureau-border bg-white shadow-bureau-elevated dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-bureau-dark"
        >
          {/* Card Header */}
          <div className="border-b border-bureau-border bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/60 sm:p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-bureau-border bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-cyan-300">
                    {exp.accountCode}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-bureau-emerald" />
                    {exp.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h3 className="flex items-center gap-2 font-display text-xl font-extrabold text-bureau-navy dark:text-white sm:text-2xl">
                    <Building2 className="h-5 w-5 text-bureau-cyan" />
                    {exp.organization}
                  </h3>
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    — {exp.team}
                  </span>
                </div>

                <p className="font-display text-sm font-bold text-bureau-blue dark:text-cyan-300 sm:text-base">
                  {exp.role}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-xl border border-bureau-border bg-white px-3.5 py-2 text-xs dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center gap-1.5 font-medium text-bureau-navy dark:text-slate-200">
                    <Calendar className="h-3.5 w-3.5 text-bureau-cyan" />
                    <span className="font-mono">{exp.tenure}</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3 w-3" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-expanded={expanded}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-bureau-border bg-white px-3 py-2 font-mono text-xs font-semibold text-bureau-navy transition hover:border-bureau-cyan dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  {expanded ? (
                    <>
                      <span>Collapse</span>
                      <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      <span>Expand</span>
                      <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Visual "Delivery History" Strip */}
            <div className="mt-5 rounded-xl border border-bureau-border bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/90">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  {exp.deliveryTimelineLabel}
                </span>
                <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  100% ON-TIME SLA (JAN 2026 – PRESENT)
                </span>
              </div>

              <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6 md:grid-cols-12">
                {exp.deliveryMonths.map((month) => (
                  <div
                    key={month}
                    title={`${month} 2026: Verified On-Time MIS & Snapshot Delivery`}
                    className="flex flex-col items-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-1.5 py-1.5 text-center transition hover:bg-emerald-500/20"
                  >
                    <span className="h-2 w-2 rounded-full bg-bureau-emerald" />
                    <span className="mt-1 font-mono text-[10px] font-bold tracking-tight text-emerald-800 dark:text-emerald-300">
                      {month}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Expandable Dual-Vertical Content */}
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="p-5 sm:p-6">
                  {/* Dual-Vertical Tabs with Framer Motion layoutId */}
                  <div
                    role="tablist"
                    aria-label="TransUnion CIBIL Analytics Verticals"
                    className="inline-flex w-full flex-col gap-2 rounded-2xl border border-bureau-border bg-slate-100/80 p-1.5 dark:border-slate-800 dark:bg-slate-950 sm:w-auto sm:flex-row"
                  >
                    {exp.verticals.map((vertical) => {
                      const isActive = vertical.id === activeTab;
                      return (
                        <button
                          key={vertical.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveTab(vertical.id)}
                          className={`relative rounded-xl px-4 py-2.5 text-left transition-colors sm:text-center ${
                            isActive
                              ? "text-bureau-navy dark:text-white"
                              : "text-slate-600 hover:text-bureau-navy dark:text-slate-400 dark:hover:text-slate-200"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="tradeLineTabIndicator"
                              transition={{
                                type: "spring",
                                stiffness: 380,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-xl border border-bureau-border bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900"
                            />
                          )}
                          <span className="relative z-10 flex flex-col">
                            <span className="font-display text-xs font-bold sm:text-sm">
                              {vertical.tabLabel}
                            </span>
                            <span className="font-mono text-[10px] text-bureau-blue dark:text-bureau-cyan">
                              {vertical.cadenceBadge}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Vertical Details + Recharts Companion */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentVertical.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
                    >
                      {/* Bullet Points */}
                      <div className="min-w-0 lg:col-span-7">
                        <h4 className="font-display text-base font-bold text-bureau-navy dark:text-white sm:text-lg">
                          {currentVertical.title}
                        </h4>

                        <ul className="mt-4 space-y-3.5">
                          {currentVertical.bullets.map((bullet, index) => (
                            <li
                              key={index}
                              className="flex items-start gap-3 rounded-xl border border-transparent bg-slate-50/70 p-3 text-sm leading-relaxed text-slate-700 transition hover:border-bureau-border dark:bg-slate-800/40 dark:text-slate-300 dark:hover:border-slate-700"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bureau-emerald" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Recharts Companion Panel */}
                      <div className="min-w-0 lg:col-span-5">
                        <TradeLineChart vertical={currentVertical} />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
