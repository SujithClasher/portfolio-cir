"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  DatabaseZap,
  Layers,
  Lock,
  Play,
  Radar,
  Shield,
  TerminalSquare,
} from "lucide-react";
import { portfolioData, TruCortexModule } from "@/data/portfolioData";
import { useAppContext } from "@/components/AppProviders";

function ModuleStatusIcon({
  status,
}: {
  status: "alert" | "secure" | "verified";
}) {
  if (status === "alert") {
    return <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-bureau-amber" />;
  }
  if (status === "secure") {
    return <Lock className="h-3.5 w-3.5 shrink-0 text-bureau-cyan" />;
  }
  return <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-bureau-emerald" />;
}

export function ProjectsSection() {
  const { showToast } = useAppContext();
  const { truCortex, truZero } = portfolioData.projects;

  const [selectedModuleId, setSelectedModuleId] =
    useState<TruCortexModule["id"]>("impact-radar");
  const [validationState, setValidationState] = useState<"idle" | "running" | "pass">("pass");

  const activeModule =
    truCortex.modules.find((m) => m.id === selectedModuleId) ??
    truCortex.modules[0];

  const handleReplayValidation = () => {
    setValidationState("running");
    window.setTimeout(() => {
      setValidationState("pass");
      showToast("TruZero Validation Re-run Complete", "DuckDB/Parquet · 0 Errors");
    }, 450);
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(truZero.sqlSnippet);
      showToast("Spark SQL snippet copied", "TruZero Editor Query");
    } catch {
      showToast("Copy unavailable in this browser context");
    }
  };

  return (
    <section id="projects" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-bureau-blue dark:text-bureau-cyan">
            <Layers className="h-3.5 w-3.5" />
            SECTION 04 // ARCHITECTURE &amp; DATAOPS SYSTEMS
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-bureau-navy dark:text-white sm:text-3xl">
            Featured Architecture &amp; DataOps Projects
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Interactive architecture mockups and live-styled DataOps previews
            built around governance, RBAC security, and local DuckDB/Parquet
            validation workflows.
          </p>
        </div>

        {/* 2-Column Showcase Cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {/* Project 1: TruCortex */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-bureau-border bg-white shadow-bureau-card transition-all duration-200 hover:border-bureau-cyan/60 hover:shadow-bureau-elevated dark:border-slate-800 dark:bg-slate-900/95 dark:hover:border-cyan-400/50"
          >
            <div>
              {/* Card Top Metadata */}
              <div className="border-b border-bureau-border bg-slate-50/75 px-5 py-4 dark:border-slate-800 dark:bg-slate-950/60 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-bureau-blue dark:text-cyan-300">
                    <Shield className="h-3.5 w-3.5" />
                    {truCortex.code} {"//"} {truCortex.category}
                  </span>
                  <span className="rounded-md bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300">
                    {truCortex.tenure}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-extrabold text-bureau-navy dark:text-white">
                  {truCortex.title}
                </h3>

                {/* Tech Stack Badges */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {truCortex.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-md border border-bureau-border bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Mini-Preview Widget (Impact Radar / RoleShield / SchemaLens) */}
              <div className="p-5 sm:p-6">
                <div className="rounded-2xl border border-bureau-border bg-slate-950 p-4 text-slate-100 shadow-inner dark:border-slate-700">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                      <Radar className="h-3.5 w-3.5 text-bureau-cyan" />
                      TRUCORTEX LIVE MODULE PREVIEW
                    </span>
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                      6 TEAMS CONNECTED
                    </span>
                  </div>

                  {/* 3 Clickable Module Pills */}
                  <div
                    role="tablist"
                    aria-label="TruCortex modules"
                    className="mt-3 flex flex-wrap gap-1.5"
                  >
                    {truCortex.modules.map((mod) => {
                      const active = mod.id === activeModule.id;
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedModuleId(mod.id)}
                          className={`relative rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold transition ${
                            active
                              ? "text-slate-950"
                              : "border border-slate-700/80 bg-slate-900 text-slate-300 hover:border-cyan-500/50 hover:text-white"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="truCortexModulePill"
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 30,
                              }}
                              className="absolute inset-0 rounded-lg bg-bureau-cyan"
                            />
                          )}
                          <span className="relative z-10">{mod.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Dynamic Compact Banner */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeModule.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="mt-3 rounded-xl border border-slate-800 bg-slate-900/90 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
                          {activeModule.badge}
                        </span>
                        <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
                          {activeModule.metricPill}
                        </span>
                      </div>

                      <p className="mt-1.5 font-display text-sm font-bold text-white">
                        {activeModule.headline}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {activeModule.summary}
                      </p>

                      <div className="mt-3 space-y-1.5">
                        {activeModule.rows.map((row) => (
                          <div
                            key={row.key}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1.5 font-mono text-[11px]"
                          >
                            <span className="flex items-center gap-1.5 text-slate-400">
                              <ModuleStatusIcon status={row.status} />
                              {row.key}
                            </span>
                            <span className="font-semibold text-slate-100">
                              {row.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Key Highlights */}
                <ul className="mt-5 space-y-2.5">
                  {truCortex.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bureau-emerald" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>

          {/* Project 2: TruZero */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-bureau-border bg-white shadow-bureau-card transition-all duration-200 hover:border-bureau-cyan/60 hover:shadow-bureau-elevated dark:border-slate-800 dark:bg-slate-900/95 dark:hover:border-cyan-400/50"
          >
            <div>
              {/* Card Top Metadata */}
              <div className="border-b border-bureau-border bg-slate-50/75 px-5 py-4 dark:border-slate-800 dark:bg-slate-950/60 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-bureau-blue dark:text-cyan-300">
                    <DatabaseZap className="h-3.5 w-3.5" />
                    {truZero.code} {"//"} {truZero.category}
                  </span>
                  <span className="rounded-md bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300">
                    {truZero.tenure}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-extrabold text-bureau-navy dark:text-white">
                  {truZero.title}
                </h3>

                {/* Tech Stack Badges */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {truZero.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-md border border-bureau-border bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stylized Terminal / DataOps Spark SQL Preview */}
              <div className="p-5 sm:p-6">
                <div className="overflow-hidden rounded-2xl border border-bureau-border bg-slate-950 text-slate-100 shadow-inner dark:border-slate-700">
                  {/* Terminal Window Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-3.5 py-2.5">
                    <div className="flex items-center gap-2">
                      <TerminalSquare className="h-3.5 w-3.5 text-bureau-cyan" />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                        TRUZERO // SPARK SQL WORKSPACE
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleCopySql}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2 py-1 font-mono text-[10px] text-slate-300 transition hover:border-cyan-500/60 hover:text-white"
                      >
                        <Copy className="h-3 w-3" />
                        Copy
                      </button>
                      <button
                        type="button"
                        onClick={handleReplayValidation}
                        className="inline-flex items-center gap-1 rounded-md bg-emerald-500/20 px-2 py-1 font-mono text-[10px] font-semibold text-emerald-300 transition hover:bg-emerald-500/30"
                      >
                        <Play className="h-3 w-3" />
                        Validate
                      </button>
                    </div>
                  </div>

                  {/* Syntax-Highlighted Spark SQL Snippet */}
                  <pre className="bureau-scroll overflow-x-auto p-3.5 font-mono text-[11px] leading-relaxed text-slate-200">
                    <code>
                      <span className="text-slate-500">
                        -- Spark SQL // MFI Snapshot Audit (SQLGlot Verified)
                      </span>
                      {"\n"}
                      <span className="text-cyan-400">WITH</span> snapshot_qa{" "}
                      <span className="text-cyan-400">AS</span> ({"\n"}
                      {"  "}
                      <span className="text-cyan-400">SELECT</span> member_id,
                      {"\n"}
                      {"         "}
                      <span className="text-amber-300">COUNT</span>(*)
                      {" "}
                      <span className="text-cyan-400">AS</span> record_cnt,
                      {"\n"}
                      {"         "}
                      <span className="text-amber-300">SUM</span>(
                      <span className="text-cyan-400">CASE WHEN</span> loan_amt{" "}
                      <span className="text-cyan-400">IS NULL THEN</span> 1{" "}
                      <span className="text-cyan-400">ELSE</span> 0{" "}
                      <span className="text-cyan-400">END</span>){" "}
                      <span className="text-cyan-400">AS</span> null_amt{"\n"}
                      {"  "}
                      <span className="text-cyan-400">FROM</span>{" "}
                      <span className="text-emerald-300">
                        cibil_mfi.monthly_trade_snapshot
                      </span>
                      {"\n"}
                      {"  "}
                      <span className="text-cyan-400">WHERE</span> cycle_dt ={" "}
                      <span className="text-amber-300">&apos;2026-11-30&apos;</span>
                      {"\n"}
                      {"  "}
                      <span className="text-cyan-400">GROUP BY</span> member_id
                      {"\n"}
                      ){"\n"}
                      <span className="text-cyan-400">SELECT</span> member_id,
                      record_cnt, null_amt{"\n"}
                      <span className="text-cyan-400">FROM</span> snapshot_qa
                      {"\n"}
                      <span className="text-cyan-400">WHERE</span> null_amt{" "}
                      &gt; 0{"\n"}
                      <span className="text-cyan-400">ORDER BY</span>{" "}
                      record_cnt <span className="text-cyan-400">DESC</span>;
                    </code>
                  </pre>

                  {/* Mini Telemetry Bar */}
                  <div className="grid grid-cols-2 gap-1.5 border-t border-slate-800 bg-slate-900/60 px-3.5 py-2.5 sm:grid-cols-4">
                    {truZero.telemetryStats.map((stat) => (
                      <div key={stat.label} className="min-w-0">
                        <p className="font-mono text-[9px] uppercase text-slate-500">
                          {stat.label}
                        </p>
                        <p className="truncate font-mono text-[10px] font-semibold text-slate-200">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Live-Styled Validation Status Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-500/25 bg-emerald-950/50 px-3.5 py-2 font-mono text-[11px]">
                    <span className="flex items-center gap-2 font-semibold text-emerald-300">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          validationState === "running"
                            ? "animate-ping bg-amber-400"
                            : "bg-bureau-emerald"
                        }`}
                      />
                      {validationState === "running"
                        ? "Running DuckDB / Parquet schema & field check..."
                        : truZero.validationBar}
                    </span>
                  </div>
                </div>

                {/* Key Highlights */}
                <ul className="mt-5 space-y-2.5">
                  {truZero.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bureau-emerald" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
