/**
 * Glosprint Web Analytics & GA4 Event Tracking Library
 * 
 * Complies with:
 * - Google Analytics 4 (GA4) Recommended & Custom Events
 * - Google Consent Mode v2 (analytics_storage, ad_storage, ad_user_data, ad_personalization)
 * - Strict Privacy Safeguards: ZERO Personally Identifiable Information (PII) is tracked.
 */

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export const CONSENT_STORAGE_KEY = "glosprint_cookie_consent";

// Global Window types for Google Analytics and GTM
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    openCookieConsent?: () => void;
  }
}

/**
 * Standard parameters for generic events
 */
export interface EventParams {
  [key: string]: string | number | boolean | null | undefined;
}

/**
 * Quotation submission event payload (Sanitized - strictly NO PII)
 */
export interface QuoteTrackingParams {
  service?: string;
  product?: string;
  category?: string;
  quantity?: string | number;
  method: "whatsapp" | "email" | "form" | "estimator_generated";
  urgency?: string;
}

/**
 * Contact inquiry submission event payload (Sanitized - strictly NO PII)
 */
export interface ContactTrackingParams {
  service?: string;
  method: "whatsapp" | "email";
}

/**
 * Dispatches an event safely to both GA4 (gtag) and dataLayer (GTM).
 * Guarantees zero failures whether GA4 or GTM is used.
 */
export function trackEvent(eventName: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;

  // Filter out any undefined or null values
  const sanitizedParams: EventParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) {
      sanitizedParams[key] = value;
    }
  }

  // 1. Direct GA4 gtag dispatch
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, sanitizedParams);
  }

  // 2. DataLayer dispatch for Google Tag Manager compatibility
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...sanitizedParams,
    });
  }
}

/**
 * Tracks route navigation (page views) in Next.js App Router
 */
export function trackPageView(url: string, title?: string): void {
  if (typeof window === "undefined") return;

  const pageTitle = title || document.title;
  const pageLocation = window.location.href;

  if (typeof window.gtag === "function" && GA_MEASUREMENT_ID) {
    window.gtag("event", "page_view", {
      page_path: url,
      page_location: pageLocation,
      page_title: pageTitle,
    });
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: "page_view",
      page_path: url,
      page_location: pageLocation,
      page_title: pageTitle,
    });
  }
}

/**
 * Track Quotation Form & Interactive Estimator Submissions
 * Maps to standard GA4 'generate_lead' conversion event.
 * NOTE: Strictly no customer name, phone, or email is ever included.
 */
export function trackQuoteSubmission(params: QuoteTrackingParams): void {
  trackEvent("generate_lead", {
    lead_type: "quotation_request",
    service_name: params.service || "Unspecified Service",
    product_name: params.product || params.service || "Unspecified Product",
    category_name: params.category || "General",
    order_quantity: params.quantity ? String(params.quantity) : "Not Specified",
    submission_channel: params.method,
    urgency_level: params.urgency || "Standard",
    currency: "AED",
  });

  // Secondary custom event for granular reporting in GA4 custom explorations
  trackEvent("quote_request_submitted", {
    service_name: params.service || "Unspecified Service",
    product_name: params.product || "General",
    submission_channel: params.method,
  });
}

/**
 * Track General Contact Inquiries
 * Maps to standard GA4 'contact' conversion event.
 * NOTE: Strictly no customer name, phone, or email is ever included.
 */
export function trackContactSubmission(params: ContactTrackingParams): void {
  trackEvent("contact", {
    interaction_type: "contact_form_submission",
    service_name: params.service || "General Inquiry",
    submission_channel: params.method,
  });

  trackEvent("contact_form_submitted", {
    service_name: params.service || "General Inquiry",
    submission_channel: params.method,
  });
}

/**
 * Track Direct Telephone Number Clicks (Click-to-Call)
 */
export function trackPhoneClick(location: string, phoneNumber?: string): void {
  trackEvent("contact_phone", {
    interaction_type: "phone_call_click",
    click_location: location,
    phone_target: phoneNumber || "+971 4 345 8921",
  });
}

/**
 * Track Direct WhatsApp Button / Link Clicks
 */
export function trackWhatsAppClick(location: string, label?: string): void {
  trackEvent("contact_whatsapp", {
    interaction_type: "whatsapp_chat_click",
    click_location: location,
    button_label: label || "WhatsApp Quote",
  });
}

/**
 * Track Call-to-Action (CTA) Interactions
 */
export function trackCtaClick(
  ctaName: string,
  location: string,
  destinationUrl?: string
): void {
  trackEvent("cta_click", {
    cta_name: ctaName,
    click_location: location,
    destination_url: destinationUrl || "",
  });
}

/**
 * Update Google Consent Mode v2 State
 */
export function updateConsentState(granted: boolean): void {
  if (typeof window === "undefined") return;

  const state = granted ? "granted" : "denied";

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: state,
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
    });
  }

  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, granted ? "granted" : "denied");
  } catch {
    // LocalStorage might be disabled in private browsing
  }

  trackEvent("consent_update", {
    consent_status: state,
  });
}

/**
 * Retrieves stored consent preference
 */
export function getStoredConsent(): "granted" | "denied" | null {
  if (typeof window === "undefined") return null;
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "granted" || val === "denied") return val;
  } catch {
    return null;
  }
  return null;
}
