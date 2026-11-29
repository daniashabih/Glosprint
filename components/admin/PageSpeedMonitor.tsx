"use client";

import { useState } from "react";
import { AlertCircle, Gauge, Smartphone } from "lucide-react";
import {
  MONITORED_PAGE_GROUPS,
  MONITORED_PAGES,
} from "@/lib/admin/site-pages";
import type {
  PageSpeedMetric,
  PageSpeedReport,
  PageSpeedStrategy,
} from "@/lib/admin/pagespeed";

type Failure = { code: string; error: string };
type TargetMode = "catalog" | "custom";

const SCORE_CATEGORIES = [
  { key: "performance", label: "Performance" },
  { key: "accessibility", label: "Accessibility" },
  { key: "bestPractices", label: "Best Practices" },
  { key: "seo", label: "SEO" },
] as const;

function ratingLabel(rating: PageSpeedMetric["rating"]): string {
  if (rating === "good") return "Good";
  if (rating === "needs-improvement") return "Needs attention";
  if (rating === "poor") return "Poor";
  return "Not returned";
}

function Rating({ rating }: { rating: PageSpeedMetric["rating"] }) {
  const styles =
    rating === "good"
      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
      : rating === "needs-improvement"
        ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
        : rating === "poor"
          ? "border-red-500/30 bg-red-500/10 text-red-300"
          : "border-[#3F3F46] bg-[#141416] text-[#71717A]";
  return (
    <span className={`inline-flex rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${styles}`}>
      {ratingLabel(rating)}
    </span>
  );
}

