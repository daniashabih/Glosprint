import type { MetadataRoute } from "next";
import { SITE_URL, SEO_CONFIG } from "@/config/seo";

/**
 * Next.js Robots Configuration
 * Generates /robots.txt matching Robots Exclusion Standard
 */
export default function robots(): MetadataRoute.Robots {
  const disallowedPaths = Array.from(SEO_CONFIG.disallowedPaths);

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: disallowedPaths,
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: disallowedPaths,
      },
      {
        userAgent: "Applebot",
        allow: "/",
        disallow: disallowedPaths,
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: disallowedPaths,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
