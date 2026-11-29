import type { Metadata, Viewport } from "next";
import "../../globals.css";

/**
 * Root layout for the private admin area — completely separate from the public
 * site shell. No Header, Footer, GTM, GA4, cookie banner or site JSON-LD.
 */
export const metadata: Metadata = {
  title: {
    default: "SEO Dashboard",
    template: "%s | GLOSPRINT Admin",
  },
  description: "Private GLOSPRINT SEO dashboard.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  referrer: "no-referrer",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export const dynamic = "force-dynamic";

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark antialiased">
      <body
        className="min-h-screen bg-[#000000] text-white antialiased"
        style={{
          fontFamily:
            "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
