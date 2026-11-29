import "server-only";

import { createSign } from "node:crypto";
import { SITE_URL } from "@/config/seo";

const SEARCH_CONSOLE_SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const API_BASE =
  "https://searchconsole.googleapis.com/webmasters/v3/sites";
const CACHE_TTL_MS = 10 * 60 * 1000;
const ROW_LIMIT = 100;
const DAILY_ROW_LIMIT = 500;
const REPORTING_DELAY_DAYS = 3;
const SITEMAP_CACHE_TTL_MS = 15 * 60 * 1000;
const URL_INSPECTION_CACHE_TTL_MS = 24 * 60 * 60 * 1000;

export type GscMetricSet = {
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
};

export type GscRow = GscMetricSet & { keys: string[] };

export type SearchConsoleReport = {
  siteUrl: string;
  updatedAt: string;
  dateRange: {
    startDate: string;
    endDate: string;
    previousStartDate: string;
    previousEndDate: string;
    latestAvailableDate: string;
  };
  current: {
    totals: GscMetricSet | null;
    daily: GscRow[];
    queries: GscRow[];
    pages: GscRow[];
    countries: GscRow[];
    devices: GscRow[];
  };
  previous: {
    totals: GscMetricSet | null;
  };
};

export type GscErrorCode =
  | "configuration"
  | "invalid_request"
  | "permission"
  | "quota"
  | "upstream";

export class SearchConsoleError extends Error {
  constructor(
    message: string,
    readonly code: GscErrorCode
  ) {
    super(message);
    this.name = "SearchConsoleError";
  }
}

type GoogleRow = {
  keys?: string[];
  clicks?: number;
  impressions?: number;
  ctr?: number;
  position?: number;
};

type GoogleQueryResponse = { rows?: GoogleRow[] };
type ServiceAccount = { client_email?: string; private_key?: string };
type SitemapApiResponse = { sitemap?: GoogleSitemap[] };
type GoogleSitemap = {
  path?: string;
  lastSubmitted?: string;
  lastDownloaded?: string;
  isPending?: boolean;
  isSitemapsIndex?: boolean;
  type?: string;
  warnings?: number;
  errors?: number;
  contents?: Array<{ type?: string; submitted?: number }>;
};
type InspectionApiResponse = {
  inspectionResult?: {
    inspectionResultLink?: string;
    indexStatusResult?: {
      verdict?: string;
      coverageState?: string;
      robotsTxtState?: string;
      indexingState?: string;
      pageFetchState?: string;
      lastCrawlTime?: string;
      googleCanonical?: string;
      userCanonical?: string;
      sitemap?: string[];
      referringUrls?: string[];
      crawledAs?: string;
    };
  };
};

const reportCache = new Map<string, { expiresAt: number; report: SearchConsoleReport }>();
const inFlightReports = new Map<string, Promise<SearchConsoleReport>>();
const sitemapsCache = new Map<
  string,
  { expiresAt: number; sitemaps: GoogleSitemap[]; updatedAt: string }
>();
const inFlightSitemaps = new Map<
  string,
  Promise<{ sitemaps: GoogleSitemap[]; updatedAt: string }>
>();
const inspectionCache = new Map<
  string,
  { expiresAt: number; result: NonNullable<InspectionApiResponse["inspectionResult"]>; updatedAt: string }
>();
const inFlightInspections = new Map<
  string,
  Promise<{
    result: NonNullable<InspectionApiResponse["inspectionResult"]>;
    updatedAt: string;
  }>
>();
let accessToken: { value: string; expiresAt: number } | undefined;

function parseDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
    ? date
    : null;
}

function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function addDays(date: Date, amount: number): Date {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + amount);
  return result;
}

function addMonthsClamped(date: Date, amount: number): Date {
  const result = new Date(date);
  const day = result.getUTCDate();
  result.setUTCDate(1);
  result.setUTCMonth(result.getUTCMonth() + amount);
  const lastDay = new Date(
    Date.UTC(result.getUTCFullYear(), result.getUTCMonth() + 1, 0)
  ).getUTCDate();
  result.setUTCDate(Math.min(day, lastDay));
  return result;
}

