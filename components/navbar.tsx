import Link from "next/link";
import Image from "next/image";
import { FileSearch } from "lucide-react";
import { auth, signOut } from "@/auth";
import { ThemeToggle } from "@/components/theme-toggle";

export async function Navbar() {
  const session = await auth();
  const user = session?.user;

  return (
    <header className="print:hidden sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <FileSearch className="h-6 w-6 text-primary" />
          Resume<span className="text-primary">AI</span>
        </Link>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4 text-sm">
              <Link href="/analyze" className="hover:text-primary">Analyze</Link>
              <Link href="/cover-letter" className="hover:text-primary">Cover letter</Link>
              <Link href="/dashboard" className="hover:text-primary">Dashboard</Link>
              {user.image && (
                <Image src={user.image} alt="" width={32} height={32} className="rounded-full" />
              )}
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
                <button className="text-muted hover:text-foreground">Log out</button>
              </form>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90"
            >
              Log in
            </Link>
          )}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
