import type { ComponentType } from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import {
  DATA_SOURCES,
  formatMetricChange,
  formatMetricValue,
  type DataSourceId,
  type MetricFormat,
} from "@/lib/admin/dashboard";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number | null;
  format: MetricFormat;
  source: DataSourceId;
  icon: ComponentType<{ className?: string }>;
  hint?: string;
  className?: string;
  /** Previous-period value. Omitted means no comparison is rendered. */
  previous?: number | null;
}

function ChangeIndicator({
  current,
  previous,
  format,
}: {
  current: number | null;
  previous: number | null;
  format: MetricFormat;
}) {
  const change = formatMetricChange(current, previous, format);
  if (!change) {
    return <span className="text-[#52525B]">No comparison data</span>;
  }

  const delta = (current ?? 0) - (previous ?? 0);
  const Icon = delta === 0 ? Minus : delta > 0 ? ArrowUpRight : ArrowDownRight;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1",
        delta > 0 ? "text-[#D4AF37]" : delta < 0 ? "text-[#A1A1AA]" : "text-[#52525B]"
      )}
    >
      <Icon className="h-3 w-3" aria-hidden />
      {change}
    </span>
  );
}

/**
 * A single KPI. With no connected integration `value` is `null`, which renders
 * an em dash rather than a fabricated number. Supplying `previous` adds the
 * previous-period comparison line.
 */
export default function StatCard({
  label,
  value,
  format,
  source,
  icon: Icon,
  hint,
  className,
  previous,
}: StatCardProps) {
  const unavailable = value === null;

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-xs border border-[#27272A] bg-[#0F0F12] p-4 transition-colors hover:border-[#3F3F46] sm:p-5",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#71717A]">
            {label}
          </p>
          <p
            className={cn(
              "mt-3 text-[26px] leading-none font-light tabular-nums tracking-tight",
              unavailable ? "text-[#3F3F46]" : "text-white"
            )}
          >
            {formatMetricValue(value, format)}
          </p>
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xs border border-[#27272A] bg-[#141416] text-[#71717A] transition-colors group-hover:border-[#D4AF37]/35 group-hover:text-[#D4AF37]">
          <Icon className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#1F1F23] pt-2.5">
        <span className="truncate text-[9px] font-medium uppercase tracking-[0.14em] text-[#52525B]">
          {DATA_SOURCES[source].shortLabel}
        </span>
        <span
          className={cn(
            "shrink-0 text-[9px] font-medium uppercase tracking-[0.14em]",
            unavailable ? "text-[#52525B]" : "text-[#D4AF37]"
          )}
          title={unavailable ? DATA_SOURCES[source].label + " is not connected yet" : undefined}
        >
          {unavailable ? "No data" : "Live"}
        </span>
      </div>

      {previous !== undefined && (
        <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px] leading-relaxed text-[#71717A]">
          <ChangeIndicator current={value} previous={previous} format={format} />
          <span className="text-[#52525B]">vs previous period</span>
        </p>
      )}

      {hint && <p className="mt-2 text-[10px] leading-relaxed text-[#52525B]">{hint}</p>}
    </article>
  );
}
