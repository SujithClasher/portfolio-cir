"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  Info,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { portfolioData, ScoreFactor } from "@/data/portfolioData";

const MIN_SCORE = portfolioData.scoreProfile.minScore; // 300
const MAX_SCORE = portfolioData.scoreProfile.maxScore; // 900
const TARGET_SCORE = portfolioData.scoreProfile.score; // 885

// Precision SVG semi-circle centered at (170, 156), radius 114 inside 340x200 viewBox
const CX = 170;
const CY = 156;
const RADIUS = 114;
const ARC_CIRCUMFERENCE = Math.PI * RADIUS;

function scoreToAngleRad(score: number): number {
  const clamped = Math.max(MIN_SCORE, Math.min(MAX_SCORE, score));
  const ratio = (clamped - MIN_SCORE) / (MAX_SCORE - MIN_SCORE);
  return Math.PI * (1 - ratio);
}

function pointOnArc(score: number, radiusOffset = 0): { x: number; y: number } {
  const angle = scoreToAngleRad(score);
  const r = RADIUS + radiusOffset;
  return {
    x: Number((CX + r * Math.cos(angle)).toFixed(2)),
    y: Number((CY - r * Math.sin(angle)).toFixed(2)),
  };
}

function describeArc(startScore: number, endScore: number): string {
  const start = pointOnArc(startScore);
  const end = pointOnArc(endScore);
  return `M ${start.x} ${start.y} A ${RADIUS} ${RADIUS} 0 0 1 ${end.x} ${end.y}`;
}

function getScoreZoneMeta(score: number): {
  label: string;
  dotColor: string;
  pillClass: string;
} {
  if (score < 550) {
    return {
      label: "CALIBRATING BASELINE",
      dotColor: "#EF4444",
      pillClass:
        "border-red-500/30 bg-red-500/10 text-red-700 dark:border-red-400/30 dark:bg-red-500/15 dark:text-red-300",
    };
  }
  if (score < 680) {
    return {
      label: "MODERATE TELEMETRY",
      dotColor: "#F59E0B",
      pillClass:
        "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-300",
    };
  }
  if (score < 780) {
    return {
      label: "STRONG ANALYTICS TIER",
      dotColor: "#00A6CA",
      pillClass:
        "border-cyan-500/30 bg-cyan-500/10 text-cyan-800 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-300",
    };
  }
  return {
    label: portfolioData.scoreProfile.badge,
    dotColor: "#10B981",
    pillClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300",
  };
}

