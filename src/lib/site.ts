import type { Metadata } from "next";
import { getPageByPath, type PageDefinition } from "./pages";

const FALLBACK_SITE_URL = "https://pepperneo.com";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) {
    return FALLBACK_SITE_URL;
  }
  return raw.replace(/\/$/, "");
}

export function canonicalFor(path: string): string {
  if (path === "/") {
    return getSiteUrl();
  }
  return `${getSiteUrl()}${path}`;
}

export function quoteHref(sourcePath: string, lang: "en" | "ms" = "en"): string {
  const base = lang === "ms" ? "/ms/minta-sebut-harga" : "/request-a-quote";
  const params = new URLSearchParams({ source: sourcePath });
  return `${base}?${params.toString()}`;
}

export function buildPageMetadata(path: string): Metadata {
  const page = getPageByPath(path);
  if (!page) {
    return {};
  }

  const canonical = canonicalFor(path);
  const robots = page.index
    ? undefined
    : { index: false as const, follow: false as const };

  const metadata: Metadata = {
    title: { absolute: page.title },
    description: page.description,
    alternates: {
      canonical,
    },
    robots: robots ?? {
      // SITE_INDEXABLE stays false until launch (Step 4 may refine headers)
      index: false,
      follow: false,
    },
  };

  // hreflang only for true quote-form translation pair
  if (path === "/request-a-quote") {
    metadata.alternates = {
      canonical,
      languages: {
        en: canonicalFor("/request-a-quote"),
        ms: canonicalFor("/ms/minta-sebut-harga"),
      },
    };
  }
  if (path === "/ms/minta-sebut-harga") {
    metadata.alternates = {
      canonical,
      languages: {
        en: canonicalFor("/request-a-quote"),
        ms: canonicalFor("/ms/minta-sebut-harga"),
      },
    };
  }

  return metadata;
}

export function requirePage(path: string): PageDefinition {
  const page = getPageByPath(path);
  if (!page) {
    throw new Error(`Missing page definition for ${path}`);
  }
  return page;
}
