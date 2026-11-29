import type { Metadata } from "next";
import ChartPanel from "@/components/admin/dashboard/ChartPanel";
import ConnectionSummary from "@/components/admin/dashboard/ConnectionSummary";
import DataTable from "@/components/admin/dashboard/DataTable";
import MetricGrid from "@/components/admin/dashboard/MetricGrid";
import PageHeader from "@/components/admin/dashboard/PageHeader";
import Panel from "@/components/admin/dashboard/Panel";
import {
  IMPROVEMENT_COLUMNS,
  IMPROVEMENT_ROWS,
  LANDING_PAGE_COLUMNS,
  LANDING_PAGE_ROWS,
  QUERY_COLUMNS,
  QUERY_ROWS,
  SERVICE_PAGE_COLUMNS,
  SERVICE_PAGE_ROWS,
} from "@/components/admin/dashboard/tables";
import {
  DASHBOARD_SETTINGS_HREF,
  OVERVIEW_METRICS,
  getDateRangeLabel,
  parseDateRange,
  type DashboardSearchParams,
} from "@/lib/admin/dashboard";

export const metadata: Metadata = { title: "Overview" };

const CONNECT_GSC = { label: "Connect Search Console", href: DASHBOARD_SETTINGS_HREF };

function GroupHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#52525B]">
      {children}
    </h2>
  );
}

export default async function SeoOverviewPage({
  searchParams,
}: {
  searchParams: DashboardSearchParams;
}) {
  const range = parseDateRange((await searchParams).range);
  const rangeLabel = getDateRangeLabel(range);

  return (
    <div className="space-y-7 sm:space-y-9">
      <PageHeader
        eyebrow="Private dashboard"
        title="SEO overview"
        description="Search performance and on-site analytics for glosprint.net in one view. Cards, charts and tables stay empty until the Google integrations are connected — nothing here is estimated or simulated."
        range={range}
      />

      <ConnectionSummary />

      <section className="space-y-3">
        <GroupHeading>Performance snapshot</GroupHeading>
        <MetricGrid metrics={OVERVIEW_METRICS} />
      </section>

      <section className="space-y-3">
        <GroupHeading>Trends</GroupHeading>
        <div className="grid gap-4 xl:grid-cols-2">
          <ChartPanel
            title="Organic clicks over time"
            description="Clicks from Google Search results."
            source="gsc"
            rangeLabel={rangeLabel}
          />
          <ChartPanel
            title="Search impressions over time"
            description="How often Glosprint appeared in search results."
            source="gsc"
            rangeLabel={rangeLabel}
          />
          <ChartPanel
            title="Organic users over time"
            description="Users arriving from organic search in GA4."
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
      </section>

      <section className="space-y-3">
        <GroupHeading>Detail</GroupHeading>
        <div className="grid gap-4 xl:grid-cols-2">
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
            description={`Google Search Console · ${rangeLabel}`}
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
            description={`Service templates ranked by organic clicks · ${rangeLabel}`}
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
            description="Opportunities derived from Search Console and PageSpeed data."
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
      </section>

      <p className="border-t border-[#1F1F23] pt-4 text-[9px] font-medium uppercase tracking-[0.18em] text-[#3F3F46]">
        Last data updated · Not synced · Google Search Console and Analytics are not
        connected
      </p>

      <span className="sr-only">
        Placeholder dashboard: no metrics are available until Google integrations are
        connected.
      </span>
    </div>
  );
}
