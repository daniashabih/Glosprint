import "server-only";

import { SITE_URL } from "@/config/seo";

/**
 * Google PageSpeed Insights through the official v5 API.
 *
 * Two kinds of measurement are kept strictly apart:
 *
 * - **Lab** — the Lighthouse run PageSpeed performs right now, for the selected
 *   strategy. Its numbers change every time the page is audited.
 * - **Field** — the Chrome UX Report (CrUX) aggregates Google collected from
 *   real visitors. It is only present when the URL (or its origin) has enough
 *   traffic, and it is not affected by the strategy being requested.
 *
 * A value Google does not return stays `null`; nothing is estimated. Requests
 * run on the server only — the API key is read from the environment and never
 * reaches the browser.
 */

const PSI_ENDPOINT = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";
const CACHE_TTL_MS = 10 * 60 * 1000;
/** Lighthouse audits are slow; this is the whole request budget. */
const REQUEST_TIMEOUT_MS = 55_000;
const CATEGORIES = ["performance", "accessibility", "best-practices", "seo"] as const;

export type PageSpeedStrategy = "mobile" | "desktop";
export type PageSpeedRating = "good" | "needs-improvement" | "poor";
export type PageSpeedMetricId = "lcp" | "inp" | "cls" | "fcp" | "tbt" | "ttfb";

export type PageSpeedMetric = {
  id: PageSpeedMetricId;
  label: string;
  /** Milliseconds, seconds or a unitless CLS score. */
  value: number | null;
  /** Formatted for display, or an em dash when Google returned nothing. */
  display: string;
  rating: PageSpeedRating | null;
};

export type PageSpeedField = {
  /** False when CrUX has no field data for this URL and origin. */
  available: boolean;
  urlScope: "url" | "origin" | null;
  overallCategory: string | null;
  metrics: PageSpeedMetric[];
  collectionNote: string;
};

export type PageSpeedReport = {
  strategy: PageSpeedStrategy;
  requestedUrl: string;
  finalUrl: string;
  fetchTime: string | null;
  lighthouseVersion: string | null;
  scores: {
    performance: number | null;
    accessibility: number | null;
    bestPractices: number | null;
    seo: number | null;
  };
  lab: PageSpeedMetric[];
  field: PageSpeedField;
  updatedAt: string;
};

export type PageSpeedErrorCode =
  | "configuration"
  | "invalid_request"
  | "permission"
  | "quota"
  | "upstream";

export class PageSpeedError extends Error {
  constructor(
    message: string,
    readonly code: PageSpeedErrorCode
  ) {
    super(message);
    this.name = "PageSpeedError";
  }
}

/* -------------------------------------------------------------------------- */
/* Google response types                                                      */
/* -------------------------------------------------------------------------- */

type PsiAudit = { numericValue?: number; score?: number | null };
type PsiCategory = { score?: number | null };

type PsiLighthouseResult = {
  requestedUrl?: string;
  finalUrl?: string;
  fetchTime?: string;
  lighthouseVersion?: string;
  categories?: Record<string, PsiCategory>;
  audits?: Record<string, PsiAudit>;
  runtimeError?: { code?: string; message?: string };
};

type PsiMetricEntry = { percentile?: number; category?: string };
type PsiExperience = {
  id?: string;
  overall_category?: string;
  metrics?: Record<string, PsiMetricEntry>;
};

type PsiResponse = {
  lighthouseResult?: PsiLighthouseResult;
  loadingExperience?: PsiExperience;
  originLoadingExperience?: PsiExperience;
  error?: { code?: number; message?: string };
};

/* -------------------------------------------------------------------------- */
/* Configuration                                                              */
/* -------------------------------------------------------------------------- */

export function getPageSpeedStatus(): { configured: boolean; siteUrl: string } {
  return {
    configured: Boolean(process.env.PAGESPEED_API_KEY?.trim()),
    siteUrl: SITE_URL,
  };
}

function getApiKey(): string {
  const key = process.env.PAGESPEED_API_KEY?.trim();
  if (!key) {
    throw new PageSpeedError(
      "PageSpeed Insights is not configured. Set PAGESPEED_API_KEY on the server to run audits.",
      "configuration"
    );
  }
  return key;
}

function normalizeHost(host: string): string {
  return host.toLowerCase().replace(/^www\./, "");
}

export function normalizePageSpeedStrategy(
  value: string | null | undefined
): PageSpeedStrategy {
  return value === "desktop" ? "desktop" : "mobile";
}

/**
 * Only the production site may be audited. A custom path or absolute URL is
 * accepted, but its host must match `SITE_URL`, so the dashboard cannot be
 * used as a general-purpose fetch proxy.
 */
