import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-bureau-border bg-white p-7 text-center shadow-bureau-elevated dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-bureau-amber">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-bureau-amber">
          CIR-404 // RECORD NOT FOUND
        </p>
        <h1 className="mt-1.5 font-display text-2xl font-extrabold text-bureau-navy dark:text-white">
          Bureau Route Unavailable
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          The requested path does not match an active Candidate Information
          Report record.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-bureau-navy px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-bureau-cyan dark:text-slate-950 dark:hover:bg-cyan-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Active Report
        </Link>
      </div>
    </div>
  );
}
