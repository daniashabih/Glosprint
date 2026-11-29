import "server-only";

import { SITE_URL } from "@/config/seo";
import {
  getTechnicalCheckPages,
  MONITORED_PAGES,
  type MonitoredPage,
} from "@/lib/admin/site-pages";

const PAGE_TIMEOUT_MS = 5_000;
const MAX_HTML_BYTES = 1_000_000;
const MAX_INTERNAL_LINKS = 20;
const CACHE_TTL_MS = 10 * 60 * 1000;

export type AuditStatus = "good" | "needs-attention" | "error" | "not-checked";
export type TechnicalFinding = {
  url: string;
  label: string;
  detail: string;
};
export type TechnicalCheck = {
  status: AuditStatus;
  checked: number;
  affected: number;
  findings: TechnicalFinding[];
};
export type TechnicalSeoReport = {
  updatedAt: string;
  scope: {
    samplePages: number;
    sitemapPages: number;
    isFullCrawl: false;
    note: string;
  };
  checks: {
    pageTitles: TechnicalCheck;
    metaDescriptions: TechnicalCheck;
    duplicateTitles: TechnicalCheck;
    canonicalTags: TechnicalCheck;
    imageAlt: TechnicalCheck;
    internalLinks: TechnicalCheck;
    httpAndRedirects: TechnicalCheck;
  };
  pages: Array<{
    url: string;
    label: string;
    httpStatus: number | null;
    finalUrl: string | null;
    redirects: number;
    title: string | null;
    description: string | null;
    canonical: string | null;
    images: number | null;
    imagesMissingAlt: number | null;
  }>;
};

type PageResponse = {
  page: MonitoredPage;
  requestedUrl: string;
  status: number | null;
  finalUrl: string | null;
  redirects: number;
  html: string | null;
  error: string | null;
};

type ParsedPage = PageResponse & {
  title: string | null;
  description: string | null;
  canonical: string | null;
  images: number;
  imagesMissingAlt: number;
  links: string[];
};

type LinkCheck = {
  url: string;
  status: number | null;
  redirects: number;
  finalUrl: string | null;
  error: string | null;
};

const auditCache = new Map<string, { expiresAt: number; report: TechnicalSeoReport }>();
let auditInFlight: Promise<TechnicalSeoReport> | undefined;

function decodeHtml(value: string): string {
  return value
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_, decimal: string) =>
      String.fromCodePoint(Number(decimal))
    )
    .replace(/&#x([\da-f]+);/gi, (_, hexadecimal: string) =>
      String.fromCodePoint(parseInt(hexadecimal, 16))
    );
}

function parseAttributes(tag: string): Map<string, string> {
  const attributes = new Map<string, string>();
  const body = tag.replace(/^<\w+|\/?>$/g, "");
  const attributePattern =
    /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match: RegExpExecArray | null;
  while ((match = attributePattern.exec(body))) {
    attributes.set(
      match[1].toLowerCase(),
      decodeHtml(match[2] ?? match[3] ?? match[4] ?? "")
    );
  }
  return attributes;
}

function cleanText(value: string | undefined): string | null {
  if (!value) return null;
  const text = decodeHtml(value.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
  return text || null;
}

function findMetaDescription(html: string): string | null {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    const attributes = parseAttributes(tag);
    if (attributes.get("name")?.toLowerCase() === "description") {
      return cleanText(attributes.get("content"));
    }
  }
  return null;
}

function findCanonical(html: string, baseUrl: string): string | null {
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    const attributes = parseAttributes(tag);
    const relations = (attributes.get("rel") ?? "").toLowerCase().split(/\s+/);
    const href = attributes.get("href");
    if (!relations.includes("canonical") || !href) continue;
    try {
      return new URL(href, baseUrl).toString();
    } catch {
      return href;
    }
  }
  return null;
}

