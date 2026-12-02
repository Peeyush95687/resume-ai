import { auth } from "@/auth";
import { db } from "@/lib/db";
import { pdfToText } from "@/lib/pdf";
import { analyzeResume } from "@/lib/analyze";

export const maxDuration = 60; // seconds (Vercel free plan allows up to 60)

const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4 MB (Vercel request limit is 4.5 MB)
const DAILY_LIMIT = Number(process.env.DAILY_LIMIT ?? 5);

function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  // 1. Must be logged in
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return error("Please log in first.", 401);

  // 2. Rate limit: N analyses per user per 24 hours (protects free AI quota)
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const usedToday = await db.analysis.count({
    where: { userId, createdAt: { gte: since } },
  });
  if (usedToday >= DAILY_LIMIT) {
    return error(`Daily limit reached (${DAILY_LIMIT} per day). Try again tomorrow.`, 429);
  }

  // 3. Validate the upload
  const form = await request.formData();
  const file = form.get("resume");
  const jobDescription = String(form.get("jobDescription") ?? "").trim() || undefined;

  if (!(file instanceof File)) return error("Please upload a PDF resume.", 400);
  if (file.type !== "application/pdf") return error("Only PDF files are supported.", 400);
  if (file.size > MAX_FILE_SIZE) return error("File is too large (max 4 MB).", 400);

  // 4. PDF -> text
  let resumeText: string;
  try {
    resumeText = await pdfToText(file);
  } catch {
    return error("Could not read this PDF. Is it password-protected or corrupted?", 400);
  }
  if (resumeText.length < 200) {
    return error(
      "Very little text found. Scanned/image PDFs are not supported; export your resume as a text PDF.",
      400,
    );
  }

  // 5. Ask the AI (with automatic provider fallback)
  let analysis;
  try {
    analysis = await analyzeResume(resumeText, jobDescription);
  } catch (err) {
    console.error(err);
    return error("All AI providers are busy right now. Please try again in a minute.", 503);
  }

  // 6. Save and return the id for the result page
  const { data: report, provider } = analysis;
  const saved = await db.analysis.create({
    data: {
      userId,
      fileName: file.name.slice(0, 200),
      resumeText,
      jobDescription,
      score: report.score,
      atsScore: report.atsScore,
      jobMatch: report.jobMatch,
      result: report,
      provider,
    },
    select: { id: true },
  });

  return Response.json({ id: saved.id });
}
