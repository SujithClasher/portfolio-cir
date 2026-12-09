"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronUp,
  Cpu,
  Filter,
  Search,
  Sparkles,
} from "lucide-react";
import { portfolioData, SkillCategoryId } from "@/data/portfolioData";

const MIX_SEGMENTS: {
  id: Exclude<SkillCategoryId, "all">;
  label: string;
  colorClass: string;
}[] = [
  {
    id: "sql-big-data",
    label: "SQL & Big Data",
    colorClass: "bg-bureau-navy dark:bg-cyan-400",
  },
  {
    id: "bi-automation",
    label: "BI & Automation",
    colorClass: "bg-bureau-cyan dark:bg-sky-400",
  },
  {
    id: "python-databases",
    label: "Python & DB",
    colorClass: "bg-bureau-blue dark:bg-indigo-400",
  },
  {
    id: "data-quality",
    label: "Data Quality",
    colorClass: "bg-bureau-emerald dark:bg-emerald-400",
  },
  {
    id: "domain-expertise",
    label: "Domain",
    colorClass: "bg-bureau-amber dark:bg-amber-400",
  },
];

// Curated 12 core cards shown by default on "All Skills" to keep the page crisp;
// users can expand all 51 skills or select any category tab anytime.
const CORE_HIGHLIGHT_NAMES = new Set([
  "Spark SQL",
  "SQL (CTEs, Window Functions)",
  "Apache Spark (PySpark)",
  "Hadoop (HDFS)",
  "Microsoft Excel (Interactive Dashboards, Pivot Tables, Slicers, XLOOKUP, Power Query)",
  "Reporting Automation",
  "Python",
  "openpyxl",
  "pywin32 (COM Automation)",
  "DuckDB",
  "Member-Level Data Quality Audits",
  "Credit Analytics",
]);