function getDateRange(params: URLSearchParams) {
  const range = params.get("range") ?? "28d";
  const latestAvailable = addDays(new Date(`${formatDate(new Date())}T00:00:00.000Z`), -REPORTING_DELAY_DAYS);
  let start: Date;
  let end = latestAvailable;

  if (range === "custom") {
    const startValue = params.get("startDate") ?? "";
    const endValue = params.get("endDate") ?? "";
    const customStart = parseDate(startValue);
    const customEnd = parseDate(endValue);
    if (!customStart || !customEnd) {
      throw new SearchConsoleError(
        "Choose a valid start and end date for the custom range.",
        "invalid_request"
      );
    }
    if (customStart > customEnd) {
      throw new SearchConsoleError("The start date must be on or before the end date.", "invalid_request");
    }
    if (customEnd > latestAvailable) {
      throw new SearchConsoleError(
        `Search Console data is delayed. Choose an end date on or before ${formatDate(latestAvailable)}.`,
        "invalid_request"
      );
    }
    if (customStart < addMonthsClamped(customEnd, -16)) {
      throw new SearchConsoleError(
        "Search Console keeps up to 16 months of data. Choose a more recent start date.",
        "invalid_request"
      );
    }
    start = customStart;
    end = customEnd;
  } else if (range === "7d" || range === "28d") {
    const days = range === "7d" ? 7 : 28;
    start = addDays(end, 1 - days);
  } else if (range === "3m" || range === "6m") {
    start = addMonthsClamped(end, range === "3m" ? -3 : -6);
  } else {
    throw new SearchConsoleError("Choose a supported date range.", "invalid_request");
  }

  const inclusiveDays =
    Math.floor((end.getTime() - start.getTime()) / 86_400_000) + 1;
  return {
    startDate: formatDate(start),
    endDate: formatDate(end),
    previousStartDate: formatDate(addDays(start, -inclusiveDays)),
    previousEndDate: formatDate(addDays(start, -1)),
    latestAvailableDate: formatDate(latestAvailable),
  };
}

function base64Url(value: string | Buffer): string {
  return Buffer.from(value).toString("base64url");
}

function getServiceAccountSignature(unsignedToken: string, privateKey: string): string {
  try {
    const signer = createSign("RSA-SHA256");
    signer.update(unsignedToken);
    signer.end();
    return signer.sign(privateKey).toString("base64url");
  } catch {
    throw new SearchConsoleError(
      "The configured service-account private key is invalid.",
      "configuration"
    );
  }
}

function getServiceAccount(): { email: string; privateKey: string } {
  const encoded = process.env.GOOGLE_SERVICE_ACCOUNT_JSON_BASE64?.trim();
  if (!encoded) {
    throw new SearchConsoleError(
      "Search Console is not configured. Add the service-account JSON and verified property URL to the server environment.",
      "configuration"
    );
  }

  let credentials: ServiceAccount;
  try {
    credentials = JSON.parse(Buffer.from(encoded, "base64").toString("utf8")) as ServiceAccount;
  } catch {
    throw new SearchConsoleError(
      "The Search Console service-account configuration is not valid base64-encoded JSON.",
      "configuration"
    );
  }

  if (!credentials.client_email || !credentials.private_key) {
    throw new SearchConsoleError(
      "The Search Console service-account JSON must contain client_email and private_key.",
      "configuration"
    );
  }
  return { email: credentials.client_email, privateKey: credentials.private_key };
}

