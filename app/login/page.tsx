import { redirect } from "next/navigation";
import { auth, signIn, enabledProviders } from "@/auth";

const labels: Record<string, string> = {
  github: "Continue with GitHub",
  google: "Continue with Google",
};

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) redirect("/analyze");

  return (
    <div className="mx-auto flex max-w-sm flex-col px-4 py-24">
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <h1 className="text-2xl font-bold">Welcome</h1>
        <p className="mt-2 text-sm text-muted">Log in to analyze your resume and save your results.</p>

        <div className="mt-8 flex flex-col gap-3">
          {enabledProviders.map((id) => (
            <form
              key={id}
              action={async () => {
                "use server";
                await signIn(id, { redirectTo: "/analyze" });
              }}
            >
              <button className="w-full rounded-lg border border-border px-4 py-3 font-medium hover:border-primary hover:text-primary">
                {labels[id] ?? `Continue with ${id}`}
              </button>
            </form>
          ))}
          {enabledProviders.length === 0 && (
            <p className="text-sm text-bad">
              No login provider configured. Add AUTH_GITHUB_ID / AUTH_GITHUB_SECRET to your .env file.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
