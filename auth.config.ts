import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import {
  LOGIN_PATH,
  getSessionTtlSeconds,
  isAllowedEmail,
  isSecureCookieContext,
} from "@/lib/admin/config";

const sessionMaxAge = getSessionTtlSeconds();

/**
 * Shared Auth.js configuration.
 *
 * Kept free of the NextAuth() instance so Proxy and the route handlers can use
 * the exact same provider, cookie and session settings.
 *
 * Security model:
 * - JWT (JWE) session strategy: no database, no user records.
 * - Only the Google account(s) in ADMIN_ALLOWED_EMAILS may sign in; the
 *   allowlist is enforced again on every request in Proxy and in the admin
 *   layout, so removing an address revokes existing sessions.
 * - No signup surface: the Google provider is the only way in.
 */
export const authConfig = {
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
      // Always show the account chooser so a shared browser cannot silently
      // reuse whoever signed in last.
      authorization: { params: { prompt: "select_account" } },
      // PKCE protects the code exchange; `state` binds the callback to the
      // browser that started the flow. Both are required explicitly so a
      // future library default cannot silently drop either.
      checks: ["pkce", "state"],
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: sessionMaxAge,
    updateAge: 60 * 60,
  },
  jwt: {
    maxAge: sessionMaxAge,
  },
  useSecureCookies: isSecureCookieContext(),
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  pages: {
    signIn: LOGIN_PATH,
    error: LOGIN_PATH,
  },
  callbacks: {
    signIn({ user, account, profile }) {
      if (account?.provider !== "google") return false;

      const email = user.email ?? (profile?.email as string | undefined);
      if (!isAllowedEmail(email)) return false;

      // Google verifies addresses; only refuse an explicitly unverified one.
      const verified = (profile as { email_verified?: boolean } | undefined)?.email_verified;
      return verified !== false;
    },
    jwt({ token, user }) {
      if (user?.email) token.email = user.email;
      return token;
    },
    session({ session, token }) {
      if (session.user && typeof token.email === "string") {
        session.user.email = token.email;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