function parsePage(pageResponse: PageResponse): ParsedPage {
  const html = pageResponse.html ?? "";
  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i);
  const title = cleanText(titleMatch?.[1]);
  const images = html.match(/<img\b[^>]*>/gi) ?? [];
  const imagesMissingAlt = images.filter((tag) => {
    const alt = parseAttributes(tag).get("alt");
    return alt === undefined || alt.trim() === "";
  }).length;
  const origin = new URL(SITE_URL).origin;
  const foundLinks = new Set<string>();
  const anchors = html.match(/<a\b[^>]*>/gi) ?? [];
  for (const anchor of anchors) {
    const href = parseAttributes(anchor).get("href");
    if (!href || href.startsWith("#")) continue;
    try {
      const target = new URL(href, pageResponse.finalUrl ?? pageResponse.requestedUrl);
      if (
        target.protocol !== "https:" ||
        target.origin !== origin ||
        target.pathname.startsWith("/admin") ||
        target.pathname.startsWith("/api")
      ) {
        continue;
      }
      target.hash = "";
      foundLinks.add(target.toString());
    } catch {
      continue;
    }
    if (foundLinks.size >= MAX_INTERNAL_LINKS) break;
  }

  return {
    ...pageResponse,
    title,
    description: pageResponse.html ? findMetaDescription(html) : null,
    canonical: pageResponse.html
      ? findCanonical(html, pageResponse.finalUrl ?? pageResponse.requestedUrl)
      : null,
    images: pageResponse.html ? images.length : 0,
    imagesMissingAlt: pageResponse.html ? imagesMissingAlt : 0,
    links: [...foundLinks],
  };
}

async function readHtml(response: Response): Promise<string> {
  const reader = response.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let bytes = 0;
  let result = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_HTML_BYTES) {
        await reader.cancel();
        break;
      }
      result += decoder.decode(value, { stream: true });
    }
    return result + decoder.decode();
  } finally {
    reader.releaseLock();
  }
}

async function fetchSameSite(
  initialUrl: string,
  method: "GET" | "HEAD"
): Promise<{ response: Response; finalUrl: string; redirects: number }> {
  const siteOrigin = new URL(SITE_URL).origin;
  let currentUrl = new URL(initialUrl);
  let redirects = 0;

  for (let attempt = 0; attempt <= 4; attempt++) {
    const response = await fetch(currentUrl, {
      method,
      redirect: "manual",
      cache: "no-store",
      headers: { "User-Agent": "Glosprint-Technical-SEO-Monitor/1.0" },
      signal: AbortSignal.timeout(PAGE_TIMEOUT_MS),
    });

    if (response.status < 300 || response.status >= 400) {
      return { response, finalUrl: currentUrl.toString(), redirects };
    }

    const location = response.headers.get("location");
    await response.body?.cancel();
    if (!location) {
      return { response, finalUrl: currentUrl.toString(), redirects };
    }

    const nextUrl = new URL(location, currentUrl);
    if (nextUrl.protocol !== "https:" || nextUrl.origin !== siteOrigin) {
      return { response, finalUrl: nextUrl.toString(), redirects: redirects + 1 };
    }

    redirects++;
    if (attempt === 4) {
      return { response, finalUrl: currentUrl.toString(), redirects };
    }
    currentUrl = nextUrl;
  }

  throw new Error("Too many redirects.");
}

async function fetchPage(page: MonitoredPage): Promise<ParsedPage> {
  const requestedUrl = new URL(page.path, SITE_URL).toString();
  try {
    const { response, finalUrl, redirects } = await fetchSameSite(requestedUrl, "GET");
    if (response.status < 200 || response.status >= 300) {
      await response.body?.cancel();
      return parsePage({
        page,
        requestedUrl,
        status: response.status,
        finalUrl,
        redirects,
        html: null,
        error: `Page responded with HTTP ${response.status}.`,
      });
    }
    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("text/html")) {
      await response.body?.cancel();
      return parsePage({
        page,
        requestedUrl,
        status: response.status,
        finalUrl,
        redirects,
        html: null,
        error: "The response was not an HTML document.",
      });
    }

    return parsePage({
      page,
      requestedUrl,
      status: response.status,
      finalUrl,
      redirects,
      html: await readHtml(response),
      error: null,
    });
  } catch {
    return parsePage({
      page,
      requestedUrl,
      status: null,
      finalUrl: null,
      redirects: 0,
      html: null,
      error: "The page could not be fetched within the monitor timeout.",
    });
  }
}

