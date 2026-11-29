import type { Metadata } from "next";
import ConnectionPanel from "@/components/admin/dashboard/ConnectionPanel";
import DataTable from "@/components/admin/dashboard/DataTable";
import PageHeader from "@/components/admin/dashboard/PageHeader";
import Panel from "@/components/admin/dashboard/Panel";
import { QUERY_COLUMNS, QUERY_ROWS } from "@/components/admin/dashboard/tables";
import {
  DASHBOARD_SETTINGS_HREF,
  getDateRangeLabel,
  parseDateRange,
  type DashboardSearchParams,
} from "@/lib/admin/dashboard";

export const metadata: Metadata = { title: "Keywords" };

const CONNECT_GSC = { label: "Connect Search Console", href: DASHBOARD_SETTINGS_HREF };

export default async function KeywordsPage({
  searchParams,
}: {
  searchParams: DashboardSearchParams;
}) {
  const range = parseDateRange((await searchParams).range);
  const rangeLabel = getDateRangeLabel(range);

  return (
    <div className="space-y-7 sm:space-y-9">
      <PageHeader
        eyebrow="Organic search"
        title="Keywords"
        description="Queries that surface Glosprint in Google, their click-through rate and where each one ranks."
        range={range}
      />

      <ConnectionPanel source="gsc" compact />

      <Panel
        title="Search queries"
        description={`Google Search Console · ${rangeLabel}`}
        status="not-connected"
      >
        <DataTable
          columns={QUERY_COLUMNS}
          rows={QUERY_ROWS}
          getRowKey={(row) => row.query}
          emptyMessage="No keywords to show yet. Query data will appear once Search Console is connected."
          emptyAction={CONNECT_GSC}
          caption="Search queries"
        />
      </Panel>

      <Panel
        title="Striking distance"
        description="Queries on page two or low on page one, ranked by impressions."
        status="not-connected"
      >
        <DataTable
          columns={QUERY_COLUMNS}
          rows={QUERY_ROWS}
          getRowKey={(row) => `${row.query}-striking`}
          emptyMessage="No opportunities to review. This view needs Search Console query data."
          emptyAction={CONNECT_GSC}
          caption="Striking distance queries"
        />
      </Panel>

      <p className="border-t border-[#1F1F23] pt-4 text-[10px] leading-relaxed text-[#52525B]">
        Keyword rows will be requested from the Search Console API at render time. No
        query data is stored in this repository and no sample rows are displayed.
      </p>
    </div>
  );
}
