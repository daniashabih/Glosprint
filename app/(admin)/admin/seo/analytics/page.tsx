import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType } from "react";
import {
  Activity,
  ArrowRight,
  Clock3,
  HeartHandshake,
  MessageCircle,
  MousePointerClick,
  Percent,
  ShieldAlert,
  Target,
  UserPlus,
  Users,
} from "lucide-react";
import ChartPanel from "@/components/admin/dashboard/ChartPanel";
import ConnectionPanel from "@/components/admin/dashboard/ConnectionPanel";
import DataTable from "@/components/admin/dashboard/DataTable";
import PageHeader from "@/components/admin/dashboard/PageHeader";
import Panel from "@/components/admin/dashboard/Panel";
import StatCard from "@/components/admin/dashboard/StatCard";
import {
  GA4_BROWSER_COLUMNS,
  GA4_CHANNEL_COLUMNS,
  GA4_CITY_COLUMNS,
  GA4_COMPARISON_COLUMNS,
  GA4_CONVERSION_COLUMNS,
  GA4_COUNTRY_COLUMNS,
  GA4_DEVICE_COLUMNS,
  GA4_LANDING_PAGE_COLUMNS,
  type Ga4ComparisonRow,
} from "@/components/admin/dashboard/ga4-tables";
import {
  DASHBOARD_SETTINGS_HREF,
  formatMetricChange,
  formatMetricValue,
  getDateRangeLabel,
  parseDateRange,
  type DashboardSearchParams,
  type MetricFormat,
} from "@/lib/admin/dashboard";
import {
  Ga4Error,
  getGa4Report,
  getGa4Status,
  type Ga4Report,
} from "@/lib/admin/ga4";

export const metadata: Metadata = { title: "Google Analytics" };

const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const SHORT_DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

function formatDate(value: string): string {
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) ? DATE_FORMAT.format(parsed) : value;
}

function formatShortDate(value: string): string {
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) ? SHORT_DATE_FORMAT.format(parsed) : value;
}

function formatTimestamp(value: string): string {
  const parsed = new Date(value);
  if (!Number.isFinite(parsed.getTime())) return "—";
  const timeZone = process.env.SEO_DASHBOARD_TZ?.trim() || "Asia/Dubai";

  try {
    return new Intl.DateTimeFormat("en-AE", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone,
    }).format(parsed);
  } catch {
    return `${parsed.toISOString().slice(0, 16).replace("T", " ")} UTC`;
  }
}

interface CardSpec {
  label: string;
  value: number | null;
  previous?: number | null;
  format: MetricFormat;
  icon: ComponentType<{ className?: string }>;
  hint?: string;
}

function CardGrid({ cards, label }: { cards: CardSpec[]; label: string }) {
  return (
    <section aria-label={label} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <StatCard key={card.label} {...card} source="ga4" />
      ))}
    </section>
  );
}

function buildComparisonRows(report: Ga4Report): Ga4ComparisonRow[] {
  const rows: Ga4ComparisonRow[] = [];

  function push(
    metric: string,
    current: number | null | undefined,
    previous: number | null | undefined,
    format: MetricFormat
  ) {
    if (current === null || current === undefined) return;
    rows.push({
      metric,
      current: formatMetricValue(current, format),
      previous: formatMetricValue(previous ?? null, format),
      change: formatMetricChange(current, previous ?? null, format) ?? "—",
    });
  }

  push("Total users", report.traffic?.totalUsers, report.previousTraffic?.totalUsers, "integer");
  push("New users", report.traffic?.newUsers, report.previousTraffic?.newUsers, "integer");
  push("Sessions", report.traffic?.sessions, report.previousTraffic?.sessions, "integer");
  push(
    "Engaged sessions",
    report.traffic?.engagedSessions,
    report.previousTraffic?.engagedSessions,
    "integer"
  );
  push(
    "Engagement rate",
    report.traffic?.engagementRate,
    report.previousTraffic?.engagementRate,
    "percent"
  );
  push(
    "Average engagement time",
    report.traffic?.averageEngagementTime,
    report.previousTraffic?.averageEngagementTime,
    "duration"
  );
  push("Event count", report.traffic?.eventCount, report.previousTraffic?.eventCount, "integer");
  push("Organic users", report.organic?.users, report.previousOrganic?.users, "integer");
  push("Organic sessions", report.organic?.sessions, report.previousOrganic?.sessions, "integer");
  push(
    "Organic engagement rate",
    report.organic?.engagementRate,
    report.previousOrganic?.engagementRate,
    "percent"
  );
  if (report.conversions.totalConversions !== null) {
    push(
      "Conversions",
      report.conversions.totalConversions,
      report.conversions.previousTotalConversions,
      "integer"
    );
  }

  return rows;
}

