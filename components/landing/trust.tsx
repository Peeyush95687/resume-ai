import { ArrowRight, BadgeCheck, FileLock2, Lock } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";

const providers = ["Groq", "Gemini", "OpenRouter"];

/*
 * Privacy facts below describe what the code actually does:
 * - app/api/analyze/route.ts + lib/pdf.ts: the PDF is read in memory and converted to text; the file is not stored.
 * - prisma/schema.prisma: Analysis/CoverLetter rows keep the text, file name, job description and report per user.
 * - lib/ai.ts: the text is sent to the first configured LLM provider that answers.
 * - app/dashboard/actions.ts + app/cover-letter/[id]/actions.ts: users delete their own rows; nothing expires.
 */
const privacy = [
  "Your PDF is read in memory and turned into plain text. The PDF file itself is never stored.",
  "The extracted text, file name, any job description you paste and your report are saved to your account so they show up on your dashboard. Only you can open them.",
  "To analyze it, the text is sent to one AI provider (Groq, Google Gemini or OpenRouter), under that provider's own terms.",
  "Nothing expires automatically. Delete any analysis or cover letter from your dashboard to remove its saved text and report. A cover letter keeps its own copy of the resume text, so delete both to remove everything.",
  "ResumeAI never sells your data and shows no ads.",
];

export function Trust() {
  return (
    <section aria-labelledby="privacy-title" id="privacy" className="mx-auto max-w-6xl px-5 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <div className="grid gap-4 md:grid-cols-2">
        <Reveal className="flex">
          <div className="w-full rounded-2xl border border-border bg-card p-6 shadow-sm">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Under the hood</p>
            <p className="mt-3 font-display text-lg font-semibold tracking-tight">
              Runs on Groq · Gemini · OpenRouter with automatic fallback
            </p>
            <ol aria-label="Fallback order" className="mt-4 flex flex-wrap items-center gap-2">
              {providers.map((p, i) => (
                <li key={p} className="flex items-center gap-2">
                  {i > 0 && <ArrowRight aria-hidden className="h-3.5 w-3.5 text-muted" />}
                  <span className="rounded-lg border border-border bg-background px-2.5 py-1 font-mono text-xs">{p}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              If one provider is busy or rate-limited, the next one answers, so you rarely wait on an outage.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.05} className="flex">
          <div className="w-full rounded-2xl border border-border bg-card p-6 shadow-sm">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Pricing</p>
            <p className="mt-3 flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
              <BadgeCheck aria-hidden className="h-5 w-5 text-primary" /> 100% free
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              No paid plan, no trial, no credit card. It runs on free AI tiers, so each account gets a small daily limit
              of analyses and cover letters to keep it free for everyone.
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.05} className="mt-4">
        <div className="grid gap-8 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <FileLock2 aria-hidden className="h-5 w-5" />
            </span>
            <h2 id="privacy-title" className="mt-4 font-display text-2xl font-semibold tracking-tight">
              What happens to your resume
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Written from how the app actually handles files. The code is open source if you want to check:{" "}
              <a
                href="https://github.com/Peeyush95687/resume-ai"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                view on GitHub
              </a>
              .
            </p>
          </div>
          <ul className="space-y-3.5">
            {privacy.map((p) => (
              <li key={p} className="flex gap-3 text-sm leading-relaxed">
                <Lock aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
