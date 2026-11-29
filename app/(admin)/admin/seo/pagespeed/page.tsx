import type { Metadata } from "next";
import ConnectionPanel from "@/components/admin/dashboard/ConnectionPanel";
import PageHeader from "@/components/admin/dashboard/PageHeader";
import Panel from "@/components/admin/dashboard/Panel";

export const metadata: Metadata = { title: "PageSpeed" };

const VITALS = [
  { short: "LCP", metric: "Largest Contentful Paint", target: "≤ 2.5 s" },
  { short: "INP", metric: "Interaction to Next Paint", target: "≤ 200 ms" },
  { short: "CLS", metric: "Cumulative Layout Shift", target: "≤ 0.1" },
];

const LIGHTHOUSE = ["Performance", "Accessibility", "Best practices", "SEO"];

export default function PageSpeedPage() {
  return (
    <div className="space-y-7 sm:space-y-9">
      <PageHeader
        eyebrow="PageSpeed Insights"
        title="PageSpeed"
        description="Field and lab performance for key Glosprint templates, measured by Google."
      />

      <ConnectionPanel source="psi" compact />

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel
          title="Core Web Vitals · Mobile"
          description="Google field data for the selected templates."
          status="not-connected"
        >
          <ul className="divide-y divide-[#1F1F23]">
            {VITALS.map((vital) => (
              <li
                key={vital.short}
                className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="text-xs text-[#E4E4E7]">{vital.metric}</p>
                  <p className="mt-0.5 text-[9px] uppercase tracking-[0.14em] text-[#52525B]">
                    {vital.short} · good target {vital.target}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-[#3F3F46]">—</p>
                  <p className="text-[9px] uppercase tracking-[0.14em] text-[#52525B]">
                    Not measured
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          title="Lighthouse scores"
          description="Lab audit, mobile strategy."
          status="not-connected"
        >
          <div className="grid grid-cols-2 gap-3">
            {LIGHTHOUSE.map((score) => (
              <div
                key={score}
                className="rounded-xs border border-[#1F1F23] bg-[#0F0F12] p-3 text-center"
              >
                <p className="text-lg font-light text-[#3F3F46]">—</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-[#52525B]">
                  {score}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[10px] leading-relaxed text-[#52525B]">
            Scores are filled from the PageSpeed Insights API. Until a key is configured
            this panel stays blank rather than showing cached or sample results.
          </p>
        </Panel>
      </div>
    </div>
  );
}
