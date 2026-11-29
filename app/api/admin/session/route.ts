import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin/auth";
import { NO_STORE_HEADERS } from "@/lib/admin/http";

export const dynamic = "force-dynamic";

/**
 * GET /api/admin/session
 *
 * Returns the signed-in administrator. Proxy already rejects unauthenticated
 * calls; this route repeats the check so a mis-scoped matcher can never expose
 * it.
 */
export async function GET() {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      user: { email: session.email, name: session.name },
      expiresAt: session.expiresAt,
    },
    { headers: NO_STORE_HEADERS }
  );
}
