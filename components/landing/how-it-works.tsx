import { FileUp, ScanSearch, Download } from "lucide-react";
import { SectionHeading } from "@/components/landing/section-heading";
import { Reveal } from "@/components/landing/reveal";

const steps = [
  {
    icon: FileUp,
    title: "Upload your PDF",
    text: "Drop in a text-based PDF up to 4 MB. Paste a job description too if you want a match score for a specific role.",
    tags: ["PDF", "Optional job description"],
  },
  {
    icon: ScanSearch,
    title: "AI analyzes it",
    text: "You get an overall score, an ATS readability check, section-by-section feedback and the keywords you're missing.",
    tags: ["Score", "ATS", "Keywords"],
  },
  {
    icon: Download,
    title: "Improve and download",
    text: "Swap in the suggested rewrites, re-analyze to track your progress, and save the full report as a PDF.",
    tags: ["Rewrites", "PDF report"],
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" id="how-it-works" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading id="how-title" eyebrow="How it works" title="From PDF to a better resume in three steps">
        No templates to fill in and nothing to install. Upload the resume you already have.
      </SectionHeading>

      <div className="relative mt-14">
      {/* connecting line between the step icons on desktop */}
      <div
        aria-hidden
        className="absolute left-6 right-6 top-6 hidden border-t border-dashed border-primary/35 md:block"
      />
      <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
        {steps.map(({ icon: Icon, title, text, tags }, i) => (
          <li key={title} className="relative">
            <Reveal delay={i * 0.1}>
              <div className="flex items-center gap-4">
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-card text-primary shadow-sm">
                  <Icon aria-hidden className="h-5 w-5" />
                </span>
                <span aria-hidden className="bg-background px-2 font-display text-5xl font-semibold leading-none tracking-tight text-foreground/10">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                <span className="sr-only">Step {i + 1}: </span>
                {title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Includes">
                {tags.map((t) => (
                  <li key={t} className="rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
      </div>
    </section>
  );
}