async function getAccessToken(): Promise<string> {
  if (accessToken && accessToken.expiresAt > Date.now() + 60_000) {
    return accessToken.value;
  }

  const { email, privateKey } = getServiceAccount();
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64Url(
    JSON.stringify({
      iss: email,
      scope: SEARCH_CONSOLE_SCOPE,
      aud: TOKEN_URL,
      iat: now,
      exp: now + 3600,
    })
  );
  const unsignedToken = `${header}.${claims}`;
  const assertion = `${unsignedToken}.${getServiceAccountSignature(unsignedToken, privateKey)}`;

  let response: Response;
  try {
    response = await fetch(TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    throw new SearchConsoleError("Could not reach Google's authentication service.", "upstream");
  }

  if (!response.ok) {
    throw new SearchConsoleError(
      "Google could not authenticate the configured service account. Check the key and Search Console API setup.",
      "configuration"
    );
  }

  const tokenResult = (await response.json()) as { access_token?: string; expires_in?: number };
  if (!tokenResult.access_token) {
    throw new SearchConsoleError("Google did not return an access token.", "upstream");
  }
  accessToken = {
    value: tokenResult.access_token,
    expiresAt: Date.now() + (tokenResult.expires_in ?? 3600) * 1000,
  };
  return accessToken.value;
}

function isQuotaFailure(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const error = (value as { error?: { errors?: Array<{ reason?: string }> } }).error;
  return Boolean(
    error?.errors?.some((item) =>
      ["rateLimitExceeded", "userRateLimitExceeded", "quotaExceeded"].includes(item.reason ?? "")
    )
  );
}

function isApiDisabledFailure(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const error = (value as { error?: { errors?: Array<{ reason?: string }> } }).error;
  return Boolean(
    error?.errors?.some((item) =>
      ["accessNotConfigured", "serviceDisabled"].includes(item.reason ?? "")
    )
  );
}

async function queryReport(
  token: string,
  siteUrl: string,
  startDate: string,
  endDate: string,
  dimensions: string[] = [],
  rowLimit = ROW_LIMIT
): Promise<GscRow[]> {
  let response: Response;
  try {
    response = await fetch(
      `${API_BASE}/${encodeURIComponent(siteUrl)}/searchAnalytics/query`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          startDate,
          endDate,
          dimensions,
          rowLimit,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(15_000),
      }
    );
  } catch {
    throw new SearchConsoleError("Could not reach the Google Search Console API.", "upstream");
  }

  if (!response.ok) {
    let errorBody: unknown;
    try {
      errorBody = await response.json();
    } catch {
      errorBody = null;
    }
    if (response.status === 403 && isQuotaFailure(errorBody)) {
      throw new SearchConsoleError(
        "Google Search Console API quota was reached. Please wait before refreshing.",
        "quota"
      );
    }
    if (response.status === 403 && isApiDisabledFailure(errorBody)) {
      throw new SearchConsoleError(
        "Enable the Google Search Console API in the Google Cloud project used by this service account.",
        "configuration"
      );
    }
    if (response.status === 403) {
      throw new SearchConsoleError(
        "The service account does not have permission to read this Search Console property.",
        "permission"
      );
    }
    if (response.status === 429) {
      throw new SearchConsoleError(
        "Google Search Console API quota was reached. Please wait before refreshing.",
        "quota"
      );
    }
    throw new SearchConsoleError(
      "Google Search Console could not complete the report request.",
      "upstream"
    );
  }

  const result = (await response.json()) as GoogleQueryResponse;
  return (result.rows ?? []).map((row) => ({
    keys: row.keys ?? [],
    clicks: row.clicks ?? 0,
    impressions: row.impressions ?? 0,
    ctr: row.ctr ?? 0,
    position: row.position ?? 0,
  }));
}

function getTotals(rows: GscRow[]): GscMetricSet | null {
  const row = rows[0];
  if (!row) return null;
  return {
    clicks: row.clicks,
    impressions: row.impressions,
    ctr: row.ctr,
    position: row.position,
  };
}

