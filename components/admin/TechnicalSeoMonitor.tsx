"use client";

import { useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import type {
  AuditStatus,
  TechnicalSeoReport,
  TechnicalCheck,
} from "@/lib/admin/technical-seo";

type Failure = { code: string; error: string };

const CHECKS: { key: keyof TechnicalSeoReport["checks"]; label: string }[] = [
  { key: "pageTitles", label: "Missing page titles" },
  { key: "metaDescriptions", label: "Missing meta descriptions" },
  { key: "duplicateTitles", label: "Duplicate titles in sample" },
  { key: "canonicalTags", label: "Missing canonical tags" },
  { key: "imageAlt", label: "Missing image alt attributes" },
  { key: "internalLinks", label: "Broken internal links / redirects" },
  { key: "httpAndRedirects", label: "HTTP errors / page redirects" },
];

const STATUS_STYLES: Record<AuditStatus, string> = {
  good: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  "needs-attention": "border-amber-500/30 bg-amber-500/10 text-amber-300",
  error: "border-red-500/30 bg-red-500/10 text-red-300",
  "not-checked": "border-[#3F3F46] bg-[#141416] text-[#71717A]",
};

const STATUS_LABELS: Record<AuditStatus, string> = {
  good: "Good",
  "needs-attention": "Needs Attention",
  error: "Error",
  "not-checked": "Not Checked",
};

function StatusBadge({ status }: { status: AuditStatus }) {
  return (
    <span className={`inline-flex rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${STATUS_STYLES[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

function CheckCard({ label, check }: { label: string; check: TechnicalCheck }) {
  return (
    <article className="rounded-xs border border-[#27272A] bg-[#0F0F12] p-3.5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[11px] leading-relaxed text-[#E4E4E7]">{label}</h3>
        <StatusBadge status={check.status} />
      </div>
      <p className="mt-2 text-[9px] text-[#71717A]">
        {check.checked.toLocaleString()} checked · {check.affected.toLocaleString()} affected
      </p>
      {check.findings.length > 0 && (
        <ul className="mt-3 space-y-2 border-t border-[#1F1F23] pt-3">
          {check.findings.slice(0, 4).map((finding, index) => (
            <li key={`${finding.url}-${index}`} className="text-[10px] leading-relaxed">
              <p className="break-all text-[#A1A1AA]">{finding.label}</p>
              <p className="mt-0.5 text-[#71717A]">{finding.detail}</p>
            </li>
          ))}
          {check.findings.length > 4 && (
            <li className="text-[9px] text-[#52525B]">
              And {check.findings.length - 4} more findings.
            </li>
          )}
        </ul>
      )}
    </article>
  );
}

export default function TechnicalSeoMonitor() {
  const [report, setReport] = useState<TechnicalSeoReport | null>(null);
  const [failure, setFailure] = useState<Failure | null>(null);
  const [loading, setLoading] = useState(false);

  async function runCheck() {
    setLoading(true);
    setFailure(null);
    setReport(null);
    try {
      const response = await fetch("/api/admin/technical-seo", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
      });
      const body = (await response.json()) as
        | { ok: true; report: TechnicalSeoReport }
        | { ok: false; code: string; error: string };
      if (!response.ok || !body.ok) {
        throw {
          code: body.ok ? "upstream" : body.code,
          error: body.ok ? "The technical SEO checks did not return a report." : body.error,
        } satisfies Failure;
      }
      setReport(body.report);
    } catch (error) {
      setFailure(
        error &&
          typeof error === "object" &&
          "error" in error &&
          typeof error.error === "string"
          ? {
              code: "code" in error && typeof error.code === "string" ? error.code : "upstream",
              error: error.error,
            }
          : { code: "upstream", error: "Could not run the technical SEO checks." }
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-4 rounded-xs border border-[#27272A] bg-[#0A0A0C] p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            On-page technical checks
          </p>
          <h2 className="mt-1 text-sm font-medium text-white">Sampled site audit</h2>
          <p className="mt-1 max-w-3xl text-[10px] leading-relaxed text-[#71717A]">
            Checks a bounded representative sample from the sitemap page catalog and a limited
            number of internal links. This is not a full-site crawl.
          </p>
        </div>
        <button
          type="button"
          onClick={runCheck}
          disabled={loading}
          className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-xs border border-[#D4AF37]/50 px-3 text-[9px] font-semibold uppercase tracking-wider text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/10 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} aria-hidden />
          {loading ? "Checking pages…" : report ? "Run checks again" : "Run sample checks"}
        </button>
      </div>

      {loading && (
        <p role="status" className="text-xs text-[#A1A1AA]">
          Fetching up to 12 site pages and checking up to 20 internal links…
        </p>
      )}

      {failure && (
        <div role="alert" className="flex items-start gap-3 rounded-xs border border-red-500/30 bg-red-500/5 p-3">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden />
          <div>
            <p className="text-xs font-medium text-white">Technical checks failed</p>
            <p className="mt-1 text-xs text-[#A1A1AA]">{failure.error}</p>
          </div>
        </div>
      )}

      {!report && !failure && !loading && (
        <p className="rounded-xs border border-dashed border-[#3F3F46] px-4 py-7 text-center text-xs text-[#71717A]">
          Checks have not been run yet. No audit results are assumed.
        </p>
      )}

      {report && (
        <div className="space-y-4">
          <p className="text-[10px] leading-relaxed text-[#71717A]">
            {report.scope.note} Checked {report.checks.internalLinks.checked} internal links.
            Results updated{" "}
            {new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(
              new Date(report.updatedAt)
            )}
            .
          </p>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {CHECKS.map(({ key, label }) => (
              <CheckCard key={key} label={label} check={report.checks[key]} />
            ))}
          </div>

          <div className="overflow-x-auto rounded-xs border border-[#1F1F23]">
            <table className="w-full min-w-[620px] text-left text-xs">
              <thead className="bg-[#0F0F12] text-[9px] uppercase tracking-[0.14em] text-[#71717A]">
                <tr>
                  <th className="px-3 py-2.5 font-medium">Sample page</th>
                  <th className="px-3 py-2.5 font-medium">HTTP</th>
                  <th className="px-3 py-2.5 font-medium">Redirects</th>
                  <th className="px-3 py-2.5 font-medium">Title</th>
                  <th className="px-3 py-2.5 font-medium">Images missing alt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F1F23]">
                {report.pages.map((page) => (
                  <tr key={page.url} className="text-[#A1A1AA]">
                    <td className="max-w-[360px] truncate px-3 py-3" title={page.url}>
                      {page.label}
                      <span className="mt-0.5 block truncate text-[9px] text-[#52525B]">{page.url}</span>
                    </td>
                    <td className="px-3 py-3 tabular-nums">{page.httpStatus ?? "Not checked"}</td>
                    <td className="px-3 py-3 tabular-nums">{page.redirects || "—"}</td>
                    <td className="max-w-[240px] truncate px-3 py-3" title={page.title ?? undefined}>
                      {page.title ?? "Not checked"}
                    </td>
                    <td className="px-3 py-3 tabular-nums">
                      {page.imagesMissingAlt === null ? "Not checked" : page.imagesMissingAlt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
