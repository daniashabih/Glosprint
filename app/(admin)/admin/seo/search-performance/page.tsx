import type { Metadata } from "next";
import ChartPanel from "@/components/admin/dashboard/ChartPanel";
import ConnectionPanel from "@/components/admin/dashboard/ConnectionPanel";
import DataTable from "@/components/admin/dashboard/DataTable";
import MetricGrid from "@/components/admin/dashboard/MetricGrid";
import PageHeader from "@/components/admin/dashboard/PageHeader";
import Panel from "@/components/admin/dashboard/Panel";
import {
  LANDING_PAGE_COLUMNS,
  LANDING_PAGE_ROWS,
  QUERY_COLUMNS,
  QUERY_ROWS,
} from "@/components/admin/dashboard/tables";
import {
  DASHBOARD_SETTINGS_HREF,
  getDateRangeLabel,
  getMetricsBySource,
  parseDateRange,
  type DashboardSearchParams,
} from "@/lib/admin/dashboard";

export const metadata: Metadata = { title: "Search Performance" };

const CONNECT_GSC = { label: "Connect Search Console", href: DASHBOARD_SETTINGS_HREF };

export default async function SearchPerformancePage({
  searchParams,
}: {
  searchParams: DashboardSearchParams;
}) {
  const range = parseDateRange((await searchParams).range);
  const rangeLabel = getDateRangeLabel(range);

  return (
    <div className="space-y-7 sm:space-y-9">
      <PageHeader
        eyebrow="Search Console"
        title="Search performance"
        description="Clicks, impressions, click-through rate and average position for the verified Glosprint property."
        range={range}
      />

      <ConnectionPanel source="gsc" />

      <MetricGrid metrics={getMetricsBySource("gsc")} />

      <div className="grid gap-4 xl:grid-cols-2">
        <ChartPanel
          title="Organic clicks over time"
          description="Daily clicks from Google Search results."
          source="gsc"
          rangeLabel={rangeLabel}
        />
        <ChartPanel
          title="Search impressions over time"
          description="Daily impressions across all queries."
          source="gsc"
          rangeLabel={rangeLabel}
        />
      </div>

      <Panel
        title="Top search queries"
        description={`Google Search Console · ${rangeLabel}`}
        status="not-connected"
      >
        <DataTable
          columns={QUERY_COLUMNS}
          rows={QUERY_ROWS}
          getRowKey={(row) => row.query}
          emptyMessage="No query data yet. Search Console is not connected, so this table has nothing to show."
          emptyAction={CONNECT_GSC}
          caption="Top search queries"
        />
      </Panel>

      <Panel
        title="Top landing pages"
        description={`Pages that received search clicks · ${rangeLabel}`}
        status="not-connected"
      >
        <DataTable
          columns={LANDING_PAGE_COLUMNS}
          rows={LANDING_PAGE_ROWS}
          getRowKey={(row) => row.page}
          emptyMessage="Landing-page performance appears here once Search Console is connected."
          emptyAction={CONNECT_GSC}
          caption="Top landing pages"
        />
      </Panel>
    </div>
  );
}
