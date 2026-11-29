/**
 * Glosprint Centralized Technical SEO Configuration
 *
 * Single source of truth for:
 * - Production domain / base URL resolution
 * - Global metadata defaults
 * - Open Graph & Twitter card configurations
 * - Crawler directives & robots policies
 * - Canonical URL formatting
 */

import type { Metadata } from "next";

// Production domain resolution with environment variable precedence and trailing slash cleanup
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  "https://www.glosprint.net"
).replace(/\/+$/, "");

export const ICONS_CONFIG: NonNullable<Metadata["icons"]> = {
  icon: [
    { url: "/favicon.ico", sizes: "any" },
    { url: "/logo/glosprint-icon.png", type: "image/png" },
  ],
  shortcut: "/favicon.ico",
  apple: [
    { url: "/logo/glosprint-icon.png", sizes: "180x180", type: "image/png" },
  ],
};

export const SEO_CONFIG = {
  siteName: "GLOSPRINT",
  legalName: "Glosprint Creative & Commercial Printing LLC",
  siteUrl: SITE_URL,
  locale: "en_AE",
  language: "en",
  defaultTitle: "GLOSPRINT — Premium Printing Press in Dubai | Luxury Printing Services",
  titleTemplate: "%s | GLOSPRINT Dubai",
  defaultDescription:
    "Dubai's premier commercial printing house and luxury printing press. Specializing in bespoke business card printing, custom sticker printing, luxury packaging, brochures, flyers, and corporate stationery with express delivery across Dubai and the UAE.",
  defaultOgImage: {
    url: "/logo/glosprint-logo-full.png",
    width: 1200,
    height: 630,
    alt: "GLOSPRINT — Premium Commercial Printing Press in Dubai, UAE",
    type: "image/png",
  },
  icons: ICONS_CONFIG,
  twitter: {
    card: "summary_large_image" as const,
    creator: "@glosprint",
    site: "@glosprint",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large" as const,
      "max-snippet": -1,
    },
  },
  disallowedPaths: [
    "/api/",
    "/request-quote",
    "/capabilities",
    "/admin",
    "/admin/",
  ],
  keywords: [
    "Printing Press Dubai",
    "Printing Services Dubai",
    "Sticker Printing Dubai",
    "Business Card Printing Dubai",
    "Flyer Printing Dubai",
    "Brochure Printing Dubai",
    "Packaging Printing Dubai",
    "Label Printing Dubai",
    "Printing Press in Dubai",
    "Printing Services in Dubai",
    "Best Printing Company in Dubai",
    "Offset Printing Dubai",
    "Digital Printing Dubai",
    "Corporate Printing Dubai",
    "Luxury Printing Press UAE",
    "Gold Foil Printing Dubai",
    "Custom Rigid Boxes Dubai",
    "Die Cut Stickers Dubai",
    "Commercial Printing Dubai",
    "Large Format Printing Dubai",
    "Corporate Stationery Dubai",
  ],
} as const;

export type SeoConfig = typeof SEO_CONFIG;

/**
 * Returns a normalized canonical URL given an optional path.
 */
export function getCanonicalUrl(path = ""): string {
  const cleanPath = path.trim().replace(/^\/+/, "");
  return cleanPath ? `${SITE_URL}/${cleanPath}` : SITE_URL;
}

/**
 * Returns an absolute URL for an asset image.
 */
export function getAbsoluteAssetUrl(assetPath: string): string {
  if (assetPath.startsWith("http://") || assetPath.startsWith("https://")) {
    return assetPath;
  }
  const clean = assetPath.trim().replace(/^\/+/, "");
  return `${SITE_URL}/${clean}`;
}
