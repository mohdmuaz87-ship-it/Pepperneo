import pagesData from "../../content/pages.json";
import { getFact, type FactKey } from "./facts";

export type PageLang = "en" | "ms";

export type PageDefinition = {
  path: string;
  lang: PageLang;
  phase: 1 | 2;
  primaryKeyword: string | null;
  title: string;
  description: string;
  h1: string;
  menu: string | null;
  requires: string[];
  requiresAny: string[];
  index: boolean;
};

const pages = pagesData as PageDefinition[];

export function loadPages(): PageDefinition[] {
  return pages;
}

export function getPageByPath(path: string): PageDefinition | undefined {
  return pages.find((page) => page.path === path);
}

/**
 * A page is published when it is Phase 1, every `requires` fact is verified,
 * and, if `requiresAny` is non-empty, at least one of those facts is verified.
 * Phase 2 (guides) stays unpublished until a later step intentionally launches them.
 */
export function isPagePublished(
  page: PageDefinition,
  factGetter: (key: FactKey | string) => string | null = getFact,
): boolean {
  if (page.phase !== 1) {
    return false;
  }

  if (page.requires.length > 0) {
    const allRequired = page.requires.every(
      (key) => factGetter(key) !== null,
    );
    if (!allRequired) {
      return false;
    }
  }

  if (page.requiresAny.length > 0) {
    const anyRequired = page.requiresAny.some(
      (key) => factGetter(key) !== null,
    );
    if (!anyRequired) {
      return false;
    }
  }

  return true;
}

export function getPublishedPages(
  factGetter: (key: FactKey | string) => string | null = getFact,
): PageDefinition[] {
  return pages.filter((page) => isPagePublished(page, factGetter));
}

export function isPathPublished(
  path: string,
  factGetter: (key: FactKey | string) => string | null = getFact,
): boolean {
  const page = getPageByPath(path);
  if (!page) {
    return false;
  }
  return isPagePublished(page, factGetter);
}
