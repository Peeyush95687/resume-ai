import { CheckCircle2, XCircle, AlertTriangle, ArrowRight } from "lucide-react";
import type { Report } from "@/lib/analyze";
import { ScoreRing, scoreColor } from "@/components/score-ring";

/**
 * The body of a resume report: scores, strengths/weaknesses, section breakdown,
 * keywords, ATS issues and rewrites. Used by /result/[id] (real data) and
 * /sample-report (demo data), so both always look the same.
 */
export function ReportView({ report }: { report: Report }) {
  return (
    <div className="space-y-6">
      {/* Scores */}
      <Card>
        <div className="flex flex-wrap justify-around gap-8">
          <ScoreRing score={report.score} label="Overall score" />
          <ScoreRing score={report.atsScore} label="ATS score" />
          {report.jobMatch !== null && <ScoreRing score={report.jobMatch} label="Job match" />}
        </div>
        {report.summary && <p className="mx-auto mt-6 max-w-2xl text-center text-muted">{report.summary}</p>}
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
              <div key={i} className="grid items-center gap-3 rounded-xl border border-border p-4 md:grid-cols-[1fr_auto_1fr]">
                <p className="text-sm text-muted line-through decoration-bad/50">{r.original}</p>
                <ArrowRight aria-hidden className="hidden h-4 w-4 text-primary md:block" />
                <p className="text-sm font-medium">{r.improved}</p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function Card({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="break-inside-avoid rounded-2xl border border-border bg-card p-6 shadow-sm">
      {title && <h2 className="mb-4 font-display text-lg font-semibold tracking-tight">{title}</h2>}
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
