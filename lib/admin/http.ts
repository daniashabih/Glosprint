/**
 * Shared helpers for admin route handlers.
 */

import { NextResponse } from "next/server";

export const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0, must-revalidate",
  Pragma: "no-cache",
} as const;

export function jsonError(
  message: string,
  status: number,
  extraHeaders?: Record<string, string>
): NextResponse {
  return NextResponse.json(
    { error: message },
    { status, headers: { ...NO_STORE_HEADERS, ...extraHeaders } }
  );
}

/**
 * Rejects cross-site POSTs. Browsers send `Origin` on every POST; if it is
 * absent we fall back to `Sec-Fetch-Site`, which must not be cross-site.
 *
 * The comparison uses the Host/Proto headers rather than the URL origin, so it
 * also holds behind Vercel's proxy and on custom domains.
 */
export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) {
    const site = request.headers.get("sec-fetch-site");
    return site === null || site === "same-origin" || site === "none";
  }

  let originUrl: URL;
  try {
    originUrl = new URL(origin);
  } catch {
    return false;
  }

  const forwardedHost = request.headers.get("x-forwarded-host");
  const host = (forwardedHost ?? request.headers.get("host") ?? "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  if (!host || originUrl.host.toLowerCase() !== host) return false;

  const forwardedProto = request.headers.get("x-forwarded-proto");
  const protocol = (forwardedProto ?? new URL(request.url).protocol.replace(":", ""))
    .split(",")[0]
    .trim()
    .toLowerCase();

  return originUrl.protocol === `${protocol}:`;
}
