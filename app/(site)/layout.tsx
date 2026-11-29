import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "../globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/ui/FloatingActions";
import CookieConsent from "@/components/seo/CookieConsent";
import JsonLd from "@/components/seo/JsonLd";
import GoogleAnalytics from "@/components/seo/GoogleAnalytics";
import GoogleTagManager from "@/components/seo/GoogleTagManager";
import { SITE_URL, SEO_CONFIG } from "@/config/seo";
import {
  createOrganizationSchema,
  createLocalBusinessSchema,
  createWebSiteSchema,
} from "@/lib/structured-data";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_CONFIG.defaultTitle,
    template: SEO_CONFIG.titleTemplate,
  },
  description: SEO_CONFIG.defaultDescription,
  keywords: Array.from(SEO_CONFIG.keywords),
  authors: [{ name: SEO_CONFIG.siteName, url: SITE_URL }],
  creator: SEO_CONFIG.siteName,
  publisher: SEO_CONFIG.legalName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: SEO_CONFIG.defaultTitle,
    description: SEO_CONFIG.defaultDescription,
    url: SITE_URL,
    siteName: `${SEO_CONFIG.siteName} Dubai`,
    locale: SEO_CONFIG.locale,
    type: "website",
    images: [
      {
        url: SEO_CONFIG.defaultOgImage.url,
        width: SEO_CONFIG.defaultOgImage.width,
        height: SEO_CONFIG.defaultOgImage.height,
        alt: SEO_CONFIG.defaultOgImage.alt,
        type: SEO_CONFIG.defaultOgImage.type,
      },
    ],
  },
  twitter: {
    card: SEO_CONFIG.twitter.card,
    title: SEO_CONFIG.defaultTitle,
    description: SEO_CONFIG.defaultDescription,
    site: SEO_CONFIG.twitter.site,
    creator: SEO_CONFIG.twitter.creator,
    images: [SEO_CONFIG.defaultOgImage.url],
  },
  robots: SEO_CONFIG.robots,
  icons: SEO_CONFIG.icons as unknown as Metadata["icons"],
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgSchema = createOrganizationSchema();
  const localBusinessSchema = createLocalBusinessSchema();
  const websiteSchema = createWebSiteSchema();

  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${playfairDisplay.variable} scroll-smooth antialiased overflow-x-clip dark`}
    >
      <body className="min-h-screen flex flex-col bg-[#000000] text-white font-sans selection:bg-[#D4AF37]/30 selection:text-white">
        <GoogleTagManager />
        <GoogleAnalytics />
        <JsonLd data={orgSchema} />
        <JsonLd data={localBusinessSchema} />
        <JsonLd data={websiteSchema} />
        <Header />
        <main className="flex-1 bg-[#000000] text-white">{children}</main>
        <Footer />
        <FloatingActions />
        <CookieConsent />
      </body>
    </html>
  );
}
