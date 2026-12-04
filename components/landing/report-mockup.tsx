"use client";

import { useEffect } from "react";
import { motion, animate, useMotionValue, useTransform, useReducedMotion, type MotionValue } from "motion/react";
import { Check, Sparkles } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * A value that renders its final number on the server (so the mockup is
 * complete without JS) and counts up from 0 once hydrated. The parent is
 * still invisible at that point, so there is no visible jump.
 */
function useCountUp(target: number, delay: number, duration = 1.2) {
  const value = useMotionValue(target);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    value.set(0);
    const controls = animate(value, target, { delay, duration, ease });
    return () => controls.stop();
  }, [reduce, target, delay, duration, value]);
  return value;
}

function Rounded({ value }: { value: MotionValue<number> }) {
  const text = useTransform(value, (v) => Math.round(v).toString());
  return <motion.span>{text}</motion.span>;
}

function ScoreRing({ score }: { score: number }) {
  const size = 104;
  const stroke = 9;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const value = useCountUp(score, 0.55);
  const offset = useTransform(value, (v) => c * (1 - v / 100));

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-primary-soft" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          style={{ strokeDashoffset: offset }}
          className="stroke-primary"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="font-display text-3xl font-semibold tracking-tight">
          <Rounded value={value} />
        </span>
        <span className="mt-1 font-mono text-[10px] text-muted">/100</span>
      </div>
    </div>
  );
}

function MatchBar({ percent }: { percent: number }) {
  const value = useCountUp(percent, 0.85, 1);
  const width = useTransform(value, (v) => `${v}%`);
  return (
    <>
      <p className="mt-1 font-display text-2xl font-semibold tracking-tight">
        <Rounded value={value} />%
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-primary-soft">
        <motion.div style={{ width }} className="h-full rounded-full bg-primary" />
      </div>
    </>
  );
}

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const keywords = ["Docker", "CI/CD", "GraphQL"];

/** Coded mockup of the score report, shown in the hero. */
export function ReportMockup() {
  return (
    <motion.div
      role="img"
      aria-label="Example ResumeAI report: overall score 78 out of 100, ATS check passed, 64% job match, missing keywords Docker, CI/CD and GraphQL, and an AI rewrite of a weak bullet point."
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease, delay: 0.1 }}
      className="js-reveal relative"
    >
      {/* soft accent glow behind the frame */}
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--primary)_22%,transparent),transparent)] blur-2xl"
      />
      <div
        aria-hidden
        className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_80px_-30px_color-mix(in_oklab,var(--primary)_35%,transparent),0_2px_6px_rgb(0_0_0/0.04)]"
      >
        {/* browser chrome */}
        <div className="flex items-center gap-3 border-b border-border bg-background/60 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          </div>
          <div className="min-w-0 flex-1 truncate rounded-md border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted">
            resume-ai-chi-sepia.vercel.app/result
          </div>
          <span className="hidden shrink-0 rounded-md bg-primary-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary sm:inline">
            Sample
          </span>
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } } }}
          className="space-y-3 p-4 sm:p-5"
        >
          {/* score */}
          <motion.div variants={item} className="js-reveal flex items-center gap-5 rounded-xl border border-border p-4">
            <ScoreRing score={78} />
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Overall score</p>
              <p className="mt-1 font-display text-lg font-semibold leading-snug tracking-tight">
                Strong. A few fixes from great.
              </p>
              <p className="mt-1 text-xs text-muted">Experience 84 · Projects 79 · Skills 71</p>
            </div>
          </motion.div>

          {/* ATS + match */}
          <div className="grid grid-cols-2 gap-3">
            <motion.div variants={item} className="js-reveal rounded-xl border border-border p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">ATS check</p>
              <p className="mt-2 flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-good/15 text-good">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                Passed
              </p>
              <p className="mt-1.5 text-xs text-muted">All sections readable</p>
            </motion.div>
            <motion.div variants={item} className="js-reveal rounded-xl border border-border p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Job match</p>
              <MatchBar percent={64} />
            </motion.div>
          </div>

          {/* keywords */}
          <motion.div variants={item} className="js-reveal rounded-xl border border-border p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Missing keywords</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {keywords.map((k, i) => (
                <motion.span
                  key={k}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.05 + i * 0.08, duration: 0.35, ease }}
                  className="js-reveal rounded-full border border-warn/30 bg-warn/10 px-2.5 py-1 text-xs font-medium text-warn"
                >
                  + {k}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* rewrite */}
          <motion.div variants={item} className="js-reveal rounded-xl border border-primary/25 bg-primary-soft/60 p-4">
            <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" /> AI rewrite
            </p>
            <p className="mt-2 text-xs text-muted line-through decoration-muted/60">
              Worked on website development for clients
            </p>
            <p className="mt-1 text-sm font-medium leading-snug text-pretty">
              Built and shipped [N] responsive React sites, cutting load time by [X%]
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
