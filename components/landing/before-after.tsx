"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Check, X, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/landing/section-heading";
import { Reveal } from "@/components/landing/reveal";
import { cn } from "@/lib/utils";

type Mode = "before" | "after";

const notes: Record<Mode, string[]> = {
  before: [
    "“Worked on” is vague: it doesn't say what you did",
    "No scope: how many sites, which stack?",
    "No result: what got better because of you?",
  ],
  after: [
    "Opens with strong action verbs",
    "Names the scope: how many sites, built with React",
    "Ends with a measurable result, with a slot for your real number",
  ],
};

/** A highlighted phrase; the swipe replays each time the "after" text mounts. */
function Hl({ kind, delay, children }: { kind: "verb" | "metric"; delay: number; children: React.ReactNode }) {
  return (
    <mark
      className={cn("hl bg-transparent text-inherit", kind === "verb" ? "hl-verb" : "hl-metric")}
      style={{ "--d": `${delay}s` } as React.CSSProperties}
    >
      {children}
    </mark>
  );
}

function Weak({ children }: { children: React.ReactNode }) {
  return (
    <span className="underline decoration-bad/70 decoration-wavy decoration-[1.5px] underline-offset-[6px]">{children}</span>
  );
}

export function BeforeAfter() {
  const [mode, setMode] = useState<Mode>("before");
  const [touched, setTouched] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  // Play the transformation once when the card comes into view, unless the
  // visitor has already used the toggle or prefers reduced motion.
  useEffect(() => {
    if (!inView || touched || reduce) return;
    const t = setTimeout(() => setMode("after"), 1300);
    return () => clearTimeout(t);
  }, [inView, touched, reduce]);

  const choose = (m: Mode) => {
    setTouched(true);
    setMode(m);
  };

  return (
    <section aria-labelledby="rewrite-title" className="border-y border-border bg-card/60">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <SectionHeading id="rewrite-title" eyebrow="AI rewrites" title={"Weak bullet in, interview‑worthy bullet out"}>
            ResumeAI picks the weakest lines on your resume and rewrites them with action verbs, clear scope and a
            result a recruiter can scan in two seconds.
          </SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-6 flex gap-2.5 rounded-xl border border-border bg-background p-4 text-sm leading-relaxed text-muted">
              <Sparkles aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                It never invents results. If a number would help but isn&apos;t on your resume, you get a placeholder
                like <strong className="font-medium text-foreground">[X%]</strong> to fill in yourself.
              </span>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div
            ref={ref}
            className="rounded-2xl border border-border bg-card p-5 shadow-[0_24px_60px_-30px_color-mix(in_oklab,var(--primary)_30%,transparent)] sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Experience · bullet 1</p>
              <div role="group" aria-label="Show version" className="relative flex rounded-full border border-border bg-background p-1">
                {(["before", "after"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={mode === m}
                    onClick={() => choose(m)}
                    className={cn(
                      "relative h-9 rounded-full px-4 text-sm font-medium capitalize transition-colors",
                      mode === m ? "text-primary-foreground" : "text-muted hover:text-foreground",
                    )}
                  >
                    {mode === m && (
                      <motion.span
                        layoutId="ba-pill"
                        aria-hidden
                        className="absolute inset-0 rounded-full bg-primary"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{m}</span>
                  </button>
                ))}
              </div>
            </div>

            <div aria-live="polite" className="mt-6 min-h-[15.5rem] sm:min-h-[13.5rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="font-display text-[clamp(1.25rem,2.6vw,1.65rem)] font-medium leading-snug tracking-tight">
                    {mode === "before" ? (
                      <>
                        <Weak>Worked on</Weak> website development <Weak>for clients</Weak>
                      </>
                    ) : (
                      <>
                        <Hl kind="verb" delay={0.15}>Built</Hl> and <Hl kind="verb" delay={0.25}>shipped</Hl>{" "}
                        <Hl kind="metric" delay={0.4}>[N]</Hl> responsive React sites for clients,{" "}
                        <Hl kind="verb" delay={0.55}>cutting</Hl> average load time by{" "}
                        <Hl kind="metric" delay={0.7}>[X%]</Hl>
                      </>
                    )}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {notes[mode].map((n) => (
                      <li key={n} className="flex items-start gap-2.5 text-sm text-muted">
                        {mode === "before" ? (
                          <X aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-bad" strokeWidth={2.5} />
                        ) : (
                          <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-good" strokeWidth={2.5} />
                        )}
                        {n}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 border-t border-border pt-4 text-xs text-muted">
              <span className="flex items-center gap-2">
                <span aria-hidden className="h-3 w-5 rounded bg-primary/20" /> Action verb
              </span>
              <span className="flex items-center gap-2">
                <span aria-hidden className="h-3 w-5 rounded bg-highlight" /> Metric for you to fill in
              </span>
              <span className="underline decoration-bad/70 decoration-wavy underline-offset-4">Weak phrase</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
