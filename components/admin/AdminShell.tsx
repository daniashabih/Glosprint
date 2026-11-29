"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { LOGIN_PATH } from "@/lib/admin/config";

interface AdminShellProps {
  children: React.ReactNode;
  currentPath: string;
}

const NAV_ITEMS = [
  { label: "Overview", href: "/admin/seo", state: "active" as const },
  { label: "Search Console", href: null, state: "phase-2" as const },
  { label: "GA4 Analytics", href: null, state: "phase-2" as const },
  { label: "PageSpeed", href: null, state: "phase-4" as const },
];

export default function AdminShell({ children, currentPath }: AdminShellProps) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
      });
    } catch {
      // Even if the request fails, send the user back to the login screen.
    }
    router.replace(LOGIN_PATH);
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#000000]">
      <aside className="lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 border-b lg:border-b-0 lg:border-r border-[#27272A] bg-[#0A0A0C] px-5 py-5 flex flex-col gap-6 lg:gap-8">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
              GLOSPRINT
            </p>
            <p className="mt-1 text-sm text-white font-medium">SEO Dashboard</p>
            <p className="mt-1 text-[11px] text-[#71717A]">Private · single administrator</p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="lg:hidden text-[11px] uppercase tracking-wider text-[#A1A1AA] hover:text-[#D4AF37] border border-[#27272A] hover:border-[#D4AF37]/60 rounded-xs px-2.5 py-1.5 transition-colors disabled:opacity-50 cursor-pointer"
          >
            {signingOut ? "Signing out" : "Sign out"}
          </button>
        </div>

        <nav aria-label="Dashboard sections" className="flex lg:flex-col gap-1.5 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === currentPath;
            if (!item.href) {
              return (
                <span
                  key={item.label}
                  className="flex items-center justify-between gap-2 whitespace-nowrap rounded-xs border border-transparent px-3 py-2 text-xs text-[#52525B]"
                >
                  {item.label}
                  <span className="text-[9px] uppercase tracking-wider text-[#3F3F46]">
                    {item.state === "phase-2" ? "Phase 2" : "Phase 4"}
                  </span>
                </span>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center justify-between gap-2 whitespace-nowrap rounded-xs px-3 py-2 text-xs transition-colors ${
                  isActive
                    ? "bg-[#141416] text-[#D4AF37] border border-[#D4AF37]/40"
                    : "text-[#A1A1AA] border border-transparent hover:text-white hover:bg-[#141416]"
                }`}
              >
                <span className="flex items-center gap-2">
                  {isActive && <Sparkles className="w-3 h-3" />}
                  {item.label}
                </span>
                {isActive && <ArrowRight className="w-3 h-3" />}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto hidden lg:flex flex-col gap-3 border-t border-[#27272A] pt-4">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] uppercase tracking-wider text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
          >
            View live site
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="text-left text-[11px] uppercase tracking-wider text-[#A1A1AA] hover:text-[#D4AF37] transition-colors disabled:opacity-50 cursor-pointer"
          >
            {signingOut ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </aside>

      <div className="lg:pl-64">
        <div className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-12">{children}</div>
      </div>
    </div>
  );
}
