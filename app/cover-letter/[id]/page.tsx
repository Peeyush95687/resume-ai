import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { letterSchema } from "@/lib/cover-letter";
import { ScoreRing } from "@/components/score-ring";
import { CoverLetterEditor } from "@/components/cover-letter-editor";

const MAX_REWRITES = Number(process.env.MAX_REWRITES_PER_LETTER ?? 15);

export default async function CoverLetterResultPage({ params }: PageProps<"/cover-letter/[id]">) {
  const { id } = await params;
  const user = await requireUser();

  // Only the owner can see their letter
  const letter = await db.coverLetter.findFirst({ where: { id, userId: user.id } });
  if (!letter) notFound();

  const result = letterSchema.parse(letter.result);
  const heading = [letter.roleTitle, letter.companyName].filter(Boolean).join(" at ") || "Your cover letter";

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-12 print:p-0">
      <div className="flex flex-wrap items-end justify-between gap-4 print:hidden">
        <div>
          <p className="text-sm text-muted">
            {letter.fileName} · {letter.tone} tone ·{" "}
            {letter.createdAt.toLocaleDateString("en-IN", { dateStyle: "medium" })}
          </p>
          <h1 className="text-3xl font-bold">{heading}</h1>
        </div>
        <Link href="/cover-letter" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          New cover letter
        </Link>
      </div>

      {/* Why this letter: match score + requirement → proof mapping */}
      <div className="grid gap-6 md:grid-cols-[auto_1fr] print:hidden">
        <section className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-6">
          <ScoreRing score={result.matchScore} label="Job match" />
        </section>
        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">What the letter leads with</h2>
          <div className="space-y-3">
            {result.highlights.map((h, i) => (
              <div key={i} className="grid items-center gap-3 rounded-lg border border-border p-3 md:grid-cols-[1fr_auto_1fr]">
                <p className="text-sm text-muted">{h.requirement}</p>
                <ArrowRight className="hidden h-4 w-4 text-primary md:block" />
                <p className="text-sm font-medium">{h.evidence}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-6 md:grid-cols-2 print:hidden">
        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Skills you match</h2>
          <Chips items={result.matchedSkills} icon={<CheckCircle2 className="h-4 w-4 text-good" />} />
        </section>
        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Gaps to prepare for</h2>
          {result.missingSkills.length ? (
            <Chips items={result.missingSkills} icon={<XCircle className="h-4 w-4 text-bad" />} />
          ) : (
            <p className="text-sm text-muted">No major gaps found. 🎉</p>
          )}
        </section>
      </div>

      <CoverLetterEditor
        id={letter.id}
        initial={{
          greeting: result.greeting,
          paragraphs: result.paragraphs,
          closing: result.closing,
          signature: result.signature,
        }}
        fileName={`Cover-Letter-${(letter.companyName || "draft").replace(/[^\w-]+/g, "-")}`}
        rewritesLeft={Math.max(0, MAX_REWRITES - letter.rewrites)}
      />

      <p className="text-center text-xs text-muted print:hidden">Written by {letter.provider}</p>
    </div>
  );
}

function Chips({ items, icon }: { items: string[]; icon: React.ReactNode }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((k) => (
        <span key={k} className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-sm">
          {icon}
          {k}
        </span>
      ))}
    </div>
  );
}
