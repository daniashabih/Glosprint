"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState, type ComponentType } from "react";
import {
  ChartColumn,
  ChartLine,
  ExternalLink,
  FileText,
  Gauge,
  KeyRound,
  LayoutDashboard,
  ListChecks,
  Menu,
  Search,
  ScanSearch,
  Settings,
  X,
} from "lucide-react";
import {
  DASHBOARD_HOME,
  DASHBOARD_NAV,
  GOOGLE_INTEGRATIONS_ENABLED,
  type DashboardNavItem,
  type DashboardSectionId,
} from "@/lib/admin/dashboard";
import { cn } from "@/lib/utils";
import DateRangeSelector from "./dashboard/DateRangeSelector";
import LogoutButton from "./dashboard/LogoutButton";

const NAV_ICONS: Record<
  DashboardSectionId,
  ComponentType<{ className?: string }>
> = {
  overview: LayoutDashboard,
  "search-console": Search,
  performance: ChartLine,
  keywords: KeyRound,
  pages: FileText,
  analytics: ChartColumn,
  indexing: ScanSearch,
  pagespeed: Gauge,
  tasks: ListChecks,
  settings: Settings,
};

const LOGO_STYLE = { filter: "brightness(0) invert(1)" } as const;

interface DashboardShellProps {
  user: { email: string; name: string | null };
  /** Human-readable sync time, or null while no integration is connected. */
  lastUpdated?: string | null;
  children: React.ReactNode;
}

