import { requireUser } from "@/lib/session";
import { UploadForm } from "@/components/upload-form";

export default async function AnalyzePage() {
  await requireUser();

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold">Analyze your resume</h1>
      <p className="mt-2 text-muted">
        Upload a PDF. Add a job description too if you want a match score for a specific role.
      </p>
      <UploadForm />
    </div>
  );
}
