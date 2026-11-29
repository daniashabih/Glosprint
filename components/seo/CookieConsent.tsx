"use client";

import { useState, useEffect } from "react";
import { Shield, Check, X } from "lucide-react";
import { updateConsentState, getStoredConsent } from "@/lib/analytics";

/**
 * Glosprint Cookie & Privacy Consent Management
 * 
 * Supports:
 * - Google Consent Mode v2 (analytics_storage, ad_storage, ad_user_data, ad_personalization)
 * - UAE Federal Decree Law No. 45/2021 on Personal Data Protection (PDPL)
 * - European GDPR & global ePrivacy directives
 * - Zero tracking before consent is explicitly provided
 */
export default function CookieConsent() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if user has already made a consent choice
    const stored = getStoredConsent();
    if (!stored) {
      // Delay opening slightly to avoid jarring the user immediately on page load
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  // Expose global window method to allow reopening preferences from footer
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.openCookieConsent = () => setIsOpen(true);
    }
    return () => {
      if (typeof window !== "undefined") {
        delete window.openCookieConsent;
      }
    };
  }, []);

  const handleAcceptAll = () => {
    updateConsentState(true);
    setIsOpen(false);
  };

  const handleDeclineNonEssential = () => {
    updateConsentState(false);
    setIsOpen(false);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <aside
      aria-label="Cookie and Privacy Preferences"
      className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 pointer-events-none select-none transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
    >
      <div className="max-w-4xl mx-auto bg-[#141416]/98 backdrop-blur-md border border-[#27272A] rounded-xs shadow-2xl p-5 sm:p-6 pointer-events-auto text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          {/* Privacy Notice Description */}
          <div className="flex items-start gap-3.5 max-w-2xl">
            <div className="w-9 h-9 rounded-full bg-[#0D0D10] border border-[#27272A] flex items-center justify-center shrink-0 mt-0.5">
              <Shield className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-white">
                Privacy &amp; Analytics Preferences
              </p>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                We use privacy-preserving analytics to optimize your printing quotation experience and improve our digital atelier. We strictly do not store or send personal information to Google Analytics.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 w-full md:w-auto shrink-0">
            <button
              onClick={handleDeclineNonEssential}
              type="button"
              className="flex-1 md:flex-none px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#A1A1AA] hover:text-white bg-[#0D0D10] hover:bg-[#18181B] border border-[#27272A] rounded-xs transition-colors cursor-pointer"
            >
              Essential Only
            </button>
            <button
              onClick={handleAcceptAll}
              type="button"
              className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2 text-xs font-bold uppercase tracking-wider text-black bg-[#D4AF37] hover:bg-[#F3E5AB] rounded-xs transition-colors shadow-xs cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Accept All</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
