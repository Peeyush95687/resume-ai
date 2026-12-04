import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { ReportView } from "@/components/report/report-view";
import { DownloadButton } from "@/components/download-button";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { sampleReport } from "@/lib/sample-report";

export const metadata: Metadata = {
  title: "Sample resume report",
  description:
    "See a full ResumeAI report before you upload: overall score, ATS check, job match, missing keywords and AI rewrites.",
  alternates: { canonical: "/sample-report" },
};

/** Public demo of the report page. No login, no database: hardcoded data. */
export default function SampleReportPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-5 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge>Sample report · demo data</Badge>
          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Sample resume report</h1>
          <p className="mt-2 text-sm text-muted">sample-resume.pdf · checked against a Frontend Engineer job description</p>
        </div>
        <div className="flex flex-wrap gap-3 print:hidden">
          <DownloadButton fileName="sample-resume.pdf" />
          <Link href="/analyze" className={buttonVariants({ size: "sm", className: "h-10" })}>
            Analyze my resume
          </Link>
        </div>
      </div>

      <p className="flex gap-2.5 rounded-2xl border border-border bg-card p-4 text-sm text-muted print:hidden">
        <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <span>
          This is what you get after uploading a resume. The candidate is fictional; your report is written
          from your own resume. Rewrites use placeholders like <strong className="text-foreground">[X%]</strong>{" "}
          when a number isn&apos;t on your resume, so you fill in the real figure.
        </span>
      </p>

      <ReportView report={sampleReport} />

      <section
        aria-labelledby="sample-cta"
        className="mt-10 rounded-3xl border border-primary/20 bg-primary-soft p-8 text-center sm:p-12 print:hidden"
      >
        <h2 id="sample-cta" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          Get this report for your own resume
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Upload a PDF and see your score, ATS check and rewrites in about 15 seconds. Free.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/analyze" className={buttonVariants({ size: "lg", className: "group" })}>
            Analyze my resume — free
            <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link href="/cover-letter" className={buttonVariants({ variant: "secondary", size: "lg" })}>
            Write a cover letter
          </Link>
        </div>
      </section>
    </div>
  );
}
