import { MetadataRoute } from "next";
import { companyInfo } from "@/data/company";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = companyInfo.siteUrl;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
