import type { MetricFormat } from "@/lib/admin/dashboard";
import {
  formatMetricChange,
  formatMetricValue,
} from "@/lib/admin/dashboard";
import type {
  Ga4ChannelRow,
  Ga4CityRow,
  Ga4ConversionEvent,
  Ga4CountryRow,
  Ga4DimensionRow,
  Ga4LandingPageRow,
} from "@/lib/admin/ga4";
import type { DataTableColumn } from "./DataTable";

/**
 * Column definitions for the Google Analytics tables. Row values come from the
 * server-side GA4 report; nothing here supplies sample data.
 */

const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export function formatCount(value: number): string {
  return Number.isFinite(value) ? numberFormat.format(value) : "—";
}

function formatRate(value: number): string {
  return Number.isFinite(value) ? `${value.toFixed(1)}%` : "—";
}

/* -------------------------------- Channels -------------------------------- */

export const GA4_CHANNEL_COLUMNS: readonly DataTableColumn<Ga4ChannelRow>[] = [
  {
    key: "channel",
    header: "Channel group",
    width: "28%",
    render: (row) => <span className="text-[#E4E4E7]">{row.channel}</span>,
  },
  { key: "sessions", header: "Sessions", align: "right", render: (row) => formatCount(row.sessions) },
  { key: "users", header: "Users", align: "right", render: (row) => formatCount(row.users) },
  { key: "newUsers", header: "New users", align: "right", render: (row) => formatCount(row.newUsers) },
  {
    key: "engagementRate",
    header: "Engagement",
    align: "right",
    render: (row) => formatRate(row.engagementRate),
  },
];

/* ------------------------------ Landing pages ----------------------------- */

export const GA4_LANDING_PAGE_COLUMNS: readonly DataTableColumn<Ga4LandingPageRow>[] = [
  {
    key: "path",
    header: "Landing page",
    width: "52%",
    render: (row) => (
      <span className="block max-w-[280px] truncate text-[#E4E4E7]" title={row.path}>
        {row.path}
      </span>
    ),
  },
  { key: "sessions", header: "Sessions", align: "right", render: (row) => formatCount(row.sessions) },
  { key: "users", header: "Users", align: "right", render: (row) => formatCount(row.users) },
  {
    key: "engagementRate",
    header: "Engagement",
    align: "right",
    render: (row) => formatRate(row.engagementRate),
  },
];

/* -------------------------------- Audience -------------------------------- */

export const GA4_COUNTRY_COLUMNS: readonly DataTableColumn<Ga4CountryRow>[] = [
  {
    key: "country",
    header: "Country",
    width: "50%",
    render: (row) => <span className="text-[#E4E4E7]">{row.country}</span>,
  },
  { key: "users", header: "Users", align: "right", render: (row) => formatCount(row.users) },
  { key: "sessions", header: "Sessions", align: "right", render: (row) => formatCount(row.sessions) },
];

export const GA4_CITY_COLUMNS: readonly DataTableColumn<Ga4CityRow>[] = [
  {
    key: "city",
    header: "City",
    width: "38%",
    render: (row) => <span className="text-[#E4E4E7]">{row.city}</span>,
  },
  {
    key: "country",
    header: "Country",
    width: "28%",
    render: (row) => <span className="text-[#71717A]">{row.country || "—"}</span>,
  },
  { key: "users", header: "Users", align: "right", render: (row) => formatCount(row.users) },
  { key: "sessions", header: "Sessions", align: "right", render: (row) => formatCount(row.sessions) },
];

export const GA4_DIMENSION_COLUMNS: readonly DataTableColumn<Ga4DimensionRow>[] = [
  {
    key: "label",
    header: "Segment",
    width: "50%",
    render: (row) => <span className="text-[#E4E4E7]">{row.label}</span>,
  },
  { key: "users", header: "Users", align: "right", render: (row) => formatCount(row.users) },
  { key: "sessions", header: "Sessions", align: "right", render: (row) => formatCount(row.sessions) },
];

export const GA4_DEVICE_COLUMNS = GA4_DIMENSION_COLUMNS;
export const GA4_BROWSER_COLUMNS = GA4_DIMENSION_COLUMNS;

/* ------------------------------- Conversions ------------------------------ */

export const GA4_CONVERSION_COLUMNS: readonly DataTableColumn<Ga4ConversionEvent>[] = [
  {
    key: "label",
    header: "Conversion",
    width: "30%",
    render: (row) => <span className="text-[#E4E4E7]">{row.label}</span>,
  },
  {
    key: "event",
    header: "GA4 event",
    width: "30%",
    render: (row) => (
      <code className="font-mono text-[10px] text-[#A1A1AA]">{row.event}</code>
    ),
  },
  { key: "count", header: "Events", align: "right", render: (row) => formatCount(row.count) },
  {
    key: "previous",
    header: "Previous",
    align: "right",
    render: (row) => (row.previous === null ? "—" : formatCount(row.previous)),
  },
  {
    key: "change",
    header: "Change",
    align: "right",
    render: (row) => formatMetricChange(row.count, row.previous, "integer") ?? "—",
  },
];

/* --------------------------- Period comparison ---------------------------- */

export interface Ga4ComparisonRow {
  metric: string;
  current: string;
  previous: string;
  change: string;
}

export const GA4_COMPARISON_COLUMNS: readonly DataTableColumn<Ga4ComparisonRow>[] = [
  {
    key: "metric",
    header: "Metric",
    width: "40%",
    render: (row) => <span className="text-[#E4E4E7]">{row.metric}</span>,
  },
  { key: "current", header: "Selected period", align: "right" },
  { key: "previous", header: "Previous period", align: "right" },
  { key: "change", header: "Change", align: "right" },
];

export function formatComparisonValue(
  value: number | null | undefined,
  format: MetricFormat
): string {
  return formatMetricValue(value ?? null, format);
}
