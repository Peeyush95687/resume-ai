"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";

export async function deleteAnalysis(id: string) {
  const user = await requireUser();
  // deleteMany + userId so users can only delete their own analyses
  await db.analysis.deleteMany({ where: { id, userId: user.id } });
  revalidatePath("/dashboard");
}