function MetricRows({ metrics }: { metrics: PageSpeedMetric[] }) {
  return (
    <ul className="divide-y divide-[#1F1F23]">
      {metrics.map((metric) => (
        <li key={metric.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
          <div className="min-w-0">
            <p className="text-xs text-[#E4E4E7]">{metric.label}</p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-[#71717A]">
              {metric.id.toUpperCase()}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="min-w-14 text-right text-sm tabular-nums text-white">{metric.display}</span>
            <Rating rating={metric.rating} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function ScoreCard({ label, score }: { label: string; score: number | null }) {
  const percentage = score === null ? null : Math.round(score * 100);
  const rating =
    percentage === null
      ? null
      : percentage >= 90
        ? "good"
        : percentage >= 50
          ? "needs-improvement"
          : "poor";
  return (
    <article className="rounded-xs border border-[#27272A] bg-[#0F0F12] p-4 text-center">
      <p className="text-2xl font-light tabular-nums text-white">
        {percentage === null ? "—" : percentage}
      </p>
      <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
        {label}
      </p>
      <div className="mt-2 flex justify-center">
        <Rating rating={rating} />
      </div>
    </article>
  );
}

export default function PageSpeedMonitor() {
  const [targetMode, setTargetMode] = useState<TargetMode>("catalog");
  const [selectedPath, setSelectedPath] = useState("/");
  const [customUrl, setCustomUrl] = useState("");
  const [strategy, setStrategy] = useState<PageSpeedStrategy>("mobile");
  const [report, setReport] = useState<PageSpeedReport | null>(null);
  const [failure, setFailure] = useState<Failure | null>(null);
  const [loading, setLoading] = useState(false);

  async function runAudit() {
    const target = targetMode === "catalog" ? selectedPath : customUrl.trim();
    setLoading(true);
    setFailure(null);
    setReport(null);
    try {
      const params = new URLSearchParams({ url: target, strategy });
      const response = await fetch(`/api/admin/pagespeed?${params}`, {
        credentials: "same-origin",
        cache: "no-store",
      });
      const body = (await response.json()) as
        | { ok: true; report: PageSpeedReport }
        | { ok: false; code: string; error: string };
      if (!response.ok || !body.ok) {
        throw {
          code: body.ok ? "upstream" : body.code,
          error: body.ok ? "PageSpeed Insights did not return a report." : body.error,
        } satisfies Failure;
      }
      setReport(body.report);
    } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        "error" in error &&
        typeof error.error === "string"
      ) {
        setFailure({
          code: "code" in error && typeof error.code === "string" ? error.code : "upstream",
          error: error.error,
        });
      } else {
        setFailure({
          code: "upstream",
          error: "Could not reach the PageSpeed report endpoint. Please retry.",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  const canRun = targetMode === "catalog" || customUrl.trim().length > 0;
  const categoryLabel =
    failure?.code === "configuration"
      ? "Setup required"
      : failure?.code === "permission"
        ? "API key rejected"
        : failure?.code === "quota"
          ? "Quota reached"
          : failure?.code === "invalid_request"
            ? "Invalid URL"
            : "PageSpeed unavailable";

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
          Google PageSpeed Insights
        </p>
        <h1 className="text-2xl font-light text-white sm:text-3xl">PageSpeed & Core Web Vitals</h1>
        <p className="max-w-3xl text-sm font-light leading-relaxed text-[#A1A1AA]">
          Run on-demand Lighthouse lab audits and view Chrome UX Report field data when Google
          has enough real-user traffic. Field data is not generated by these lab tests.
        </p>
      </header>

      <section className="space-y-4 rounded-xs border border-[#27272A] bg-[#0A0A0C] p-4 sm:p-5">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_200px]">
          <div className="space-y-3">
            <label className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#71717A]">
              Test target
              <select
                value={targetMode}
                onChange={(event) => setTargetMode(event.target.value as TargetMode)}
                className="mt-1.5 h-10 w-full rounded-xs border border-[#3F3F46] bg-[#141416] px-3 text-xs normal-case tracking-normal text-white outline-none focus:border-[#D4AF37]"
              >
                <option value="catalog">Choose a Glosprint page</option>
                <option value="custom">Enter a custom URL on this site</option>
              </select>
            </label>
            {targetMode === "catalog" ? (
              <label className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#71717A]">
                Page
                <select
                  value={selectedPath}
                  onChange={(event) => setSelectedPath(event.target.value)}
                  className="mt-1.5 h-10 w-full rounded-xs border border-[#3F3F46] bg-[#141416] px-3 text-xs normal-case tracking-normal text-white outline-none focus:border-[#D4AF37]"
                >
                  {MONITORED_PAGE_GROUPS.map((group) => (
                    <optgroup key={group} label={group}>
                      {MONITORED_PAGES.filter((page) => page.group === group).map((page) => (
                        <option key={page.path} value={page.path}>
                          {page.label} ({page.path})
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
            ) : (
              <label className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#71717A]">
                Custom URL
                <input
                  type="url"
                  value={customUrl}
                  onChange={(event) => setCustomUrl(event.target.value)}
                  placeholder="https://www.glosprint.net/services/..."
                  autoComplete="url"
                  className="mt-1.5 h-10 w-full rounded-xs border border-[#3F3F46] bg-[#141416] px-3 text-xs normal-case tracking-normal text-white outline-none placeholder:text-[#52525B] focus:border-[#D4AF37]"
                />
                <span className="mt-1 block normal-case tracking-normal text-[#52525B]">
                  Only HTTPS URLs on the production Glosprint host are accepted.
                </span>
              </label>
            )}
          </div>
          <div className="space-y-3">
            <label className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#71717A]">
              Device strategy
              <select
                value={strategy}
                onChange={(event) => setStrategy(event.target.value as PageSpeedStrategy)}
                className="mt-1.5 h-10 w-full rounded-xs border border-[#3F3F46] bg-[#141416] px-3 text-xs normal-case tracking-normal text-white outline-none focus:border-[#D4AF37]"
              >
                <option value="mobile">Mobile</option>
                <option value="desktop">Desktop</option>
              </select>
            </label>
            <button
              type="button"
              onClick={runAudit}
              disabled={!canRun || loading}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xs bg-[#D4AF37] px-4 text-[10px] font-bold uppercase tracking-[0.14em] text-black transition-colors hover:bg-[#F3E5AB] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Gauge className="h-3.5 w-3.5 animate-pulse" aria-hidden />
                  Running test…
                </>
              ) : (
                <>
                  <Smartphone className="h-3.5 w-3.5" aria-hidden />
                  Run PageSpeed test
                </>
              )}
            </button>
            <p className="text-[9px] leading-relaxed text-[#52525B]">
              Results are cached for 10 minutes to reduce API usage. Each uncached test runs
              Lighthouse on Google’s servers.
            </p>
          </div>
        </div>
      </section>

      {failure && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xs border border-amber-500/30 bg-amber-500/5 p-4"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden />
          <div>
            <p className="text-xs font-medium text-white">{categoryLabel}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{failure.error}</p>
          </div>
        </div>
      )}

      {!report && !failure && !loading && (
        <div className="rounded-xs border border-dashed border-[#3F3F46] bg-[#0A0A0C] px-5 py-10 text-center">
          <p className="text-sm font-medium text-white">No PageSpeed report yet</p>
          <p className="mt-2 text-xs text-[#71717A]">
            Choose a Glosprint URL and device, then run a test. No sample scores are shown.
          </p>
        </div>
      )}

      {report && (
        <>
          <div className="flex flex-col gap-1 text-[10px] text-[#71717A] sm:flex-row sm:items-center sm:justify-between">
            <p className="break-all">
              Tested: <span className="text-[#A1A1AA]">{report.requestedUrl}</span>
            </p>
            <p>
              {report.strategy === "mobile" ? "Mobile" : "Desktop"} · Lab run{" "}
              {report.fetchTime
                ? new Intl.DateTimeFormat("en", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(report.fetchTime))
                : "time not returned"}
            </p>
          </div>
          {report.finalUrl !== report.requestedUrl && (
            <p className="break-all rounded-xs border border-amber-500/25 bg-amber-500/5 px-3 py-2 text-[10px] text-amber-200">
              Lighthouse followed a redirect to {report.finalUrl}
            </p>
          )}

          <section className="space-y-3">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#71717A]">
              Lighthouse lab scores · {report.strategy}
            </h2>
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              {SCORE_CATEGORIES.map(({ key, label }) => (
                <ScoreCard key={key} label={label} score={report.scores[key]} />
              ))}
            </div>
          </section>

          <section className="grid gap-4 xl:grid-cols-2">
            <article className="rounded-xs border border-[#27272A] bg-[#0A0A0C] p-4 sm:p-5">
              <div className="mb-4">
                <h2 className="text-sm font-medium text-white">Lighthouse lab metrics</h2>
                <p className="mt-1 text-[10px] leading-relaxed text-[#71717A]">
                  Simulated audit measurements for this test run. INP may not be reported as a
                  Lighthouse lab metric.
                </p>
              </div>
              <MetricRows metrics={report.lab} />
            </article>

            <article className="rounded-xs border border-[#27272A] bg-[#0A0A0C] p-4 sm:p-5">
              <div className="mb-4">
                <h2 className="text-sm font-medium text-white">Field data · Chrome UX Report</h2>
                <p className="mt-1 text-[10px] leading-relaxed text-[#71717A]">
                  Aggregated real-user data, independent of the lab device strategy.
                  {report.field.urlScope ? ` Scope: ${report.field.urlScope}.` : ""}
                </p>
              </div>
              {report.field.available ? (
                <>
                  {report.field.overallCategory && (
                    <p className="mb-3 text-[10px] text-[#A1A1AA]">
                      Overall field category: {report.field.overallCategory}
                    </p>
                  )}
                  <MetricRows metrics={report.field.metrics} />
                </>
              ) : (
                <p className="rounded-xs border border-dashed border-[#3F3F46] px-3 py-6 text-center text-xs text-[#71717A]">
                  No field data available for this URL or origin. {report.field.collectionNote}
                </p>
              )}
              <p className="mt-3 text-[9px] leading-relaxed text-[#52525B]">
                {report.field.collectionNote}
              </p>
            </article>
          </section>

          <p className="text-[9px] text-[#52525B]">
            Report received {new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(report.updatedAt))}
            {report.lighthouseVersion ? ` · Lighthouse ${report.lighthouseVersion}` : ""}
          </p>
        </>
      )}
    </div>
  );
}
