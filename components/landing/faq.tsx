import Link from "next/link";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/landing/section-heading";
import { Reveal } from "@/components/landing/reveal";

const linkClass = "font-medium text-primary underline-offset-4 hover:underline";

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "Is it really free?",
    a: (
      <>
        Yes. There&apos;s no paid plan and no credit card. ResumeAI runs on the free tiers of Groq, Google Gemini and
        OpenRouter, so each account has a small daily limit on analyses and cover letters to keep it free for everyone.
        You sign in so your reports are saved to your own dashboard.
      </>
    ),
  },
  {
    q: "Is my resume safe?",
    a: (
      <>
        The PDF file is never stored: it&apos;s read in memory and turned into text. That text and your report are saved
        to your account, visible only to you, and sent to one AI provider for the analysis. You can delete any analysis
        or cover letter from your dashboard, and your data is never sold.{" "}
        <Link href="/#privacy" className={linkClass}>
          Full details
        </Link>
        .
      </>
    ),
  },
  {
    q: "Which file types can I upload?",
    a: (
      <>
        PDF only, up to 4 MB. It needs to be a text-based PDF, the kind you get when you export from Word, Google Docs
        or LaTeX. Scanned or photographed resumes and password-protected PDFs can&apos;t be read.
      </>
    ),
  },
  {
    q: "I don't have a resume yet. Where do I start?",
    a: (
      <>
        Build one first at{" "}
        <a href="https://myr.jeetgr.dev/" className={linkClass}>
          myr.jeetgr.dev
        </a>
. Once you have it as a PDF, upload it here to get your score and rewrites.
      </>
    ),
  },
  {
    q: "How is the score calculated?",
    a: (
      <>
        An AI model reviews your resume against a fixed recruiter checklist and returns an overall score, an ATS
        readability score and a score for each section (contact, summary, experience, projects, skills, education). It
        is deliberately strict: an average resume scores around 55–70. Job match is only calculated when you paste a
        job description. Scores are AI judgements and can shift slightly between runs, so treat them as a guide.
      </>
    ),
  },
  {
    q: "Does it work for freshers and students?",
    a: (
      <>
        Yes. Projects and education are scored as sections of their own, so you don&apos;t need years of work history
        to get useful feedback. Rewrites never invent experience: when a number would help, you get a placeholder like
        [X%] to fill in with something real.
      </>
    ),
  },
  {
    q: "Can I download a report?",
    a: (
      <>
        Yes. Every report has a Download PDF button that saves a clean, light-themed copy through your browser&apos;s
        &ldquo;Save as PDF&rdquo;. You can try it on the{" "}
        <Link href="/sample-report" className={linkClass}>
          sample report
        </Link>
        .
      </>
    ),
  },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-title" id="faq" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16 lg:px-8 lg:py-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions, answered honestly">
            Something else on your mind? Open an issue on{" "}
            <a href="https://github.com/Peeyush95687/resume-ai/issues" className={linkClass}>
              GitHub
            </a>
            .
          </SectionHeading>
        </div>

        <Reveal delay={0.05}>
          <div className="divide-y divide-border rounded-2xl border border-border bg-card px-5 shadow-sm sm:px-7">
            {faqs.map(({ q, a }) => (
              <details key={q} name="faq" className="faq-item group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-[17px] font-medium tracking-tight [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-[transform,color,border-color] duration-300 group-open:rotate-45 group-open:border-primary/40 group-open:text-primary">
                    <Plus aria-hidden className="h-4 w-4" />
                  </span>
                </summary>
                <p className="pb-6 pr-12 leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
