/**
 * Admin route gate (Next.js 16 Proxy).
 *
 * - `/admin/login` and `POST /api/admin/logout` stay public so the
 *   administrator can sign in and always be able to sign out.
 * - Every other `/admin/*` page needs a valid Auth.js session whose email is in
 *   `ADMIN_ALLOWED_EMAILS`, else it redirects to the login page with a safe
 *   `next` target.
 * - Every other `/api/admin/*` endpoint needs the same, else 401 JSON.
 *
 * The allowlist is checked here as well as at sign-in time, so removing an
 * address from the environment revokes access on the next request instead of
 * waiting for the JWT to expire.
 */

import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/auth.config";
import { LOGIN_PATH, isAllowedEmail, isSafeNextPath } from "@/lib/admin/config";

const { auth } = NextAuth(authConfig);

const PUBLIC_ADMIN_PATHS = new Set<string>([LOGIN_PATH, "/api/admin/logout"]);

export const proxy = auth((request) => {
  const { pathname, search } = request.nextUrl;

  if (PUBLIC_ADMIN_PATHS.has(pathname)) {
    const response = NextResponse.next();
    // The login screen is public, but it must never be indexed or cached.
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    response.headers.set("Cache-Control", "no-store, max-age=0");
    return response;
  }

  const email = request.auth?.user?.email ?? null;
  const authorized = Boolean(email && isAllowedEmail(email));

  if (authorized) {
    const response = NextResponse.next();
    // Belt-and-braces for crawlers and shared caches.
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    response.headers.set("Cache-Control", "no-store, max-age=0");
    return response;
  }

  if (pathname.startsWith("/api/admin")) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }

  const loginUrl = new URL(LOGIN_PATH, request.url);
  const nextPath = `${pathname}${search}`;
  if (isSafeNextPath(nextPath)) loginUrl.searchParams.set("next", nextPath);

  return NextResponse.redirect(loginUrl);
});

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin", "/api/admin/:path*"],
};
