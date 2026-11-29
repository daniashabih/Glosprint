import Link from "next/link";
import { ArrowRight, CircleDashed, Inbox, PlugZap } from "lucide-react";
import {
  DASHBOARD_SETTINGS_HREF,
  DATA_SOURCES,
  GOOGLE_INTEGRATIONS_ENABLED,
  type DataSourceId,
} from "@/lib/admin/dashboard";
import { cn } from "@/lib/utils";
import { StatusPill } from "./Panel";

export interface ChartPoint {
  label: string;
  value: number;
}

export interface ChartSeries {
  label: string;
  points: readonly ChartPoint[];
  color?: string;
}

const CHART_COLORS = ["#D4AF37", "#F3E5AB", "#A1A1AA", "#71717A"] as const;

const WIDTH = 720;
const HEIGHT = 240;
const PADDING = { top: 16, right: 10, bottom: 30, left: 10 };
const PLOT_WIDTH = WIDTH - PADDING.left - PADDING.right;
const PLOT_HEIGHT = HEIGHT - PADDING.top - PADDING.bottom;
const BASELINE = PADDING.top + PLOT_HEIGHT;

function toCoordinates(points: readonly ChartPoint[], min: number, span: number) {
  return points.map((point, index) => ({
    x:
      PADDING.left +
      (points.length <= 1 ? PLOT_WIDTH / 2 : (index / (points.length - 1)) * PLOT_WIDTH),
    y: PADDING.top + PLOT_HEIGHT - ((point.value - min) / span) * PLOT_HEIGHT,
    label: point.label,
  }));
}

function Grid() {
  return (
    <g aria-hidden>
      {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
        <line
          key={ratio}
          x1={PADDING.left}
          x2={WIDTH - PADDING.right}
          y1={PADDING.top + PLOT_HEIGHT * ratio}
          y2={PADDING.top + PLOT_HEIGHT * ratio}
          stroke="#1F1F23"
          strokeWidth={1}
        />
      ))}
    </g>
  );
}

function LineChart({
  series,
  label,
}: {
  series: readonly ChartSeries[];
  label: string;
}) {
  const values = series.flatMap((item) => item.points.map((point) => point.value));
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = max - min || 1;

  const firstSeries = series[0];
  const firstCoordinates = firstSeries ? toCoordinates(firstSeries.points, min, span) : [];
  const ticks = firstSeries?.points ?? [];
  const tickIndexes =
    ticks.length <= 1 ? [0] : [0, Math.floor((ticks.length - 1) / 2), ticks.length - 1];

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full" role="img" aria-label={label}>
      <Grid />
      {firstCoordinates.length > 1 && (
        <polygon
          points={[
            `${firstCoordinates[0].x},${BASELINE}`,
            ...firstCoordinates.map((point) => `${point.x},${point.y}`),
            `${firstCoordinates[firstCoordinates.length - 1].x},${BASELINE}`,
          ].join(" ")}
          fill="rgba(212, 175, 55, 0.08)"
        />
      )}
      {series.map((item, index) => {
        const color = item.color ?? CHART_COLORS[index % CHART_COLORS.length];
        const coordinates = toCoordinates(item.points, min, span);
        return (
          <g key={item.label}>
            <polyline
              points={coordinates.map((point) => `${point.x},${point.y}`).join(" ")}
              fill="none"
              stroke={color}
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {coordinates.length === 1 && (
              <circle cx={coordinates[0].x} cy={coordinates[0].y} r={3} fill={color} />
            )}
            {coordinates.length > 0 && (
              <circle
                cx={coordinates[coordinates.length - 1].x}
                cy={coordinates[coordinates.length - 1].y}
                r={2.5}
                fill={color}
              />
            )}
          </g>
        );
      })}
      {tickIndexes.map((index, position) => {
        const point = ticks[index];
        if (!point) return null;
        const x =
          PADDING.left +
          (ticks.length <= 1 ? PLOT_WIDTH / 2 : (index / (ticks.length - 1)) * PLOT_WIDTH);
        return (
          <text
            key={`${point.label}-${index}`}
            x={x}
            y={HEIGHT - 8}
            textAnchor={position === 0 ? "start" : position === tickIndexes.length - 1 ? "end" : "middle"}
            fill="#52525B"
            fontSize={10}
          >
            {point.label}
          </text>
        );
      })}
    </svg>
  );
}

