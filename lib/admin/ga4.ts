import "server-only";

import { createSign } from "node:crypto";
import type { DateRangeValue } from "@/lib/admin/dashboard";

/**
 * Google Analytics 4 reporting through the official Analytics Data API
 * (`properties.runReport`).
 *
 * Everything here runs on the server. The service-account key and the property
 * ID are read from the environment and never serialised into a response: the
 * report the dashboard receives contains only aggregated metrics.
 *
 * No value is invented. A metric that GA4 does not return stays `null`, an
 * empty report stays empty, and conversion events are reported only when they
 * actually appear in the property's event stream.
 */

const ANALYTICS_SCOPE = "https://www.googleapis.com/auth/analytics.readonly";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const API_BASE = "https://analyticsdata.googleapis.com/v1beta/properties";
const CACHE_TTL_MS = 5 * 60 * 1000;
const TABLE_ROW_LIMIT = 10;
const EVENT_ROW_LIMIT = 300;
const REQUEST_TIMEOUT_MS = 15_000;

const RANGE_DAYS: Record<DateRangeValue, number> = {
  "7d": 7,
  "28d": 28,
  "3m": 92,
  "6m": 183,
  "12m": 365,
};

/* -------------------------------------------------------------------------- */
/* Report types                                                               */
/* -------------------------------------------------------------------------- */

export type Ga4Totals = {
  totalUsers: number;
  newUsers: number;
  sessions: number;
  engagedSessions: number;
  /** Percentage (0–100), normalised from GA4's 0–1 ratio. */
  engagementRate: number;
  /** Seconds of engagement per active user, as GA4 reports it. */
  averageEngagementTime: number;
  eventCount: number;
};

export type Ga4OrganicTotals = {
  users: number;
  sessions: number;
  engagedSessions: number;
  engagementRate: number;
};

export type Ga4DailyPoint = {
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  users: number;
  sessions: number;
  organicUsers: number;
};

export type Ga4ChannelRow = {
  channel: string;
  sessions: number;
  users: number;
  newUsers: number;
  engagementRate: number;
};

export type Ga4LandingPageRow = {
  path: string;
  sessions: number;
  users: number;
  engagementRate: number;
};

export type Ga4CountryRow = {
  country: string;
  users: number;
  sessions: number;
};

export type Ga4CityRow = {
  city: string;
  country: string;
  users: number;
  sessions: number;
};

export type Ga4DimensionRow = {
  label: string;
  users: number;
  sessions: number;
};

export type Ga4ConversionEvent = {
  event: string;
  label: string;
  count: number;
  previous: number | null;
};

export type Ga4ConversionCandidate = {
  event: string;
  label: string;
  count: number;
};

export type Ga4ConversionReport = {
  /** Configured events that exist in GA4 for this period. */
  tracked: Ga4ConversionEvent[];
  /** Configured events GA4 did not record in this period. */
  missing: Ga4ConversionCandidate[];
  /** Other recorded event names that look conversion-related but are not wired up. */
  otherCandidateEvents: { event: string; count: number }[];
  totalConversions: number | null;
  previousTotalConversions: number | null;
};

export type Ga4DateRange = {
  startDate: string;
  endDate: string;
  previousStartDate: string;
  previousEndDate: string;
};

export type Ga4Report = {
  propertyId: string;
  updatedAt: string;
  dateRange: Ga4DateRange;
  hasData: boolean;
  traffic: Ga4Totals | null;
  previousTraffic: Ga4Totals | null;
  organic: Ga4OrganicTotals | null;
  previousOrganic: Ga4OrganicTotals | null;
  daily: Ga4DailyPoint[];
  channels: Ga4ChannelRow[];
  landingPages: Ga4LandingPageRow[];
  organicLandingPages: Ga4LandingPageRow[];
  countries: Ga4CountryRow[];
  cities: Ga4CityRow[];
  devices: Ga4DimensionRow[];
  browsers: Ga4DimensionRow[];
  conversions: Ga4ConversionReport;
};

