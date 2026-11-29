import type { Metadata } from "next";
import { Lock, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/admin/dashboard/PageHeader";
import Panel, { StatusPill } from "@/components/admin/dashboard/Panel";
import { requireAdminSession } from "@/lib/admin/auth";
import {
  DATA_SOURCES,
  DATA_SOURCE_ORDER,
  GOOGLE_INTEGRATIONS_ENABLED,
} from "@/lib/admin/dashboard";

export const metadata: Metadata = { title: "Settings" };

function formatTimestamp(expiresAt: number): string {
  if (!expiresAt) return "On session end";
  const timeZone = process.env.SEO_DASHBOARD_TZ?.trim() || "Asia/Dubai";

  try {
    return new Intl.DateTimeFormat("en-AE", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone,
    }).format(new Date(expiresAt));
  } catch {
    return `${new Date(expiresAt).toISOString().slice(0, 16).replace("T", " ")} UTC`;
  }
}

export default async function SettingsPage() {
  const session = await requireAdminSession();

  const connections = DATA_SOURCE_ORDER.map((sourceId) => {
    const source = DATA_SOURCES[sourceId];
    const envVars = source.envVars.map((name) => ({
      name,
      present: Boolean(process.env[name]?.trim()),
    }));
    return {
      source,
      envVars,
      configured: envVars.every((envVar) => envVar.present),
    };
  });

  return (
    <div className="space-y-7 sm:space-y-9">
      <PageHeader
        eyebrow="Configuration"
        title="Settings"
        description="Connection status, administrator session and the data rules this dashboard follows."
      />

      <Panel
        id="connections"
        title="Google connections"
        description="Configured server-side only. Values are never rendered or sent to the browser."
        status={GOOGLE_INTEGRATIONS_ENABLED ? "connected" : "not-connected"}
      >
        <ul className="divide-y divide-[#1F1F23]">
          {connections.map(({ source, envVars, configured }) => (
            <li key={source.id} className="py-5 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs font-medium text-white">{source.label}</p>
                  <StatusPill
                    status={configured ? "pending" : "not-connected"}
                    label={configured ? "Configured" : undefined}
                  />
                </div>
                <span className="text-[9px] uppercase tracking-[0.14em] text-[#52525B]">
                  Server-side only
                </span>
              </div>

              <p className="mt-2 max-w-3xl text-[11px] leading-relaxed text-[#71717A]">
                {source.summary}
              </p>

              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {envVars.map((envVar) => (
                  <li
                    key={envVar.name}
                    className="inline-flex items-center gap-1.5 rounded-xs border border-[#27272A] bg-[#141416] px-2 py-0.5"
                  >
                    <code className="font-mono text-[10px] text-[#A1A1AA]">{envVar.name}</code>
                    <span
                      className={
                        envVar.present
                          ? "text-[9px] uppercase tracking-[0.12em] text-[#D4AF37]"
                          : "text-[9px] uppercase tracking-[0.12em] text-[#52525B]"
                      }
                    >
                      {envVar.present ? "set" : "missing"}
                    </span>
                  </li>
                ))}
              </ul>

              <ol className="mt-3 space-y-1.5">
                {source.setupSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex gap-2.5 text-[11px] leading-relaxed text-[#71717A]"
                  >
                    <span className="mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#3F3F46] text-[9px] text-[#D4AF37]">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
      </Panel>

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Administrator session" description="Signed, HttpOnly, no database.">
          <dl className="space-y-3 text-[11px]">
            <div>
              <dt className="text-[9px] uppercase tracking-[0.16em] text-[#52525B]">
                Signed in as
              </dt>
              <dd className="mt-1 text-[#E4E4E7]">{session.email}</dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.16em] text-[#52525B]">
                Session expires
              </dt>
              <dd className="mt-1 text-[#E4E4E7]">{formatTimestamp(session.expiresAt)}</dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.16em] text-[#52525B]">
                Method
              </dt>
              <dd className="mt-1 flex items-center gap-1.5 text-[#A1A1AA]">
                <Lock className="h-3 w-3 text-[#D4AF37]" aria-hidden />
                Google OAuth with an encrypted JWT cookie
              </dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.16em] text-[#52525B]">
                Access
              </dt>
              <dd className="mt-1 text-[#A1A1AA]">
                Allowlist matched on every request, so removing an address revokes
                access immediately
              </dd>
            </div>
          </dl>
        </Panel>

        <Panel title="Data policy" description="How this dashboard treats missing data.">
          <ul className="space-y-3">
            {[
              "No mock, estimated or cached Google figures are displayed anywhere.",
              "Every metric reads “—” until its integration is connected.",
              "OAuth secrets and service-account keys stay server-side and are never rendered.",
              "The dashboard is excluded from indexing and is not protected by robots rules alone.",
            ].map((item) => (
              <li key={item} className="flex gap-2.5 text-[11px] leading-relaxed text-[#A1A1AA]">
                <ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
