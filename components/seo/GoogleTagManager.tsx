import Script from "next/script";

interface GoogleTagManagerProps {
  gtmId?: string;
}

/**
 * Google Tag Manager (GTM) Container Integration
 * 
 * Works cooperatively with GoogleAnalytics & Consent Mode v2.
 * Ensures idempotent dataLayer initialization to prevent duplicate tracking scripts.
 */
export default function GoogleTagManager({ gtmId: propGtmId }: GoogleTagManagerProps = {}) {
  const gtmId = propGtmId || process.env.NEXT_PUBLIC_GTM_ID;

  if (!gtmId) {
    return null;
  }

  return (
    <>
      {/* Safe dataLayer initialization if not already initialized by GoogleAnalytics */}
      <Script
        id="gtm-datalayer-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            if (typeof window.gtag !== 'function') {
              function gtag(){window.dataLayer.push(arguments);}
              window.gtag = gtag;
            }
          `,
        }}
      />

      {/* Google Tag Manager Container Script */}
      <Script
        id="google-tag-manager"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
      />

      {/* Google Tag Manager noscript fallback */}
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    </>
  );
}
