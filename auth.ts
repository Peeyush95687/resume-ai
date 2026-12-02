import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import type { Provider } from "next-auth/providers";
import { db } from "@/lib/db";

// Only enable the login providers you have keys for.
const providers: Provider[] = [];
if (process.env.AUTH_GITHUB_ID) providers.push(GitHub);
if (process.env.AUTH_GOOGLE_ID) providers.push(Google);

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers,
  trustHost: true, // needed for `next start` locally; Vercel sets this automatically
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  callbacks: {
    // Runs on login: save the user in our database and remember their id.
    async jwt({ token, user }) {
      if (user?.email) {
        const dbUser = await db.user.upsert({
          where: { email: user.email },
          update: { name: user.name, image: user.image },
          create: { email: user.email, name: user.name, image: user.image },
        });
        token.uid = dbUser.id;
      }
      return token;
    },
    session({ session, token }) {
      if (token.uid) session.user.id = token.uid as string;
      return session;
    },
  },
});

export const enabledProviders = providers.map((p) =>
  typeof p === "function" ? p().id : p.id,
);
