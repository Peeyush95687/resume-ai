import "server-only";
import { z } from "zod";
import { askAIForJSON } from "@/lib/ai";
export { letterToText } from "@/lib/letter-text";

export const TONES = {
  professional: "Professional and polished, warm but formal.",
  enthusiastic: "Energetic and genuinely excited about the company, still credible.",
  concise: "Short, direct and no-fluff. Every sentence earns its place.",
  startup: "Casual-confident startup voice: builder mindset, ownership, speed.",
} as const;
export type Tone = keyof typeof TONES;
export const isTone = (t: string): t is Tone => t in TONES;

export const LENGTHS = {
  short: "3 body paragraphs, about 180-220 words in total",
  medium: "4 body paragraphs, about 280-350 words in total",
} as const;
export type Length = keyof typeof LENGTHS;
export const isLength = (l: string): l is Length => l in LENGTHS;

const score = z.coerce.number().min(0).max(100).transform(Math.round);
const list = z.array(z.string()).default([]);

/** Shape of the AI answer. Lenient so small model mistakes don't break it. */
export const letterSchema = z.object({
  companyName: z.string().default(""),
  roleTitle: z.string().default(""),
  matchScore: score,
  matchedSkills: list,
  missingSkills: list,
  highlights: z
    .array(z.object({ requirement: z.string(), evidence: z.string() }))
    .default([]),
  greeting: z.string().default("Dear Hiring Manager,"),
  paragraphs: z.array(z.string().min(1)).min(2),
  closing: z.string().default("Sincerely,"),
  signature: z.string().default("[Your Name]"),
});

export type CoverLetterResult = z.infer<typeof letterSchema>;

const RULES = `Hard rules:
- Never invent experience, employers, degrees, numbers or results that are not in the resume.
- If a number would help but the resume has none, use a placeholder like [X%] or [N users] for the candidate to fill in.
- Do not repeat the resume line by line; tell a short story that connects the candidate's real work to this job's needs.
- No clichés like "I am writing to express my interest" or "I believe I would be a great fit".
- Plain text only inside strings: no markdown, no bullet points.`;

const SYSTEM_PROMPT = `You are an expert career coach and technical recruiter who writes cover letters that get interviews.
Read the resume and the job description, find the strongest honest matches, then write a tailored cover letter.
Reply with ONLY a JSON object, no markdown, in exactly this shape:
{
  "companyName": string (from the job description; "" if not stated),
  "roleTitle": string (from the job description; "" if not stated),
  "matchScore": number 0-100 (how well the resume fits this job; be strict, an average fit is 50-65),
  "matchedSkills": string[] (5-10 required skills/keywords the resume clearly shows),
  "missingSkills": string[] (required skills/keywords the resume does not show),
  "highlights": [{ "requirement": string, "evidence": string }] (the 3 strongest matches: a requirement quoted or paraphrased from the job, and the concrete proof from the resume that the letter uses),
  "greeting": string (e.g. "Dear Hiring Manager," or "Dear <Company> team,"),
  "paragraphs": string[] (the body of the letter),
  "closing": string (e.g. "Sincerely,"),
  "signature": string (the candidate's name from the resume, or "[Your Name]")
}
Letter structure: a specific hook about this role/company, 1-2 paragraphs proving fit with the highlights, a short paragraph on why this company, a confident call to action.
${RULES}`;

export async function generateCoverLetter(input: {
  resumeText: string;
  jobDescription: string;
  tone: Tone;
  length: Length;
  extraNotes?: string;
}) {
  const user = [
    `TONE: ${TONES[input.tone]}`,
    `LENGTH: ${LENGTHS[input.length]}`,
    input.extraNotes ? `EXTRA NOTES FROM THE CANDIDATE (follow them): ${input.extraNotes.slice(0, 1_000)}` : "",
    "",
    "RESUME:",
    input.resumeText.slice(0, 12_000),
    "",
    "JOB DESCRIPTION:",
    input.jobDescription.slice(0, 8_000),
  ].join("\n");

  return askAIForJSON(
    [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: user },
    ],
    (raw) => letterSchema.parse(raw),
  );
}

const REWRITE_PROMPT = `You edit one paragraph of a cover letter. Apply the user's instruction to the paragraph and keep it consistent with the rest of the letter.
Reply with ONLY a JSON object, no markdown: { "paragraph": string }
${RULES}`;

const rewriteSchema = z.object({ paragraph: z.string().min(1) });

export async function rewriteParagraph(input: {
  paragraph: string;
  instruction: string;
  tone: Tone;
  fullLetter: string;
  resumeText: string;
  jobDescription: string;
}) {
  const user = [
    `INSTRUCTION: ${input.instruction.slice(0, 500)}`,
    `TONE: ${TONES[input.tone]}`,
    "",
    "PARAGRAPH TO REWRITE:",
    input.paragraph,
    "",
    "FULL LETTER (for context only):",
    input.fullLetter.slice(0, 4_000),
    "",
    "RESUME (the only source of facts):",
    input.resumeText.slice(0, 8_000),
    "",
    "JOB DESCRIPTION:",
    input.jobDescription.slice(0, 4_000),
  ].join("\n");

  const { data, provider } = await askAIForJSON(
    [
      { role: "system", content: REWRITE_PROMPT },
      { role: "user", content: user },
    ],
    (raw) => rewriteSchema.parse(raw),
  );
  return { paragraph: data.paragraph.trim(), provider };
}
