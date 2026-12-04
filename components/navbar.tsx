import { auth, signOut } from "@/auth";
import { NavShell } from "@/components/landing/nav-shell";

/** Server part of the navbar: reads the session, then hands off to the client shell. */
export async function Navbar() {
  const session = await auth();
  const user = session?.user ? { name: session.user.name, image: session.user.image } : null;

  return (
    <NavShell
      user={user}
      logoutForm={
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <button className="text-muted hover:text-foreground">Log out</button>
        </form>
      }
    />
  );
}