export function SkillsMixSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>("all");
  const [showAllInAllTab, setShowAllInAllTab] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<SkillCategoryId, number> = {
      all: portfolioData.skills.length,
      "sql-big-data": 0,
      "bi-automation": 0,
      "python-databases": 0,
      "data-quality": 0,
      "domain-expertise": 0,
    };
    for (const s of portfolioData.skills) {
      counts[s.category] += 1;
    }
    return counts;
  }, []);

  const { visibleSkills, totalCategoryCount, isTruncatedAllView } =
    useMemo(() => {
      const normalizedQuery = searchQuery.trim().toLowerCase();

      const base =
        activeCategory === "all"
          ? portfolioData.skills
          : portfolioData.skills.filter((s) => s.category === activeCategory);

      const searched = normalizedQuery
        ? base.filter(
            (s) =>
              s.name.toLowerCase().includes(normalizedQuery) ||
              s.groupLabel.toLowerCase().includes(normalizedQuery) ||
              s.appliedAt.toLowerCase().includes(normalizedQuery) ||
              s.contextNote.toLowerCase().includes(normalizedQuery)
          )
        : base;

      if (
        activeCategory === "all" &&
        !showAllInAllTab &&
        !normalizedQuery
      ) {
        return {
          visibleSkills: searched.filter((s) =>
            CORE_HIGHLIGHT_NAMES.has(s.name)
          ),
          totalCategoryCount: searched.length,
          isTruncatedAllView: true,
        };
      }

      return {
        visibleSkills: searched,
        totalCategoryCount: searched.length,
        isTruncatedAllView: false,
      };
    }, [activeCategory, searchQuery, showAllInAllTab]);

  return (
    <section id="skills-mix" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Bureau Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-bureau-blue dark:text-bureau-cyan">
              <Cpu className="h-3.5 w-3.5" />
              SECTION 02 {"//"} CREDIT MIX &amp; SKILL UTILIZATION
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-bureau-navy dark:text-white sm:text-3xl">
              Technical Capability Mix
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Interactive breakdown across SQL &amp; Big Data, Python Excel
              automation, DataOps databases, quality governance, and credit
              bureau verticals. Hover or tap any card to inspect production
              context.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-xl border border-bureau-border bg-white px-3.5 py-2 font-mono text-xs text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:self-auto">
            <Filter className="h-3.5 w-3.5 text-bureau-cyan" />
            <span>
              SHOWING{" "}
              <strong className="tabular-nums text-bureau-navy dark:text-white">
                {visibleSkills.length}
              </strong>{" "}
              / {totalCategoryCount} SKILLS
            </span>
          </div>
        </motion.div>

        {/* Bureau Credit Mix Composition Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 rounded-2xl border border-bureau-border bg-white p-4 shadow-bureau-card dark:border-slate-800 dark:bg-slate-900/90 sm:p-5"
        >
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              PORTFOLIO SKILL ALLOCATION BY DISCIPLINE
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
              <Sparkles className="h-3 w-3" />
              PRODUCTION-VERIFIED STACK
            </span>
          </div>

          <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            {MIX_SEGMENTS.map((seg) => {
              const pct = (
                (categoryCounts[seg.id] / portfolioData.skills.length) *
                100
              ).toFixed(1);
              const isDimmed =
                activeCategory !== "all" && activeCategory !== seg.id;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() =>
                    setActiveCategory((prev) =>
                      prev === seg.id ? "all" : seg.id
                    )
                  }
                  style={{ width: `${pct}%` }}
                  title={`${seg.label}: ${categoryCounts[seg.id]} skills (${pct}%)`}
                  aria-label={`Filter by ${seg.label}`}
                  className={`h-full transition-opacity duration-200 ${seg.colorClass} ${
                    isDimmed ? "opacity-25" : "opacity-100 hover:opacity-85"
                  }`}
                />
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {MIX_SEGMENTS.map((seg) => (
              <button
                key={seg.id}
                type="button"
                onClick={() =>
                  setActiveCategory((prev) =>
                    prev === seg.id ? "all" : seg.id
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition hover:text-bureau-navy dark:text-slate-300 dark:hover:text-white"
              >
                <span className={`h-2.5 w-2.5 rounded-sm ${seg.colorClass}`} />
                <span>{seg.label}</span>
                <span className="tabular-nums font-mono text-[11px] text-slate-400">
                  ({categoryCounts[seg.id]})
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Category Filter Pills + Search Input */}
        <div className="mt-5 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Skill category filters"
            className="flex flex-wrap items-center gap-2"
          >
            {portfolioData.skillCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? "text-white dark:text-slate-950"
                      : "border border-bureau-border bg-white text-slate-600 hover:border-bureau-cyan/60 hover:text-bureau-navy dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-500/50 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skillsFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl bg-bureau-navy dark:bg-bureau-cyan"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{cat.label}</span>
                    <span
                      className={`tabular-nums rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                        isActive
                          ? "bg-white/15 text-white dark:bg-slate-950/20 dark:text-slate-950"
                          : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                      }`}
                    >
                      {categoryCounts[cat.id]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Compact Search Bar */}
          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (Spark, DuckDB...)"
              aria-label="Search skills"
              className="w-full rounded-xl border border-bureau-border bg-white py-2 pl-8 pr-3 text-xs text-bureau-navy outline-none transition placeholder:text-slate-400 focus:border-bureau-cyan focus:ring-2 focus:ring-bureau-cyan/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Skills Utilization Grid */}
        {visibleSkills.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-bureau-border bg-white/80 p-8 text-center dark:border-slate-800 dark:bg-slate-900/60">
            <p className="font-display text-sm font-bold text-bureau-navy dark:text-white">
              No skills matched &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
              className="mt-3 rounded-lg bg-bureau-navy px-3.5 py-1.5 font-mono text-xs font-semibold text-white dark:bg-bureau-cyan dark:text-slate-950"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleSkills.map((skill) => {
                const isHovered = hoveredSkill === skill.name;
                return (
                  <motion.div
                    key={skill.name}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    onFocus={() => setHoveredSkill(skill.name)}
                    onBlur={() => setHoveredSkill(null)}
                    tabIndex={0}
                    className="group relative flex h-full flex-col justify-between rounded-2xl border border-bureau-border bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-bureau-cyan/70 hover:shadow-bureau-card focus:outline-none focus:ring-2 focus:ring-bureau-cyan/50 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-cyan-400/60"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {skill.groupLabel}
                        </span>
                        <span className="tabular-nums font-mono text-xs font-bold text-bureau-blue dark:text-bureau-cyan">
                          {skill.utilization}%
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-sm font-bold leading-snug text-bureau-navy dark:text-slate-100">
                        {skill.name}
                      </h3>
                    </div>

                    <div className="mt-3.5">
                      {/* Horizontal utilization meter */}
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.utilization}%` }}
                          viewport={{ once: true, amount: 0.15 }}
                          transition={{ duration: 0.65, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-bureau-navy via-bureau-cyan to-bureau-emerald dark:from-cyan-500 dark:via-bureau-cyan dark:to-emerald-400"
                        />
                      </div>

                      {/* Applied context tag & hover insight */}
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="truncate font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                          ● {skill.appliedAt}
                        </span>
                      </div>

                      <p
                        className={`mt-1.5 text-xs leading-relaxed transition-colors ${
                          isHovered
                            ? "text-bureau-navy dark:text-cyan-200"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {skill.contextNote}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Expand / Collapse All 51 Skills Button when on "All Skills" */}
        {activeCategory === "all" && !searchQuery.trim() && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllInAllTab((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-bureau-border bg-white px-5 py-2.5 font-mono text-xs font-semibold text-bureau-navy shadow-sm transition hover:-translate-y-0.5 hover:border-bureau-cyan hover:text-bureau-blue dark:border-slate-700 dark:bg-slate-900 dark:text-cyan-300 dark:hover:border-cyan-400"
            >
              {isTruncatedAllView ? (
                <>
                  <span>
                    Inspect Full Skill Ledger (Show All{" "}
                    {portfolioData.skills.length} Skills)
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </>
              ) : (
                <>
                  <span>Show Core 12 Highlights</span>
                  <ChevronUp className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
