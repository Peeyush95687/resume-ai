import "server-only";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

/** Returns the logged-in user, or sends them to /login. */
export async function requireUser() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  return session.user as { id: string; name?: string | null; image?: string | null };
}
