import Link from "next/link";
import { ArrowRight, PlugZap } from "lucide-react";
import {
  DASHBOARD_SETTINGS_HREF,
  DATA_SOURCES,
  type DataSourceId,
} from "@/lib/admin/dashboard";
import { cn } from "@/lib/utils";
import { StatusPill } from "./Panel";

interface ConnectionPanelProps {
  source: DataSourceId;
  compact?: boolean;
  className?: string;
}

/**
 * Disconnected-account state for a single Google source: what the source
 * powers, the exact setup steps, the environment variables it needs and where
 * to finish the setup. Rendered instead of empty tables and charts.
 */
export default function ConnectionPanel({
  source,
  compact = false,
  className,
}: ConnectionPanelProps) {
  const integration = DATA_SOURCES[source];

  return (
    <section
      aria-label={`${integration.label} connection`}
      className={cn(
        "relative overflow-hidden rounded-xs border border-[#D4AF37]/25 bg-[#0D0C08] p-4 sm:p-5",
        className
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xs border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]">
          <PlugZap className="h-4 w-4" aria-hidden />
        </span>

        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm font-medium text-white">
              Connect {integration.label}
            </h2>
            <StatusPill status="not-connected" />
          </div>

          <p className="max-w-3xl text-[11px] leading-relaxed text-[#A1A1AA]">
            {integration.summary}
          </p>

          {!compact && (
            <ol className="space-y-1.5">
              {integration.setupSteps.map((step, index) => (
                <li
                  key={step}
                  className="flex gap-2.5 text-[11px] leading-relaxed text-[#A1A1AA]"
                >
                  <span className="mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#3F3F46] text-[9px] text-[#D4AF37]">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            {integration.envVars.map((envVar) => (
              <code
                key={envVar}
                className="rounded-xs border border-[#27272A] bg-[#141416] px-1.5 py-0.5 font-mono text-[10px] text-[#A1A1AA]"
              >
                {envVar}
              </code>
            ))}
          </div>

          <Link
            href={DASHBOARD_SETTINGS_HREF}
            className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:text-[#F3E5AB]"
          >
            View setup checklist
            <ArrowRight className="h-3 w-3" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