async function checkLink(url: string): Promise<LinkCheck> {
  try {
    let result = await fetchSameSite(url, "HEAD");
    if (result.response.status === 405 || result.response.status === 501) {
      await result.response.body?.cancel();
      result = await fetchSameSite(url, "GET");
      await result.response.body?.cancel();
    }
    return {
      url,
      status: result.response.status,
      redirects: result.redirects,
      finalUrl: result.finalUrl,
      error: null,
    };
  } catch {
    return {
      url,
      status: null,
      redirects: 0,
      finalUrl: null,
      error: "The internal link could not be reached within the monitor timeout.",
    };
  }
}

async function mapWithConcurrency<T, R>(
  items: readonly T[],
  concurrency: number,
  task: (item: T) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let nextIndex = 0;
  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, async () => {
      while (nextIndex < items.length) {
        const index = nextIndex++;
        results[index] = await task(items[index]);
      }
    })
  );
  return results;
}

function checkStatus(
  checked: number,
  affected: number,
  severity: "attention" | "error" = "attention"
): AuditStatus {
  if (checked === 0) return "not-checked";
  if (affected === 0) return "good";
  return severity === "error" ? "error" : "needs-attention";
}

function createCheck(
  status: AuditStatus,
  checked: number,
  findings: TechnicalFinding[]
): TechnicalCheck {
  return { status, checked, affected: findings.length, findings };
}

function makeFinding(url: string, label: string, detail: string): TechnicalFinding {
  return { url, label, detail };
}

