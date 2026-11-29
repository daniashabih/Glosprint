"use client";

import { useEffect, useState } from "react";
import { AlertCircle, ExternalLink, Search } from "lucide-react";
import {
  DEFAULT_PAGE,
  MONITORED_PAGE_GROUPS,
  MONITORED_PAGES,
} from "@/lib/admin/site-pages";
import type {
  SearchConsoleSitemap,
  SearchConsoleUrlInspection,
} from "@/lib/admin/search-console";

type Failure = { code: string; error: string };
type SitemapPayload = {
  siteUrl: string;
  sitemaps: SearchConsoleSitemap[];
  updatedAt: string;
};

const EMPTY_STATE = "not-checked";
type StatusName = "good" | "needs-attention" | "error" | "not-checked";

function StatusBadge({ status, label }: { status: StatusName; label?: string }) {
  const styles: Record<StatusName, string> = {
    good: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    "needs-attention": "border-amber-500/30 bg-amber-500/10 text-amber-300",
    error: "border-red-500/30 bg-red-500/10 text-red-300",
    "not-checked": "border-[#3F3F46] bg-[#141416] text-[#71717A]",
  };
  const labels: Record<StatusName, string> = {
    good: "Good",
    "needs-attention": "Needs Attention",
    error: "Error",
    "not-checked": "Not Checked",
  };
  return (
    <span className={`inline-flex rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${styles[status]}`}>
      {label ?? labels[status]}
    </span>
  );
}

