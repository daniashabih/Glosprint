import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin/auth";
import { NO_STORE_HEADERS } from "@/lib/admin/http";
import {
  getPageSpeedReport,
  PageSpeedError,
  type PageSpeedStrategy,
} from "@/lib/admin/pagespeed";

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

  const params = new URL(request.url).searchParams;
  const strategy = params.get("strategy") ?? "mobile";
  if (strategy !== "mobile" && strategy !== "desktop") {
    return NextResponse.json(
      { ok: false, code: "invalid_request", error: "Choose mobile or desktop testing." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const report = await getPageSpeedReport({
      url: params.get("url"),
      strategy: strategy as PageSpeedStrategy,
    });
    return NextResponse.json({ ok: true, report }, { headers: NO_STORE_HEADERS });
  } catch (error) {
    if (error instanceof PageSpeedError) {
      return NextResponse.json(
        { ok: false, code: error.code, error: error.message },
        { status: ERROR_STATUS[error.code], headers: NO_STORE_HEADERS }
      );
    }

    console.error("PageSpeed Insights report failed unexpectedly.", error);
    return NextResponse.json(
      {
        ok: false,
        code: "upstream",
        error: "PageSpeed Insights failed unexpectedly. Please try again later.",
      },
      { status: 502, headers: NO_STORE_HEADERS }
    );
  }
}
