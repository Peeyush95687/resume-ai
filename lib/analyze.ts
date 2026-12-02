import "server-only";
import { z } from "zod";
import { askAIForJSON } from "@/lib/ai";

const score = z.coerce.number().min(0).max(100).transform(Math.round);
const list = z.array(z.string()).default([]);

/** Shape of the AI report. Lenient so small model mistakes don't break it. */
export const reportSchema = z.object({
  score,
  summary: z.string().default(""),
  strengths: list,
  weaknesses: list,
  missingKeywords: list,
  atsScore: score,
  atsIssues: list,
  sections: z
    .array(z.object({ name: z.string(), score, feedback: z.string() }))
    .default([]),
  rewrites: z
    .array(z.object({ original: z.string(), improved: z.string() }))
    .default([]),
  jobMatch: score.nullable().default(null),
});

export type Report = z.infer<typeof reportSchema>;

const SYSTEM_PROMPT = `You are an expert technical recruiter and ATS (Applicant Tracking System) specialist.
Review the resume honestly and specifically. Reply with ONLY a JSON object, no markdown, in exactly this shape:
{
  "score": number 0-100 (overall resume quality),
  "summary": string (2-3 sentence overview),
  "strengths": string[] (3-6 specific strengths),
  "weaknesses": string[] (3-6 specific problems),
  "missingKeywords": string[] (important skills/keywords missing; based on the job description if given, otherwise on the candidate's target role),
  "atsScore": number 0-100 (how well ATS software can parse it),
  "atsIssues": string[] (formatting or parsing problems),
  "sections": [{ "name": string, "score": number 0-100, "feedback": string }] (for Contact, Summary, Experience, Projects, Skills, Education where present),
  "rewrites": [{ "original": string, "improved": string }] (3-5 weak lines copied from the resume, rewritten with action verbs and measurable impact),
  "jobMatch": number 0-100 if a job description is given, otherwise null
}
Be strict: an average resume scores 55-70. Never invent experience the candidate does not have.
In rewrites, never make up numbers or results. If a metric would help, use a placeholder like [X%] or [N users] for the candidate to fill in.`;

export async function analyzeResume(resumeText: string, jobDescription?: string) {
  const user = [
    "RESUME:",
    resumeText.slice(0, 12_000),
    "",
    jobDescription
      ? `JOB DESCRIPTION:\n${jobDescription.slice(0, 6_000)}`
      : "No job description given. Set jobMatch to null.",
  ].join("\n");

  return askAIForJSON(
    [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: user },
    ],
    (raw) => {
      const report = reportSchema.parse(raw);
      if (!jobDescription) report.jobMatch = null;
      return report;
    },
  );
}