function BarChart({
  series,
  label,
}: {
  series: readonly ChartSeries[];
  label: string;
}) {
  const categories = series[0]?.points.map((point) => point.label) ?? [];
  const values = series.flatMap((item) => item.points.map((point) => point.value));
  const max = Math.max(...values, 1);

  const groupWidth = PLOT_WIDTH / Math.max(categories.length, 1);
  const barWidth = Math.min(42, (groupWidth * 0.62) / Math.max(series.length, 1));
  const barGap = 3;
  const groupInnerWidth = series.length * barWidth + (series.length - 1) * barGap;

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full" role="img" aria-label={label}>
      <Grid />
      {series.map((item, seriesIndex) => {
        const color = item.color ?? CHART_COLORS[seriesIndex % CHART_COLORS.length];
        return (
          <g key={item.label}>
            {item.points.map((point, pointIndex) => {
              const barHeight = (point.value / max) * PLOT_HEIGHT;
              const x =
                PADDING.left +
                groupWidth * pointIndex +
                (groupWidth - groupInnerWidth) / 2 +
                seriesIndex * (barWidth + barGap);
              return (
                <rect
                  key={`${item.label}-${point.label}`}
                  x={x}
                  y={BASELINE - barHeight}
                  width={barWidth}
                  height={Math.max(barHeight, 1)}
                  fill={color}
                  rx={1.5}
                />
              );
            })}
          </g>
        );
      })}
      {categories.map((category, index) => (
        <text
          key={category}
          x={PADDING.left + groupWidth * index + groupWidth / 2}
          y={HEIGHT - 10}
          textAnchor="middle"
          fill="#52525B"
          fontSize={9}
        >
          {category}
        </text>
      ))}
    </svg>
  );
}

interface ChartPanelProps {
  title: string;
  description?: string;
  source: DataSourceId;
  variant?: "line" | "bar";
  series?: readonly ChartSeries[];
  rangeLabel?: string;
  className?: string;
  /**
   * Overrides the global integration switch. A page whose own server-side data
   * source is live passes `true` here; with it false no chart is drawn.
   */
  connected?: boolean;
}

/**
 * Chart shell for a single metric or comparison. It renders an SVG only when
 * real points are supplied; with no Google integration it renders the
 * disconnected state and never invents a series.
 */
export default function ChartPanel({
  title,
  description,
  source,
  variant = "line",
  series = [],
  rangeLabel,
  className,
  connected: connectedOverride,
}: ChartPanelProps) {
  const integration = DATA_SOURCES[source];
  const populated = series.filter((item) => item.points.length > 0);
  const connected = connectedOverride ?? GOOGLE_INTEGRATIONS_ENABLED;
  const hasData = connected && populated.length > 0;
  const emptyDescription = connected
    ? `No ${integration.shortLabel} rows were returned for this period.`
    : `Connect ${integration.label} to chart this series. No placeholder values are shown.`;

  return (
    <section
      className={cn(
        "flex min-w-0 flex-col rounded-xs border border-[#27272A] bg-[#0A0A0C]",
        className
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#1F1F23] px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <h2 className="text-[13px] font-medium tracking-tight text-white">{title}</h2>
          {description && (
            <p className="mt-1 text-[11px] leading-relaxed text-[#71717A]">{description}</p>
          )}
        </div>
        <StatusPill status={connected ? (hasData ? "connected" : "pending") : "not-connected"} />
      </div>

      <div className="flex-1 p-4 sm:p-5">
        {hasData ? (
          <div className="space-y-3">
            <div className="w-full">
              {variant === "bar" ? (
                <BarChart series={populated} label={`${title} chart`} />
              ) : (
                <LineChart series={populated} label={`${title} chart`} />
              )}
            </div>
            {populated.length > 1 && (
              <ul className="flex flex-wrap items-center gap-4">
                {populated.map((item, index) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#71717A]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: item.color ?? CHART_COLORS[index % CHART_COLORS.length] }}
                    />
                    {item.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div className="relative flex min-h-[236px] items-center justify-center overflow-hidden rounded-xs border border-dashed border-[#27272A] bg-[#08080A] px-6 py-10">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #1B1B1F 1px, transparent 1px), linear-gradient(to bottom, #1B1B1F 1px, transparent 1px)",
                backgroundSize: "64px 48px",
              }}
            />
            <div className="relative z-10 max-w-[280px] text-center">
              <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-xs border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                {connected ? <Inbox className="h-4 w-4" /> : <PlugZap className="h-4 w-4" />}
              </span>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#71717A]">
                {connected ? "No data" : "Not connected"}
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-[#71717A]">
                {emptyDescription}
              </p>
              {!connected && (
                <Link
                  href={DASHBOARD_SETTINGS_HREF}
                  className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:text-[#F3E5AB]"
                >
                  Connect {integration.shortLabel}
                  <ArrowRight className="h-3 w-3" aria-hidden />
                </Link>
              )}
            </div>
          </div>
        )}

        <div className="mt-3 flex items-center justify-between gap-3 text-[9px] font-medium uppercase tracking-[0.14em] text-[#3F3F46]">
          <span className="inline-flex items-center gap-1.5">
            <CircleDashed className="h-2.5 w-2.5" aria-hidden />
            {integration.shortLabel}
          </span>
          {rangeLabel && <span>{rangeLabel}</span>}
        </div>
      </div>
    </section>
  );
}
