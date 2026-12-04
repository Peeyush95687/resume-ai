import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ReportMockup } from "@/components/landing/report-mockup";

const trust = ["No credit card", "Results in ~15s", "Your resume is never sold"];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden className="dot-grid absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-5 pb-8 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:px-8 lg:pb-12 lg:pt-20">
        <div className="max-w-xl">
          <Badge>100% free · powered by open LLMs</Badge>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[clamp(2.5rem,6vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-balance"
          >
            Get your resume <span className="marker">interview-ready</span> in 15&nbsp;seconds
          </h1>

          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted text-pretty">
            Upload your PDF. ResumeAI scores it, checks that hiring software can read it, matches it
            against a job description and rewrites your weakest bullet points.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/analyze" className={buttonVariants({ size: "lg", className: "group" })}>
              Analyze my resume — free
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/sample-report" className={buttonVariants({ variant: "secondary", size: "lg" })}>
              See a sample report
            </Link>
          </div>

          <div className="mt-3 flex flex-wrap gap-x-6 text-sm text-muted">
            <Link
              href="/cover-letter"
              className="group inline-flex items-center gap-1 rounded py-2 transition hover:text-primary"
            >
              or write a tailored cover letter
              <ArrowRight aria-hidden className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href="https://myr.jeetgr.dev/"
              className="group inline-flex items-center gap-1 rounded py-2 transition hover:text-primary"
            >
              No resume yet? Build one
              <ArrowUpRight aria-hidden className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check aria-hidden className="h-4 w-4 text-primary" strokeWidth={2.5} />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <ReportMockup />
        </div>
      </div>
    </section>
  );
}
