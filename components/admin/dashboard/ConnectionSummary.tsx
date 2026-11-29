import Link from "next/link";
import { ArrowRight, PlugZap } from "lucide-react";
import {
  DASHBOARD_SETTINGS_HREF,
  DATA_SOURCES,
  DATA_SOURCE_ORDER,
} from "@/lib/admin/dashboard";
import { StatusPill } from "./Panel";

const SOURCE_STATUS = {
  gsc: { status: "pending" as const, href: "/admin/seo/search-console", label: "Open report" },
  ga4: { status: "not-connected" as const, href: "/admin/seo/analytics" },
  psi: { status: "not-connected" as const, href: "/admin/seo/pagespeed" },
};

/**
 * The Search Console integration has its own live report; other source cards
 * remain empty until their separate integrations are configured.
 */
export default function ConnectionSummary() {
  return (
    <section
      aria-label="Integration status"
      className="flex flex-col gap-4 rounded-xs border border-[#D4AF37]/25 bg-[#0D0C08] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="flex min-w-0 items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xs border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]">
          <PlugZap className="h-4 w-4" aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
            Search Console reporting is available
          </p>
          <p className="mt-1 max-w-2xl text-[11px] leading-relaxed text-[#A1A1AA]">
            Open the Search Console report for real Google search performance.
            Configure its server-side credentials and property access if setup
            is still required. GA4 and PageSpeed remain separate integrations.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {DATA_SOURCE_ORDER.map((source) => (
          <Link
            key={source}
            href={SOURCE_STATUS[source].href}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#0A0A0C] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-[#A1A1AA] transition-colors hover:border-[#D4AF37]/40 hover:text-[#F3E5AB]"
          >
            {DATA_SOURCES[source].shortLabel}
            <StatusPill
              status={SOURCE_STATUS[source].status}
              label={source === "gsc" ? SOURCE_STATUS.gsc.label : undefined}
              className="border-0 bg-transparent px-0"
            />
          </Link>
        ))}
        <Link
          href={DASHBOARD_SETTINGS_HREF}
          className="inline-flex items-center gap-1.5 px-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:text-[#F3E5AB]"
        >
          Setup
          <ArrowRight className="h-3 w-3" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
