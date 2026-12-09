"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";

function LinkedInMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
import { portfolioData } from "@/data/portfolioData";
import { useAppContext } from "@/components/AppProviders";

type FormState = {
  name: string;
  companyRole: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

function generateControlId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `SE-SM-2026-${randomDigits}`;
}

export function SoftEnquirySection() {
  const { showToast } = useAppContext();
  const { contact } = portfolioData;

  const [form, setForm] = useState<FormState>({
    name: "",
    companyRole: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [loggedControlId, setLoggedControlId] = useState<string | null>(null);

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied to clipboard`, value);
    } catch {
      showToast(`Unable to auto-copy ${label}`, value);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.companyRole.trim())
      next.companyRole = "Please enter your company or role.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid work or personal email.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please add a brief note (at least 10 characters).";
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = `Soft Enquiry from ${form.name || "Recruiter"} (${
      form.companyRole || "Hiring Team"
    }) — CIR-SM-2026`;
    const body = [
      `Name: ${form.name}`,
      `Company / Role: ${form.companyRole}`,
      `Reply Email: ${form.email}`,
      "",
      "Message:",
      form.message,
    ].join("\n");
    return `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);

    // Optional Formspree integration if NEXT_PUBLIC_FORMSPREE_ID is configured
    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
    if (formspreeId) {
      try {
        await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(form),
        });
      } catch {
        // Fall through cleanly to local control-id + mailto fallback UX
      }
    }

    const controlId = generateControlId();
    setLoggedControlId(controlId);
    setSubmitting(false);
    showToast("Soft Enquiry Logged", `Control ID: ${controlId}`);
  };

  const contactCards = [
    {
      id: "email",
      label: "EMAIL ADDRESS",
      value: contact.email,
      copyValue: contact.email,
      href: `mailto:${contact.email}`,
      icon: Mail,
    },
    {
      id: "phone",
      label: "DIRECT PHONE",
      value: contact.phone,
      copyValue: contact.phone,
      href: `tel:${contact.phone.replace(/[^+\d]/g, "")}`,
      icon: Phone,
    },
    {
      id: "linkedin",
      label: "LINKEDIN PROFILE",
      value: contact.linkedinLabel,
      copyValue: contact.linkedin,
      href: contact.linkedin,
      external: true,
      icon: LinkedInMark,
    },
    {
      id: "location",
      label: "BASE LOCATION",
      value: contact.location,
      copyValue: contact.location,
      icon: MapPin,
    },
  ];

  return (
    <section id="soft-enquiry" className="pb-12 pt-12 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-bureau-border bg-white shadow-bureau-elevated dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-bureau-dark">
          {/* Header Banner */}
          <div className="border-b border-bureau-border bg-bureau-navy px-6 py-6 text-white dark:border-slate-800 dark:bg-slate-950 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-bureau-cyan">
                <ShieldCheck className="h-3.5 w-3.5" />
                SECTION 06 // LOG A SOFT ENQUIRY
              </span>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                0 SCORE PENALTY · INSTANT RESPONSE
              </span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              {contact.headline}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
              {contact.subcopy}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
            {/* Left 5 Columns: Direct Contact Cards */}
            <div className="min-w-0 space-y-3.5 lg:col-span-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                VERIFIED DIRECT CHANNELS (1-CLICK COPY)
              </p>

              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.id}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-bureau-border bg-slate-50/75 p-3.5 transition hover:border-bureau-cyan/60 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-cyan-500/50 dark:hover:bg-slate-900"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-bureau-navy shadow-sm dark:bg-slate-900 dark:text-bureau-cyan">
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {card.label}
                        </p>
                        {card.href ? (
                          <a
                            href={card.href}
                            target={card.external ? "_blank" : undefined}
                            rel={
                              card.external ? "noopener noreferrer" : undefined
                            }
                            className="mt-0.5 inline-flex max-w-full items-center gap-1 truncate text-sm font-semibold text-bureau-navy hover:text-bureau-blue hover:underline dark:text-white dark:hover:text-cyan-300"
                          >
                            <span className="truncate">{card.value}</span>
                            {card.external && (
                              <ExternalLink className="h-3 w-3 shrink-0" />
                            )}
                          </a>
                        ) : (
                          <p className="mt-0.5 truncate text-sm font-semibold text-bureau-navy dark:text-white">
                            {card.value}
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        void handleCopy(card.copyValue, card.label)
                      }
                      aria-label={`Copy ${card.label}`}
                      className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-bureau-border bg-white px-2.5 font-mono text-[11px] font-semibold text-slate-600 transition hover:border-bureau-cyan hover:text-bureau-navy dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-white"
                    >
                      <Copy className="h-3 w-3" />
                      <span className="hidden sm:inline">Copy</span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right 7 Columns: Quick Enquiry Form */}
            <div className="min-w-0 lg:col-span-7">
              <AnimatePresence mode="wait">
                {loggedControlId ? (
                  <motion.div
                    key="enquiry-confirmed"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    className="flex h-full flex-col justify-between rounded-2xl border border-emerald-500/35 bg-emerald-50/50 p-6 dark:border-emerald-400/30 dark:bg-emerald-500/10"
                  >
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-white px-3 py-1 font-mono text-xs font-bold text-emerald-700 dark:bg-slate-900 dark:text-emerald-300">
                        <CheckCircle2 className="h-4 w-4 text-bureau-emerald" />
                        ENQUIRY LOGGED — CONTROL ID GENERATED
                      </div>

                      <div className="mt-4 rounded-xl border border-emerald-500/25 bg-white p-4 font-mono text-xs dark:border-slate-800 dark:bg-slate-950">
                        <p className="text-slate-500 dark:text-slate-400">
                          CONTROL REFERENCE
                        </p>
                        <p className="mt-0.5 text-lg font-bold text-bureau-navy dark:text-cyan-300">
                          {loggedControlId}
                        </p>
                        <div className="mt-3 space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                          <p>
                            FROM: <span className="font-semibold">{form.name}</span>{" "}
                            ({form.companyRole})
                          </p>
                          <p>
                            REPLY TO:{" "}
                            <span className="font-semibold">{form.email}</span>
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm text-slate-700 dark:text-slate-200">
                        Your enquiry record is ready. Click below to dispatch it
                        directly via your email client, or send another note.
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 rounded-xl bg-bureau-navy px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-bureau-cyan dark:text-slate-950 dark:hover:bg-cyan-400"
                      >
                        <Mail className="h-4 w-4" />
                        Send via Email App
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setLoggedControlId(null);
                          setForm({
                            name: "",
                            companyRole: "",
                            email: "",
                            message: "",
                          });
                        }}
                        className="rounded-xl border border-bureau-border bg-white px-4 py-2.5 text-xs font-semibold text-bureau-navy transition hover:border-bureau-cyan dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        Log Another Enquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="enquiry-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4 rounded-2xl border border-bureau-border bg-slate-50/60 p-5 dark:border-slate-800 dark:bg-slate-950/50 sm:p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        QUICK ENQUIRY DISPATCH
                      </span>
                      <span className="font-mono text-[10px] text-bureau-blue dark:text-bureau-cyan">
                        MAILTO + FORMSPREE READY
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="block font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                        >
                          YOUR NAME *
                        </label>
                        <input
                          id="enquiry-name"
                          type="text"
                          value={form.name}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, name: e.target.value }))
                          }
                          placeholder="e.g. Priya Sharma"
                          className="mt-1.5 w-full rounded-xl border border-bureau-border bg-white px-3.5 py-2.5 text-sm text-bureau-navy outline-none transition focus:border-bureau-cyan focus:ring-2 focus:ring-bureau-cyan/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-500">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-company"
                          className="block font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                        >
                          COMPANY / ROLE *
                        </label>
                        <input
                          id="enquiry-company"
                          type="text"
                          value={form.companyRole}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              companyRole: e.target.value,
                            }))
                          }
                          placeholder="e.g. FinTech Lead / Analytics Hiring"
                          className="mt-1.5 w-full rounded-xl border border-bureau-border bg-white px-3.5 py-2.5 text-sm text-bureau-navy outline-none transition focus:border-bureau-cyan focus:ring-2 focus:ring-bureau-cyan/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        />
                        {errors.companyRole && (
                          <p className="mt-1 text-xs text-red-500">
                            {errors.companyRole}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                      >
                        EMAIL ADDRESS *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, email: e.target.value }))
                        }
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-xl border border-bureau-border bg-white px-3.5 py-2.5 text-sm text-bureau-navy outline-none transition focus:border-bureau-cyan focus:ring-2 focus:ring-bureau-cyan/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="block font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                      >
                        MESSAGE *
                      </label>
                      <textarea
                        id="enquiry-message"
                        rows={3}
                        value={form.message}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, message: e.target.value }))
                        }
                        placeholder="Share opportunity details, team focus, or interview slots..."
                        className="mt-1.5 w-full resize-none rounded-xl border border-bureau-border bg-white px-3.5 py-2.5 text-sm text-bureau-navy outline-none transition focus:border-bureau-cyan focus:ring-2 focus:ring-bureau-cyan/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-xl bg-bureau-navy px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-60 dark:bg-bureau-cyan dark:text-slate-950 dark:hover:bg-cyan-400"
                      >
                        <Send className="h-4 w-4" />
                        {submitting ? "Logging Enquiry..." : "Log Soft Enquiry"}
                      </button>

                      <a
                        href={buildMailtoHref()}
                        className="font-mono text-xs font-medium text-bureau-blue hover:underline dark:text-cyan-300"
                      >
                        Direct mailto:// shortcut ↗
                      </a>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-bureau-border bg-white/80 py-8 backdrop-blur-sm dark:border-slate-800 dark:bg-[#090F1A]/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="font-display text-sm font-bold text-bureau-navy dark:text-white">
              Sujith Mudakala{" "}
              <span className="font-mono text-xs font-normal text-slate-400">
                {"//"} {portfolioData.reportMeta.controlNo}
              </span>
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              © 2026 Sujith Mudakala. All rights reserved.
            </p>
          </div>

          <nav
            aria-label="Footer quick links"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-300"
          >
            {portfolioData.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-bureau-navy dark:hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="mt-5 border-t border-slate-100 pt-4 font-mono text-[11px] leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Analytics portfolio inspired by credit information reports. All
          embedded dashboard charts display illustrative sample data.
        </p>
      </div>
    </footer>
  );
}
