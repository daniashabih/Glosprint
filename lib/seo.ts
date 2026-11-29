import type { Metadata } from "next";
import {
  SEO_CONFIG,
  SITE_URL,
  getCanonicalUrl,
  getAbsoluteAssetUrl,
} from "@/config/seo";

export interface BuildMetadataOptions {
  title?: string | { absolute: string };
  description?: string;
  canonicalPath?: string;
  keywords?: string[] | readonly string[];
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
}

/**
 * Centralized Metadata Builder for Next.js App Router
 *
 * Ensures:
 * - metadataBase is configured from the single production domain source
 * - Canonical URLs are always absolute and normalized
 * - Open Graph & Twitter cards are consistently formatted
 * - Duplicate title and brand suffixes are eliminated
 * - Search engine robots directives are strictly controlled
 */
export function buildMetadata({
  title,
  description = SEO_CONFIG.defaultDescription,
  canonicalPath = "",
  keywords = [],
  image = SEO_CONFIG.defaultOgImage.url,
  type = "website",
  publishedTime,
  noIndex = false,
}: BuildMetadataOptions = {}): Metadata {
  const canonicalUrl = getCanonicalUrl(canonicalPath);
  const imageUrl = getAbsoluteAssetUrl(image);

  let resolvedTitle: Metadata["title"];
  let ogTitle: string;

  if (!title) {
    resolvedTitle = { absolute: SEO_CONFIG.defaultTitle };
    ogTitle = SEO_CONFIG.defaultTitle;
  } else if (typeof title === "object" && "absolute" in title) {
    resolvedTitle = title;
    ogTitle = title.absolute;
  } else {
    // Strip trailing brand suffixes if already present to prevent duplicate template appending
    const cleanedTitle = title
      .replace(/\s*(\|\s*GLOSPRINT(\s+Dubai)?|—\s*GLOSPRINT(\s+Dubai)?)\s*$/i, "")
      .trim();

    if (canonicalPath === "" || canonicalPath === "/") {
      resolvedTitle = { absolute: title };
      ogTitle = title;
    } else {
      resolvedTitle = cleanedTitle;
      ogTitle = `${cleanedTitle} | GLOSPRINT Dubai`;
    }
  }

  const allKeywords = Array.from(
    new Set([...keywords, ...SEO_CONFIG.keywords])
  );

  return {
    metadataBase: new URL(SITE_URL),
    title: resolvedTitle,
    description,
    keywords: allKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: ogTitle,
      description,
      url: canonicalUrl,
      siteName: `${SEO_CONFIG.siteName} Dubai`,
      locale: SEO_CONFIG.locale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${SEO_CONFIG.siteName} Dubai — ${ogTitle}`,
        },
      ],
    },
    twitter: {
      card: SEO_CONFIG.twitter.card,
      title: ogTitle,
      description,
      site: SEO_CONFIG.twitter.site,
      creator: SEO_CONFIG.twitter.creator,
      images: [imageUrl],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : SEO_CONFIG.robots,
  };
}
