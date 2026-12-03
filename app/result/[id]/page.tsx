import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, XCircle, AlertTriangle, ArrowRight } from "lucide-react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { reportSchema } from "@/lib/analyze";
import { ScoreRing, scoreColor } from "@/components/score-ring";
import { DownloadButton } from "@/components/download-button";

export default async function ResultPage({ params }: PageProps<"/result/[id]">) {
  const { id } = await params;
  const user = await requireUser();

  // Only the owner can see their analysis
  const analysis = await db.analysis.findFirst({ where: { id, userId: user.id } });
  if (!analysis) notFound();

  const report = reportSchema.parse(analysis.result);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">
            {analysis.fileName} · {analysis.createdAt.toLocaleDateString("en-IN", { dateStyle: "medium" })}
          </p>
          <h1 className="text-3xl font-bold">Your resume report</h1>
        </div>
        <div className="flex gap-3 print:hidden">
          <DownloadButton fileName={analysis.fileName} />
          <Link
            href={`/cover-letter?analysisId=${analysis.id}`}
            className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium hover:border-primary hover:text-primary"
          >
            Write cover letter
          </Link>
          <Link href="/analyze" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white">
            Analyze again
          </Link>
        </div>
      </div>

      {/* Scores */}
      <Card>
        <div className="flex flex-wrap justify-around gap-8">
          <ScoreRing score={report.score} label="Overall score" />
          <ScoreRing score={report.atsScore} label="ATS score" />
          {report.jobMatch !== null && <ScoreRing score={report.jobMatch} label="Job match" />}
        </div>
        {report.summary && <p className="mt-6 text-center text-muted">{report.summary}</p>}
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Strengths">
          <List items={report.strengths} icon={<CheckCircle2 className="h-5 w-5 shrink-0 text-good" />} />
        </Card>
        <Card title="Needs improvement">
          <List items={report.weaknesses} icon={<XCircle className="h-5 w-5 shrink-0 text-bad" />} />
        </Card>
      </div>

      {report.sections.length > 0 && (
        <Card title="Section breakdown">
          <div className="space-y-5">
            {report.sections.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between text-sm font-medium">
                  <span>{s.name}</span>
                  <span className={scoreColor(s.score)}>{s.score}/100</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-border">
                  <div
                    className={`h-2 rounded-full bg-current ${scoreColor(s.score)}`}
                    style={{ width: `${s.score}%` }}
                  />
                </div>
                <p className="mt-2 text-sm text-muted">{s.feedback}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Missing keywords">
          {report.missingKeywords.length ? (
            <div className="flex flex-wrap gap-2">
              {report.missingKeywords.map((k) => (
                <span key={k} className="rounded-full bg-primary-soft px-3 py-1 text-sm text-primary">
                  {k}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted">No important keywords missing. 🎉</p>
          )}
        </Card>
        <Card title="ATS issues">
          {report.atsIssues.length ? (
            <List items={report.atsIssues} icon={<AlertTriangle className="h-5 w-5 shrink-0 text-warn" />} />
          ) : (
            <p className="text-sm text-muted">No ATS problems found.</p>
          )}
        </Card>
      </div>

      {report.rewrites.length > 0 && (
        <Card title="AI rewrite suggestions">
          <div className="space-y-4">
            {report.rewrites.map((r, i) => (
              <div key={i} className="grid items-center gap-3 rounded-lg border border-border p-4 md:grid-cols-[1fr_auto_1fr]">
                <p className="text-sm text-muted line-through decoration-bad/50">{r.original}</p>
                <ArrowRight className="hidden h-4 w-4 text-primary md:block" />
                <p className="text-sm font-medium">{r.improved}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      <p className="text-center text-xs text-muted">Analyzed by {analysis.provider}</p>
    </div>
  );
}

function Card({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="break-inside-avoid rounded-xl border border-border bg-card p-6">
      {title && <h2 className="mb-4 text-lg font-semibold">{title}</h2>}
      {children}
    </section>
  );
}

function List({ items, icon }: { items: string[]; icon: React.ReactNode }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-sm">
          {icon}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
