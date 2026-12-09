"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Building2,
  Cpu,
  Download,
  FileSearch,
  Layers,
  MapPin,
  Send,
  ShieldCheck,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { useAppContext } from "@/components/AppProviders";
import { CreditScoreGauge } from "@/components/CreditScoreGauge";

const HERO_STAGGER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function HeroSection() {
  const { triggerResumeDownload, isCheckingResume } = useAppContext();

  return (
    <section
      id="score-summary"
      className="relative overflow-hidden pb-10 pt-6 sm:pb-14 sm:pt-9"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Report Masthead Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-bureau-border bg-white/95 px-4 py-2.5 font-mono text-[11px] text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900/95 dark:text-slate-300"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-bold text-bureau-navy dark:text-cyan-300">
              CONTROL NO: {portfolioData.reportMeta.controlNo}
            </span>
            <span className="hidden h-3 w-px bg-slate-300 dark:bg-slate-700 sm:inline-block" />
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5 text-bureau-emerald" />
              PROFILE STATUS: {portfolioData.reportMeta.profileStatus}
            </span>
          </div>
          <div className="font-medium text-slate-500 dark:text-slate-400">
            LAST UPDATED: {portfolioData.reportMeta.lastUpdated}
          </div>
        </motion.div>

        {/* Split 2-Column Hero Layout (Aligned Top & Bottom on Desktop) */}
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Identity & Executive Summary */}
          <motion.div
            variants={HERO_STAGGER}
            initial="hidden"
            animate="visible"
            className="flex min-w-0 flex-col justify-between rounded-2xl border border-bureau-border/80 bg-white/80 p-6 shadow-bureau-card backdrop-blur-sm dark:border-slate-800/90 dark:bg-slate-900/75 sm:p-8 lg:col-span-7"
          >
            <div>
              {/* Official-style status ribbon */}
              <motion.div variants={HERO_ITEM}>
                <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-bureau-border bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-300">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bureau-emerald opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-bureau-emerald" />
                    </span>
                    {portfolioData.hero.statusRibbon}
                  </span>
                  <span className="text-slate-300 dark:text-slate-600">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-bureau-cyan" />
                    {portfolioData.hero.location}
                  </span>
                  <span className="hidden text-slate-300 dark:text-slate-600 sm:inline">
                    ·
                  </span>
                  <span className="hidden text-slate-500 dark:text-slate-400 sm:inline">
                    {portfolioData.hero.controlId}
                  </span>
                </div>
              </motion.div>

              {/* Display Name */}
              <motion.h1
                variants={HERO_ITEM}
                className="mt-5 font-display text-4xl font-extrabold tracking-tight text-bureau-navy dark:text-white sm:text-5xl lg:text-[3.3rem] lg:leading-[1.08]"
              >
                {portfolioData.hero.name}
              </motion.h1>

              {/* Role Subtitle */}
              <motion.p
                variants={HERO_ITEM}
                className="mt-3 font-display text-base font-bold leading-snug text-bureau-blue dark:text-cyan-300 sm:text-[17px]"
              >
                {portfolioData.hero.subtitle}
              </motion.p>

              {/* Executive Summary */}
              <motion.p
                variants={HERO_ITEM}
                className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]"
              >
                {portfolioData.hero.summary}
              </motion.p>

              {/* Primary Action Buttons */}
              <motion.div
                variants={HERO_ITEM}
                className="mt-7 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#trade-line"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-bureau-navy px-5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-bureau-cyan dark:text-slate-950 dark:hover:bg-cyan-400"
                >
                  <FileSearch className="h-4 w-4" />
                  Inspect Full Report
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href="#soft-enquiry"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-bureau-border bg-white px-5 text-sm font-semibold text-bureau-navy shadow-sm transition hover:-translate-y-0.5 hover:border-bureau-cyan hover:text-bureau-blue dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <Send className="h-4 w-4 text-bureau-cyan" />
                  Log a Soft Enquiry
                </a>

                <button
                  type="button"
                  onClick={() => void triggerResumeDownload()}
                  disabled={isCheckingResume}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/90 px-4 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-bureau-navy hover:bg-white hover:text-bureau-navy disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <Download className="h-4 w-4" />
                  {isCheckingResume ? "Checking PDF..." : "Download Resume"}
                </button>
              </motion.div>
            </div>

            {/* Bottom Executive Bureau Metadata Strip for Crisp Alignment */}
            <motion.div
              variants={HERO_ITEM}
              className="mt-7 grid grid-cols-1 gap-3 border-t border-bureau-border/80 pt-5 dark:border-slate-800 sm:grid-cols-3"
            >
              <div className="rounded-xl border border-bureau-border/80 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Building2 className="h-3 w-3 text-bureau-cyan" />
                  ORGANIZATION
                </p>
                <p className="mt-1 truncate font-display text-xs font-bold text-bureau-navy dark:text-white">
                  TransUnion CIBIL
                </p>
              </div>

              <div className="rounded-xl border border-bureau-border/80 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Layers className="h-3 w-3 text-bureau-emerald" />
                  DOMAIN FOCUS
                </p>
                <p className="mt-1 truncate font-display text-xs font-bold text-bureau-navy dark:text-white">
                  MFI &amp; Consumer Insurance
                </p>
              </div>

              <div className="rounded-xl border border-bureau-border/80 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Cpu className="h-3 w-3 text-bureau-blue dark:text-cyan-300" />
                  CORE ENGINE
                </p>
                <p className="mt-1 truncate font-display text-xs font-bold text-bureau-navy dark:text-white">
                  Spark SQL + Python COM
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Signature Animated Credit Score Card */}
          <div className="min-w-0 lg:col-span-5">
            <CreditScoreGauge />
          </div>
        </div>
      </div>
    </section>
  );
}
