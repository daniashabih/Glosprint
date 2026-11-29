import { NextResponse } from "next/server";
import { signOut } from "@/auth";
import { isSameOriginRequest, jsonError, NO_STORE_HEADERS } from "@/lib/admin/http";

export const dynamic = "force-dynamic";

/**
 * POST /api/admin/logout
 *
 * Clears the encrypted Auth.js session cookie. Idempotent, and same-origin
 * only, so it also works when the session has already expired.
 */
export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return jsonError("Forbidden", 403);
  }

  await signOut({ redirect: false });

  return NextResponse.json({ ok: true }, { headers: NO_STORE_HEADERS });
}
