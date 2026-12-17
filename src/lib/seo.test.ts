import { afterEach, describe, expect, it, vi } from "vitest";
import { isSiteIndexable } from "./indexable";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  buildPageJsonLd,
  buildServiceJsonLd,
  getSitemapPages,
  robotsForPage,
} from "./seo";
import { getPageByPath } from "./pages";

describe("isSiteIndexable", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("is false when unset", () => {
    vi.stubEnv("SITE_INDEXABLE", "");
    expect(isSiteIndexable("")).toBe(false);
    expect(isSiteIndexable(undefined)).toBe(false);
  });

  it("is false for any value other than true", () => {
    expect(isSiteIndexable("false")).toBe(false);
    expect(isSiteIndexable("1")).toBe(false);
    expect(isSiteIndexable("yes")).toBe(false);
  });

  it("is true only for true", () => {
    expect(isSiteIndexable("true")).toBe(true);
    expect(isSiteIndexable("TRUE")).toBe(true);
  });
});

describe("getSitemapPages", () => {
  it("omits thank-you and unpublished gated pages", () => {
    const paths = getSitemapPages().map((page) => page.path);
    expect(paths).not.toContain("/thank-you");
    expect(paths).not.toContain("/sarawak-black-pepper");
    expect(paths).not.toContain("/quality-and-certificates");
    expect(paths).not.toContain("/guides");
    expect(paths).toContain("/");
    expect(paths).toContain("/oem-skincare-malaysia");
    expect(paths).toContain("/request-a-quote");
    expect(paths).toContain("/ms/kilang-oem");
    expect(paths).toContain("/sarawak-white-pepper");
    expect(paths).toContain("/privacy");
    expect(paths).toContain("/terms");
  });
});

describe("robotsForPage", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("always noindexes thank-you", () => {
    vi.stubEnv("SITE_INDEXABLE", "true");
    const page = getPageByPath("/thank-you");
    expect(page).toBeDefined();
    expect(robotsForPage(page!)).toEqual({ index: false, follow: false });
  });

  it("noindexes published pages while SITE_INDEXABLE is false", () => {
    vi.stubEnv("SITE_INDEXABLE", "false");
    const page = getPageByPath("/");
    expect(robotsForPage(page!)).toEqual({ index: false, follow: false });
  });
});

describe("JSON-LD", () => {
  it("builds Organization from verified facts only", () => {
    const org = buildOrganizationJsonLd();
    expect(org["@type"]).toBe("Organization");
    expect(org.name).toBe("Pepperneo");
    expect(org.email).toBe("pepperneo@gmail.com");
    expect(org.legalName).toContain("working name");
    expect(org).not.toHaveProperty("description");
    expect(JSON.stringify(org).toLowerCase()).not.toMatch(
      /localbusiness|aggregaterating|review/,
    );
  });

  it("builds Service with Pepperneo as provider", () => {
    const page = getPageByPath("/oem-skincare-malaysia")!;
    const service = buildServiceJsonLd(page);
    expect(service["@type"]).toBe("Service");
    expect((service.provider as { name: string }).name).toBe("Pepperneo");
  });

  it("builds BreadcrumbList for non-home pages", () => {
    const crumb = buildBreadcrumbJsonLd("/about", [
      { label: "Home", href: "/" },
      { label: "About Pepperneo" },
    ]);
    expect(crumb?.["@type"]).toBe("BreadcrumbList");
  });

  it("returns Organization on home and Service + Breadcrumb on service pages", () => {
    const home = buildPageJsonLd("/");
    expect(home.some((g) => g["@type"] === "Organization")).toBe(true);
    expect(home.some((g) => g["@type"] === "BreadcrumbList")).toBe(false);

    const oem = buildPageJsonLd("/oem-skincare-malaysia");
    expect(oem.some((g) => g["@type"] === "Service")).toBe(true);
    expect(oem.some((g) => g["@type"] === "BreadcrumbList")).toBe(true);
    expect(oem.some((g) => g["@type"] === "Product")).toBe(false);
    expect(oem.some((g) => g["@type"] === "LocalBusiness")).toBe(false);
  });
});
