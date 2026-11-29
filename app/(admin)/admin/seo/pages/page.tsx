import type { Metadata } from "next";
import ConnectionPanel from "@/components/admin/dashboard/ConnectionPanel";
import DataTable from "@/components/admin/dashboard/DataTable";
import PageHeader from "@/components/admin/dashboard/PageHeader";
import Panel from "@/components/admin/dashboard/Panel";
import {
  IMPROVEMENT_COLUMNS,
  IMPROVEMENT_ROWS,
  LANDING_PAGE_COLUMNS,
  LANDING_PAGE_ROWS,
  SERVICE_PAGE_COLUMNS,
  SERVICE_PAGE_ROWS,
} from "@/components/admin/dashboard/tables";
import {
  DASHBOARD_SETTINGS_HREF,
  getDateRangeLabel,
  parseDateRange,
  type DashboardSearchParams,
} from "@/lib/admin/dashboard";

export const metadata: Metadata = { title: "Pages" };

const CONNECT_GSC = { label: "Connect Search Console", href: DASHBOARD_SETTINGS_HREF };

export default async function PagesReportPage({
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
        title="Pages"
        description="How individual URLs and service templates perform in Google Search, and which ones need work."
        range={range}
      />

      <ConnectionPanel source="gsc" compact />

      <Panel
        title="Top landing pages"
        description={`Organic entry pages · ${rangeLabel}`}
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

      <Panel
        title="Best-performing service pages"
        description="Service templates ranked by organic clicks."
        status="not-connected"
      >
        <DataTable
          columns={SERVICE_PAGE_COLUMNS}
          rows={SERVICE_PAGE_ROWS}
          getRowKey={(row) => row.path}
          emptyMessage="Service-page performance appears here once Search Console is connected."
          emptyAction={CONNECT_GSC}
          caption="Best-performing service pages"
        />
      </Panel>

      <Panel
        title="Pages needing SEO improvement"
        description="Low CTR, declining position or missing metadata."
        status="not-connected"
      >
        <DataTable
          columns={IMPROVEMENT_COLUMNS}
          rows={IMPROVEMENT_ROWS}
          getRowKey={(row) => row.page}
          emptyMessage="No opportunities to list. Connect Search Console and PageSpeed Insights to generate them."
          emptyAction={{ label: "View setup checklist", href: DASHBOARD_SETTINGS_HREF }}
          caption="Pages needing SEO improvement"
        />
      </Panel>
    </div>
  );
}