/* -------------------------------------------------------------------------- */
/* Conversion definitions                                                     */
/* -------------------------------------------------------------------------- */

export const CONVERSION_EVENTS = [
  { event: "generate_lead", label: "Lead generated" },
  { event: "click_to_whatsapp", label: "WhatsApp click" },
  { event: "click_to_call", label: "Call click" },
] as const;

export const QUOTE_CONVERSION_LABEL = "Quote form submission";

/**
 * GA4 event names commonly used for a quote request. The dashboard reports the
 * first one that actually recorded traffic, so a differently named event in an
 * existing tracking setup is still surfaced instead of silently missing.
 */
export const QUOTE_EVENT_CANDIDATES = [
  "quote_form_submit",
  "quote_form_submission",
  "quote_request",
  "request_quote",
  "quote_request_submit",
  "form_submit_quote",
  "quote_submit",
  "quote_form",
] as const;

/* -------------------------------------------------------------------------- */
/* Errors                                                                     */
/* -------------------------------------------------------------------------- */

export type Ga4ErrorCode =
  | "configuration"
  | "invalid_request"
  | "permission"
  | "quota"
  | "upstream";

export class Ga4Error extends Error {
  constructor(
    message: string,
    readonly code: Ga4ErrorCode
  ) {
    super(message);
    this.name = "Ga4Error";
  }
}

/* -------------------------------------------------------------------------- */
/* Configuration                                                              */
/* -------------------------------------------------------------------------- */

export function getGa4Status(): {
  configured: boolean;
  propertyId: string | null;
  hasServiceAccount: boolean;
} {
  const rawProperty = process.env.GA4_PROPERTY_ID?.trim() ?? "";
  const hasServiceAccount = Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_JSON_BASE64?.trim()
  );

  return {
    configured: Boolean(rawProperty) && hasServiceAccount,
    propertyId: rawProperty ? rawProperty.replace(/^properties\//, "") : null,
    hasServiceAccount,
  };
}

function resolvePropertyId(): string {
  const raw = process.env.GA4_PROPERTY_ID?.trim();
  if (!raw) {
    throw new Ga4Error(
      "Google Analytics is not configured. Set GA4_PROPERTY_ID to the numeric GA4 property ID.",
      "configuration"
    );
  }

  const propertyId = raw.replace(/^properties\//, "");
  if (!/^\d{4,}$/.test(propertyId)) {
    throw new Ga4Error(
      "GA4_PROPERTY_ID must be the numeric property ID (for example 123456789), not the measurement ID (G-XXXXXXX).",
      "configuration"
    );
  }
  return propertyId;
}

/* -------------------------------------------------------------------------- */
/* Date ranges                                                                */
/* -------------------------------------------------------------------------- */

function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function addDays(date: Date, amount: number): Date {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + amount);
  return result;
}

export function normalizeGa4Range(value: string | null | undefined): DateRangeValue {
  const ranges: readonly DateRangeValue[] = ["7d", "28d", "3m", "6m", "12m"];
  return ranges.find((range) => range === value) ?? "28d";
}

/** Current window plus the immediately preceding window of equal length. */
export function getGa4DateRange(range: DateRangeValue): Ga4DateRange {
  const days = RANGE_DAYS[range] ?? RANGE_DAYS["28d"];
  const end = new Date(`${formatDate(new Date())}T00:00:00.000Z`);
  const start = addDays(end, 1 - days);
  const previousEnd = addDays(start, -1);
  const previousStart = addDays(previousEnd, 1 - days);

  return {
    startDate: formatDate(start),
    endDate: formatDate(end),
    previousStartDate: formatDate(previousStart),
    previousEndDate: formatDate(previousEnd),
  };
}

/* -------------------------------------------------------------------------- */
/* Service-account authentication                                             */
/* -------------------------------------------------------------------------- */

