"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  trackPageView,
  trackPhoneClick,
  trackWhatsAppClick,
  trackCtaClick,
} from "@/lib/analytics";

/**
 * Client-side analytics tracker:
 * 1. Tracks page views across Next.js client-side route navigation.
 * 2. Provides global delegated interaction tracking for:
 *    - Click-to-call telephone links (`tel:`)
 *    - Direct WhatsApp chat triggers (`wa.me` / `whatsapp.com`)
 *    - High-intent CTA buttons tagged with `data-cta-name`
 */
export default function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isInitialMount = useRef(true);

  // Track page views on route changes
  useEffect(() => {
    // The private dashboard must never send analytics hits (no PII, no admin data).
    if (pathname?.startsWith("/admin")) return;

    const fullPath = searchParams?.toString()
      ? `${pathname}?${searchParams.toString()}`
      : pathname;

    // Small delay ensures document.title is updated by Next.js metadata
    const timer = setTimeout(() => {
      trackPageView(fullPath, document.title);
    }, 100);

    isInitialMount.current = false;
    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  // Global delegated click listener for telephone, WhatsApp, and CTA elements
  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;

    const handleGlobalClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement)?.closest("a, button");
      if (!target) return;

      const href = target.getAttribute("href") || "";

      // 1. Detect Phone Click (tel:)
      if (href.startsWith("tel:")) {
        const phoneNumber = href.replace(/^tel:/, "").trim();
        const location =
          target.getAttribute("data-analytics-location") ||
          target.closest("header")
            ? "header"
            : target.closest("footer")
            ? "footer"
            : "page_content";

        trackPhoneClick(location, phoneNumber);
        return;
      }

      // 2. Detect WhatsApp Click (wa.me or whatsapp.com)
      if (href.includes("wa.me") || href.includes("whatsapp.com")) {
        const label =
          target.getAttribute("aria-label") ||
          target.textContent?.trim() ||
          "WhatsApp Direct";
        const location =
          target.getAttribute("data-analytics-location") ||
          target.closest(".fixed")
            ? "floating_button"
            : target.closest("header")
            ? "header"
            : target.closest("footer")
            ? "footer"
            : "page_content";

        trackWhatsAppClick(location, label);
        return;
      }

      // 3. Detect Marked CTA Button Click
      const ctaName = target.getAttribute("data-cta-name");
      if (ctaName) {
        const location =
          target.getAttribute("data-analytics-location") || "page_content";
        trackCtaClick(ctaName, location, href);
      }
    };

    document.addEventListener("click", handleGlobalClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleGlobalClick, { capture: true });
    };
  }, [pathname]);

  return null;
}
