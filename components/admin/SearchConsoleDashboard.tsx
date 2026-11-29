"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertCircle } from "lucide-react";
import type {
  GscMetricSet,
  GscRow,
  SearchConsoleReport,
} from "@/lib/admin/search-console";

type DatePreset = "7d" | "28d" | "3m" | "6m" | "custom";
type Selection = {
  range: DatePreset;
  startDate?: string;
  endDate?: string;
};
type ApiFailure = { code: string; error: string };
type ReportRequestState =
  | { endpoint: string; report: SearchConsoleReport }
  | { endpoint: string; failure: ApiFailure };

const PRESETS: { value: DatePreset; label: string }[] = [
  { value: "7d", label: "Last 7 days" },
  { value: "28d", label: "Last 28 days" },
  { value: "3m", label: "Last 3 months" },
  { value: "6m", label: "Last 6 months" },
  { value: "custom", label: "Custom range" },
];

const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00.000Z`));
}

function formatMetric(value: number | null, metric: keyof GscMetricSet): string {
  if (value === null || !Number.isFinite(value)) return "—";
  if (metric === "ctr") return `${(value * 100).toFixed(2)}%`;
  if (metric === "position") return value.toFixed(1);
  return numberFormat.format(value);
}

function formatChange(
  current: number | null,
  previous: number | null,
  metric: keyof GscMetricSet
): string {
  if (current === null || previous === null) return "No comparison data";
  if (metric === "ctr") {
    const change = (current - previous) * 100;
    return `${change > 0 ? "+" : ""}${change.toFixed(2)} percentage points`;
  }
  if (metric === "position") {
    const change = current - previous;
    return `${change > 0 ? "+" : ""}${change.toFixed(1)} positions`;
  }
  if (previous === 0) return current === 0 ? "No change" : "No prior activity";
  const change = ((current - previous) / previous) * 100;
  return `${change > 0 ? "+" : ""}${change.toFixed(1)}%`;
}

function MetricCard({
  label,
  metric,
  current,
  previous,
}: {
  label: string;
  metric: keyof GscMetricSet;
  current: GscMetricSet | null;
  previous: GscMetricSet | null;
}) {
  const currentValue = current?.[metric] ?? null;
  const previousValue = previous?.[metric] ?? null;
  return (
    <article className="rounded-xs border border-[#27272A] bg-[#141416] p-4 sm:p-5">
      <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA]">
        {label}
      </h2>
      <p className="mt-3 text-2xl font-light tracking-tight text-white">
        {formatMetric(currentValue, metric)}
      </p>
      <p className="mt-2 text-[10px] leading-relaxed text-[#71717A]">
        Previous period: {formatMetric(previousValue, metric)}
        <span className="block text-[#A1A1AA]">
          {formatChange(currentValue, previousValue, metric)}
          {metric === "position" && currentValue !== null && previousValue !== null
            ? currentValue < previousValue
              ? " (improved)"
              : currentValue > previousValue
                ? " (declined)"
                : ""
            : ""}
        </span>
      </p>
    </article>
  );
}

function TrendChart({ rows }: { rows: GscRow[] }) {
  const points = rows
    .map((row) => ({ date: row.keys[0] ?? "", clicks: row.clicks }))
    .filter((point) => point.date)
    .sort((a, b) => a.date.localeCompare(b.date));
  const width = 720;
  const height = 220;
  const padding = { top: 14, right: 12, bottom: 30, left: 12 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const max = Math.max(...points.map((point) => point.clicks), 1);
  const coordinates = points.map((point, index) => ({
    x:
      padding.left +
      (points.length <= 1 ? plotWidth / 2 : (index / (points.length - 1)) * plotWidth),
    y: padding.top + plotHeight - (point.clicks / max) * plotHeight,
    ...point,
  }));
  const ticks =
    points.length <= 1 ? [0] : [0, Math.floor((points.length - 1) / 2), points.length - 1];

  if (points.length === 0) {
    return (
      <div className="flex min-h-44 items-center justify-center text-xs text-[#71717A]">
        No daily click data for this period.
      </div>
    );
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full"
      role="img"
      aria-label="Daily Google Search clicks"
    >
      {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
        <line
          key={ratio}
          x1={padding.left}
          x2={width - padding.right}
          y1={padding.top + plotHeight * ratio}
          y2={padding.top + plotHeight * ratio}
          stroke="#27272A"
        />
      ))}
      {coordinates.length > 1 && (
        <polyline
          points={coordinates.map((point) => `${point.x},${point.y}`).join(" ")}
          fill="none"
          stroke="#D4AF37"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {coordinates.map((point) => (
        <circle key={point.date} cx={point.x} cy={point.y} r="2.5" fill="#D4AF37">
          <title>{`${point.date}: ${numberFormat.format(point.clicks)} clicks`}</title>
        </circle>
      ))}
      {ticks.map((index) => {
        const point = points[index];
        if (!point) return null;
        const x =
          padding.left +
          (points.length <= 1 ? plotWidth / 2 : (index / (points.length - 1)) * plotWidth);
        return (
          <text
            key={point.date}
            x={x}
            y={height - 7}
            textAnchor={index === 0 ? "start" : index === points.length - 1 ? "end" : "middle"}
            fill="#71717A"
            fontSize="10"
          >
            {formatDate(point.date)}
          </text>
        );
      })}
    </svg>
  );
}

function DailyPerformanceTable({ rows }: { rows: GscRow[] }) {
  const visibleRows = [...rows]
    .sort((a, b) => (b.keys[0] ?? "").localeCompare(a.keys[0] ?? ""))
    .slice(0, 10);

  return (
    <section className="overflow-hidden rounded-xs border border-[#27272A] bg-[#0A0A0C]">
      <div className="border-b border-[#1F1F23] px-4 py-3.5">
        <h2 className="text-sm font-medium text-white">Daily performance</h2>
        <p className="mt-1 text-[10px] text-[#71717A]">
          Search Console daily metrics; dates without returned rows are not filled with estimates.
        </p>
      </div>
      {visibleRows.length ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-xs">
            <thead className="text-[9px] uppercase tracking-[0.14em] text-[#71717A]">
              <tr>
                <th className="px-4 py-2.5 font-medium">Date</th>
                <th className="px-3 py-2.5 text-right font-medium">Clicks</th>
                <th className="px-3 py-2.5 text-right font-medium">Impressions</th>
                <th className="px-3 py-2.5 text-right font-medium">CTR</th>
                <th className="px-4 py-2.5 text-right font-medium">Avg. position</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F1F23]">
              {visibleRows.map((row, index) => (
                <tr key={`${row.keys[0]}-${index}`} className="text-[#A1A1AA]">
                  <td className="px-4 py-3 text-white">
                    {row.keys[0] ? formatDate(row.keys[0]) : "—"}
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums">{numberFormat.format(row.clicks)}</td>
                  <td className="px-3 py-3 text-right tabular-nums">
                    {numberFormat.format(row.impressions)}
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums">
                    {(row.ctr * 100).toFixed(2)}%
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{row.position.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="px-4 py-8 text-center text-xs text-[#71717A]">
          No daily performance rows were returned for this period.
        </p>
      )}
      <p className="border-t border-[#1F1F23] px-4 py-2 text-[9px] text-[#52525B]">
        Showing up to 10 recent dates; the API request is capped at 500 daily rows.
      </p>
    </section>
  );
}

function DataTable({
  title,
  description,
  dimensionLabel,
  rows,
}: {
  title: string;
  description: string;
  dimensionLabel: string;
  rows: GscRow[];
}) {
  const visibleRows = rows.slice(0, 10);
  return (
    <section className="min-w-0 overflow-hidden rounded-xs border border-[#27272A] bg-[#0A0A0C]">
      <div className="border-b border-[#27272A] px-4 py-3.5">
        <h2 className="text-sm font-medium text-white">{title}</h2>
        <p className="mt-1 text-[10px] text-[#71717A]">{description}</p>
      </div>
      {visibleRows.length ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-xs">
            <thead className="text-[9px] uppercase tracking-[0.14em] text-[#71717A]">
              <tr>
                <th className="px-4 py-2.5 font-medium">{dimensionLabel}</th>
                <th className="px-3 py-2.5 text-right font-medium">Clicks</th>
                <th className="px-3 py-2.5 text-right font-medium">Impressions</th>
                <th className="px-4 py-2.5 text-right font-medium">Avg. position</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F1F23]">
              {visibleRows.map((row, index) => (
                <tr key={`${row.keys.join("-")}-${index}`} className="text-[#A1A1AA]">
                  <td className="max-w-[260px] truncate px-4 py-3 text-white" title={row.keys[0]}>
                    {row.keys[0] || "(not set)"}
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums">
                    {numberFormat.format(row.clicks)}
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums">
                    {numberFormat.format(row.impressions)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{row.position.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="px-4 py-8 text-center text-xs text-[#71717A]">
          No {title.toLowerCase()} data was returned for this period.
        </p>
      )}
      <p className="border-t border-[#1F1F23] px-4 py-2 text-[9px] text-[#52525B]">
        Showing up to 10 rows; the API request is capped at 100 rows.
      </p>
    </section>
  );
}

export default function SearchConsoleDashboard() {
  const [selection, setSelection] = useState<Selection>({ range: "28d" });
  const [selectedRange, setSelectedRange] = useState<DatePreset>("28d");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [requestState, setRequestState] = useState<ReportRequestState | null>(null);
  const [lastSuccessfulUpdate, setLastSuccessfulUpdate] = useState<string | null>(null);

  const endpoint = useMemo(() => {
    const params = new URLSearchParams({ range: selection.range });
    if (selection.range === "custom") {
      if (selection.startDate) params.set("startDate", selection.startDate);
      if (selection.endDate) params.set("endDate", selection.endDate);
    }
    return `/api/admin/search-console?${params.toString()}`;
  }, [selection]);

  const loading = requestState?.endpoint !== endpoint;
  const report =
    requestState?.endpoint === endpoint && "report" in requestState
      ? requestState.report
      : null;
  const failure =
    requestState?.endpoint === endpoint && "failure" in requestState
      ? requestState.failure
      : null;

  useEffect(() => {
    const controller = new AbortController();
    fetch(endpoint, { credentials: "same-origin", cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        const body = (await response.json()) as
          | { ok: true; report: SearchConsoleReport }
          | { ok: false; code: string; error: string };
        if (!response.ok || !body.ok) {
          throw {
            code: body.ok ? "upstream" : body.code,
            error: body.ok ? "The Search Console report could not be loaded." : body.error,
          } satisfies ApiFailure;
        }
        setLastSuccessfulUpdate(body.report.updatedAt);
        setRequestState({ endpoint, report: body.report });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        if (
          error &&
          typeof error === "object" &&
          "error" in error &&
          typeof error.error === "string"
        ) {
          setRequestState({
            endpoint,
            failure: {
              code: "code" in error && typeof error.code === "string" ? error.code : "upstream",
              error: error.error,
            },
          });
        } else {
          setRequestState({
            endpoint,
            failure: {
              code: "upstream",
              error: "Could not load the Search Console report. Check your connection and retry.",
            },
          });
        }
      })
    return () => controller.abort();
  }, [endpoint]);

  function applyCustomRange() {
    if (customStart && customEnd) {
      setSelection({ range: "custom", startDate: customStart, endDate: customEnd });
    }
  }

  const hasData = Boolean(
    report &&
      (report.current.totals ||
        report.current.daily.length ||
        report.current.queries.length ||
        report.current.pages.length ||
        report.current.countries.length ||
        report.current.devices.length)
  );
  const lastUpdated = lastSuccessfulUpdate
    ? new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(lastSuccessfulUpdate))
    : null;

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
          Search performance
        </p>
        <h1 className="text-2xl font-light text-white sm:text-3xl">Google Search Console</h1>
        <p className="max-w-3xl text-sm font-light leading-relaxed text-[#A1A1AA]">
          Search clicks and visibility reported by Google for the verified property. Search
          Console data is delayed, typically by a few days; the date range ends at the latest
          available reporting date.
        </p>
      </header>

      <section className="flex flex-col gap-3 rounded-xs border border-[#27272A] bg-[#0A0A0C] p-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex flex-col gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#71717A]">
            Date range
            <select
              value={selectedRange}
              onChange={(event) => {
                const range = event.target.value as DatePreset;
                setSelectedRange(range);
                if (range !== "custom") setSelection({ range });
              }}
              className="h-9 min-w-36 rounded-xs border border-[#3F3F46] bg-[#141416] px-2.5 text-xs normal-case tracking-normal text-white outline-none focus:border-[#D4AF37]"
            >
              {PRESETS.map((preset) => (
                <option key={preset.value} value={preset.value}>
                  {preset.label}
                </option>
              ))}
            </select>
          </label>
          {selection.range === "custom" && (
            <>
              <label className="flex flex-col gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#71717A]">
                Start date
                <input
                  type="date"
                  value={customStart}
                  max={report?.dateRange.latestAvailableDate}
                  onChange={(event) => setCustomStart(event.target.value)}
                  className="h-9 rounded-xs border border-[#3F3F46] bg-[#141416] px-2.5 text-xs text-white outline-none focus:border-[#D4AF37]"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#71717A]">
                End date
                <input
                  type="date"
                  value={customEnd}
                  max={report?.dateRange.latestAvailableDate}
                  onChange={(event) => setCustomEnd(event.target.value)}
                  className="h-9 rounded-xs border border-[#3F3F46] bg-[#141416] px-2.5 text-xs text-white outline-none focus:border-[#D4AF37]"
                />
              </label>
              <button
                type="button"
                onClick={applyCustomRange}
                disabled={!customStart || !customEnd}
                className="h-9 rounded-xs border border-[#D4AF37]/50 px-3 text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Apply
              </button>
            </>
          )}
        </div>
        <div className="flex items-center gap-3 sm:justify-end">
          <p aria-live="polite" className="text-[10px] text-[#71717A]">
            {loading
              ? "Loading Search Console data…"
              : lastUpdated
                ? `Last successful update: ${lastUpdated}`
                : ""}
          </p>
        </div>
      </section>

      {report && (
        <p className="text-[10px] text-[#71717A]">
          Reporting period:{" "}
          <span className="text-[#A1A1AA]">
            {formatDate(report.dateRange.startDate)} – {formatDate(report.dateRange.endDate)}
          </span>
          {" · "}Compared with{" "}
          <span className="text-[#A1A1AA]">
            {formatDate(report.dateRange.previousStartDate)} –{" "}
            {formatDate(report.dateRange.previousEndDate)}
          </span>
        </p>
      )}

      {failure && (
        <div
          role="alert"
          className={`flex items-start gap-3 rounded-xs border p-4 ${
            failure.code === "permission"
              ? "border-amber-500/30 bg-amber-500/5"
              : "border-red-500/30 bg-red-500/5"
          }`}
        >
          <AlertCircle
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              failure.code === "permission" ? "text-amber-400" : "text-red-400"
            }`}
          />
          <div>
            <p className="text-xs font-medium text-white">
              {failure.code === "configuration"
                ? "Setup required"
                : failure.code === "permission"
                  ? "Search Console permission required"
                  : failure.code === "quota"
                    ? "Google API quota reached"
                    : failure.code === "invalid_request"
                      ? "Invalid date range"
                      : "Search Console unavailable"}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{failure.error}</p>
          </div>
        </div>
      )}

      {loading && !report && !failure && (
        <div
          role="status"
          className="rounded-xs border border-[#27272A] bg-[#0A0A0C] px-5 py-12 text-center text-sm text-[#A1A1AA]"
        >
          Loading live Search Console data…
        </div>
      )}

      {!loading && report && !hasData && (
        <div className="rounded-xs border border-dashed border-[#3F3F46] bg-[#0A0A0C] px-5 py-12 text-center">
          <p className="text-sm font-medium text-white">No Search Console data for this period</p>
          <p className="mt-2 text-xs text-[#71717A]">
            Google returned no rows for the selected dates. Try another range or check the
            verified property in Search Console.
          </p>
        </div>
      )}

      {report && hasData && (
        <>
          <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              label="Total clicks"
              metric="clicks"
              current={report.current.totals}
              previous={report.previous.totals}
            />
            <MetricCard
              label="Total impressions"
              metric="impressions"
              current={report.current.totals}
              previous={report.previous.totals}
            />
            <MetricCard
              label="Average CTR"
              metric="ctr"
              current={report.current.totals}
              previous={report.previous.totals}
            />
            <MetricCard
              label="Average position"
              metric="position"
              current={report.current.totals}
              previous={report.previous.totals}
            />
          </section>

          <section className="rounded-xs border border-[#27272A] bg-[#0A0A0C]">
            <div className="border-b border-[#27272A] px-4 py-3.5">
              <h2 className="text-sm font-medium text-white">Daily performance trends</h2>
              <p className="mt-1 text-[10px] text-[#71717A]">Google Search clicks by day</p>
            </div>
            <div className="p-3 sm:p-5">
              <TrendChart rows={report.current.daily} />
            </div>
          </section>

          <DailyPerformanceTable rows={report.current.daily} />

          <div className="grid gap-4 xl:grid-cols-2">
            <DataTable
              title="Search queries"
              description="Queries that brought users to your property"
              dimensionLabel="Query"
              rows={report.current.queries}
            />
            <DataTable
              title="Top pages"
              description="Pages shown in Google Search results"
              dimensionLabel="Page"
              rows={report.current.pages}
            />
            <DataTable
              title="Country performance"
              description="Search performance by country"
              dimensionLabel="Country"
              rows={report.current.countries}
            />
            <DataTable
              title="Device performance"
              description="Search performance by device category"
              dimensionLabel="Device"
              rows={report.current.devices}
            />
          </div>
        </>
      )}
    </div>
  );
}