async function createAudit(): Promise<TechnicalSeoReport> {
  const sample = getTechnicalCheckPages();
  const pages = await mapWithConcurrency(sample, 4, fetchPage);
  const readablePages = pages.filter((page) => page.html !== null);
  const missingTitles = pages
    .filter((page) => page.html !== null && !page.title)
    .map((page) => makeFinding(page.requestedUrl, page.page.label, "No non-empty <title> was found."));
  const missingDescriptions = pages
    .filter((page) => page.html !== null && !page.description)
    .map((page) =>
      makeFinding(page.requestedUrl, page.page.label, "No non-empty meta description was found.")
    );
  const missingCanonicals = pages
    .filter((page) => page.html !== null && !page.canonical)
    .map((page) =>
      makeFinding(page.requestedUrl, page.page.label, "No canonical link was found.")
    );
  const imageFindings = pages
    .filter((page) => page.imagesMissingAlt > 0)
    .map((page) =>
      makeFinding(
        page.requestedUrl,
        page.page.label,
        `${page.imagesMissingAlt} of ${page.images} images have missing or empty alt attributes.`
      )
    );

  const titleGroups = new Map<string, ParsedPage[]>();
  for (const page of readablePages) {
    if (!page.title) continue;
    const key = page.title.toLocaleLowerCase();
    titleGroups.set(key, [...(titleGroups.get(key) ?? []), page]);
  }
  const duplicateTitleGroups = [...titleGroups.values()].filter((group) => group.length > 1);
  const duplicateTitleFindings = duplicateTitleGroups.map((group) =>
    makeFinding(
      group[0].requestedUrl,
      group[0].title ?? "Duplicate title",
      `Also used by ${group
        .slice(1)
        .map((page) => page.requestedUrl)
        .join(", ")}.`
    )
  );

  const allLinks = [...new Set(pages.flatMap((page) => page.links))].slice(
    0,
    MAX_INTERNAL_LINKS
  );
  const linkResults = await mapWithConcurrency(allLinks, 4, checkLink);
  const brokenLinks = linkResults
    .filter((link) => link.error || link.status === null || link.status >= 400)
    .map((link) =>
      makeFinding(
        link.url,
        link.url,
        link.error ?? `Internal link responded with HTTP ${link.status}.`
      )
    );
  const redirectLinks = linkResults
    .filter((link) => !link.error && link.status !== null && link.status < 400 && link.redirects > 0)
    .map((link) =>
      makeFinding(
        link.url,
        link.url,
        `Redirects ${link.redirects} time${link.redirects === 1 ? "" : "s"} to ${link.finalUrl}.`
      )
    );
  const httpFindings = pages
    .filter((page) => page.status === null || page.status >= 400 || page.error)
    .map((page) =>
      makeFinding(
        page.requestedUrl,
        page.page.label,
        page.error ?? `Page responded with HTTP ${page.status}.`
      )
    );
  const redirectFindings = pages
    .filter((page) => page.status !== null && page.status < 400 && page.redirects > 0)
    .map((page) =>
      makeFinding(
        page.requestedUrl,
        page.page.label,
        `Redirects ${page.redirects} time${page.redirects === 1 ? "" : "s"} to ${page.finalUrl}.`
      )
    );
  const checkedPages = pages.filter((page) => page.status !== null).length;
  const checkedImages = pages.reduce((total, page) => total + page.images, 0);

  return {
    updatedAt: new Date().toISOString(),
    scope: {
      samplePages: pages.length,
      sitemapPages: MONITORED_PAGES.length,
      isFullCrawl: false,
      note: `This is a representative sample of ${pages.length} pages selected from ${MONITORED_PAGES.length} sitemap entries. It is not a full-site crawl.`,
    },
    checks: {
      pageTitles: createCheck(
        checkStatus(readablePages.length, missingTitles.length),
        readablePages.length,
        missingTitles
      ),
      metaDescriptions: createCheck(
        checkStatus(readablePages.length, missingDescriptions.length),
        readablePages.length,
        missingDescriptions
      ),
      duplicateTitles: createCheck(
        checkStatus(readablePages.length, duplicateTitleFindings.length),
        readablePages.length,
        duplicateTitleFindings
      ),
      canonicalTags: createCheck(
        checkStatus(readablePages.length, missingCanonicals.length),
        readablePages.length,
        missingCanonicals
      ),
      imageAlt: createCheck(
        checkStatus(checkedImages, imageFindings.reduce((sum, finding) => {
          const match = finding.detail.match(/^(\d+)/);
          return sum + (match ? Number(match[1]) : 0);
        }, 0)),
        checkedImages,
        imageFindings
      ),
      internalLinks: {
        status:
          brokenLinks.length > 0
            ? "error"
            : redirectLinks.length > 0
              ? "needs-attention"
              : linkResults.length === 0
                ? "not-checked"
                : "good",
        checked: linkResults.length,
        affected: brokenLinks.length + redirectLinks.length,
        findings: [...brokenLinks, ...redirectLinks],
      },
      httpAndRedirects: {
        status:
          httpFindings.length > 0
            ? "error"
            : redirectFindings.length > 0
              ? "needs-attention"
              : checkedPages === 0
                ? "not-checked"
                : "good",
        checked: checkedPages,
        affected: httpFindings.length + redirectFindings.length,
        findings: [...httpFindings, ...redirectFindings],
      },
    },
    pages: pages.map((page) => ({
      url: page.requestedUrl,
      label: page.page.label,
      httpStatus: page.status,
      finalUrl: page.finalUrl,
      redirects: page.redirects,
      title: page.title,
      description: page.description,
      canonical: page.canonical,
      images: page.html === null ? null : page.images,
      imagesMissingAlt: page.html === null ? null : page.imagesMissingAlt,
    })),
  };
}

export async function getTechnicalSeoReport(): Promise<TechnicalSeoReport> {
  const cacheKey = new URL(SITE_URL).origin;
  const cached = auditCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.report;
  if (auditInFlight) return auditInFlight;

  auditInFlight = createAudit();
  try {
    const report = await auditInFlight;
    auditCache.set(cacheKey, { report, expiresAt: Date.now() + CACHE_TTL_MS });
    return report;
  } finally {
    auditInFlight = undefined;
  }
}
