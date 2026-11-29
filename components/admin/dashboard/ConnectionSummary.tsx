import Link from "next/link";
import { ArrowRight, ExternalLink, PlugZap } from "lucide-react";
import {
  DASHBOARD_SETTINGS_HREF,
  DATA_SOURCES,
  DATA_SOURCE_ORDER,
} from "@/lib/admin/dashboard";
import { StatusPill } from "./Panel";

const SOURCE_STATUS = {
  gsc: { status: "not-connected" as const, href: "/admin/seo/search-performance" },
  ga4: { status: "not-connected" as const, href: "/admin/seo/analytics" },
  psi: { status: "not-connected" as const, href: "/admin/seo/pagespeed" },
};

/**
 * Overview banner that states plainly that Google data is not connected and
 * links each source to its section and to the setup checklist.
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
            Google data is not connected
          </p>
          <p className="mt-1 max-w-2xl text-[11px] leading-relaxed text-[#A1A1AA]">
            Every card, chart and table shows a placeholder until Search Console,
            GA4 and PageSpeed Insights are linked. Nothing on this dashboard is
            estimated or simulated.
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
            <StatusPill status="not-connected" className="border-0 bg-transparent px-0" />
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

export function SitemapLinks() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {[
        { href: "/sitemap.xml", label: "/sitemap.xml" },
        { href: "/robots.txt", label: "/robots.txt" },
      ].map((item) => (
        <a
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xs border border-[#27272A] bg-[#141416] px-2.5 py-1.5 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-[#D4AF37]/40 hover:text-[#F3E5AB]"
        >
          {item.label}
          <ExternalLink className="h-3 w-3" aria-hidden />
        </a>
      ))}
    </div>
  );
}
