import Link from "next/link";
import { ArrowRight, ArrowDown, Check } from "lucide-react";
import { SectionHeading } from "@/components/landing/section-heading";
import { Reveal } from "@/components/landing/reveal";
import { cn } from "@/lib/utils";

function Tile({
  title,
  text,
  className,
  delay = 0,
  children,
}: {
  title: string;
  text: string;
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <Reveal delay={delay} className={cn("flex", className)}>
      <article className="flex w-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex-1" aria-hidden>
          {children}
        </div>
        <h3 className="mt-6 font-display text-lg font-semibold tracking-tight">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
      </article>
    </Reveal>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{children}</p>
);

/* ---------- mini visuals (decorative; each tile's text carries the meaning) ---------- */

function Gauge() {
  const sections = [
    ["Contact", 92],
    ["Experience", 84],
    ["Education", 82],
    ["Projects", 79],
    ["Skills", 71],
    ["Summary", 61],
  ] as const;
  return (
    <div className="flex h-full flex-col">
      <div className="relative mx-auto w-full max-w-[260px]">
        <svg viewBox="0 0 200 110" className="w-full">
          <path d="M20 100a80 80 0 0 1 160 0" fill="none" strokeWidth="14" strokeLinecap="round" className="stroke-primary-soft" />
          <path
            d="M20 100a80 80 0 0 1 160 0"
            fill="none"
            strokeWidth="14"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="78 100"
            className="stroke-primary"
          />
        </svg>
        <div className="absolute inset-x-0 bottom-0 text-center leading-none">
          <span className="font-display text-5xl font-semibold tracking-tight">78</span>
          <span className="font-mono text-xs text-muted"> /100</span>
        </div>
      </div>
      <ul className="mt-10 space-y-4">
        {sections.map(([name, v]) => (
          <li key={name} className="grid grid-cols-[6rem_1fr_2rem] items-center gap-3 text-xs">
            <span className="text-muted">{name}</span>
            <span className="h-1.5 rounded-full bg-primary-soft">
              <span className="block h-full rounded-full bg-primary" style={{ width: `${v}%` }} />
            </span>
            <span className="text-right font-mono tabular-nums">{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ParsedFields() {
  const fields = [
    ["Name", "w-20"],
    ["Email", "w-24"],
    ["Phone", "w-16"],
    ["Experience", "w-14"],
    ["Education", "w-16"],
    ["Skills", "w-20"],
  ];
  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <Label>Parsed by ATS</Label>
      <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
        {fields.map(([name, w]) => (
          <li key={name} className="flex items-center gap-2 text-sm">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-good/15 text-good">
              <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
            </span>
            <span className="w-20 shrink-0">{name}</span>
            <span className={cn("h-1.5 rounded-full bg-foreground/10", w)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function MatchBar() {
  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <div className="flex items-end justify-between">
        <div>
          <Label>Job match</Label>
          <p className="mt-1 text-sm">Frontend Engineer</p>
        </div>
        <p className="font-display text-3xl font-semibold tracking-tight">64%</p>
      </div>
      <div className="mt-3 h-2 rounded-full bg-primary-soft">
        <div className="h-full w-[64%] rounded-full bg-primary" />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-muted">
        <span>0</span>
        <span>50</span>
        <span>100</span>
      </div>
    </div>
  );
}

function Chips() {
  const missing = ["Docker", "CI/CD", "GraphQL", "Jest"];
  const found = ["React", "TypeScript", "REST"];
  return (
    <div className="flex flex-wrap gap-2">
      {missing.map((k) => (
        <span key={k} className="rounded-full border border-warn/30 bg-warn/10 px-2.5 py-1 text-xs font-medium text-warn">
          + {k}
        </span>
      ))}
      {found.map((k) => (
        <span key={k} className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs text-muted">
          <Check className="h-3 w-3 text-good" strokeWidth={3} />
          {k}
        </span>
      ))}
    </div>
  );
}

function RewriteVisual() {
  return (
    <div className="space-y-2 text-sm">
      <p className="text-muted line-through decoration-bad/60">Helped with fixing bugs in the dashboard</p>
      <ArrowDown className="h-4 w-4 text-primary" />
      <p className="font-medium leading-snug">Resolved [N] production bugs in the analytics dashboard</p>
    </div>
  );
}

function Sparkline() {
  const pts = [
    [16, 62, 52],
    [100, 38, 67],
    [184, 16, 81],
  ] as const;
  return (
    <svg viewBox="0 0 200 84" className="w-full overflow-visible">
      <defs>
        <linearGradient id="spark-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--primary)" stopOpacity="0.25" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="0" x2="200" y1="78" y2="78" className="stroke-border" strokeDasharray="3 3" />
      <path d="M16 62 L100 38 L184 16 L184 78 L16 78 Z" fill="url(#spark-fill)" />
      <path d="M16 62 L100 38 L184 16" fill="none" strokeWidth="2.5" strokeLinejoin="round" className="stroke-primary" />
      {pts.map(([x, y, v]) => (
        <g key={v}>
          <circle cx={x} cy={y} r="4.5" strokeWidth="2.5" className="fill-card stroke-primary" />
          <text x={x} y={y - 10} textAnchor="middle" className="fill-foreground font-mono text-[11px] font-medium">
            {v}
          </text>
        </g>
      ))}
    </svg>
  );
}

function LetterPreview() {
  return (
    <div className="rotate-[1.5deg] rounded-xl border border-border bg-background p-5 shadow-sm transition-transform duration-300 group-hover:rotate-0">
      <p className="text-sm">Dear Hiring Manager,</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        I&apos;m applying for the Frontend Engineer role. Over the past two years I&apos;ve built and shipped React
        sites for clients…
      </p>
      <div className="mt-3 space-y-2">
        <span className="block h-1.5 w-full rounded-full bg-foreground/10" />
        <span className="block h-1.5 w-11/12 rounded-full bg-foreground/10" />
        <span className="block h-1.5 w-4/5 rounded-full bg-foreground/10" />
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[10px] text-muted">
        <span className="rounded-md border border-border px-2 py-0.5">Tone: professional</span>
        <span className="rounded-md border border-border px-2 py-0.5">Length: short</span>
      </div>
    </div>
  );
}

export function Bento() {
  return (
    <section aria-labelledby="features-title" id="features" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading id="features-title" eyebrow="Features" title="Everything a recruiter checks, in one report">
        One upload gives you a score, an ATS check, a job match, missing keywords and rewrites. Your history and
        cover letters sit next to it.
      </SectionHeading>

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Tile
          className="md:col-span-2 lg:col-span-3 lg:row-span-2"
          title="Resume score"
          text="An honest 0–100 score with section-by-section feedback. It's strict on purpose: an average resume lands around 55–70."
        >
          <Gauge />
        </Tile>
        <Tile
          className="lg:col-span-3"
          delay={0.05}
          title="ATS check"
          text="See whether applicant tracking software can actually read your resume, and what's tripping it up."
        >
          <ParsedFields />
        </Tile>
        <Tile
          className="lg:col-span-3"
          delay={0.1}
          title="Job match"
          text="Paste a job description and get a match percentage for that specific role."
        >
          <MatchBar />
        </Tile>
        <Tile
          className="lg:col-span-2"
          title="Missing keywords"
          text="The skills recruiters search for that your resume leaves out."
        >
          <Chips />
        </Tile>
        <Tile
          className="lg:col-span-2"
          delay={0.05}
          title="AI rewrites"
          text="Your weakest bullets rewritten with action verbs and room for real numbers."
        >
          <RewriteVisual />
        </Tile>
        <Tile
          className="md:col-span-2 lg:col-span-2"
          delay={0.1}
          title="Progress tracking"
          text="Every analysis is saved to your dashboard, so you can watch your score climb."
        >
          <Sparkline />
        </Tile>

        {/* Cover letters: the one tile that is also a link */}
        <Reveal className="md:col-span-2 lg:col-span-6">
          <Link
            href="/cover-letter"
            className="group grid items-center gap-8 rounded-2xl border border-primary/25 bg-primary-soft/50 p-6 shadow-sm transition-colors hover:border-primary/50 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
          >
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight">Cover letters</h3>
              <p className="mt-2 max-w-md leading-relaxed text-muted">
                Paste a job description and get a tailored letter built only from your real experience. Pick a tone,
                edit it, and ask AI to rewrite any paragraph.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                Write a cover letter
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
            <div aria-hidden className="md:px-6">
              <LetterPreview />
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