async function fetchReport(
  siteUrl: string,
  dateRange: SearchConsoleReport["dateRange"]
): Promise<SearchConsoleReport> {
  const token = await getAccessToken();
  const [totalsRows, daily, queries, pages, countries, devices, previousRows] =
    await Promise.all([
      queryReport(token, siteUrl, dateRange.startDate, dateRange.endDate),
      queryReport(token, siteUrl, dateRange.startDate, dateRange.endDate, ["date"], DAILY_ROW_LIMIT),
      queryReport(token, siteUrl, dateRange.startDate, dateRange.endDate, ["query"]),
      queryReport(token, siteUrl, dateRange.startDate, dateRange.endDate, ["page"]),
      queryReport(token, siteUrl, dateRange.startDate, dateRange.endDate, ["country"]),
      queryReport(token, siteUrl, dateRange.startDate, dateRange.endDate, ["device"]),
      queryReport(
        token,
        siteUrl,
        dateRange.previousStartDate,
        dateRange.previousEndDate
      ),
    ]);

  return {
    siteUrl,
    updatedAt: new Date().toISOString(),
    dateRange,
    current: {
      totals: getTotals(totalsRows),
      daily,
      queries,
      pages,
      countries,
      devices,
    },
    previous: { totals: getTotals(previousRows) },
  };
}

function cacheReport(key: string, report: SearchConsoleReport): void {
  const now = Date.now();
  for (const [cachedKey, value] of reportCache) {
    if (value.expiresAt <= now) reportCache.delete(cachedKey);
  }
  while (reportCache.size >= 100 && !reportCache.has(key)) {
    const oldestKey = reportCache.keys().next().value;
    if (oldestKey === undefined) break;
    reportCache.delete(oldestKey);
  }
  reportCache.set(key, { report, expiresAt: now + CACHE_TTL_MS });
}

export async function getSearchConsoleReport(
  params: URLSearchParams
): Promise<SearchConsoleReport> {
  const siteUrl = process.env.GSC_SITE_URL?.trim();
  if (!siteUrl) {
    throw new SearchConsoleError(
      "Search Console is not configured. Set GSC_SITE_URL to the verified property URL.",
      "configuration"
    );
  }

  const dateRange = getDateRange(params);
  const cacheKey = JSON.stringify([siteUrl, dateRange]);
  const cached = reportCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.report;

  let pending = inFlightReports.get(cacheKey);
  if (!pending) {
    pending = fetchReport(siteUrl, dateRange);
    inFlightReports.set(cacheKey, pending);
    try {
      const report = await pending;
      cacheReport(cacheKey, report);
      return report;
    } finally {
      inFlightReports.delete(cacheKey);
    }
  }
  return pending;
}

export type SearchConsoleSitemap = {
  path: string;
  lastSubmitted: string | null;
  lastDownloaded: string | null;
  isPending: boolean;
  isSitemapsIndex: boolean;
  type: string | null;
  warnings: number;
  errors: number;
  submitted: number;
};

export type SearchConsoleUrlInspection = {
  inspectedUrl: string;
  verdict: string | null;
  coverageState: string | null;
  robotsTxtState: string | null;
  indexingState: string | null;
  pageFetchState: string | null;
  lastCrawlTime: string | null;
  googleCanonical: string | null;
  userCanonical: string | null;
  sitemaps: string[];
  referringUrls: string[];
  crawledAs: string | null;
  inspectionResultLink: string | null;
  updatedAt: string;
};

function getConfiguredSearchConsoleSite(): string {
  const siteUrl = process.env.GSC_SITE_URL?.trim();
  if (!siteUrl) {
    throw new SearchConsoleError(
      "Search Console is not configured. Set GSC_SITE_URL to the verified property URL.",
      "configuration"
    );
  }
  return siteUrl;
}

