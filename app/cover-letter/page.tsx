import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { CoverLetterForm } from "@/components/cover-letter-form";

export default async function CoverLetterPage({ searchParams }: PageProps<"/cover-letter">) {
  const user = await requireUser();
  const { analysisId } = await searchParams;

  // Resumes the user already uploaded for analysis can be reused here
  const analyses = await db.analysis.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 20,
    select: { id: true, fileName: true, createdAt: true, jobDescription: true },
  });

  // Coming from a resume report: preselect that resume and its job description
  const from = analyses.find((a) => a.id === analysisId);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold">Write a cover letter</h1>
      <p className="mt-2 text-muted">
        Paste a job description and pick your resume. AI writes a letter tailored to that role, using
        only what&apos;s really on your resume.
      </p>
      <CoverLetterForm
        savedResumes={analyses.map((a) => ({
          id: a.id,
          label: `${a.fileName} · ${a.createdAt.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`,
        }))}
        defaultAnalysisId={from?.id}
        defaultJobDescription={from?.jobDescription ?? ""}
      />
    </div>
  );
}
