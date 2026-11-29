import type { ComponentType } from "react";
import {
  DATA_SOURCES,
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
}

/**
 * A single KPI. With no connected integration `value` is `null`, which renders
 * an em dash rather than a fabricated number.
 */
export default function StatCard({
  label,
  value,
  format,
  source,
  icon: Icon,
  hint,
  className,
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

      {hint && <p className="mt-2 text-[10px] leading-relaxed text-[#52525B]">{hint}</p>}
    </article>
  );
}