type ServiceAccount = { client_email?: string; private_key?: string };

let accessToken: { value: string; expiresAt: number } | undefined;

function base64Url(value: string): string {
  return Buffer.from(value).toString("base64url");
}

function getServiceAccount(): { email: string; privateKey: string } {
  const encoded = process.env.GOOGLE_SERVICE_ACCOUNT_JSON_BASE64?.trim();
  if (!encoded) {
    throw new Ga4Error(
      "Google Analytics is not configured. Add the service-account JSON to the server environment.",
      "configuration"
    );
  }

  let credentials: ServiceAccount;
  try {
    credentials = JSON.parse(
      Buffer.from(encoded, "base64").toString("utf8")
    ) as ServiceAccount;
  } catch {
    throw new Ga4Error(
      "The Google service-account configuration is not valid base64-encoded JSON.",
      "configuration"
    );
  }

  if (!credentials.client_email || !credentials.private_key) {
    throw new Ga4Error(
      "The Google service-account JSON must contain client_email and private_key.",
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
      scope: ANALYTICS_SCOPE,
      aud: TOKEN_URL,
      iat: now,
      exp: now + 3600,
    })
  );

  const unsignedToken = `${header}.${claims}`;
  let signature: string;
  try {
    const signer = createSign("RSA-SHA256");
    signer.update(unsignedToken);
    signer.end();
    signature = signer.sign(privateKey).toString("base64url");
  } catch {
    throw new Ga4Error(
      "The configured service-account private key is invalid.",
      "configuration"
    );
  }

  let response: Response;
  try {
    response = await fetch(TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion: `${unsignedToken}.${signature}`,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    throw new Ga4Error("Could not reach Google's authentication service.", "upstream");
  }

  if (!response.ok) {
    throw new Ga4Error(
      "Google could not authenticate the configured service account. Check the key and that the Analytics Data API is enabled.",
      "configuration"
    );
  }

  const result = (await response.json()) as {
    access_token?: string;
    expires_in?: number;
  };
  if (!result.access_token) {
    throw new Ga4Error("Google did not return an access token.", "upstream");
  }

  accessToken = {
    value: result.access_token,
    expiresAt: Date.now() + (result.expires_in ?? 3600) * 1000,
  };
  return accessToken.value;
}

/* -------------------------------------------------------------------------- */
/* runReport                                                                  */
/* -------------------------------------------------------------------------- */

type MetricCell = { value?: string };
type GoogleReportRow = {
  dimensionValues?: MetricCell[];
  metricValues?: MetricCell[];
};
type GoogleReportResponse = {
  rows?: GoogleReportRow[];
  metricHeaders?: { name?: string }[];
};

type ReportOptions = {
  metrics: readonly string[];
  dimensions?: readonly string[];
  limit?: number;
  orderBy?: { metric?: string; dimension?: string; desc?: boolean };
  dimensionFilter?: { field: string; value: string };
};

type ReportRow = {
  dimensions: string[];
  metrics: Record<string, number>;
};

function isApiDisabled(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const error = (value as { error?: { message?: string; details?: unknown[] } }).error;
  const message = error?.message?.toLowerCase() ?? "";
  return (
    message.includes("has not been used in project") ||
    message.includes("it is disabled") ||
    message.includes("service_disabled") ||
    message.includes("api has not been enabled")
  );
}

function isQuotaFailure(status: number, value: unknown): boolean {
  if (status === 429) return true;
  if (!value || typeof value !== "object") return false;
  const error = (value as { error?: { message?: string; details?: unknown[] } }).error;
  const message = error?.message?.toLowerCase() ?? "";
  return (
    message.includes("quota") ||
    message.includes("rate limit") ||
    message.includes("resource_exhausted")
  );
}

