import type { MetadataRoute } from "next";
import { SITE_URL, getAbsoluteAssetUrl } from "@/config/seo";
import { services } from "@/data/services";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blog";

/**
 * Next.js Sitemap Configuration
 * Generates XML sitemap including all indexable public pages with image extensions.
 * Strictly excludes private, internal, duplicate and redirect routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Primary static indexable canonical routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
      images: [getAbsoluteAssetUrl("/logo/glosprint-logo-full.png")],
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/printing-capabilities`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/portfolio`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/request-a-quote`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/dubai-printing-press`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Dynamic service routes (15 commercial print specialties)
  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
    images: service.heroImage ? [getAbsoluteAssetUrl(service.heroImage)] : undefined,
  }));

  // Dynamic product routes (all 66 catalog products)
  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${SITE_URL}/products/${product.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
    images: product.heroImage ? [getAbsoluteAssetUrl(product.heroImage)] : undefined,
  }));

  // Dynamic blog articles
  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.publishDate ? new Date(post.publishDate) : now,
    changeFrequency: "monthly",
    priority: 0.75,
    images: post.image ? [getAbsoluteAssetUrl(post.image)] : undefined,
  }));

  return [...staticRoutes, ...serviceRoutes, ...productRoutes, ...blogRoutes];
}
