import { getBrandName, getFact } from "./facts";
import {
  getPublishedPages,
  getPageByPath,
  type PageDefinition,
} from "./pages";
import { canonicalFor, getSiteUrl } from "./site";
import { isSiteIndexable } from "./indexable";

export type Crumb = {
  label: string;
  href?: string;
};

/** Content pack / pages.json last real edit (README: Prepared 17 December 2026). */
export const CONTENT_LASTMOD = "2026-12-17";

/**
 * Service pages get Service JSON-LD (provider = Pepperneo, never manufacturer).
 * Home + About get Organization. Guides (phase 2) get Article later.
 */
export const SERVICE_PATHS = new Set<string>([
  "/oem-skincare-malaysia",
  "/private-label-balm",
  "/private-label-pepper-and-spices",
  "/sarawak-white-pepper",
  "/sarawak-black-pepper",
  "/export",
  "/quality-and-certificates",
  "/ms/kilang-oem",
]);

export type JsonLd = Record<string, unknown>;

/** Published Phase-1 pages that may appear in the XML sitemap (never thank-you). */
export function getSitemapPages(): PageDefinition[] {
  return getPublishedPages().filter((page) => page.index === true);
}

export function buildOrganizationJsonLd(): JsonLd {
  const brand = getBrandName();
  const url = getSiteUrl();
  const organization: JsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand,
    url,
  };

  const email = getFact("sales_email");
  if (email) {
    organization.email = email;
  }

  const legalName = getFact("legal_entity");
  if (legalName) {
    organization.legalName = legalName;
  }

  const address = getFact("office_address");
  if (address) {
    organization.address = {
      "@type": "PostalAddress",
      streetAddress: address,
    };
  }

  // Verified facts only — no invented description, no manufacturer claims.
  return organization;
}

export function buildServiceJsonLd(page: PageDefinition): JsonLd {
  const brand = getBrandName();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    description: page.description,
    url: canonicalFor(page.path),
    provider: {
      "@type": "Organization",
      name: brand,
      url: getSiteUrl(),
    },
  };
}

export function buildBreadcrumbJsonLd(
  path: string,
  crumbs: Crumb[],
): JsonLd | null {
  if (path === "/" || crumbs.length === 0) {
    return null;
  }

  const itemListElement = crumbs.map((crumb, index) => {
    const item: JsonLd = {
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
    };
    if (crumb.href) {
      item.item = canonicalFor(crumb.href);
    } else {
      item.item = canonicalFor(path);
    }
    return item;
  });

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };
}

export function crumbsForPath(path: string, lang: "en" | "ms"): Crumb[] {
  if (path === "/" || (lang === "ms" && path === "/ms/kilang-oem")) {
    return [];
  }
  const page = getPageByPath(path);
  if (lang === "ms") {
    return [
      { label: "Kilang OEM", href: "/ms/kilang-oem" },
      { label: page?.h1 ?? path },
    ];
  }
  return [
    { label: "Home", href: "/" },
    { label: page?.h1 ?? path },
  ];
}

/** Collect JSON-LD graphs for a page. No LocalBusiness / Product / ratings. */
export function buildPageJsonLd(path: string): JsonLd[] {
  const page = getPageByPath(path);
  if (!page) {
    return [];
  }

  const graphs: JsonLd[] = [];

  if (path === "/" || path === "/about") {
    graphs.push(buildOrganizationJsonLd());
  }

  if (SERVICE_PATHS.has(path)) {
    graphs.push(buildServiceJsonLd(page));
  }

  if (path !== "/") {
    const crumbs = crumbsForPath(path, page.lang);
    const breadcrumb = buildBreadcrumbJsonLd(path, crumbs);
    if (breadcrumb) {
      graphs.push(breadcrumb);
    }
  }

  return graphs;
}

/**
 * Robots metadata for a page.
 * SITE_INDEXABLE=false → always noindex.
 * /thank-you (page.index false) → always noindex.
 */
export function robotsForPage(page: PageDefinition): {
  index: boolean;
  follow: boolean;
} {
  if (!isSiteIndexable() || !page.index) {
    return { index: false, follow: false };
  }
  return { index: true, follow: true };
}