export default async function AnalyticsPage({
  searchParams,
}: {
  searchParams: DashboardSearchParams;
}) {
  const range = parseDateRange((await searchParams).range);
  const rangeLabel = getDateRangeLabel(range);
  const status = getGa4Status();

  let report: Ga4Report | null = null;
  let failure: { code: string; message: string } | null = null;

  if (status.configured) {
    try {
      report = await getGa4Report(new URLSearchParams({ range }));
    } catch (error) {
      failure =
        error instanceof Ga4Error
          ? { code: error.code, message: error.message }
          : {
              code: "upstream",
              message:
                "The Google Analytics report could not be loaded. No figures are displayed rather than showing estimates.",
            };
    }
  }

  const traffic = report?.traffic ?? null;
  const previousTraffic = report?.previousTraffic ?? null;
  const organic = report?.organic ?? null;
  const previousOrganic = report?.previousOrganic ?? null;
  const conversions = report?.conversions ?? null;

  const trafficCards: CardSpec[] = [
    {
      label: "Total users",
      value: traffic?.totalUsers ?? null,
      previous: previousTraffic ? previousTraffic.totalUsers : undefined,
      format: "integer",
      icon: Users,
      hint: "All users in the selected period",
    },
    {
      label: "New users",
      value: traffic?.newUsers ?? null,
      previous: previousTraffic ? previousTraffic.newUsers : undefined,
      format: "integer",
      icon: UserPlus,
      hint: "Users who visited for the first time",
    },
    {
      label: "Sessions",
      value: traffic?.sessions ?? null,
      previous: previousTraffic ? previousTraffic.sessions : undefined,
      format: "integer",
      icon: Activity,
      hint: "All sessions, every channel",
    },
    {
      label: "Engaged sessions",
      value: traffic?.engagedSessions ?? null,
      previous: previousTraffic ? previousTraffic.engagedSessions : undefined,
      format: "integer",
      icon: HeartHandshake,
      hint: "Sessions lasting 10s+, with a conversion or 2+ page views",
    },
    {
      label: "Engagement rate",
      value: traffic?.engagementRate ?? null,
      previous: previousTraffic ? previousTraffic.engagementRate : undefined,
      format: "percent",
      icon: Percent,
      hint: "Engaged sessions divided by sessions",
    },
    {
      label: "Avg engagement time",
      value: traffic?.averageEngagementTime ?? null,
      previous: previousTraffic ? previousTraffic.averageEngagementTime : undefined,
      format: "duration",
      icon: Clock3,
      hint: "GA4 user engagement duration per active user",
    },
    {
      label: "Event count",
      value: traffic?.eventCount ?? null,
      previous: previousTraffic ? previousTraffic.eventCount : undefined,
      format: "integer",
      icon: MousePointerClick,
      hint: "Events recorded across all users",
    },
  ];

  const organicCards: CardSpec[] = [
    {
      label: "Organic users",
      value: organic?.users ?? null,
      previous: previousOrganic ? previousOrganic.users : undefined,
      format: "integer",
      icon: Users,
      hint: "Users from organic search",
    },
    {
      label: "Organic sessions",
      value: organic?.sessions ?? null,
      previous: previousOrganic ? previousOrganic.sessions : undefined,
      format: "integer",
      icon: Activity,
      hint: "Sessions from organic search",
    },
    {
      label: "Organic engaged sessions",
      value: organic?.engagedSessions ?? null,
      previous: previousOrganic ? previousOrganic.engagedSessions : undefined,
      format: "integer",
      icon: HeartHandshake,
      hint: "Engaged sessions from organic search",
    },
    {
      label: "Organic engagement rate",
      value: organic?.engagementRate ?? null,
      previous: previousOrganic ? previousOrganic.engagementRate : undefined,
      format: "percent",
      icon: Percent,
      hint: "Engaged sessions divided by organic sessions",
    },
  ];

  const daily = report?.daily ?? [];
  const dailySeries = [
    {
      label: "Users",
      color: "#D4AF37",
      points: daily.map((point) => ({ label: formatShortDate(point.date), value: point.users })),
    },
    {
      label: "Sessions",
      color: "#71717A",
      points: daily.map((point) => ({ label: formatShortDate(point.date), value: point.sessions })),
    },
  ];
  const organicSeries = [
    {
      label: "Organic users",
      color: "#D4AF37",
      points: daily.map((point) => ({
        label: formatShortDate(point.date),
        value: point.organicUsers,
      })),
    },
  ];
  const channelSeries = [
    {
      label: "Sessions",
      color: "#D4AF37",
      points: (report?.channels ?? []).map((row) => ({
        label: row.channel,
        value: row.sessions,
      })),
    },
  ];

  const comparisonRows = report ? buildComparisonRows(report) : [];
  const connected = Boolean(report?.hasData);

  return (
    <div className="space-y-7 sm:space-y-9">
      <PageHeader
        eyebrow="GA4"
        title="Google Analytics"
        description={
          report
            ? `Real traffic, acquisition, audience and conversion data from the Google Analytics Data API for property ${report.propertyId}.`
            : "Organic users, engagement and conversions from Google Analytics 4, plus how channels compare."
        }
        range={range}
        actions={
          report ? (
            <span className="inline-flex items-center gap-1.5 rounded-xs border border-[#27272A] bg-[#0A0A0C] px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
              <Clock3 className="h-3 w-3 text-[#52525B]" aria-hidden />
              Updated {formatTimestamp(report.updatedAt)}
            </span>
          ) : undefined
        }
      />

      {!status.configured && <ConnectionPanel source="ga4" />}

      {failure ? (
        <div
          role="alert"
          className="rounded-xs border border-red-500/30 bg-red-500/[0.06] p-5 sm:p-6"
        >
          <p className="flex items-center gap-2 text-sm font-medium text-white">
            <ShieldAlert className="h-4 w-4 text-red-300" aria-hidden />
            Google Analytics could not be read
          </p>
          <p className="mt-2 max-w-3xl text-[11px] leading-relaxed text-[#A1A1AA]">
            {failure.message}
          </p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#52525B]">
            code: {failure.code}
          </p>
          <Link
            href={DASHBOARD_SETTINGS_HREF}
            className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:text-[#F3E5AB]"
          >
            Review GA4 setup
            <ArrowRight className="h-3 w-3" aria-hidden />
          </Link>
        </div>
      ) : (
        <>
          {report && !report.hasData && (
            <div className="rounded-xs border border-dashed border-[#D4AF37]/30 bg-[#0D0C08] p-5">
              <p className="text-xs font-medium text-white">
                Google Analytics returned no activity for this period
              </p>
              <p className="mt-1.5 max-w-3xl text-[11px] leading-relaxed text-[#A1A1AA]">
                The property is connected, but GA4 has no sessions, users or events in{" "}
                {formatDate(report.dateRange.startDate)} – {formatDate(report.dateRange.endDate)}.
                This usually means the GA4 tag has not received traffic yet, or the property ID is
                not the one collecting the Glosprint site. No placeholder figures are shown.
              </p>
            </div>
          )}

          <CardGrid cards={trafficCards} label="Google Analytics traffic overview" />

          <div className="grid gap-4 xl:grid-cols-2">
            <ChartPanel
              title="Users and sessions over time"
              description="Daily active users and sessions."
              source="ga4"
              series={dailySeries}
              connected={connected}
              rangeLabel={rangeLabel}
            />
            <ChartPanel
              title="Organic users over time"
              description="Daily users from organic search."
              source="ga4"
              series={organicSeries}
              connected={connected}
              rangeLabel={rangeLabel}
            />
          </div>

          <Panel
            title="Previous period comparison"
            description={
              report
                ? `${formatDate(report.dateRange.startDate)} – ${formatDate(report.dateRange.endDate)} compared with ${formatDate(report.dateRange.previousStartDate)} – ${formatDate(report.dateRange.previousEndDate)}`
                : "The same metrics for the immediately preceding period of equal length."
            }
            status={report ? (report.hasData ? "connected" : "pending") : "not-connected"}
          >
            <DataTable
              columns={GA4_COMPARISON_COLUMNS}
              rows={comparisonRows}
              getRowKey={(row) => row.metric}
              emptyMessage="Comparison values appear once GA4 returns data for the selected period."
              caption="Previous period comparison"
            />
          </Panel>

          <section aria-label="Organic traffic" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#1F1F23] pb-3">
              <div>
                <h2 className="text-[13px] font-medium tracking-tight text-white">
                  Organic traffic
                </h2>
                <p className="mt-1 text-[11px] leading-relaxed text-[#71717A]">
                  GA4 channel group “Organic Search” · {rangeLabel}
                </p>
              </div>
            </div>

            <CardGrid cards={organicCards} label="Organic search metrics" />

            <Panel
              title="Organic landing pages"
              description="Entry pages for sessions from organic search."
              status={report ? (organic ? "connected" : "pending") : "not-connected"}
            >
              <DataTable
                columns={GA4_LANDING_PAGE_COLUMNS}
                rows={report?.organicLandingPages ?? []}
                getRowKey={(row) => row.path}
                emptyMessage="GA4 returned no organic landing-page rows for this period."
                caption="Organic landing pages"
              />
            </Panel>
          </section>

          <section aria-label="Traffic acquisition" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#1F1F23] pb-3">
              <div>
                <h2 className="text-[13px] font-medium tracking-tight text-white">
                  Traffic acquisition
                </h2>
                <p className="mt-1 text-[11px] leading-relaxed text-[#71717A]">
                  Sessions by GA4 default channel group · {rangeLabel}
                </p>
              </div>
            </div>

            <ChartPanel
              title="Traffic source comparison"
              description="Sessions by default channel group."
              source="ga4"
              variant="bar"
              series={channelSeries}
              connected={connected}
              rangeLabel={rangeLabel}
            />

            <Panel
              title="Channel performance"
              description={`Sessions, users, new users and engagement by channel · ${rangeLabel}`}
              status={report ? (report.channels.length > 0 ? "connected" : "pending") : "not-connected"}
            >
              <DataTable
                columns={GA4_CHANNEL_COLUMNS}
                rows={report?.channels ?? []}
                getRowKey={(row) => row.channel}
                emptyMessage="GA4 returned no channel rows for this period."
                caption="Channel performance"
              />
            </Panel>

            <Panel
              title="Top landing pages"
              description={`All channels · ${rangeLabel}`}
              status={report ? (report.landingPages.length > 0 ? "connected" : "pending") : "not-connected"}
            >
              <DataTable
                columns={GA4_LANDING_PAGE_COLUMNS}
                rows={report?.landingPages ?? []}
                getRowKey={(row) => row.path}
                emptyMessage="GA4 returned no landing-page rows for this period."
                caption="Top landing pages"
              />
            </Panel>
          </section>

          <section aria-label="Audience" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#1F1F23] pb-3">
              <div>
                <h2 className="text-[13px] font-medium tracking-tight text-white">Audience</h2>
                <p className="mt-1 text-[11px] leading-relaxed text-[#71717A]">
                  Where users are and what they browse with · {rangeLabel}
                </p>
              </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              <Panel
                title="Country"
                description="Top countries by users."
                status={report ? (report.countries.length > 0 ? "connected" : "pending") : "not-connected"}
              >
                <DataTable
                  columns={GA4_COUNTRY_COLUMNS}
                  rows={report?.countries ?? []}
                  getRowKey={(row) => row.country}
                  emptyMessage="GA4 returned no country rows for this period."
                  caption="Users by country"
                />
              </Panel>

              <Panel
                title="City"
                description="Top cities by users, where GA4 reports them."
                status={report ? (report.cities.length > 0 ? "connected" : "pending") : "not-connected"}
              >
                <DataTable
                  columns={GA4_CITY_COLUMNS}
                  rows={report?.cities ?? []}
                  getRowKey={(row) => `${row.city}-${row.country}`}
                  emptyMessage="GA4 returned no city rows for this period. City is not available for every region."
                  caption="Users by city"
                />
              </Panel>

              <Panel
                title="Device category"
                description="Desktop, mobile and tablet users."
                status={report ? (report.devices.length > 0 ? "connected" : "pending") : "not-connected"}
              >
                <DataTable
                  columns={GA4_DEVICE_COLUMNS}
                  rows={report?.devices ?? []}
                  getRowKey={(row) => row.label}
                  emptyMessage="GA4 returned no device rows for this period."
                  caption="Users by device category"
                />
              </Panel>

              <Panel
                title="Browser"
                description="Browsers used to reach the site."
                status={report ? (report.browsers.length > 0 ? "connected" : "pending") : "not-connected"}
              >
                <DataTable
                  columns={GA4_BROWSER_COLUMNS}
                  rows={report?.browsers ?? []}
                  getRowKey={(row) => row.label}
                  emptyMessage="GA4 returned no browser rows for this period."
                  caption="Users by browser"
                />
              </Panel>
            </div>
          </section>

          <Panel
            title="Conversion tracking"
            description={
              report
                ? `Only events GA4 actually recorded are shown · ${rangeLabel}`
                : "Reads the key events configured in the GA4 property."
            }
            status={
              conversions && conversions.tracked.length > 0
                ? "connected"
                : report
                  ? "pending"
                  : "not-connected"
            }
          >
            {!report ? (
              <p className="text-[11px] leading-relaxed text-[#71717A]">
                Connect Google Analytics to read{" "}
                <code className="font-mono text-[10px] text-[#A1A1AA]">generate_lead</code>,{" "}
                <code className="font-mono text-[10px] text-[#A1A1AA]">click_to_whatsapp</code>,{" "}
                <code className="font-mono text-[10px] text-[#A1A1AA]">click_to_call</code> and
                quote-form events. No conversion figures are estimated.
              </p>
            ) : conversions && conversions.tracked.length > 0 ? (
              <div className="space-y-5">
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {conversions.tracked.map((event) => (
                    <StatCard
                      key={event.event}
                      label={event.label}
                      value={event.count}
                      previous={event.previous}
                      format="integer"
                      source="ga4"
                      icon={event.label === "WhatsApp click" ? MessageCircle : Target}
                      hint={`GA4 event: ${event.event}`}
                    />
                  ))}
                  <StatCard
                    label="Total conversions"
                    value={conversions.totalConversions}
                    previous={conversions.previousTotalConversions}
                    format="integer"
                    source="ga4"
                    icon={Target}
                    hint="Sum of the tracked events above"
                  />
                </div>

                <DataTable
                  columns={GA4_CONVERSION_COLUMNS}
                  rows={conversions.tracked}
                  getRowKey={(row) => row.event}
                  emptyMessage="No tracked conversion events in this period."
                  caption="Conversion events"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-white">
                    No conversion events recorded in this period
                  </p>
                  <p className="mt-1.5 max-w-3xl text-[11px] leading-relaxed text-[#A1A1AA]">
                    GA4 is connected, but none of the expected events were collected, so no
                    conversion number is displayed. Each event below must exist in the property and
                    fire from the site before it can be reported.
                  </p>
                </div>

                <ul className="space-y-1.5">
                  {conversions?.missing.map((item) => (
                    <li
                      key={`${item.event}-${item.label}`}
                      className="flex flex-wrap items-center gap-2 text-[11px] text-[#71717A]"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#3F3F46]" aria-hidden />
                      {item.label}
                      <code className="font-mono text-[10px] text-[#52525B]">{item.event}</code>
                    </li>
                  ))}
                </ul>

                {conversions && conversions.otherCandidateEvents.length > 0 && (
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                      Conversion-like events that are not wired up
                    </p>
                    <p className="mt-1.5 max-w-3xl text-[11px] leading-relaxed text-[#71717A]">
                      These events were recorded in GA4. If one of them is the lead, WhatsApp, call
                      or quote event Glosprint uses, rename it in GA4 or add it to the dashboard&apos;s
                      conversion list.
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {conversions.otherCandidateEvents.map((event) => (
                        <li
                          key={event.event}
                          className="inline-flex items-center gap-1.5 rounded-xs border border-[#27272A] bg-[#141416] px-2 py-0.5"
                        >
                          <code className="font-mono text-[10px] text-[#A1A1AA]">{event.event}</code>
                          <span className="text-[9px] uppercase tracking-[0.12em] text-[#52525B]">
                            {event.count}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </Panel>
        </>
      )}
    </div>
  );
}