function mapSearchConsoleApiError(status: number, body: unknown): SearchConsoleError {
  const error =
    body && typeof body === "object"
      ? (body as { error?: { message?: string; status?: string; errors?: Array<{ reason?: string }> } })
          .error
      : undefined;
  const reasons = error?.errors?.map((item) => item.reason ?? "") ?? [];
  if (
    status === 429 ||
    error?.status === "RESOURCE_EXHAUSTED" ||
    reasons.some((reason) =>
      ["rateLimitExceeded", "userRateLimitExceeded", "quotaExceeded"].includes(reason)
    )
  ) {
    return new SearchConsoleError(
      "The Search Console API quota was reached. Wait before requesting another sitemap or URL inspection.",
      "quota"
    );
  }
  if (
    status === 403 &&
    reasons.some((reason) => ["accessNotConfigured", "serviceDisabled"].includes(reason))
  ) {
    return new SearchConsoleError(
      "Enable the Google Search Console API in the Google Cloud project used by this service account.",
      "configuration"
    );
  }
  if (status === 403) {
    return new SearchConsoleError(
      "The service account does not have permission to read this Search Console property.",
      "permission"
    );
  }
  if (status === 400) {
    return new SearchConsoleError(
      "Search Console rejected the sitemap or URL inspection request.",
      "invalid_request"
    );
  }
  return new SearchConsoleError(
    "Search Console could not complete the indexing request.",
    "upstream"
  );
}

async function requestSearchConsoleApi<T>(
  url: string,
  token: string,
  body?: Record<string, string>
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      method: body ? "POST" : "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    throw new SearchConsoleError("Could not reach the Search Console API.", "upstream");
  }

  if (!response.ok) {
    let responseBody: unknown;
    try {
      responseBody = await response.json();
    } catch {
      responseBody = null;
    }
    throw mapSearchConsoleApiError(response.status, responseBody);
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new SearchConsoleError(
      "Search Console returned an unreadable indexing response.",
      "upstream"
    );
  }
}

function pruneCache<T>(cache: Map<string, { expiresAt: number }>, limit: number): void {
  const now = Date.now();
  for (const [key, value] of cache) {
    if (value.expiresAt <= now) cache.delete(key);
  }
  while (cache.size > limit) {
    const oldestKey = cache.keys().next().value;
    if (oldestKey === undefined) break;
    cache.delete(oldestKey);
  }
}

export async function getSearchConsoleSitemaps(): Promise<{
  siteUrl: string;
  sitemaps: SearchConsoleSitemap[];
  updatedAt: string;
}> {
  const siteUrl = getConfiguredSearchConsoleSite();
  const cached = sitemapsCache.get(siteUrl);
  if (cached && cached.expiresAt > Date.now()) {
    return { siteUrl, sitemaps: cached.sitemaps as SearchConsoleSitemap[], updatedAt: cached.updatedAt };
  }

  let pending = inFlightSitemaps.get(siteUrl);
  if (!pending) {
    pending = (async () => {
      const token = await getAccessToken();
      const response = await requestSearchConsoleApi<SitemapApiResponse>(
        `${API_BASE}/${encodeURIComponent(siteUrl)}/sitemaps`,
        token
      );
      const sitemaps = (response.sitemap ?? []).map((sitemap) => ({
        path: sitemap.path ?? "",
        lastSubmitted: sitemap.lastSubmitted ?? null,
        lastDownloaded: sitemap.lastDownloaded ?? null,
        isPending: sitemap.isPending ?? false,
        isSitemapsIndex: sitemap.isSitemapsIndex ?? false,
        type: sitemap.type ?? null,
        warnings: sitemap.warnings ?? 0,
        errors: sitemap.errors ?? 0,
        submitted: (sitemap.contents ?? []).reduce(
          (total, content) => total + (content.submitted ?? 0),
          0
        ),
      }));
      return { sitemaps, updatedAt: new Date().toISOString() };
    })();
    inFlightSitemaps.set(siteUrl, pending);
    try {
      const result = await pending;
      pruneCache(sitemapsCache, 50);
      sitemapsCache.set(siteUrl, {
        ...result,
        expiresAt: Date.now() + SITEMAP_CACHE_TTL_MS,
      });
      return { siteUrl, ...result };
    } finally {
      inFlightSitemaps.delete(siteUrl);
    }
  }

  const result = await pending;
  return { siteUrl, ...result };
}

