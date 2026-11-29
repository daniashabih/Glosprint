/**
 * Static configuration for the private SEO dashboard UI.
 *
 * Deliberately free of server-only imports and of `process.env` reads, so the
 * same module can be used from client components (navigation, date range) and
 * from server components (pages).
 *
 * Data itself is never defined here. Google metrics stay empty until the
 * server-side integrations exist; `GOOGLE_INTEGRATIONS_ENABLED` is the single
 * switch the UI reads so no screen can imply live data before it is live.
 */

export const DASHBOARD_HOME = "/admin/seo";
export const DASHBOARD_SETTINGS_HREF = `${DASHBOARD_HOME}/settings#connections`;

/** Flip to true only when the server-side Google clients land in a later phase. */
export const GOOGLE_INTEGRATIONS_ENABLED: boolean = false;

/* -------------------------------------------------------------------------- */
/* Data sources                                                               */
/* -------------------------------------------------------------------------- */

export type DataSourceId = "gsc" | "ga4" | "psi";

export interface DataSourceDefinition {
  id: DataSourceId;
  label: string;
  shortLabel: string;
  summary: string;
  envVars: readonly string[];
  setupSteps: readonly string[];
}

export const DATA_SOURCES: Record<DataSourceId, DataSourceDefinition> = {
  gsc: {
    id: "gsc",
    label: "Google Search Console",
    shortLabel: "Search Console",
    summary:
      "Clicks, impressions, click-through rate, average position, queries, pages, countries, devices and daily trends for the verified property.",
    envVars: ["GOOGLE_SERVICE_ACCOUNT_JSON_BASE64", "GSC_SITE_URL"],
    setupSteps: [
      "Create a Google Cloud service account and enable the Search Console API.",
      "Add the service-account email as a user on the verified Glosprint property.",
      "Store the service-account key and the property URL in the environment, then redeploy.",
    ],
  },
  ga4: {
    id: "ga4",
    label: "Google Analytics 4",
    shortLabel: "Analytics",
    summary:
      "Organic users, sessions, engagement rate, conversions and traffic-source comparisons for the Glosprint site.",
    envVars: ["GOOGLE_SERVICE_ACCOUNT_JSON_BASE64", "GA4_PROPERTY_ID"],
    setupSteps: [
      "Enable the Google Analytics Data API on the same Google Cloud project.",
      "Grant the service-account email Viewer access to the Glosprint GA4 property.",
      "Set GA4_PROPERTY_ID to the numeric property identifier, then redeploy.",
    ],
  },
  psi: {
    id: "psi",
    label: "PageSpeed Insights",
    shortLabel: "PageSpeed",
    summary:
      "Field and lab Core Web Vitals for key Glosprint templates, measured by Google PageSpeed Insights.",
    envVars: ["PAGESPEED_API_KEY"],
    setupSteps: [
      "Create a PageSpeed Insights API key in Google Cloud.",
      "Restrict the key to the PageSpeed Insights API only.",
      "Add PAGESPEED_API_KEY to the environment, then redeploy.",
    ],
  },
};

export const DATA_SOURCE_ORDER: readonly DataSourceId[] = ["gsc", "ga4", "psi"];

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export type DashboardSectionId =
  | "overview"
  | "search-console"
  | "performance"
  | "keywords"
  | "pages"
  | "analytics"
  | "indexing"
  | "pagespeed"
  | "tasks"
  | "settings";

export interface DashboardNavItem {
  id: DashboardSectionId;
  label: string;
  href: string;
}

export const DASHBOARD_NAV: readonly DashboardNavItem[] = [
  { id: "overview", label: "Overview", href: DASHBOARD_HOME },
  { id: "search-console", label: "Search Console", href: `${DASHBOARD_HOME}/search-console` },
  { id: "performance", label: "Search Performance", href: `${DASHBOARD_HOME}/search-performance` },
  { id: "keywords", label: "Keywords", href: `${DASHBOARD_HOME}/keywords` },
  { id: "pages", label: "Pages", href: `${DASHBOARD_HOME}/pages` },
  { id: "analytics", label: "Google Analytics", href: `${DASHBOARD_HOME}/analytics` },
  { id: "indexing", label: "Indexing", href: `${DASHBOARD_HOME}/indexing` },
  { id: "pagespeed", label: "PageSpeed", href: `${DASHBOARD_HOME}/pagespeed` },
  { id: "tasks", label: "SEO Tasks", href: `${DASHBOARD_HOME}/tasks` },
  { id: "settings", label: "Settings", href: `${DASHBOARD_HOME}/settings` },
];

/* -------------------------------------------------------------------------- */
/* Date range                                                                 */
/* -------------------------------------------------------------------------- */

export const DATE_RANGES = [
  { value: "7d", label: "Last 7 days" },
  { value: "28d", label: "Last 28 days" },
  { value: "3m", label: "Last 3 months" },
  { value: "6m", label: "Last 6 months" },
  { value: "12m", label: "Last 12 months" },
] as const;

