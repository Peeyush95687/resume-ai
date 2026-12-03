"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { letterSchema } from "@/lib/cover-letter";

const editSchema = z.object({
  greeting: z.string().max(300),
  paragraphs: z.array(z.string().max(3_000)).min(1).max(10),
  closing: z.string().max(100),
  signature: z.string().max(200),
});

/** Save manual edits made in the editor. */
export async function saveCoverLetter(id: string, edits: z.input<typeof editSchema>) {
  const user = await requireUser();
  const data = editSchema.parse(edits);
  const letter = await db.coverLetter.findFirst({ where: { id, userId: user.id }, select: { result: true } });
  if (!letter) throw new Error("Cover letter not found.");

  const result = letterSchema.parse(letter.result);
  await db.coverLetter.update({ where: { id }, data: { result: { ...result, ...data } } });
  revalidatePath(`/cover-letter/${id}`);
}

export async function deleteCoverLetter(id: string) {
  const user = await requireUser();
  await db.coverLetter.deleteMany({ where: { id, userId: user.id } });
  revalidatePath("/dashboard");
}
