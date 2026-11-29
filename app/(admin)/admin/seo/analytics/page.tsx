import type { Metadata } from "next";
import ChartPanel from "@/components/admin/dashboard/ChartPanel";
import ConnectionPanel from "@/components/admin/dashboard/ConnectionPanel";
import DataTable from "@/components/admin/dashboard/DataTable";
import MetricGrid from "@/components/admin/dashboard/MetricGrid";
import PageHeader from "@/components/admin/dashboard/PageHeader";
import Panel from "@/components/admin/dashboard/Panel";
import { CHANNEL_COLUMNS, CHANNEL_ROWS } from "@/components/admin/dashboard/tables";
import {
  DASHBOARD_SETTINGS_HREF,
  getDateRangeLabel,
  getMetricsBySource,
  parseDateRange,
  type DashboardSearchParams,
} from "@/lib/admin/dashboard";

export const metadata: Metadata = { title: "Google Analytics" };

const CONNECT_GA4 = { label: "Connect Google Analytics", href: DASHBOARD_SETTINGS_HREF };

export default async function AnalyticsPage({
  searchParams,
}: {
  searchParams: DashboardSearchParams;
}) {
  const range = parseDateRange((await searchParams).range);
  const rangeLabel = getDateRangeLabel(range);

  return (
    <div className="space-y-7 sm:space-y-9">
      <PageHeader
        eyebrow="GA4"
        title="Google Analytics"
        description="Organic users, engagement and conversions from Google Analytics 4, plus how channels compare."
        range={range}
      />

      <ConnectionPanel source="ga4" />

      <MetricGrid metrics={getMetricsBySource("ga4")} />

      <div className="grid gap-4 xl:grid-cols-2">
        <ChartPanel
          title="Organic users over time"
          description="Daily users from organic search."
          source="ga4"
          rangeLabel={rangeLabel}
        />
        <ChartPanel
          title="Traffic source comparison"
          description="Sessions by acquisition channel."
          source="ga4"
          variant="bar"
          rangeLabel={rangeLabel}
        />
      </div>

      <Panel
        title="Channel performance"
        description={`Sessions, users, engagement and conversions by channel · ${rangeLabel}`}
        status="not-connected"
      >
        <DataTable
          columns={CHANNEL_COLUMNS}
          rows={CHANNEL_ROWS}
          getRowKey={(row) => row.channel}
          emptyMessage="No channel data yet. Connect the GA4 property to compare acquisition sources."
          emptyAction={CONNECT_GA4}
          caption="Channel performance"
        />
      </Panel>
    </div>
  );
}