function formatDate(value: string | null): string {
  if (!value) return "Not reported";
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return value;
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function sitemapStatus(sitemap: SearchConsoleSitemap): {
  status: StatusName;
  label: string;
} {
  if (sitemap.isPending) return { status: "needs-attention", label: "Processing" };
  if (sitemap.errors > 0) return { status: "error", label: `${sitemap.errors} errors` };
  if (sitemap.warnings > 0) {
    return { status: "needs-attention", label: `${sitemap.warnings} warnings` };
  }
  if (sitemap.lastDownloaded) return { status: "good", label: "Downloaded" };
  return { status: "not-checked", label: "No processing date" };
}

function inspectionStatus(value: string | null, kind: "verdict" | "robots" | "indexing" | "fetch"): StatusName {
  if (!value) return EMPTY_STATE;
  if (kind === "verdict") {
    if (value === "PASS") return "good";
    if (value === "FAIL") return "error";
    if (value === "NEUTRAL") return "needs-attention";
    return EMPTY_STATE;
  }
  if (kind === "robots") {
    if (value === "ALLOWED") return "good";
    if (value === "DISALLOWED") return "error";
    return EMPTY_STATE;
  }
  if (kind === "indexing") {
    if (value === "INDEXING_ALLOWED") return "good";
    if (value.startsWith("BLOCKED_BY_")) return "needs-attention";
    return EMPTY_STATE;
  }
  if (value === "SUCCESSFUL") return "good";
  if (
    ["NOT_FOUND", "SERVER_ERROR", "REDIRECT_ERROR", "ACCESS_DENIED", "ACCESS_FORBIDDEN", "BLOCKED_4XX", "SOFT_404"].includes(value)
  ) {
    return "error";
  }
  return EMPTY_STATE;
}

function failureTitle(code: string): string {
  if (code === "configuration") return "Search Console setup required";
  if (code === "permission") return "Property permission required";
  if (code === "quota") return "Search Console quota reached";
  if (code === "invalid_request") return "Invalid inspection URL";
  return "Search Console unavailable";
}

export default function IndexingMonitor() {
  const [sitemapState, setSitemapState] = useState<
    | { status: "loading" }
    | { status: "loaded"; data: SitemapPayload }
    | { status: "error"; failure: Failure }
    | null
  >(null);
  const [selectedPath, setSelectedPath] = useState(DEFAULT_PAGE.path);
  const [targetMode, setTargetMode] = useState<"catalog" | "custom">("catalog");
  const [customUrl, setCustomUrl] = useState("");
  const [inspectionState, setInspectionState] = useState<
    | { status: "loading" }
    | { status: "loaded"; inspection: SearchConsoleUrlInspection }
    | { status: "error"; failure: Failure }
    | null
  >(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/admin/indexing", {
      credentials: "same-origin",
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        const body = (await response.json()) as
          | ({ ok: true } & SitemapPayload)
          | { ok: false; code: string; error: string };
        if (!response.ok || !body.ok) {
          throw {
            code: body.ok ? "upstream" : body.code,
            error: body.ok ? "Could not load sitemap information." : body.error,
          } satisfies Failure;
        }
        setSitemapState({ status: "loaded", data: body });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setSitemapState({
          status: "error",
          failure:
            error && typeof error === "object" && "error" in error && typeof error.error === "string"
              ? {
                  code: "code" in error && typeof error.code === "string" ? error.code : "upstream",
                  error: error.error,
                }
              : { code: "upstream", error: "Could not load Search Console sitemap information." },
        });
      });
    return () => controller.abort();
  }, []);

  async function inspectUrl() {
    const value = targetMode === "catalog" ? selectedPath : customUrl.trim();
    if (!value) return;
    setInspectionState({ status: "loading" });
    try {
      const params = new URLSearchParams({ inspect: value });
      const response = await fetch(`/api/admin/indexing?${params}`, {
        credentials: "same-origin",
        cache: "no-store",
      });
      const body = (await response.json()) as
        | { ok: true; inspection: SearchConsoleUrlInspection | null }
        | { ok: false; code: string; error: string };
      if (!response.ok || !body.ok || !body.inspection) {
        throw {
          code: body.ok ? "upstream" : body.code,
          error: body.ok ? "Google returned no URL inspection result." : body.error,
        } satisfies Failure;
      }
      setInspectionState({ status: "loaded", inspection: body.inspection });
    } catch (error) {
      setInspectionState({
        status: "error",
        failure:
          error && typeof error === "object" && "error" in error && typeof error.error === "string"
            ? {
                code: "code" in error && typeof error.code === "string" ? error.code : "upstream",
                error: error.error,
              }
            : { code: "upstream", error: "Could not complete the URL inspection request." },
      });
    }
  }

  const sitemapError = sitemapState?.status === "error" ? sitemapState.failure : null;
  const sitemapData = sitemapState?.status === "loaded" ? sitemapState.data : null;
  const inspectionError = inspectionState?.status === "error" ? inspectionState.failure : null;
  const inspection = inspectionState?.status === "loaded" ? inspectionState.inspection : null;
  const inspectedAt = inspection ? formatDate(inspection.updatedAt) : null;
  const sitemaps = sitemapData?.sitemaps ?? [];
  const submittedCount = sitemaps.reduce((sum, sitemap) => sum + sitemap.submitted, 0);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
          Search Console
        </p>
        <h1 className="text-2xl font-light text-white sm:text-3xl">Indexing & Sitemaps</h1>
        <p className="max-w-3xl text-sm font-light leading-relaxed text-[#A1A1AA]">
          Review sitemap processing information and inspect individual URLs using Google Search
          Console. Sitemap inclusion does not prove that a page is indexed.
        </p>
      </header>

      {sitemapError && (
        <div role="alert" className="flex items-start gap-3 rounded-xs border border-amber-500/30 bg-amber-500/5 p-4">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden />
          <div>
            <p className="text-xs font-medium text-white">{failureTitle(sitemapError.code)}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{sitemapError.error}</p>
          </div>
        </div>
      )}

      {sitemapState?.status === "loading" && (
        <div role="status" className="rounded-xs border border-[#27272A] bg-[#0A0A0C] px-4 py-8 text-center text-xs text-[#A1A1AA]">
          Loading Search Console sitemap information…
        </div>
      )}

      {sitemapData && (
        <section className="space-y-4 rounded-xs border border-[#27272A] bg-[#0A0A0C] p-4 sm:p-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-sm font-medium text-white">Submitted sitemaps</h2>
              <p className="mt-1 break-all text-[10px] text-[#71717A]">
                Search Console property: <span className="text-[#A1A1AA]">{sitemapData.siteUrl}</span>
              </p>
            </div>
            <p className="text-[9px] text-[#52525B]">Last checked {formatDate(sitemapData.updatedAt)}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xs border border-[#1F1F23] bg-[#0F0F12] p-3">
              <p className="text-[9px] uppercase tracking-[0.14em] text-[#71717A]">Submitted URL count</p>
              <p className="mt-1 text-xl font-light tabular-nums text-white">{submittedCount.toLocaleString()}</p>
              <p className="mt-1 text-[9px] leading-relaxed text-[#52525B]">
                Sum reported from sitemap contents. This is not an indexed-page count.
              </p>
            </div>
            <div className="rounded-xs border border-[#1F1F23] bg-[#0F0F12] p-3">
              <p className="text-[9px] uppercase tracking-[0.14em] text-[#71717A]">Sitemaps listed</p>
              <p className="mt-1 text-xl font-light tabular-nums text-white">{sitemaps.length}</p>
              <p className="mt-1 text-[9px] leading-relaxed text-[#52525B]">
                Google does not expose a site-wide indexed/non-indexed URL total through this sitemap endpoint.
              </p>
            </div>
          </div>

          {sitemaps.length > 0 ? (
            <div className="overflow-x-auto rounded-xs border border-[#1F1F23]">
              <table className="w-full min-w-[600px] text-left text-xs">
                <thead className="bg-[#0F0F12] text-[9px] uppercase tracking-[0.14em] text-[#71717A]">
                  <tr>
                    <th className="px-3 py-2.5 font-medium">Sitemap</th>
                    <th className="px-3 py-2.5 font-medium">Status</th>
                    <th className="px-3 py-2.5 text-right font-medium">Submitted URLs</th>
                    <th className="px-3 py-2.5 font-medium">Last downloaded</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1F1F23]">
                  {sitemaps.map((sitemap) => {
                    const state = sitemapStatus(sitemap);
                    return (
                      <tr key={sitemap.path} className="text-[#A1A1AA]">
                        <td className="max-w-[360px] truncate px-3 py-3" title={sitemap.path}>
                          {sitemap.path || "Sitemap URL not returned"}
                        </td>
                        <td className="px-3 py-3">
                          <StatusBadge status={state.status} label={state.label} />
                        </td>
                        <td className="px-3 py-3 text-right tabular-nums">{sitemap.submitted.toLocaleString()}</td>
                        <td className="px-3 py-3">{formatDate(sitemap.lastDownloaded)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="rounded-xs border border-dashed border-[#3F3F46] px-4 py-7 text-center text-xs text-[#71717A]">
              Search Console returned no submitted sitemaps for this property.
            </p>
          )}

          <div className="flex flex-wrap gap-3 text-[10px]">
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#D4AF37] hover:text-[#F3E5AB]">
              View live sitemap <ExternalLink className="h-3 w-3" aria-hidden />
            </a>
            <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#A1A1AA] hover:text-white">
              View robots.txt <ExternalLink className="h-3 w-3" aria-hidden />
            </a>
          </div>
        </section>
      )}

      <section className="space-y-4 rounded-xs border border-[#27272A] bg-[#0A0A0C] p-4 sm:p-5">
        <div>
          <h2 className="text-sm font-medium text-white">Inspect a URL</h2>
          <p className="mt-1 text-[10px] leading-relaxed text-[#71717A]">
            Google reports index status for one URL at a time. Requests are cached for 24 hours to
            limit inspection API usage; this is not a live-page test or a bulk coverage report.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-[#71717A]">
              URL source
              <select
                value={targetMode}
                onChange={(event) => {
                  setTargetMode(event.target.value as "catalog" | "custom");
                  setInspectionState(null);
                }}
                className="mt-1.5 h-10 w-full rounded-xs border border-[#3F3F46] bg-[#141416] px-3 text-xs normal-case tracking-normal text-white outline-none focus:border-[#D4AF37]"
              >
                <option value="catalog">Select a Glosprint page</option>
                <option value="custom">Enter a custom URL</option>
              </select>
            </label>
            {targetMode === "catalog" ? (
              <label className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-[#71717A]">
                Page
                <select
                  value={selectedPath}
                  onChange={(event) => {
                    setSelectedPath(event.target.value);
                    setInspectionState(null);
                  }}
                  className="mt-1.5 h-10 w-full rounded-xs border border-[#3F3F46] bg-[#141416] px-3 text-xs normal-case tracking-normal text-white outline-none focus:border-[#D4AF37]"
                >
                  {MONITORED_PAGE_GROUPS.map((group) => (
                    <optgroup key={group} label={group}>
                      {MONITORED_PAGES.filter((page) => page.group === group).map((page) => (
                        <option key={page.path} value={page.path}>
                          {page.label} ({page.path})
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
            ) : (
              <label className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-[#71717A]">
                Custom URL
                <input
                  type="url"
                  value={customUrl}
                  onChange={(event) => {
                    setCustomUrl(event.target.value);
                    setInspectionState(null);
                  }}
                  placeholder="https://www.glosprint.net/..."
                  autoComplete="url"
                  className="mt-1.5 h-10 w-full rounded-xs border border-[#3F3F46] bg-[#141416] px-3 text-xs normal-case tracking-normal text-white outline-none placeholder:text-[#52525B] focus:border-[#D4AF37]"
                />
              </label>
            )}
          </div>
          <button
            type="button"
            onClick={inspectUrl}
            disabled={inspectionState?.status === "loading" || (targetMode === "custom" && !customUrl.trim())}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xs bg-[#D4AF37] px-4 text-[10px] font-bold uppercase tracking-wider text-black transition-colors hover:bg-[#F3E5AB] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Search className="h-3.5 w-3.5" aria-hidden />
            {inspectionState?.status === "loading" ? "Inspecting…" : "Inspect URL"}
          </button>
        </div>

        {inspectionError && (
          <div role="alert" className="rounded-xs border border-amber-500/30 bg-amber-500/5 p-3">
            <p className="text-xs font-medium text-white">{failureTitle(inspectionError.code)}</p>
            <p className="mt-1 text-xs text-[#A1A1AA]">{inspectionError.error}</p>
          </div>
        )}

        {inspection && (
          <div className="space-y-4 rounded-xs border border-[#1F1F23] bg-[#0F0F12] p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="break-all text-xs text-white">{inspection.inspectedUrl}</p>
                <p className="mt-1 text-[9px] text-[#71717A]">Inspection data updated {inspectedAt}</p>
              </div>
              {inspection.inspectionResultLink && (
                <a href={inspection.inspectionResultLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[9px] uppercase tracking-wider text-[#D4AF37]">
                  Open in Search Console <ExternalLink className="h-3 w-3" aria-hidden />
                </a>
              )}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: "Google verdict", value: inspection.verdict, status: inspectionStatus(inspection.verdict, "verdict") },
                { label: "Robots.txt", value: inspection.robotsTxtState, status: inspectionStatus(inspection.robotsTxtState, "robots") },
                { label: "Indexing", value: inspection.indexingState, status: inspectionStatus(inspection.indexingState, "indexing") },
                { label: "Last crawl fetch", value: inspection.pageFetchState, status: inspectionStatus(inspection.pageFetchState, "fetch") },
              ].map((item) => (
                <div key={item.label} className="rounded-xs border border-[#27272A] bg-[#0A0A0C] p-3">
                  <p className="text-[9px] uppercase tracking-[0.12em] text-[#71717A]">{item.label}</p>
                  <p className="mt-1 break-words text-xs text-white">{item.value ?? "Not returned"}</p>
                  <div className="mt-2"><StatusBadge status={item.status} /></div>
                </div>
              ))}
            </div>
            <dl className="grid gap-3 text-[10px] sm:grid-cols-2">
              <div>
                <dt className="text-[#71717A]">Coverage detail</dt>
                <dd className="mt-1 text-[#A1A1AA]">{inspection.coverageState ?? "Not returned"}</dd>
              </div>
              <div>
                <dt className="text-[#71717A]">Last Google crawl</dt>
                <dd className="mt-1 text-[#A1A1AA]">{formatDate(inspection.lastCrawlTime)}</dd>
              </div>
              <div>
                <dt className="text-[#71717A]">Google-selected canonical</dt>
                <dd className="mt-1 break-all text-[#A1A1AA]">{inspection.googleCanonical ?? "Not returned"}</dd>
              </div>
              <div>
                <dt className="text-[#71717A]">User-declared canonical</dt>
                <dd className="mt-1 break-all text-[#A1A1AA]">{inspection.userCanonical ?? "Not returned"}</dd>
              </div>
              <div>
                <dt className="text-[#71717A]">Known sitemap references</dt>
                <dd className="mt-1 break-all text-[#A1A1AA]">
                  {inspection.sitemaps.length ? inspection.sitemaps.join(", ") : "None returned"}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </section>

      <p className="border-t border-[#1F1F23] pt-4 text-[10px] leading-relaxed text-[#71717A]">
        Search Console does not provide a sitemap-derived count of indexed pages: the API’s
        sitemap <code>indexed</code> field is deprecated. Use URL Inspection for selected URLs;
        no total is inferred from sitemap submissions.
      </p>
    </div>
  );
}