export function CreditScoreGauge() {
  const gradientId = useId();
  const glowId = useId();
  const animControlsRef = useRef<{ stop: () => void } | null>(null);

  // IMPORTANT: Always initialize to MIN_SCORE identically on SSR & client to avoid hydration mismatch
  const [displayScore, setDisplayScore] = useState<number>(MIN_SCORE);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [selectedFactor, setSelectedFactor] = useState<ScoreFactor>(
    portfolioData.scoreProfile.factors[0]
  );

  const runScoreAnimation = useCallback((delayMs = 150) => {
    animControlsRef.current?.stop();
    setDisplayScore(MIN_SCORE);
    setIsAnimating(true);

    const timer = window.setTimeout(() => {
      const controls = animate(MIN_SCORE, TARGET_SCORE, {
        duration: 1.85,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          setDisplayScore(Math.round(latest));
        },
        onComplete: () => {
          setDisplayScore(TARGET_SCORE);
          setIsAnimating(false);
        },
      });
      animControlsRef.current = controls;
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const cancelDelay = runScoreAnimation(180);
    return () => {
      cancelDelay();
      animControlsRef.current?.stop();
    };
  }, [runScoreAnimation]);

  const progressRatio = Math.max(
    0,
    Math.min(1, (displayScore - MIN_SCORE) / (MAX_SCORE - MIN_SCORE))
  );
  const dashOffset = ARC_CIRCUMFERENCE * (1 - progressRatio);
  const dotPos = pointOnArc(displayScore);
  const needleOuter = pointOnArc(displayScore, -15);
  const needleInner = pointOnArc(displayScore, -31);
  const zoneMeta = getScoreZoneMeta(displayScore);

  const topMarkers = [550, 680, 780];
  const leftCapPos = pointOnArc(MIN_SCORE);
  const rightCapPos = pointOnArc(MAX_SCORE);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-bureau-border bg-white/95 p-5 shadow-bureau-elevated backdrop-blur-sm transition-colors dark:border-slate-700/90 dark:bg-slate-900/95 dark:shadow-bureau-dark sm:p-6"
    >
      {/* Top Card Header */}
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bureau-emerald opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-bureau-emerald" />
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              ANALYTICS BUREAU SCORE // 300–900
            </span>
          </div>

          <button
            type="button"
            onClick={() => runScoreAnimation(40)}
            disabled={isAnimating}
            title="Replay Score Calculation"
            className="inline-flex items-center gap-1 rounded-lg border border-bureau-border bg-slate-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-600 transition hover:border-bureau-cyan hover:text-bureau-navy disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-cyan-300 dark:hover:border-cyan-400"
          >
            <RotateCcw
              className={`h-3 w-3 ${isAnimating ? "animate-spin" : ""}`}
            />
            <span>{isAnimating ? "Scoring..." : "Replay"}</span>
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-slate-600 dark:bg-slate-800 dark:text-cyan-300">
            {portfolioData.scoreProfile.bureauPercentile}
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            SCALE: CIBIL-STYLE
          </span>
        </div>
      </div>

      {/* Semi-Circular Radial Gauge */}
      <div className="mx-auto mt-3 w-full max-w-[350px]">
        <div className="relative w-full">
          <svg
            viewBox="0 0 340 192"
            className="h-auto w-full overflow-visible"
            role="img"
            aria-label={`Candidate analytics score gauge showing ${TARGET_SCORE} out of ${MAX_SCORE}`}
          >
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#EF4444" />
                <stop offset="32%" stopColor="#F59E0B" />
                <stop offset="68%" stopColor="#00A6CA" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
              <filter id={glowId} x="-35%" y="-35%" width="170%" height="170%">
                <feDropShadow
                  dx="0"
                  dy="0"
                  stdDeviation="3.5"
                  floodColor={zoneMeta.dotColor}
                  floodOpacity="0.6"
                />
              </filter>
            </defs>

            {/* Subtle Inner Concentric Blueprint Track */}
            <path
              d={`M ${CX - 84} ${CY} A 84 84 0 0 1 ${CX + 84} ${CY}`}
              fill="none"
              stroke="currentColor"
              strokeDasharray="3 5"
              className="text-slate-200/80 dark:text-slate-800"
              strokeWidth="1.25"
            />

            {/* Base Unfilled Track */}
            <path
              d={describeArc(MIN_SCORE, MAX_SCORE)}
              fill="none"
              stroke="currentColor"
              className="text-slate-200 dark:text-slate-800"
              strokeWidth="16"
              strokeLinecap="round"
            />

            {/* Soft Colored Segment Zones */}
            <path
              d={describeArc(300, 550)}
              fill="none"
              stroke="#EF4444"
              strokeOpacity="0.14"
              strokeWidth="16"
            />
            <path
              d={describeArc(550, 680)}
              fill="none"
              stroke="#F59E0B"
              strokeOpacity="0.16"
              strokeWidth="16"
            />
            <path
              d={describeArc(680, 780)}
              fill="none"
              stroke="#00A6CA"
              strokeOpacity="0.16"
              strokeWidth="16"
            />
            <path
              d={describeArc(780, 900)}
              fill="none"
              stroke="#10B981"
              strokeOpacity="0.18"
              strokeWidth="16"
            />

            {/* Animated Gradient Active Arc */}
            <path
              d={describeArc(MIN_SCORE, MAX_SCORE)}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={ARC_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
            />

            {/* Clean Rim Dividers & Top Zone Labels (550, 680, 780) */}
            {topMarkers.map((val) => {
              const inner = pointOnArc(val, -10);
              const outer = pointOnArc(val, 10);
              const labelPt = pointOnArc(val, 23);
              return (
                <g key={val}>
                  <line
                    x1={inner.x}
                    y1={inner.y}
                    x2={outer.x}
                    y2={outer.y}
                    stroke="currentColor"
                    className="text-white dark:text-slate-900"
                    strokeWidth="2.5"
                  />
                  <text
                    x={labelPt.x}
                    y={labelPt.y + 3}
                    textAnchor="middle"
                    className="fill-slate-400 font-mono text-[10px] font-semibold dark:fill-slate-500"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Baseline Endpoint Labels (300 & 900 cleanly below caps) */}
            <text
              x={leftCapPos.x}
              y={leftCapPos.y + 24}
              textAnchor="middle"
              className="fill-slate-500 font-mono text-[11px] font-semibold dark:fill-slate-400"
            >
              {MIN_SCORE}
            </text>
            <text
              x={rightCapPos.x}
              y={rightCapPos.y + 24}
              textAnchor="middle"
              className="fill-slate-500 font-mono text-[11px] font-semibold dark:fill-slate-400"
            >
              {MAX_SCORE}
            </text>

            {/* Precision Pointer Needle Tick */}
            <line
              x1={needleInner.x}
              y1={needleInner.y}
              x2={needleOuter.x}
              y2={needleOuter.y}
              stroke={zoneMeta.dotColor}
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Outer Halo + Active Dot Riding Strictly Along Arc */}
            <circle
              cx={dotPos.x}
              cy={dotPos.y}
              r="12"
              fill={zoneMeta.dotColor}
              fillOpacity="0.18"
            />
            <circle
              cx={dotPos.x}
              cy={dotPos.y}
              r="7.5"
              fill="#FFFFFF"
              stroke={zoneMeta.dotColor}
              strokeWidth="3.5"
              filter={`url(#${glowId})`}
            />
          </svg>

          {/* Mathematically Locked Center Score Readout Inside Arch */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[21%] flex flex-col items-center text-center">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
              CIR INDEX
            </span>
            <div className="mt-0.5 flex items-baseline gap-1.5">
              <span className="tabular-nums font-mono text-4xl font-extrabold tracking-tight text-bureau-navy dark:text-white sm:text-[2.75rem] sm:leading-none">
                {displayScore}
              </span>
              <span className="tabular-nums font-mono text-sm font-semibold text-slate-400 dark:text-slate-500">
                / {MAX_SCORE}
              </span>
            </div>
          </div>
        </div>

        {/* Badge Centered Cleanly Below Gauge Endpoints */}
        <div className="mt-1 flex justify-center">
          <motion.div
            key={zoneMeta.label}
            initial={{ opacity: 0.7, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-bold tracking-wide shadow-sm ${zoneMeta.pillClass}`}
          >
            <Award className="h-3.5 w-3.5 shrink-0" />
            <span>{zoneMeta.label}</span>
          </motion.div>
        </div>
      </div>

      {/* Interactive Score Breakdown Factors */}
      <div className="mt-5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            SCORE FACTORS (CLICK TO INSPECT)
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-bureau-blue dark:text-bureau-cyan">
            <Info className="h-3 w-3" />
            {selectedFactor.band}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {portfolioData.scoreProfile.factors.map((factor) => {
            const active = factor.id === selectedFactor.id;
            return (
              <button
                key={factor.id}
                type="button"
                onClick={() => setSelectedFactor(factor)}
                aria-pressed={active}
                className={`group rounded-xl border px-3 py-2.5 text-left transition-all ${
                  active
                    ? "border-bureau-cyan bg-cyan-50/80 shadow-sm dark:border-cyan-400 dark:bg-cyan-500/10"
                    : "border-bureau-border bg-slate-50/75 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`truncate text-xs font-semibold ${
                      active
                        ? "text-bureau-navy dark:text-white"
                        : "text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    {factor.label}
                  </span>
                  <CheckCircle2
                    className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                      active
                        ? "text-bureau-cyan"
                        : "text-emerald-500/70 group-hover:text-emerald-500"
                    }`}
                  />
                </div>
                <p className="mt-0.5 truncate font-mono text-[11px] font-semibold text-bureau-blue dark:text-cyan-300">
                  {factor.shortMetric}
                </p>
              </button>
            );
          })}
        </div>

        {/* 1-Line Dynamic Proof Note */}
        <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/80">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedFactor.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="flex items-start gap-2"
            >
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-bureau-emerald" />
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <span className="font-semibold text-bureau-navy dark:text-white">
                  {selectedFactor.label}:{" "}
                </span>
                {selectedFactor.proofNote}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