export function resolvePageSpeedTarget(value: string | null | undefined): string {
  const input = value?.trim() || "/";
  const siteHost = normalizeHost(new URL(SITE_URL).host);

  let url: URL;
  try {
    url = new URL(input.startsWith("/") ? input : input, SITE_URL);
  } catch {
    throw new PageSpeedError(
      "Enter a full URL or a path that starts with a slash.",
      "invalid_request"
    );
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new PageSpeedError("Only http and https URLs can be audited.", "invalid_request");
  }
  if (normalizeHost(url.host) !== siteHost) {
    throw new PageSpeedError(
      `Only pages on the production host (${new URL(SITE_URL).host}) can be audited.`,
      "invalid_request"
    );
  }

  url.hash = "";
  return url.toString();
}

/* -------------------------------------------------------------------------- */
/* Metric parsing                                                             */
/* -------------------------------------------------------------------------- */

const LAB_METRICS: readonly {
  id: PageSpeedMetricId;
  label: string;
  audit: string;
  unit: "time" | "unitless";
}[] = [
  { id: "lcp", label: "Largest Contentful Paint", audit: "largest-contentful-paint", unit: "time" },
  { id: "inp", label: "Interaction to Next Paint", audit: "interaction-to-next-paint", unit: "time" },
  { id: "cls", label: "Cumulative Layout Shift", audit: "cumulative-layout-shift", unit: "unitless" },
  { id: "fcp", label: "First Contentful Paint", audit: "first-contentful-paint", unit: "time" },
  { id: "tbt", label: "Total Blocking Time", audit: "total-blocking-time", unit: "time" },
];

const FIELD_METRICS: readonly {
  id: PageSpeedMetricId;
  label: string;
  key: string;
  unit: "time" | "cls";
}[] = [
  { id: "lcp", label: "Largest Contentful Paint", key: "LARGEST_CONTENTFUL_PAINT_MS", unit: "time" },
  { id: "inp", label: "Interaction to Next Paint", key: "INTERACTION_TO_NEXT_PAINT", unit: "time" },
  { id: "cls", label: "Cumulative Layout Shift", key: "CUMULATIVE_LAYOUT_SHIFT_SCORE", unit: "cls" },
  { id: "fcp", label: "First Contentful Paint", key: "FIRST_CONTENTFUL_PAINT_MS", unit: "time" },
  { id: "ttfb", label: "Time to First Byte", key: "EXPERIMENTAL_TIME_TO_FIRST_BYTE", unit: "time" },
];

function formatLabValue(value: number, unit: "time" | "unitless"): string {
  if (unit === "unitless") return value.toFixed(3);
  if (value >= 1000) return `${(value / 1000).toFixed(2)} s`;
  return `${Math.round(value)} ms`;
}

function toRating(category: string | undefined): PageSpeedRating | null {
  if (category === "FAST") return "good";
  if (category === "AVERAGE") return "needs-improvement";
  if (category === "SLOW") return "poor";
  return null;
}

function toAuditRating(score: number | null | undefined): PageSpeedRating | null {
  if (score === null || score === undefined || !Number.isFinite(score)) return null;
  if (score >= 0.9) return "good";
  if (score >= 0.5) return "needs-improvement";
  return "poor";
}

function readLab(audits: Record<string, PsiAudit> | undefined): PageSpeedMetric[] {
  return LAB_METRICS.map((definition) => {
    const audit = audits?.[definition.audit];
    const value =
      typeof audit?.numericValue === "number" && Number.isFinite(audit.numericValue)
        ? audit.numericValue
        : null;

    return {
      id: definition.id,
      label: definition.label,
      value,
      display: value === null ? "—" : formatLabValue(value, definition.unit),
      rating: toAuditRating(audit?.score),
    };
  });
}

function readFieldExperience(
  experience: PsiExperience | undefined,
  scope: "url" | "origin"
): PageSpeedField | null {
  const metrics = experience?.metrics;
  if (!metrics) return null;

  const read: PageSpeedMetric[] = FIELD_METRICS.map((definition) => {
    const entry = metrics[definition.key];
    let value: number | null = null;
    if (typeof entry?.percentile === "number" && Number.isFinite(entry.percentile)) {
      value = definition.unit === "cls" ? entry.percentile / 100 : entry.percentile;
    }

    return {
      id: definition.id,
      label: definition.label,
      value,
      display: value === null ? "—" : formatLabValue(value, definition.unit === "cls" ? "unitless" : "time"),
      rating: toRating(entry?.category),
    };
  });

  const hasValue = read.some((metric) => metric.value !== null);
  if (!hasValue) return null;

  return {
    available: true,
    urlScope: scope,
    overallCategory: experience?.overall_category ?? null,
    metrics: read,
    collectionNote:
      scope === "url"
        ? "Chrome UX Report field data for this exact URL, collected from real visitors."
        : "Chrome UX Report field data for the whole origin, because this URL alone did not have enough traffic.",
  };
}

