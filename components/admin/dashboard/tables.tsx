import type { DataTableColumn } from "./DataTable";

/**
 * Row shapes and column definitions for the dashboard tables.
 *
 * No row data is defined anywhere in this module: each exported row list is
 * intentionally empty until a Google integration supplies real values.
 */

/* ------------------------------- Queries --------------------------------- */

export interface QueryRow {
  query: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export const QUERY_COLUMNS: readonly DataTableColumn<QueryRow>[] = [
  {
    key: "query",
    header: "Query",
    width: "46%",
    render: (row) => <span className="text-[#E4E4E7]">{row.query}</span>,
  },
  { key: "clicks", header: "Clicks", align: "right" },
  { key: "impressions", header: "Impressions", align: "right" },
  { key: "ctr", header: "CTR", align: "right", render: (row) => `${row.ctr.toFixed(2)}%` },
  { key: "position", header: "Position", align: "right", render: (row) => row.position.toFixed(1) },
];

export const QUERY_ROWS: readonly QueryRow[] = [];

/* ----------------------------- Landing pages ----------------------------- */

export interface LandingPageRow {
  page: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export const LANDING_PAGE_COLUMNS: readonly DataTableColumn<LandingPageRow>[] = [
  {
    key: "page",
    header: "Landing page",
    width: "42%",
    render: (row) => <span className="text-[#E4E4E7]">{row.page}</span>,
  },
  { key: "clicks", header: "Clicks", align: "right" },
  { key: "impressions", header: "Impressions", align: "right" },
  { key: "ctr", header: "CTR", align: "right", render: (row) => `${row.ctr.toFixed(2)}%` },
  { key: "position", header: "Position", align: "right", render: (row) => row.position.toFixed(1) },
];

export const LANDING_PAGE_ROWS: readonly LandingPageRow[] = [];

/* ---------------------------- Service pages ------------------------------ */

export interface ServicePageRow {
  service: string;
  path: string;
  clicks: number;
  impressions: number;
  ctr: number;
}

export const SERVICE_PAGE_COLUMNS: readonly DataTableColumn<ServicePageRow>[] = [
  {
    key: "service",
    header: "Service page",
    width: "38%",
    render: (row) => <span className="text-[#E4E4E7]">{row.service}</span>,
  },
  {
    key: "path",
    header: "Path",
    width: "34%",
    render: (row) => <span className="text-[#71717A]">{row.path}</span>,
  },
  { key: "clicks", header: "Clicks", align: "right" },
  { key: "impressions", header: "Impressions", align: "right" },
  { key: "ctr", header: "CTR", align: "right", render: (row) => `${row.ctr.toFixed(2)}%` },
];

export const SERVICE_PAGE_ROWS: readonly ServicePageRow[] = [];

/* ------------------------ Pages needing improvement ---------------------- */

export type ImprovementPriority = "High" | "Medium" | "Low";

export interface ImprovementRow {
  page: string;
  issue: string;
  priority: ImprovementPriority;
}

export const IMPROVEMENT_COLUMNS: readonly DataTableColumn<ImprovementRow>[] = [
  {
    key: "page",
    header: "Page",
    width: "40%",
    render: (row) => <span className="text-[#E4E4E7]">{row.page}</span>,
  },
  {
    key: "issue",
    header: "Issue",
    width: "44%",
    render: (row) => <span className="text-[#A1A1AA]">{row.issue}</span>,
  },
  { key: "priority", header: "Priority", align: "right" },
];

export const IMPROVEMENT_ROWS: readonly ImprovementRow[] = [];

/* ------------------------------- Channels -------------------------------- */

export interface ChannelRow {
  channel: string;
  sessions: number;
  users: number;
  engagementRate: number;
  conversions: number;
}

export const CHANNEL_COLUMNS: readonly DataTableColumn<ChannelRow>[] = [
  {
    key: "channel",
    header: "Channel",
    width: "30%",
    render: (row) => <span className="text-[#E4E4E7]">{row.channel}</span>,
  },
  { key: "sessions", header: "Sessions", align: "right" },
  { key: "users", header: "Users", align: "right" },
  {
    key: "engagementRate",
    header: "Engagement",
    align: "right",
    render: (row) => `${row.engagementRate.toFixed(1)}%`,
  },
  { key: "conversions", header: "Conversions", align: "right" },
];

export const CHANNEL_ROWS: readonly ChannelRow[] = [];
