"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  GraduationCap,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export function CredentialsSection() {
  const { certifications, awards, education } = portfolioData.credentials;

  return (
    <section id="credentials" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-bureau-blue dark:text-bureau-cyan">
            <BadgeCheck className="h-3.5 w-3.5" />
            SECTION 05 // VERIFIED CREDENTIALS, HONOURS &amp; EDUCATION
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-bureau-navy dark:text-white sm:text-3xl">
            Bureau Ledger of Credentials &amp; Recognition
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left 7 Columns: Certifications Ledger (Exact Order Preserved) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38 }}
            className="flex h-full flex-col justify-between rounded-2xl border border-bureau-border bg-white p-5 shadow-bureau-card dark:border-slate-800 dark:bg-slate-900/95 sm:p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bureau-border pb-3.5 dark:border-slate-800">
              <div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  CERTIFICATIONS &amp; PROFESSIONAL DEVELOPMENT
                </span>
                <h3 className="mt-0.5 font-display text-lg font-bold text-bureau-navy dark:text-white">
                  Verified Technical &amp; Quality Certifications
                </h3>
              </div>
              <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                5 / 5 VERIFIED
              </span>
            </div>

            <ol className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {certifications.map((cert, index) => (
                <li
                  key={cert.id}
                  className="group -mx-2 rounded-xl px-2 py-3.5 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60 sm:-mx-3 sm:px-3"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="tabular-nums font-mono text-[11px] font-bold text-slate-400">
                          0{index + 1}
                        </span>
                        <span className="font-display text-sm font-bold text-bureau-navy dark:text-white">
                          {cert.issuer}
                        </span>
                        <span className="text-slate-300 dark:text-slate-600">
                          —
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-bureau-blue dark:text-cyan-300">
                          {cert.year}
                        </span>
                      </div>

                      <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {cert.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {cert.description}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 self-start sm:flex-col sm:items-end">
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                        <ShieldCheck className="h-3 w-3 text-bureau-emerald" />
                        VERIFIED
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        {cert.credentialCode}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* Right 5 Columns: Honours & Recognition + Academic Record */}
          <div className="flex h-full flex-col justify-between gap-6 lg:col-span-5">
            {/* Honours & Recognition */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: 0.06 }}
              className="rounded-2xl border border-bureau-border bg-white p-5 shadow-bureau-card dark:border-slate-800 dark:bg-slate-900/95 sm:p-6"
            >
              <div className="border-b border-bureau-border pb-3.5 dark:border-slate-800">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-bureau-amber">
                  HONOURS &amp; RECOGNITION
                </span>
                <h3 className="mt-0.5 flex items-center gap-2 font-display text-lg font-bold text-bureau-navy dark:text-white">
                  <Trophy className="h-[18px] w-[18px] text-bureau-amber" />
                  Academic Project Awards
                </h3>
              </div>

              <div className="mt-4 space-y-3.5">
                {awards.map((award) => (
                  <div
                    key={award.id}
                    className="rounded-xl border border-amber-500/25 bg-amber-50/45 p-4 transition hover:border-amber-500/50 dark:border-amber-400/20 dark:bg-amber-500/5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-800 dark:text-amber-300">
                        <Award className="h-3 w-3" />
                        {award.rank}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {award.year}
                      </span>
                    </div>

                    <h4 className="mt-2 font-display text-sm font-bold leading-snug text-bureau-navy dark:text-white">
                      {award.title}
                    </h4>
                    <p className="mt-1 font-mono text-[11px] text-bureau-blue dark:text-cyan-300">
                      {award.venue}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {award.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Academic Record (Strictly NO CGPA) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.38, delay: 0.1 }}
              className="rounded-2xl border border-bureau-border bg-white p-5 shadow-bureau-card dark:border-slate-800 dark:bg-slate-900/95 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2 border-b border-bureau-border pb-3.5 dark:border-slate-800">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    ACADEMIC RECORD
                  </span>
                  <h3 className="mt-0.5 flex items-center gap-2 font-display text-lg font-bold text-bureau-navy dark:text-white">
                    <GraduationCap className="h-5 w-5 text-bureau-cyan" />
                    Education Verification
                  </h3>
                </div>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold text-bureau-navy dark:bg-slate-800 dark:text-cyan-300">
                  {education.status}
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-bureau-border bg-slate-50/75 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="font-display text-base font-bold text-bureau-navy dark:text-white">
                  {education.degree}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                  {education.institution}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2.5 font-mono text-xs dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">
                    TENURE: {education.tenure}
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5 text-bureau-emerald" />
                    VERIFIED DEGREE
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
