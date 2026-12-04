import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { reportSchema } from "@/lib/analyze";
import { ReportView } from "@/components/report/report-view";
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
          <h1 className="font-display text-3xl font-semibold tracking-tight">Your resume report</h1>
        </div>
        <div className="flex flex-wrap gap-3 print:hidden">
          <DownloadButton fileName={analysis.fileName} />
          <Link
            href={`/cover-letter?analysisId=${analysis.id}`}
            className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium hover:border-primary hover:text-primary"
          >
            Write cover letter
          </Link>
          <Link href="/analyze" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
            Analyze again
          </Link>
        </div>
      </div>

      <ReportView report={report} />

      <p className="text-center text-xs text-muted">Analyzed by {analysis.provider}</p>
    </div>
  );
}
