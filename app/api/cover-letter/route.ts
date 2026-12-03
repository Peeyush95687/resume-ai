import { auth } from "@/auth";
import { db } from "@/lib/db";
import { pdfToText } from "@/lib/pdf";
import { generateCoverLetter, isLength, isTone } from "@/lib/cover-letter";

export const maxDuration = 60; // seconds (Vercel free plan allows up to 60)

const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4 MB (Vercel request limit is 4.5 MB)
const DAILY_LIMIT = Number(process.env.DAILY_LIMIT ?? 5);

function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

/**
 * Create a cover letter.
 * Form fields: jobDescription (required), tone, length, notes, and the resume as
 * EITHER `resume` (a PDF upload) OR `analysisId` (reuse a resume already analyzed).
 */
export async function POST(request: Request) {
  // 1. Must be logged in
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return error("Please log in first.", 401);

  // 2. Rate limit: N letters per user per 24 hours (protects free AI quota)
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const usedToday = await db.coverLetter.count({ where: { userId, createdAt: { gte: since } } });
  if (usedToday >= DAILY_LIMIT) {
    return error(`Daily limit reached (${DAILY_LIMIT} cover letters per day). Try again tomorrow.`, 429);
  }

  // 3. Validate inputs
  const form = await request.formData();
  const jobDescription = String(form.get("jobDescription") ?? "").trim();
  const tone = String(form.get("tone") ?? "professional");
  const length = String(form.get("length") ?? "short");
  const notes = String(form.get("notes") ?? "").trim() || undefined;

  if (jobDescription.length < 100) {
    return error("Please paste the full job description (at least a few sentences).", 400);
  }
  if (!isTone(tone)) return error("Unknown tone.", 400);
  if (!isLength(length)) return error("Unknown length.", 400);

  // 4. Get the resume text: from an earlier analysis, or from a new PDF
  let resumeText: string;
  let fileName: string;
  const analysisId = String(form.get("analysisId") ?? "");
  const file = form.get("resume");

  if (analysisId) {
    const analysis = await db.analysis.findFirst({
      where: { id: analysisId, userId },
      select: { resumeText: true, fileName: true },
    });
    if (!analysis) return error("That saved resume was not found.", 404);
    ({ resumeText, fileName } = analysis);
  } else {
    if (!(file instanceof File)) return error("Please upload a PDF resume or pick a saved one.", 400);
    if (file.type !== "application/pdf") return error("Only PDF files are supported.", 400);
    if (file.size > MAX_FILE_SIZE) return error("File is too large (max 4 MB).", 400);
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
    fileName = file.name.slice(0, 200);
  }

  // 5. Ask the AI (with automatic provider fallback)
  let generated;
  try {
    generated = await generateCoverLetter({ resumeText, jobDescription, tone, length, extraNotes: notes });
  } catch (err) {
    console.error(err);
    return error("All AI providers are busy right now. Please try again in a minute.", 503);
  }

  // 6. Save and return the id for the editor page
  const { data: letter, provider } = generated;
  const saved = await db.coverLetter.create({
    data: {
      userId,
      fileName,
      resumeText,
      jobDescription,
      companyName: letter.companyName.slice(0, 120),
      roleTitle: letter.roleTitle.slice(0, 120),
      tone,
      matchScore: letter.matchScore,
      result: letter,
      provider,
    },
    select: { id: true },
  });

  return Response.json({ id: saved.id });
}
