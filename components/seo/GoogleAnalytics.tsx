import { Suspense } from "react";
import Script from "next/script";
import AnalyticsTracker from "./AnalyticsTracker";

/**
 * Google Analytics 4 & Google Consent Mode v2 Integration Component
 * 
 * Features:
 * 1. Official Google tag (gtag.js) implementation.
 * 2. Google Consent Mode v2 support with default 'denied' state (respecting UAE PDPL & GDPR).
 * 3. Restores user-granted consent state immediately on load from localStorage.
 * 4. send_page_view: false in config to prevent duplicate pageviews on initial load.
 * 5. Complete Next.js client-side route change tracking via Suspense-wrapped AnalyticsTracker.
 * 6. Global delegated click tracking for phone numbers, WhatsApp, and CTAs.
 */
export default function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <>
      {/* 1. Google Consent Mode v2 Default Initialization Script */}
      <Script
        id="google-consent-mode-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}

            // Check existing user consent choice from localStorage
            var storedConsent = null;
            try {
              storedConsent = localStorage.getItem('glosprint_cookie_consent');
            } catch (e) {}

            var initialConsent = storedConsent === 'granted' ? 'granted' : 'denied';

            // Set Google Consent Mode v2 default state
            gtag('consent', 'default', {
              'analytics_storage': initialConsent,
              'ad_storage': initialConsent,
              'ad_user_data': initialConsent,
              'ad_personalization': initialConsent,
              'functionality_storage': 'granted',
              'security_storage': 'granted',
              'wait_for_update': 500
            });
          `,
        }}
      />

      {/* 2. Official Google Analytics 4 Tag (Loaded when NEXT_PUBLIC_GA_ID is set) */}
      {gaId && (
        <>
          <Script
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          />
          <Script
            id="google-analytics-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  send_page_view: false,
                  anonymize_ip: true,
                  cookie_flags: 'SameSite=None;Secure'
                });
              `,
            }}
          />
        </>
      )}

      {/* 3. Next.js Client Navigation & Interaction Tracker */}
      <Suspense fallback={null}>
        <AnalyticsTracker />
      </Suspense>
    </>
  );
}
