"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, FileWarning, Mail, Printer, X, ArrowDownRight } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export type ThemeMode = "light" | "dark";

type ToastItem = {
  id: number;
  title: string;
  subtitle?: string;
};

type AppContextValue = {
  theme: ThemeMode;
  toggleTheme: () => void;
  showToast: (title: string, subtitle?: string) => void;
  triggerResumeDownload: () => Promise<void>;
  isCheckingResume: boolean;
};

const AppContext = createContext<AppContextValue | null>(null);

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used inside AppProviders");
  }
  return ctx;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  // Default theme: Crisp Bureau Fintech Light Mode
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [isCheckingResume, setIsCheckingResume] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("cir-theme");
      if (saved === "dark") {
        setTheme("dark");
        document.documentElement.classList.add("dark");
      } else {
        setTheme("light");
        document.documentElement.classList.remove("dark");
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      try {
        window.localStorage.setItem("cir-theme", next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const showToast = useCallback((title: string, subtitle?: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, title, subtitle }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const triggerResumeDownload = useCallback(async () => {
    setIsCheckingResume(true);
    try {
      const res = await fetch(portfolioData.reportMeta.resumePath, {
        method: "HEAD",
        cache: "no-store",
      });
      const contentType = res.headers.get("content-type") ?? "";
      if (res.ok && contentType.toLowerCase().includes("pdf")) {
        const link = document.createElement("a");
        link.href = portfolioData.reportMeta.resumePath;
        link.download = portfolioData.reportMeta.resumeFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        showToast(
          "Resume PDF download started",
          portfolioData.reportMeta.resumeFileName
        );
      } else {
        setResumeModalOpen(true);
      }
    } catch {
      setResumeModalOpen(true);
    } finally {
      setIsCheckingResume(false);
    }
  }, [showToast]);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        showToast,
        triggerResumeDownload,
        isCheckingResume,
      }}
    >
      {children}

        {/* Toast Queue */}
        <div
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 flex max-w-sm flex-col gap-2 pointer-events-none"
        >
          <AnimatePresence>
            {toasts.map((toast) => (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-auto flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-white/95 px-4 py-3 text-bureau-navy shadow-bureau-elevated backdrop-blur-md dark:border-emerald-400/30 dark:bg-slate-900/95 dark:text-slate-100"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bureau-emerald" />
                <div className="text-xs">
                  <p className="font-semibold tracking-tight">{toast.title}</p>
                  {toast.subtitle && (
                    <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {toast.subtitle}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Fallback Modal when public/Sujith_Mudakala_Resume.pdf hasn't been added yet */}
        <AnimatePresence>
          {resumeModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
              onClick={() => setResumeModalOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="resume-modal-title"
                className="w-full max-w-md rounded-2xl border border-bureau-border bg-white p-6 shadow-bureau-elevated dark:border-slate-700 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-bureau-amber">
                      <FileWarning className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-bureau-amber">
                        DOCUMENT STATUS // PENDING FILE
                      </p>
                      <h3
                        id="resume-modal-title"
                        className="font-display text-base font-bold text-bureau-navy dark:text-white"
                      >
                        Resume PDF Not Mounted Yet
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setResumeModalOpen(false)}
                    aria-label="Close document notice"
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  The static file{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-bureau-navy dark:bg-slate-800 dark:text-cyan-300">
                    public/Sujith_Mudakala_Resume.pdf
                  </code>{" "}
                  has not been added to the deployment bundle yet. Meanwhile, you
                  can print/save this complete Credit Bureau Report as PDF or
                  request the latest resume directly.
                </p>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setResumeModalOpen(false);
                      window.setTimeout(() => window.print(), 150);
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-bureau-navy px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-bureau-cyan dark:text-slate-950 dark:hover:bg-cyan-400"
                  >
                    <Printer className="h-4 w-4" />
                    Print / Save Report PDF
                  </button>
                  <a
                    href={`mailto:${portfolioData.contact.email}?subject=${encodeURIComponent(
                      "Resume Request — Sujith Mudakala (CIR-SM-2026)"
                    )}`}
                    onClick={() => setResumeModalOpen(false)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-bureau-border bg-slate-50 px-4 py-2.5 text-xs font-semibold text-bureau-navy transition hover:border-bureau-cyan hover:bg-cyan-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-cyan-500"
                  >
                    <Mail className="h-4 w-4 text-bureau-blue dark:text-bureau-cyan" />
                    Request via Email
                  </a>
                </div>

                <div className="mt-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <a
                    href="#soft-enquiry"
                    onClick={() => setResumeModalOpen(false)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-bureau-blue hover:underline dark:text-bureau-cyan"
                  >
                    Or log a quick Soft Enquiry below
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </AppContext.Provider>
  );
}