function isActivePath(pathname: string, href: string): boolean {
  if (href === DASHBOARD_HOME) return pathname === DASHBOARD_HOME;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function getInitials(name: string | null, email: string): string {
  const source = name?.trim() || email;
  const parts = source.split(/[\s@._-]+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "?";
  const second = parts[1]?.[0] ?? "";
  return `${first}${second}`.toUpperCase();
}

export default function DashboardShell({
  user,
  lastUpdated = null,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const initials = getInitials(user.name, user.email);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  function renderNav(onNavigate?: () => void) {
    const groups: { label: string; items: readonly DashboardNavItem[] }[] = [
      { label: "Analytics", items: DASHBOARD_NAV.slice(0, 6) },
      { label: "Operations", items: DASHBOARD_NAV.slice(6) },
    ];

    return (
      <nav aria-label="Dashboard sections" className="flex flex-col gap-1">
        {groups.map((group) => (
          <div key={group.label} className="pb-2 last:pb-0">
            <p className="px-3 pb-2 text-[9px] font-semibold uppercase tracking-[0.26em] text-[#3F3F46]">
              {group.label}
            </p>
            <div className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const active = isActivePath(pathname, item.href);
                const Icon = NAV_ICONS[item.id];

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group flex items-center gap-2.5 rounded-xs px-3 py-2 text-[12px] transition-colors",
                      active
                        ? "bg-[#D4AF37]/10 text-[#F3E5AB] ring-1 ring-inset ring-[#D4AF37]/30"
                        : "text-[#A1A1AA] hover:bg-[#141416] hover:text-white"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-3.5 w-3.5 shrink-0",
                        active
                          ? "text-[#D4AF37]"
                          : "text-[#71717A] group-hover:text-[#A1A1AA]"
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                    {active && (
                      <span
                        className="ml-auto h-1 w-1 shrink-0 rounded-full bg-[#D4AF37]"
                        aria-hidden
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    );
  }

  function renderProfile(compact = false) {
    return (
      <div
        className={cn(
          "flex items-center gap-2.5",
          compact ? "min-w-0" : "rounded-xs border border-[#1F1F23] bg-[#0F0F12] p-2.5"
        )}
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[10px] font-semibold tracking-wider text-[#F3E5AB]">
          {initials}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[11px] font-medium text-white">
            {user.name?.trim() || "Administrator"}
          </span>
          <span className="block truncate text-[10px] text-[#71717A]">{user.email}</span>
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <a
        href="#dashboard-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xs focus:bg-[#D4AF37] focus:px-3 focus:py-2 focus:text-[11px] focus:font-semibold focus:uppercase focus:tracking-wider focus:text-black"
      >
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col border-r border-[#1F1F23] bg-[#08080A] lg:flex">
        <div className="flex h-16 items-center border-b border-[#1F1F23] px-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
            GLOSPRINT
          </p>
          <span className="ml-auto text-[9px] uppercase tracking-[0.16em] text-[#3F3F46]">
            Admin
          </span>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-5">{renderNav()}</div>

        <div className="space-y-2.5 border-t border-[#1F1F23] p-3">
          {renderProfile()}
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xs px-2.5 py-2 text-[10px] uppercase tracking-[0.14em] text-[#71717A] transition-colors hover:bg-[#141416] hover:text-[#F3E5AB]"
          >
            View live site
            <ExternalLink className="h-3 w-3" aria-hidden />
          </Link>
          <LogoutButton className="w-full justify-start" />
        </div>
      </aside>

      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-30 border-b border-[#1F1F23] bg-black/85 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-[1500px] items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation"
              aria-expanded={menuOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xs border border-[#27272A] text-[#A1A1AA] transition-colors hover:border-[#D4AF37]/45 hover:text-[#F3E5AB] lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden />
            </button>

            <Link
              href={DASHBOARD_HOME}
              aria-label="Glosprint SEO dashboard"
              className="flex shrink-0 items-center"
            >
              <Image
                src="/logo/glosprint-logo.png"
                alt="Glosprint"
                width={900}
                height={535}
                priority
                unoptimized
                style={LOGO_STYLE}
                className="h-7 w-auto"
              />
            </Link>

            <span className="hidden h-6 w-px bg-[#27272A] sm:block" aria-hidden />

            <div className="hidden min-w-0 sm:block">
              <p className="truncate text-[12px] font-medium tracking-tight text-white">
                SEO Dashboard
              </p>
              <p className="truncate text-[10px] uppercase tracking-[0.16em] text-[#52525B]">
                Private analytics
              </p>
            </div>

            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              {pathname !== "/admin/seo/search-console" && <span
                className="hidden items-center gap-2 rounded-xs border border-[#27272A] px-2.5 py-1.5 text-[9px] font-medium uppercase tracking-[0.14em] text-[#71717A] xl:inline-flex"
                title={
                  GOOGLE_INTEGRATIONS_ENABLED
                    ? "Last successful Google sync"
                    : "No Google integration is connected yet"
                }
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    lastUpdated ? "bg-[#D4AF37]" : "bg-[#52525B]"
                  )}
                  aria-hidden
                />
                Last updated · {lastUpdated ?? "Not synced"}
              </span>}

              {pathname !== "/admin/seo/search-console" && <Suspense
                fallback={
                  <div
                    className="h-9 w-[134px] animate-pulse rounded-xs border border-[#27272A] bg-[#0F0F12]"
                    aria-hidden
                  />
                }
              >
                <DateRangeSelector />
              </Suspense>}

              <div className="hidden items-center gap-2.5 border-l border-[#27272A] pl-3 md:flex">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[10px] font-semibold tracking-wider text-[#F3E5AB]">
                  {initials}
                </span>
                <div className="hidden max-w-[160px] lg:block">
                  <p className="truncate text-[11px] font-medium text-white">
                    {user.name?.trim() || "Administrator"}
                  </p>
                  <p className="truncate text-[10px] text-[#71717A]">{user.email}</p>
                </div>
              </div>

              <LogoutButton className="h-9" />
            </div>
          </div>
        </header>

        <main
          id="dashboard-main"
          className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10"
        >
          {children}
        </main>

        <footer className="mx-auto w-full max-w-[1500px] px-4 pb-8 sm:px-6 lg:px-8">
          <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#3F3F46]">
            Glosprint · Private dashboard ·{" "}
            Search Console reporting is available; GA4 and PageSpeed are separate integrations
          </p>
        </footer>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 cursor-default bg-black/75 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Dashboard navigation"
            className="fixed inset-y-0 left-0 z-50 flex w-[286px] max-w-[85vw] flex-col border-r border-[#27272A] bg-[#08080A]"
          >
            <div className="flex h-16 items-center justify-between border-b border-[#1F1F23] px-4">
              <Link
                href={DASHBOARD_HOME}
                onClick={() => setMenuOpen(false)}
                aria-label="Glosprint SEO dashboard"
              >
                <Image
                  src="/logo/glosprint-logo.png"
                  alt="Glosprint"
                  width={900}
                  height={535}
                  unoptimized
                  style={LOGO_STYLE}
                  className="h-7 w-auto"
                />
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xs border border-[#27272A] text-[#A1A1AA] transition-colors hover:border-[#D4AF37]/45 hover:text-[#F3E5AB]"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-5">
              {renderNav(() => setMenuOpen(false))}
            </div>

            <div className="space-y-2.5 border-t border-[#1F1F23] p-3">
              {renderProfile()}
              <LogoutButton className="w-full justify-start" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
