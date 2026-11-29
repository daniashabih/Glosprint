/**
 * The public pages this dashboard monitors.
 *
 * Built from the same data modules that generate `/sitemap.xml`, so the list
 * matches the sitemap instead of a hand-typed copy. Being in this list says
 * nothing about indexing: the dashboard never treats a sitemap entry as proof
 * that Google has indexed the URL.
 */

import { services } from "@/data/services";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blog";

export type MonitoredPageGroup = "Homepage" | "Static" | "Services" | "Products" | "Blog";

export interface MonitoredPage {
  /** Path on the public site, starting with `/`. */
  path: string;
  label: string;
  group: MonitoredPageGroup;
}

const STATIC_PAGES: readonly MonitoredPage[] = [
  { path: "/", label: "Homepage", group: "Homepage" },
  { path: "/services", label: "Services index", group: "Static" },
  { path: "/products", label: "Products index", group: "Static" },
  { path: "/printing-capabilities", label: "Printing capabilities", group: "Static" },
  { path: "/portfolio", label: "Portfolio", group: "Static" },
  { path: "/request-a-quote", label: "Request a quote", group: "Static" },
  { path: "/blog", label: "Blog index", group: "Static" },
  { path: "/about", label: "About", group: "Static" },
  { path: "/dubai-printing-press", label: "Dubai printing press", group: "Static" },
  { path: "/contact", label: "Contact", group: "Static" },
];

const SERVICE_PAGES: MonitoredPage[] = services.map((service) => ({
  path: `/services/${service.slug}`,
  label: service.name,
  group: "Services",
}));

const PRODUCT_PAGES: MonitoredPage[] = products.map((product) => ({
  path: `/products/${product.slug}`,
  label: product.name,
  group: "Products",
}));

const BLOG_PAGES: MonitoredPage[] = blogPosts.map((post) => ({
  path: `/blog/${post.slug}`,
  label: post.title,
  group: "Blog",
}));

/** Every indexable page the sitemap advertises. */
export const MONITORED_PAGES: readonly MonitoredPage[] = [
  ...STATIC_PAGES,
  ...SERVICE_PAGES,
  ...PRODUCT_PAGES,
  ...BLOG_PAGES,
];

/** Homepage first, then the rest, for default selections. */
export const DEFAULT_PAGE = MONITORED_PAGES[0];

export function findMonitoredPage(path: string): MonitoredPage | undefined {
  return MONITORED_PAGES.find((page) => page.path === path);
}

/** How many pages one technical check reads. */
export const PAGE_CHECK_LIMIT = 12;

/**
 * A representative, deterministic sample: the homepage and section indexes,
 * three services, up to three featured products and two blog posts. The page
 * reports that it is a sample, never a full-site crawl.
 */
export function getTechnicalCheckPages(): MonitoredPage[] {
  const featuredProducts = products
    .filter((product) => product.isFeatured || product.isPopular)
    .slice(0, 3)
    .map<MonitoredPage>((product) => ({
      path: `/products/${product.slug}`,
      label: product.name,
      group: "Products",
    }));

  const candidates: (MonitoredPage | undefined)[] = [
    STATIC_PAGES[0],
    ...STATIC_PAGES.filter((page) =>
      ["/services", "/products", "/blog", "/contact", "/request-a-quote"].includes(page.path)
    ),
    ...SERVICE_PAGES.slice(0, 3),
    ...featuredProducts,
    ...BLOG_PAGES.slice(0, 2),
  ];

  const seen = new Set<string>();
  const selected: MonitoredPage[] = [];
  for (const page of candidates) {
    if (!page || seen.has(page.path)) continue;
    seen.add(page.path);
    selected.push(page);
    if (selected.length >= PAGE_CHECK_LIMIT) break;
  }
  return selected;
}

/** Groups for the `<optgroup>` elements in the page/URL selectors. */
export const MONITORED_PAGE_GROUPS: readonly MonitoredPageGroup[] = [
  "Homepage",
  "Static",
  "Services",
  "Products",
  "Blog",
];
