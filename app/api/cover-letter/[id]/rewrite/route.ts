import { z } from "zod";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { isTone, letterSchema, letterToText, rewriteParagraph } from "@/lib/cover-letter";

export const maxDuration = 60;

const MAX_REWRITES = Number(process.env.MAX_REWRITES_PER_LETTER ?? 15);

const bodySchema = z.object({
  /** Current paragraphs as shown in the editor (may include unsaved edits). */
  paragraphs: z.array(z.string().max(3_000)).min(1).max(10),
  index: z.number().int().min(0),
  instruction: z.string().trim().min(2).max(500),
});

function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

/** Rewrite one paragraph with AI and save the result. */
export async function POST(request: Request, ctx: RouteContext<"/api/cover-letter/[id]/rewrite">) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return error("Please log in first.", 401);

  const { id } = await ctx.params;
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return error("Invalid request.", 400);
  const { paragraphs, index, instruction } = parsed.data;
  if (index >= paragraphs.length) return error("Invalid paragraph.", 400);

  const letter = await db.coverLetter.findFirst({ where: { id, userId } });
  if (!letter) return error("Cover letter not found.", 404);
  if (letter.rewrites >= MAX_REWRITES) {
    return error(`You've used all ${MAX_REWRITES} AI rewrites for this letter. You can still edit by hand.`, 429);
  }

  const result = letterSchema.parse(letter.result);
  const tone = isTone(letter.tone) ? letter.tone : "professional";

  let rewritten;
  try {
    rewritten = await rewriteParagraph({
      paragraph: paragraphs[index],
      instruction,
      tone,
      fullLetter: letterToText({ ...result, paragraphs }),
      resumeText: letter.resumeText,
      jobDescription: letter.jobDescription,
    });
  } catch (err) {
    console.error(err);
    return error("All AI providers are busy right now. Please try again in a minute.", 503);
  }

  const next = [...paragraphs];
  next[index] = rewritten.paragraph;
  await db.coverLetter.update({
    where: { id },
    data: { result: { ...result, paragraphs: next }, rewrites: { increment: 1 } },
  });

  return Response.json({ paragraph: rewritten.paragraph, rewritesLeft: MAX_REWRITES - letter.rewrites - 1 });
}