function mapApiFailure(status: number, body: unknown): Ga4Error {
  if (isQuotaFailure(status, body)) {
    return new Ga4Error(
      "The Google Analytics Data API quota was reached. Please wait before refreshing.",
      "quota"
    );
  }
  if (status === 401) {
    return new Ga4Error(
      "Google rejected the service-account credentials. Re-check the key you deployed.",
      "configuration"
    );
  }
  if (status === 403 && isApiDisabled(body)) {
    return new Ga4Error(
      "Enable the Google Analytics Data API in the Google Cloud project used by this service account.",
      "configuration"
    );
  }
  if (status === 403) {
    return new Ga4Error(
      "The service account cannot read this GA4 property. Grant it Viewer access on the property in GA4 Admin.",
      "permission"
    );
  }
  if (status === 404) {
    return new Ga4Error(
      "GA4_PROPERTY_ID was not found, or the service account has no access to it.",
      "configuration"
    );
  }
  if (status === 400) {
    return new Ga4Error(
      "Google rejected the analytics report request. Check GA4_PROPERTY_ID and the selected date range.",
      "invalid_request"
    );
  }
  return new Ga4Error(
    "The Google Analytics Data API could not complete the report request.",
    "upstream"
  );
}

async function runReport(
  token: string,
  propertyId: string,
  dateRange: { startDate: string; endDate: string },
  options: ReportOptions
): Promise<ReportRow[]> {
  const body: Record<string, unknown> = {
    dateRanges: [{ startDate: dateRange.startDate, endDate: dateRange.endDate }],
    metrics: options.metrics.map((name) => ({ name })),
  };

  if (options.dimensions?.length) {
    body.dimensions = options.dimensions.map((name) => ({ name }));
  }
  if (options.limit) body.limit = options.limit;
  if (options.orderBy) {
    const { metric, dimension, desc } = options.orderBy;
    body.orderBys = [
      metric
        ? { metric: { metricName: metric }, desc: desc ?? false }
        : { dimension: { dimensionName: dimension }, desc: desc ?? false },
    ];
  }
  if (options.dimensionFilter) {
    body.dimensionFilter = {
      filter: {
        fieldName: options.dimensionFilter.field,
        stringFilter: {
          matchType: "EXACT",
          value: options.dimensionFilter.value,
          caseSensitive: false,
        },
      },
    };
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE}/${propertyId}:runReport`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    throw new Ga4Error("Could not reach the Google Analytics Data API.", "upstream");
  }

  if (!response.ok) {
    let errorBody: unknown = null;
    try {
      errorBody = await response.json();
    } catch {
      errorBody = null;
    }
    throw mapApiFailure(response.status, errorBody);
  }

  const result = (await response.json()) as GoogleReportResponse;
  const metricNames =
    result.metricHeaders?.map((header) => header.name ?? "") ?? options.metrics;

  return (result.rows ?? []).map((row) => {
    const metrics: Record<string, number> = {};
    metricNames.forEach((name, index) => {
      if (!name) return;
      const value = Number(row.metricValues?.[index]?.value ?? 0);
      metrics[name] = Number.isFinite(value) ? value : 0;
    });

    return {
      dimensions: (row.dimensionValues ?? []).map((cell) => cell.value ?? ""),
      metrics,
    };
  });
}

/* -------------------------------------------------------------------------- */
/* Report queries                                                             */
/* -------------------------------------------------------------------------- */

const ORGANIC_FILTER = {
  field: "sessionDefaultChannelGroup",
  value: "Organic Search",
} as const;

function toIsoDate(value: string): string {
  if (!/^\d{8}$/.test(value)) return value;
  return `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}`;
}

function readTotals(rows: ReportRow[]): Ga4Totals | null {
  const metrics = rows[0]?.metrics;
  if (!metrics) return null;

  const activeUsers = metrics.activeUsers ?? 0;
  const engagementDuration = metrics.userEngagementDuration ?? 0;

  return {
    totalUsers: metrics.totalUsers ?? 0,
    newUsers: metrics.newUsers ?? 0,
    sessions: metrics.sessions ?? 0,
    engagedSessions: metrics.engagedSessions ?? 0,
    engagementRate: (metrics.engagementRate ?? 0) * 100,
    averageEngagementTime: activeUsers > 0 ? engagementDuration / activeUsers : 0,
    eventCount: metrics.eventCount ?? 0,
  };
}

function readOrganicTotals(rows: ReportRow[]): Ga4OrganicTotals | null {
  const metrics = rows[0]?.metrics;
  if (!metrics) return null;

  return {
    users: metrics.totalUsers ?? 0,
    sessions: metrics.sessions ?? 0,
    engagedSessions: metrics.engagedSessions ?? 0,
    engagementRate: (metrics.engagementRate ?? 0) * 100,
  };
}

function buildConversions(
  current: Map<string, number>,
  previous: Map<string, number>
): Ga4ConversionReport {
  const tracked: Ga4ConversionEvent[] = [];
  const missing: Ga4ConversionCandidate[] = [];

  for (const definition of CONVERSION_EVENTS) {
    const count = current.get(definition.event) ?? 0;
    if (count > 0) {
      tracked.push({
        ...definition,
        count,
        previous: previous.get(definition.event) ?? 0,
      });
    } else {
      missing.push({ ...definition, count: 0 });
    }
  }

  const quoteEvent = QUOTE_EVENT_CANDIDATES.find(
    (candidate) => (current.get(candidate) ?? 0) > 0
  );
  if (quoteEvent) {
    tracked.push({
      event: quoteEvent,
      label: QUOTE_CONVERSION_LABEL,
      count: current.get(quoteEvent) ?? 0,
      previous: previous.get(quoteEvent) ?? 0,
    });
  } else {
    missing.push({ event: QUOTE_EVENT_CANDIDATES[0], label: QUOTE_CONVERSION_LABEL, count: 0 });
  }

  const trackedNames = new Set(tracked.map((item) => item.event));
  const otherCandidateEvents = [...current.entries()]
    .filter(
      ([event, count]) =>
        count > 0 &&
        !trackedNames.has(event) &&
        /lead|quote|whatsapp|call|contact|form|enquir|inquir/i.test(event)
    )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([event, count]) => ({ event, count }));

  return {
    tracked,
    missing,
    otherCandidateEvents,
    totalConversions:
      tracked.length > 0 ? tracked.reduce((sum, item) => sum + item.count, 0) : null,
    previousTotalConversions:
      tracked.length > 0
        ? tracked.reduce((sum, item) => sum + (item.previous ?? 0), 0)
        : null,
  };
}

async function readEventCounts(
  token: string,
  propertyId: string,
  dateRange: { startDate: string; endDate: string }
): Promise<Map<string, number>> {
  const rows = await runReport(token, propertyId, dateRange, {
    dimensions: ["eventName"],
    metrics: ["eventCount"],
    limit: EVENT_ROW_LIMIT,
    orderBy: { metric: "eventCount", desc: true },
  });

  return new Map(
    rows
      .map((row) => [row.dimensions[0] ?? "", row.metrics.eventCount ?? 0] as const)
      .filter(([event]) => Boolean(event))
  );
}

async function fetchReport(
  propertyId: string,
  range: DateRangeValue
): Promise<Ga4Report> {
  const dateRange = getGa4DateRange(range);
  const token = await getAccessToken();
  const current = { startDate: dateRange.startDate, endDate: dateRange.endDate };

  const [
    trafficRows,
    organicRows,
    dailyRows,
    dailyOrganicRows,
    channelRows,
    landingPageRows,
    organicLandingPageRows,
    countryRows,
    cityRows,
    deviceRows,
    browserRows,
  ] = await Promise.all([
    runReport(token, propertyId, current, {
      metrics: [
        "totalUsers",
        "newUsers",
        "sessions",
        "engagedSessions",
        "engagementRate",
        "userEngagementDuration",
        "activeUsers",
        "eventCount",
      ],
      limit: 1,
    }),
    runReport(token, propertyId, current, {
      metrics: ["totalUsers", "sessions", "engagedSessions", "engagementRate"],
      dimensionFilter: ORGANIC_FILTER,
      limit: 1,
    }),
    runReport(token, propertyId, current, {
      dimensions: ["date"],
      metrics: ["totalUsers", "sessions"],
      limit: 400,
      orderBy: { dimension: "date" },
    }),
    runReport(token, propertyId, current, {
      dimensions: ["date"],
      metrics: ["totalUsers"],
      dimensionFilter: ORGANIC_FILTER,
      limit: 400,
      orderBy: { dimension: "date" },
    }),
    runReport(token, propertyId, current, {
      dimensions: ["sessionDefaultChannelGroup"],
      metrics: ["sessions", "totalUsers", "newUsers", "engagementRate"],
      limit: TABLE_ROW_LIMIT,
      orderBy: { metric: "sessions", desc: true },
    }),
    runReport(token, propertyId, current, {
      dimensions: ["landingPage"],
      metrics: ["sessions", "totalUsers", "engagementRate"],
      limit: TABLE_ROW_LIMIT,
      orderBy: { metric: "sessions", desc: true },
    }),
    runReport(token, propertyId, current, {
      dimensions: ["landingPage"],
      metrics: ["sessions", "totalUsers", "engagementRate"],
      dimensionFilter: ORGANIC_FILTER,
      limit: TABLE_ROW_LIMIT,
      orderBy: { metric: "sessions", desc: true },
    }),
    runReport(token, propertyId, current, {
      dimensions: ["country"],
      metrics: ["totalUsers", "sessions"],
      limit: TABLE_ROW_LIMIT,
      orderBy: { metric: "totalUsers", desc: true },
    }),
    runReport(token, propertyId, current, {
      dimensions: ["country", "city"],
      metrics: ["totalUsers", "sessions"],
      limit: TABLE_ROW_LIMIT,
      orderBy: { metric: "totalUsers", desc: true },
    }),
    runReport(token, propertyId, current, {
      dimensions: ["deviceCategory"],
      metrics: ["totalUsers", "sessions"],
      limit: TABLE_ROW_LIMIT,
      orderBy: { metric: "totalUsers", desc: true },
    }),
    runReport(token, propertyId, current, {
      dimensions: ["browser"],
      metrics: ["totalUsers", "sessions"],
      limit: TABLE_ROW_LIMIT,
      orderBy: { metric: "totalUsers", desc: true },
    }),
  ]);

  const currentEvents = await readEventCounts(token, propertyId, current);

  const previous = {
    startDate: dateRange.previousStartDate,
    endDate: dateRange.previousEndDate,
  };
  const [previousTrafficRows, previousOrganicRows, previousEvents] = await Promise.all([
    runReport(token, propertyId, previous, {
      metrics: [
        "totalUsers",
        "newUsers",
        "sessions",
        "engagedSessions",
        "engagementRate",
        "userEngagementDuration",
        "activeUsers",
        "eventCount",
      ],
      limit: 1,
    }),
    runReport(token, propertyId, previous, {
      metrics: ["totalUsers", "sessions", "engagedSessions", "engagementRate"],
      dimensionFilter: ORGANIC_FILTER,
      limit: 1,
    }),
    readEventCounts(token, propertyId, previous),
  ]);

  const organicByDate = new Map(
    dailyOrganicRows.map((row) => [
      toIsoDate(row.dimensions[0] ?? ""),
      row.metrics.totalUsers ?? 0,
    ])
  );

  const daily: Ga4DailyPoint[] = dailyRows.map((row) => {
    const date = toIsoDate(row.dimensions[0] ?? "");
    return {
      date,
      users: row.metrics.totalUsers ?? 0,
      sessions: row.metrics.sessions ?? 0,
      organicUsers: organicByDate.get(date) ?? 0,
    };
  });

  const traffic = readTotals(trafficRows);

  return {
    propertyId,
    updatedAt: new Date().toISOString(),
    dateRange,
    hasData: Boolean(
      traffic && (traffic.sessions > 0 || traffic.totalUsers > 0 || traffic.eventCount > 0)
    ),
    traffic,
    previousTraffic: readTotals(previousTrafficRows),
    organic: readOrganicTotals(organicRows),
    previousOrganic: readOrganicTotals(previousOrganicRows),
    daily,
    channels: channelRows.map((row) => ({
      channel: row.dimensions[0] || "Unassigned",
      sessions: row.metrics.sessions ?? 0,
      users: row.metrics.totalUsers ?? 0,
      newUsers: row.metrics.newUsers ?? 0,
      engagementRate: (row.metrics.engagementRate ?? 0) * 100,
    })),
    landingPages: landingPageRows.map((row) => ({
      path: row.dimensions[0] || "/",
      sessions: row.metrics.sessions ?? 0,
      users: row.metrics.totalUsers ?? 0,
      engagementRate: (row.metrics.engagementRate ?? 0) * 100,
    })),
    organicLandingPages: organicLandingPageRows.map((row) => ({
      path: row.dimensions[0] || "/",
      sessions: row.metrics.sessions ?? 0,
      users: row.metrics.totalUsers ?? 0,
      engagementRate: (row.metrics.engagementRate ?? 0) * 100,
    })),
    countries: countryRows.map((row) => ({
      country: row.dimensions[0] || "Unknown",
      users: row.metrics.totalUsers ?? 0,
      sessions: row.metrics.sessions ?? 0,
    })),
    cities: cityRows.map((row) => ({
      city: row.dimensions[0] || "Unknown",
      country: row.dimensions[1] || "",
      users: row.metrics.totalUsers ?? 0,
      sessions: row.metrics.sessions ?? 0,
    })),
    devices: deviceRows.map((row) => ({
      label: row.dimensions[0] || "Unknown",
      users: row.metrics.totalUsers ?? 0,
      sessions: row.metrics.sessions ?? 0,
    })),
    browsers: browserRows.map((row) => ({
      label: row.dimensions[0] || "Unknown",
      users: row.metrics.totalUsers ?? 0,
      sessions: row.metrics.sessions ?? 0,
    })),
    conversions: buildConversions(currentEvents, previousEvents),
  };
}

/* -------------------------------------------------------------------------- */
/* Cache                                                                      */
/* -------------------------------------------------------------------------- */

const reportCache = new Map<string, { expiresAt: number; report: Ga4Report }>();
const inFlightReports = new Map<string, Promise<Ga4Report>>();

function cacheReport(key: string, report: Ga4Report): void {
  const now = Date.now();
  for (const [cachedKey, value] of reportCache) {
    if (value.expiresAt <= now) reportCache.delete(cachedKey);
  }
  while (reportCache.size >= 50 && !reportCache.has(key)) {
    const oldestKey = reportCache.keys().next().value;
    if (oldestKey === undefined) break;
    reportCache.delete(oldestKey);
  }
  reportCache.set(key, { report, expiresAt: now + CACHE_TTL_MS });
}

/**
 * Reads the GA4 report for the selected range. Cached in-process for five
 * minutes per property and range so page loads do not spend API quota, and
 * deduplicated while a request is in flight.
 */
export async function getGa4Report(params: URLSearchParams): Promise<Ga4Report> {
  const propertyId = resolvePropertyId();
  const range = normalizeGa4Range(params.get("range"));
  const cacheKey = `${propertyId}:${range}`;

  const cached = reportCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.report;

  let pending = inFlightReports.get(cacheKey);
  if (!pending) {
    pending = fetchReport(propertyId, range);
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