function resolveInspectionUrl(value: string): string {
  let url: URL;
  try {
    url = new URL(value, SITE_URL);
  } catch {
    throw new SearchConsoleError("Enter a valid URL to inspect.", "invalid_request");
  }
  if (
    url.protocol !== "https:" ||
    url.origin !== new URL(SITE_URL).origin ||
    url.username ||
    url.password
  ) {
    throw new SearchConsoleError(
      `URL inspection is limited to HTTPS pages on ${new URL(SITE_URL).host}.`,
      "invalid_request"
    );
  }
  url.hash = "";
  return url.toString();
}

export async function inspectSearchConsoleUrl(value: string): Promise<SearchConsoleUrlInspection> {
  const siteUrl = getConfiguredSearchConsoleSite();
  const inspectedUrl = resolveInspectionUrl(value);
  const cacheKey = `${siteUrl}:${inspectedUrl}`;
  const cached = inspectionCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return { inspectedUrl, ...cached.result, updatedAt: cached.updatedAt };
  }

  let pending = inFlightInspections.get(cacheKey);
  if (!pending) {
    pending = (async () => {
      const token = await getAccessToken();
      const response = await requestSearchConsoleApi<InspectionApiResponse>(
        "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
        token,
        { inspectionUrl: inspectedUrl, siteUrl, languageCode: "en" }
      );
      const result = response.inspectionResult;
      if (!result) {
        throw new SearchConsoleError(
          "Search Console returned no URL inspection result.",
          "upstream"
        );
      }
      return {
        result,
        updatedAt: new Date().toISOString(),
      };
    })();
    inFlightInspections.set(cacheKey, pending);
    try {
      const fetched = await pending;
      pruneCache(inspectionCache, 100);
      const status = fetched.result.indexStatusResult;
      const result: SearchConsoleUrlInspection = {
        inspectedUrl,
        verdict: status?.verdict ?? null,
        coverageState: status?.coverageState ?? null,
        robotsTxtState: status?.robotsTxtState ?? null,
        indexingState: status?.indexingState ?? null,
        pageFetchState: status?.pageFetchState ?? null,
        lastCrawlTime: status?.lastCrawlTime ?? null,
        googleCanonical: status?.googleCanonical ?? null,
        userCanonical: status?.userCanonical ?? null,
        sitemaps: status?.sitemap ?? [],
        referringUrls: status?.referringUrls ?? [],
        crawledAs: status?.crawledAs ?? null,
        inspectionResultLink: fetched.result.inspectionResultLink ?? null,
        updatedAt: fetched.updatedAt,
      };
      inspectionCache.set(cacheKey, {
        result: fetched.result,
        updatedAt: fetched.updatedAt,
        expiresAt: Date.now() + URL_INSPECTION_CACHE_TTL_MS,
      });
      return result;
    } finally {
      inFlightInspections.delete(cacheKey);
    }
  }

  const fetched = await pending;
  const status = fetched.result.indexStatusResult;
  return {
    inspectedUrl,
    verdict: status?.verdict ?? null,
    coverageState: status?.coverageState ?? null,
    robotsTxtState: status?.robotsTxtState ?? null,
    indexingState: status?.indexingState ?? null,
    pageFetchState: status?.pageFetchState ?? null,
    lastCrawlTime: status?.lastCrawlTime ?? null,
    googleCanonical: status?.googleCanonical ?? null,
    userCanonical: status?.userCanonical ?? null,
    sitemaps: status?.sitemap ?? [],
    referringUrls: status?.referringUrls ?? [],
    crawledAs: status?.crawledAs ?? null,
    inspectionResultLink: fetched.result.inspectionResultLink ?? null,
    updatedAt: fetched.updatedAt,
  };
}

