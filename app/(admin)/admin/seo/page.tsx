import type { Metadata } from "next";
import { Check, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { requireAdminSession } from "@/lib/admin/auth";

export const metadata: Metadata = {
  title: "Overview",
  robots: { index: false, follow: false, nocache: true },
};

const STATUS = [
  {
    label: "Authentication",
    value: "Active",
    detail:
      "Google OAuth sign-in restricted to the administrator allowlist. No registration, no stored passwords.",
    done: true,
  },
  {
    label: "Route protection",
    value: "Active",
    detail:
      "Proxy gate on /admin and /api/admin, re-checked in the admin layout and in every admin API route.",
    done: true,
  },
  {
    label: "Search Console",
    value: "Phase 2",
    detail: "Requires GOOGLE_SERVICE_ACCOUNT_JSON_BASE64 and GSC_SITE_URL.",
    done: false,
  },
  {
    label: "GA4 analytics",
    value: "Phase 2",
    detail: "Requires GA4_PROPERTY_ID and the service account added as a Viewer.",
    done: false,
  },
  {
    label: "Core Web Vitals",
    value: "Phase 4",
    detail: "Requires PAGESPEED_API_KEY.",
    done: false,
  },
];

function formatExpiry(expiresAt: number): string {
  if (!expiresAt) return "On session end";
  const date = new Date(expiresAt);
  const timeZone = process.env.SEO_DASHBOARD_TZ || "Asia/Dubai";
  try {
    return new Intl.DateTimeFormat("en-AE", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone,
    }).format(date);
  } catch {
    return date.toISOString().replace("T", " ").slice(0, 16) + " UTC";
  }
}

export default async function SeoOverviewPage() {
  const session = await requireAdminSession();

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
          <Sparkles className="w-3 h-3" />
          Private dashboard
        </p>
        <h1 className="text-2xl sm:text-3xl font-light text-white">SEO Overview</h1>
        <p className="text-sm text-[#A1A1AA] font-light">
          Administrator authentication is live: the dashboard is protected by Google OAuth
          with an email allowlist and stays isolated from the public site. Google Search
          Console, GA4 and PageSpeed data connect in the next phases.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {STATUS.map((item) => (
          <article
            key={item.label}
            className="rounded-xs border border-[#27272A] bg-[#141416] p-5 space-y-2"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-medium text-white">{item.label}</h2>
              <span
                className={`inline-flex items-center gap-1.5 rounded-xs border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                  item.done
                    ? "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]"
                    : "border-[#27272A] text-[#71717A]"
                }`}
              >
                {item.done && <Check className="w-3 h-3" />}
                {item.value}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#A1A1AA]">{item.detail}</p>
          </article>
        ))}
      </section>

      <section className="rounded-xs border border-[#27272A] bg-[#0A0A0C] p-5 space-y-3">
        <div className="flex items-center gap-2 text-[#D4AF37]">
          <ShieldCheck className="w-4 h-4" />
          <h2 className="text-sm font-medium text-white">Session</h2>
        </div>
        <dl className="grid gap-3 sm:grid-cols-2 text-xs">
          <div>
            <dt className="uppercase tracking-wider text-[#71717A]">Signed in as</dt>
            <dd className="mt-1 flex items-center gap-1.5 text-[#A1A1AA]">
              <Mail className="w-3 h-3 text-[#D4AF37]" />
              {session.email}
            </dd>
          </div>
          <div>
            <dt className="uppercase tracking-wider text-[#71717A]">Expires</dt>
            <dd className="mt-1 text-[#A1A1AA]">{formatExpiry(session.expiresAt)}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-wider text-[#71717A]">Storage</dt>
            <dd className="mt-1 text-[#A1A1AA]">
              No database — encrypted JWT session cookie (HttpOnly, SameSite=Lax, Secure on
              HTTPS)
            </dd>
          </div>
          <div>
            <dt className="uppercase tracking-wider text-[#71717A]">Google APIs</dt>
            <dd className="mt-1 text-[#A1A1AA]">Not connected yet (server-side only, next phase)</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
