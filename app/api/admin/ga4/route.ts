import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin/auth";
import { NO_STORE_HEADERS } from "@/lib/admin/http";
import { Ga4Error, getGa4Report } from "@/lib/admin/ga4";

export const dynamic = "force-dynamic";

const ERROR_STATUS = {
  configuration: 503,
  invalid_request: 400,
  permission: 403,
  quota: 429,
  upstream: 502,
} as const;

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, code: "unauthorized", error: "Unauthorized" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const report = await getGa4Report(new URL(request.url).searchParams);
    return NextResponse.json({ ok: true, report }, { headers: NO_STORE_HEADERS });
  } catch (error) {
    if (error instanceof Ga4Error) {
      return NextResponse.json(
        { ok: false, code: error.code, error: error.message },
        { status: ERROR_STATUS[error.code], headers: NO_STORE_HEADERS }
      );
    }

    console.error("Google Analytics report failed unexpectedly.", error);
    return NextResponse.json(
      {
        ok: false,
        code: "upstream",
        error: "The Google Analytics report failed unexpectedly. Please try again later.",
      },
      { status: 502, headers: NO_STORE_HEADERS }
    );
  }
}
