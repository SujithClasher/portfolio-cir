"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  Download,
  FileText,
  Menu,
  Moon,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { useAppContext } from "@/components/AppProviders";

export function Navbar() {
  const { theme, toggleTheme, triggerResumeDownload, isCheckingResume } =
    useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-bureau-border/90 bg-white/90 backdrop-blur-md transition-colors duration-300 dark:border-slate-800 dark:bg-[#090F1A]/90">
      {/* Slim top scroll-progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] w-full origin-left bg-gradient-to-r from-bureau-navy via-bureau-cyan to-bureau-emerald dark:from-cyan-500 dark:via-bureau-cyan dark:to-emerald-400"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Custom Geometric Monogram + Report Brand */}
        <a
          href="#score-summary"
          className="group flex min-w-0 shrink-0 items-center gap-2.5 focus:outline-none"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-bureau-cyan/40 bg-bureau-navy font-display text-xs font-extrabold tracking-tight text-white shadow-sm transition group-hover:border-bureau-cyan dark:bg-slate-900">
            <span>{portfolioData.reportMeta.monogram}</span>
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-bureau-emerald dark:border-[#090F1A]" />
          </span>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="truncate font-display text-xs font-bold tracking-wider text-bureau-navy dark:text-slate-100 sm:text-[13px]">
                {portfolioData.reportMeta.headerTitle}
              </span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
              <span>{portfolioData.reportMeta.monogramCode}</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">
                {portfolioData.reportMeta.controlNo}
              </span>
            </div>
          </div>
        </a>

        {/* Center: Desktop Anchor Navigation */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center justify-center gap-0.5 lg:flex xl:gap-1"
        >
          {portfolioData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100/90 hover:text-bureau-navy dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-cyan-300 xl:px-3"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Theme Toggle + Download PDF CTA + Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "Switch to DataOps Terminal Dark Mode"
                : "Switch to Bureau Report Light Mode"
            }
            title={
              theme === "light"
                ? "Switch to DataOps Terminal Mode"
                : "Switch to Bureau Report Light Mode"
            }
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-bureau-border bg-slate-50 px-2.5 text-xs font-medium text-slate-700 transition hover:border-bureau-cyan/60 hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:bg-slate-800"
          >
            {theme === "light" ? (
              <>
                <Terminal className="h-3.5 w-3.5 text-bureau-blue" />
                <span className="hidden font-mono text-[11px] font-semibold sm:inline">
                  DataOps
                </span>
                <Moon className="h-3.5 w-3.5 text-slate-500 sm:hidden" />
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-bureau-amber" />
                <span className="hidden font-mono text-[11px] font-semibold sm:inline">
                  Bureau
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => void triggerResumeDownload()}
            disabled={isCheckingResume}
            className="hidden h-9 items-center gap-1.5 rounded-lg bg-bureau-navy px-3.5 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-60 dark:bg-bureau-cyan dark:text-slate-950 dark:hover:bg-cyan-400 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{isCheckingResume ? "Checking..." : "Download PDF"}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-bureau-border bg-white text-bureau-navy transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Animated Slide-Down Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden border-t border-bureau-border bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-[#090F1A]/95 lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-3 sm:px-6">
              <div className="mb-2 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                <span>CONTROL NO: {portfolioData.reportMeta.controlNo}</span>
                <span className="inline-flex items-center gap-1 text-bureau-emerald">
                  <span className="h-1.5 w-1.5 rounded-full bg-bureau-emerald" />
                  ACTIVE
                </span>
              </div>

              {portfolioData.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-bureau-navy dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[10px] text-slate-400">↗</span>
                </a>
              ))}

              <div className="pt-2 sm:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    void triggerResumeDownload();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-bureau-navy px-4 py-2.5 text-sm font-semibold text-white dark:bg-bureau-cyan dark:text-slate-950"
                >
                  <FileText className="h-4 w-4" />
                  Download PDF
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
