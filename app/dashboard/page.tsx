import Link from "next/link";
import { FileText, Mail, Trash2 } from "lucide-react";
import { deleteCoverLetter } from "@/app/cover-letter/[id]/actions";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { ScoreChart } from "@/components/score-chart";
import { scoreColor } from "@/components/score-ring";
import { deleteAnalysis } from "./actions";

export default async function DashboardPage() {
  const user = await requireUser();

  const analyses = await db.analysis.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    select: { id: true, fileName: true, score: true, atsScore: true, jobMatch: true, createdAt: true },
  });

  const coverLetters = await db.coverLetter.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    select: { id: true, companyName: true, roleTitle: true, matchScore: true, tone: true, createdAt: true },
  });

  const fmt = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  const latest = analyses[0];
  const first = analyses.at(-1);
  const best = analyses.reduce((max, a) => Math.max(max, a.score), 0);
  const chartData = [...analyses].reverse().map((a) => ({ date: fmt(a.createdAt), score: a.score, ats: a.atsScore }));

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">Welcome back{user.name ? `, ${user.name.split(" ")[0]}` : ""} 👋</p>
          <h1 className="text-3xl font-bold">Dashboard</h1>
        </div>
        <Link href="/analyze" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          New analysis
        </Link>
      </div>

      {analyses.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-12 text-center">
          <FileText className="mx-auto h-10 w-10 text-muted" />
          <p className="mt-4 font-medium">No analyses yet</p>
          <p className="text-sm text-muted">Upload your resume to get your first score.</p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-4">
            <Stat label="Analyses" value={analyses.length} />
            <Stat label="Latest score" value={latest.score} />
            <Stat label="Best score" value={best} />
            <Stat
              label="Improvement"
              value={`${latest.score - first!.score >= 0 ? "+" : ""}${latest.score - first!.score}`}
            />
          </div>

          {analyses.length > 1 && (
            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="mb-4 text-lg font-semibold">Score history</h2>
              <ScoreChart data={chartData} />
            </section>
          )}

          <section className="rounded-xl border border-border bg-card">
            <h2 className="border-b border-border p-6 text-lg font-semibold">All analyses</h2>
            <ul className="divide-y divide-border">
              {analyses.map((a) => (
                <li key={a.id} className="flex items-center gap-4 px-6 py-4">
                  <Link href={`/result/${a.id}`} className="flex flex-1 items-center gap-4 hover:text-primary">
                    <span className={`w-10 text-xl font-bold ${scoreColor(a.score)}`}>{a.score}</span>
                    <span className="flex-1">
                      <span className="block font-medium">{a.fileName}</span>
                      <span className="text-xs text-muted">
                        {fmt(a.createdAt)} · ATS {a.atsScore}
                        {a.jobMatch !== null && ` · Job match ${a.jobMatch}%`}
                      </span>
                    </span>
                  </Link>
                  <form action={deleteAnalysis.bind(null, a.id)}>
                    <button aria-label="Delete analysis" className="text-muted hover:text-bad">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      <section className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-6">
          <h2 className="text-lg font-semibold">Cover letters</h2>
          <Link href="/cover-letter" className="text-sm font-medium text-primary hover:underline">
            Write new
          </Link>
        </div>
        {coverLetters.length === 0 ? (
          <div className="p-10 text-center">
            <Mail className="mx-auto h-8 w-8 text-muted" />
            <p className="mt-3 text-sm text-muted">No cover letters yet. Paste a job description to write your first.</p>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {coverLetters.map((c) => (
              <li key={c.id} className="flex items-center gap-4 px-6 py-4">
                <Link href={`/cover-letter/${c.id}`} className="flex flex-1 items-center gap-4 hover:text-primary">
                  <span className={`w-10 text-xl font-bold ${scoreColor(c.matchScore)}`}>{c.matchScore}</span>
                  <span className="flex-1">
                    <span className="block font-medium">
                      {[c.roleTitle, c.companyName].filter(Boolean).join(" at ") || "Cover letter"}
                    </span>
                    <span className="text-xs text-muted">
                      {fmt(c.createdAt)} · {c.tone} · Job match {c.matchScore}%
                    </span>
                  </span>
                </Link>
                <form action={deleteCoverLetter.bind(null, c.id)}>
                  <button aria-label="Delete cover letter" className="text-muted hover:text-bad">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}