function mapPsiFailure(status: number, body: PsiResponse | null): PageSpeedError {
  const message = body?.error?.message?.toLowerCase() ?? "";

  if (status === 429 || message.includes("quota") || message.includes("rate limit")) {
    return new PageSpeedError(
      "The PageSpeed Insights API quota was reached. Wait a few minutes before running another audit.",
      "quota"
    );
  }
  if (status === 403) {
    if (message.includes("has not been used") || message.includes("disabled")) {
      return new PageSpeedError(
        "Enable the PageSpeed Insights API in the Google Cloud project that owns PAGESPEED_API_KEY.",
        "configuration"
      );
    }
    return new PageSpeedError(
      "Google rejected PAGESPEED_API_KEY. Check that the key is valid and allowed to call the PageSpeed Insights API.",
      "permission"
    );
  }
  if (status === 400) {
    return new PageSpeedError(
      "PageSpeed Insights rejected the request. Check the URL and try again.",
      "invalid_request"
    );
  }
  return new PageSpeedError(
    "The PageSpeed Insights API could not complete the audit.",
    "upstream"
  );
}

/* -------------------------------------------------------------------------- */
/* Report                                                                     */
/* -------------------------------------------------------------------------- */

const reportCache = new Map<string, { expiresAt: number; report: PageSpeedReport }>();
const inFlightReports = new Map<string, Promise<PageSpeedReport>>();

async function fetchReport(
  targetUrl: string,
  strategy: PageSpeedStrategy
): Promise<PageSpeedReport> {
  const key = getApiKey();
  const params = new URLSearchParams({ url: targetUrl, strategy });
  for (const category of CATEGORIES) params.append("category", category);
  params.set("key", key);

  let response: Response;
  try {
    response = await fetch(`${PSI_ENDPOINT}?${params.toString()}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    throw new PageSpeedError(
      "PageSpeed Insights did not respond in time. Lighthouse audits can take up to a minute; try again.",
      "upstream"
    );
  }

  let body: PsiResponse | null = null;
  try {
    body = (await response.json()) as PsiResponse;
  } catch {
    body = null;
  }

  if (!response.ok) throw mapPsiFailure(response.status, body);

  const lighthouse = body?.lighthouseResult;
  if (!lighthouse) {
    throw new PageSpeedError(
      body?.error?.message ??
        "PageSpeed Insights returned no Lighthouse result for this URL. The page may be unreachable.",
      "upstream"
    );
  }
  if (lighthouse.runtimeError?.code) {
    throw new PageSpeedError(
      `Lighthouse could not analyse the page: ${lighthouse.runtimeError.message ?? lighthouse.runtimeError.code}`,
      "upstream"
    );
  }

  const categories = lighthouse.categories;

  return {
    strategy,
    requestedUrl: targetUrl,
    finalUrl: lighthouse.finalUrl ?? targetUrl,
    fetchTime: lighthouse.fetchTime ?? null,
    lighthouseVersion: lighthouse.lighthouseVersion ?? null,
    scores: {
      performance: categories?.performance?.score ?? null,
      accessibility: categories?.accessibility?.score ?? null,
      bestPractices: categories?.["best-practices"]?.score ?? null,
      seo: categories?.seo?.score ?? null,
    },
    lab: readLab(lighthouse.audits),
    field: readFieldExperience(body?.loadingExperience, "url") ??
      readFieldExperience(body?.originLoadingExperience, "origin") ?? {
        available: false,
        urlScope: null,
        overallCategory: null,
        metrics: FIELD_METRICS.map((definition) => ({
          id: definition.id,
          label: definition.label,
          value: null,
          display: "—",
          rating: null,
        })),
        collectionNote:
          "Google has not published Chrome UX Report field data for this URL or its origin yet. Only lab results are available.",
      },
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Runs (or reads from the ten-minute cache) one Lighthouse audit. Cached per
 * URL and strategy so re-opening the page does not spend API quota.
 */
export async function getPageSpeedReport(params: {
  url: string | null | undefined;
  strategy: PageSpeedStrategy;
}): Promise<PageSpeedReport> {
  const targetUrl = resolvePageSpeedTarget(params.url);
  const cacheKey = `${params.strategy}:${targetUrl}`;

  const cached = reportCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.report;

  let pending = inFlightReports.get(cacheKey);
  if (!pending) {
    pending = fetchReport(targetUrl, params.strategy);
    inFlightReports.set(cacheKey, pending);
    try {
      const report = await pending;
      const now = Date.now();
      for (const [cachedKey, value] of reportCache) {
        if (value.expiresAt <= now) reportCache.delete(cachedKey);
      }
      while (reportCache.size >= 30 && !reportCache.has(cacheKey)) {
        const oldestKey = reportCache.keys().next().value;
        if (oldestKey === undefined) break;
        reportCache.delete(oldestKey);
      }
      reportCache.set(cacheKey, { report, expiresAt: now + CACHE_TTL_MS });
      return report;
    } finally {
      inFlightReports.delete(cacheKey);
    }
  }
  return pending;
}

/** Clears the in-process audit cache (used by the verification harness). */
export function clearPageSpeedCache(): void {
  reportCache.clear();
  inFlightReports.clear();
}
