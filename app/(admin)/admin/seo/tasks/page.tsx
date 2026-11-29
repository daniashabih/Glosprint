import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Inbox } from "lucide-react";
import EmptyState from "@/components/admin/dashboard/EmptyState";
import PageHeader from "@/components/admin/dashboard/PageHeader";
import Panel, { StatusPill } from "@/components/admin/dashboard/Panel";
import {
  DASHBOARD_SETTINGS_HREF,
  DATA_SOURCES,
  DATA_SOURCE_ORDER,
} from "@/lib/admin/dashboard";

export const metadata: Metadata = { title: "SEO Tasks" };

export default function SeoTasksPage() {
  return (
    <div className="space-y-7 sm:space-y-9">
      <PageHeader
        eyebrow="Workflow"
        title="SEO tasks"
        description="Follow-up work generated from search, analytics and performance findings."
      />

      <Panel title="Open tasks" description="Nothing is scheduled right now.">
        <EmptyState
          icon={Inbox}
          title="No SEO tasks yet"
          description="Task tracking is not enabled in this phase: nothing is stored and nothing is scheduled. Tasks will appear here once the data layer is connected."
        />
      </Panel>

      <Panel
        title="Integration setup checklist"
        description="The real work waiting before any metric can appear."
      >
        <ul className="divide-y divide-[#1F1F23]">
          {DATA_SOURCE_ORDER.map((sourceId) => {
            const source = DATA_SOURCES[sourceId];

            return (
              <li
                key={source.id}
                className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-medium text-white">{source.label}</p>
                    <StatusPill status="not-connected" />
                  </div>
                  <p className="mt-1 text-[10px] leading-relaxed text-[#71717A]">
                    {source.envVars.join(" · ")}
                  </p>
                </div>
                <Link
                  href={DASHBOARD_SETTINGS_HREF}
                  className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:text-[#F3E5AB]"
                >
                  Open setup
                  <ArrowRight className="h-3 w-3" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      </Panel>
    </div>
  );
}