export type DateRangeValue = (typeof DATE_RANGES)[number]["value"];

export const DEFAULT_DATE_RANGE: DateRangeValue = "28d";

export type DashboardSearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

export function parseDateRange(
  value: string | string[] | undefined | null
): DateRangeValue {
  const candidate = Array.isArray(value) ? value[0] : value;
  const match = DATE_RANGES.find((range) => range.value === candidate);
  return match ? match.value : DEFAULT_DATE_RANGE;
}

export function getDateRangeLabel(value: DateRangeValue): string {
  return DATE_RANGES.find((range) => range.value === value)?.label ?? "Last 28 days";
}

/* -------------------------------------------------------------------------- */
/* Metrics                                                                    */
/* -------------------------------------------------------------------------- */

export type MetricId =
  | "clicks"
  | "impressions"
  | "ctr"
  | "position"
  | "users"
  | "sessions"
  | "engagement"
  | "conversions";

export type MetricFormat = "integer" | "percent" | "position" | "duration";

export interface MetricDefinition {
  id: MetricId;
  label: string;
  source: DataSourceId;
  format: MetricFormat;
  hint: string;
}

/** Overview card order, matching the brief: four Search Console, four GA4. */
export const OVERVIEW_METRICS: readonly MetricDefinition[] = [
  {
    id: "clicks",
    label: "Organic clicks",
    source: "gsc",
    format: "integer",
    hint: "Clicks from Google Search results",
  },
  {
    id: "impressions",
    label: "Search impressions",
    source: "gsc",
    format: "integer",
    hint: "Times Glosprint appeared in search results",
  },
  {
    id: "ctr",
    label: "Average CTR",
    source: "gsc",
    format: "percent",
    hint: "Clicks divided by impressions",
  },
  {
    id: "position",
    label: "Average position",
    source: "gsc",
    format: "position",
    hint: "Average ranking across all queries",
  },
  {
    id: "users",
    label: "Organic users",
    source: "ga4",
    format: "integer",
    hint: "Users arriving from organic search",
  },
  {
    id: "sessions",
    label: "Sessions",
    source: "ga4",
    format: "integer",
    hint: "Organic sessions in the selected period",
  },
  {
    id: "engagement",
    label: "Engagement rate",
    source: "ga4",
    format: "percent",
    hint: "Sessions that were engaged",
  },
  {
    id: "conversions",
    label: "Conversions",
    source: "ga4",
    format: "integer",
    hint: "Key events recorded in GA4",
  },
];

export function getMetricsBySource(source: DataSourceId): readonly MetricDefinition[] {
  return OVERVIEW_METRICS.filter((metric) => metric.source === source);
}

/**
 * Formats a metric for display. `null` always renders an em dash: the UI never
 * substitutes a zero or a sample value for missing Google data.
 */
export function formatMetricValue(
  value: number | null | undefined,
  format: MetricFormat
): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";

  switch (format) {
    case "percent":
      return `${value.toFixed(2)}%`;
    case "position":
      return value.toFixed(1);
    case "duration": {
      const totalSeconds = Math.max(0, Math.round(value));
      if (totalSeconds < 60) return `${totalSeconds}s`;
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;
      if (minutes < 60) return `${minutes}m ${seconds.toString().padStart(2, "0")}s`;
      const hours = Math.floor(minutes / 60);
      return `${hours}h ${(minutes % 60).toString().padStart(2, "0")}m`;
    }
    default:
      return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
  }
}

/**
 * Difference against the previous period, expressed in the metric's own units.
 * Returns `null` when either period is missing, so callers can omit the
 * comparison instead of implying a change that was never measured.
 */
export function formatMetricChange(
  value: number | null | undefined,
  previous: number | null | undefined,
  format: MetricFormat
): string | null {
  if (
    value === null ||
    value === undefined ||
    previous === null ||
    previous === undefined ||
    !Number.isFinite(value) ||
    !Number.isFinite(previous)
  ) {
    return null;
  }

  switch (format) {
    case "percent": {
      const difference = value - previous;
      if (Math.abs(difference) < 0.005) return "No change";
      return `${difference > 0 ? "+" : ""}${difference.toFixed(2)} pp`;
    }
    case "duration": {
      const difference = Math.round(value - previous);
      if (difference === 0) return "No change";
      return `${difference > 0 ? "+" : "−"}${formatMetricValue(Math.abs(difference), "duration")}`;
    }
    case "position": {
      const difference = value - previous;
      if (Math.abs(difference) < 0.05) return "No change";
      return `${difference > 0 ? "+" : ""}${difference.toFixed(1)}`;
    }
    default: {
      if (previous === 0) return value === 0 ? "No change" : "No prior activity";
      const change = ((value - previous) / previous) * 100;
      if (!Number.isFinite(change)) return null;
      return `${change > 0 ? "+" : ""}${change.toFixed(1)}%`;
    }
  }
}
