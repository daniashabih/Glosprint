/**
 * Server-side session access for pages, layouts and route handlers.
 *
 * Every call re-checks the allowlist, so the dashboard trusts the environment
 * rather than the contents of a cookie issued earlier.
 */

import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LOGIN_PATH, isAdminConfigured, isAllowedEmail } from "./config";

export { isAdminConfigured };

export interface AdminSession {
  email: string;
  name: string | null;
  image: string | null;
  expiresAt: number;
}

function toTimestamp(expires: unknown): number {
  if (typeof expires === "string") {
    const parsed = Date.parse(expires);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (expires instanceof Date) return expires.getTime();
  if (typeof expires === "number") return expires;
  return 0;
}

export async function getAdminSession(): Promise<AdminSession | null> {
  // Without a signing secret Auth.js cannot verify anything; fail closed rather
  // than throwing a 500 on the login screen.
  if (!process.env.AUTH_SECRET?.trim()) return null;

  const session = await auth();
  const email = session?.user?.email ?? null;
  if (!email || !isAllowedEmail(email)) return null;

  return {
    email: email.trim().toLowerCase(),
    name: session?.user?.name ?? null,
    image: session?.user?.image ?? null,
    expiresAt: toTimestamp(session?.expires),
  };
}

/**
 * Defence in depth: even if the proxy matcher were ever mis-scoped, admin pages
 * refuse to render without an allowlisted session.
 */
export async function requireAdminSession(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) redirect(LOGIN_PATH);

  return session;
}
