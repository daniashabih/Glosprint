import Script from "next/script";

/** Production container for glosprint.net. Overridable via NEXT_PUBLIC_GTM_ID. */
const DEFAULT_GTM_ID = "GTM-N9J6T5VS";

interface GoogleTagManagerProps {
  gtmId?: string;
}

/**
 * Google Tag Manager (GTM) Container Integration
 *
 * Implements the official container snippet: the `gtm.start` timestamp and the
 * `event: 'gtm.js'` initialization event are pushed onto `dataLayer` *before*
 * gtm.js is injected. Loading gtm.js as a plain <Script src> (the previous
 * approach) boots the container but never publishes that event, so any tag or
 * trigger scoped to "Initialization" never fires.
 *
 * Works cooperatively with GoogleAnalytics & Consent Mode v2: the dataLayer
 * array and the `gtag()` shim are shared rather than replaced, so GA4 config,
 * consent updates and GTM share one queue. A window-level guard keeps the
 * container from being loaded twice.
 */
export default function GoogleTagManager({ gtmId: propGtmId }: GoogleTagManagerProps = {}) {
  const gtmId = propGtmId || process.env.NEXT_PUBLIC_GTM_ID || DEFAULT_GTM_ID;

  if (!gtmId) {
    return null;
  }

  return (
    <>
      {/* Shared dataLayer + gtag shim (idempotent, reused by GA4) */}
      <Script
        id="gtm-datalayer-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            if (typeof window.gtag !== 'function') {
              window.gtag = function gtag(){ window.dataLayer.push(arguments); };
            }
          `,
        }}
      />

      {/* Official GTM snippet: gtm.start is queued before gtm.js is loaded */}
      <Script
        id="google-tag-manager"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,d){
            if (w.__glosprintGtmLoaded) return;
            w.__glosprintGtmLoaded = true;
            w.dataLayer = w.dataLayer || [];
            w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
            var s = d.createElement('script');
            s.async = true;
            s.src = 'https://www.googletagmanager.com/gtm.js?id=${gtmId}';
            (d.head || d.body).appendChild(s);
          })(window, document);`,
        }}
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
