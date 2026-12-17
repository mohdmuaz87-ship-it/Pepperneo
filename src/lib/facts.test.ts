import { describe, expect, it } from "vitest";
import {
  getBrandName,
  getFact,
  getFactFromEntry,
  isFactVerified,
  loadFacts,
  type FactEntry,
} from "./facts";
import {
  getPageByPath,
  getPublishedPages,
  isPagePublished,
  loadPages,
} from "./pages";
import { getFooterNav, getHeaderNav, getWhatsAppHref } from "./navigation";

function entry(
  overrides: Partial<FactEntry> & Pick<FactEntry, "value" | "verified">,
): FactEntry {
  return {
    label: "Test",
    evidence: null,
    checkedOn: null,
    source: "Test",
    ...overrides,
  };
}

describe("getFactFromEntry", () => {
  it("returns null when entry is missing", () => {
    expect(getFactFromEntry(undefined)).toBeNull();
  });

  it("returns null when not verified", () => {
    expect(
      getFactFromEntry(entry({ value: "Acme Sdn Bhd", verified: false })),
    ).toBeNull();
  });

  it("returns null when verified but value is null", () => {
    expect(getFactFromEntry(entry({ value: null, verified: true }))).toBeNull();
  });

  it("returns null when verified but value is blank", () => {
    expect(
      getFactFromEntry(entry({ value: "   ", verified: true })),
    ).toBeNull();
  });

  it("returns trimmed value when verified and non-empty", () => {
    expect(
      getFactFromEntry(entry({ value: "  Acme Sdn Bhd  ", verified: true })),
    ).toBe("Acme Sdn Bhd");
  });
});

describe("getFact against content/facts.json", () => {
  it("loads brand name without gating", () => {
    expect(getBrandName()).toBe("Pepperneo");
    expect(loadFacts().brand.name).toBe("Pepperneo");
  });

  it("returns null for every currently unverified business fact", () => {
    const facts = loadFacts().facts;
    for (const key of Object.keys(facts)) {
      expect(getFact(key)).toBeNull();
      expect(isFactVerified(key)).toBe(false);
    }
  });

  it("returns null for unknown keys", () => {
    expect(getFact("not_a_real_fact")).toBeNull();
  });
});

describe("isPagePublished", () => {
  const pages = loadPages();

  it("loads every page from pages.json", () => {
    expect(pages.length).toBeGreaterThan(10);
    expect(getPageByPath("/")).toBeDefined();
  });

  it("publishes pages with empty requires and requiresAny", () => {
    const home = getPageByPath("/");
    expect(home).toBeDefined();
    expect(isPagePublished(home!)).toBe(true);
  });

  it("gates Sarawak white pepper on gi_name_use", () => {
    const page = getPageByPath("/sarawak-white-pepper")!;
    expect(isPagePublished(page)).toBe(false);
    expect(
      isPagePublished(page, (key) =>
        key === "gi_name_use" ? "approved wording" : null,
      ),
    ).toBe(true);
  });

  it("gates Sarawak black pepper on both required facts", () => {
    const page = getPageByPath("/sarawak-black-pepper")!;
    expect(
      isPagePublished(page, (key) =>
        key === "gi_name_use" ? "approved wording" : null,
      ),
    ).toBe(false);
    expect(
      isPagePublished(page, (key) => {
        if (key === "gi_name_use") return "approved wording";
        if (key === "black_pepper_supplied") return "yes";
        return null;
      }),
    ).toBe(true);
  });

  it("gates quality page on any certificate fact", () => {
    const page = getPageByPath("/quality-and-certificates")!;
    expect(isPagePublished(page)).toBe(false);
    expect(
      isPagePublished(page, (key) =>
        key === "halal" ? "JAKIM, food and cosmetic" : null,
      ),
    ).toBe(true);
  });

  it("gates privacy and terms on legal_entity", () => {
    expect(isPagePublished(getPageByPath("/privacy")!)).toBe(false);
    expect(isPagePublished(getPageByPath("/terms")!)).toBe(false);
    const withLegal = (key: string) =>
      key === "legal_entity" ? "Pepperneo Sdn Bhd" : null;
    expect(isPagePublished(getPageByPath("/privacy")!, withLegal)).toBe(true);
    expect(isPagePublished(getPageByPath("/terms")!, withLegal)).toBe(true);
  });

  it("lists only publishable pages with current facts", () => {
    const published = getPublishedPages();
    const paths = published.map((p) => p.path);
    expect(paths).toContain("/");
    expect(paths).toContain("/request-a-quote");
    expect(paths).not.toContain("/sarawak-white-pepper");
    expect(paths).not.toContain("/quality-and-certificates");
    expect(paths).not.toContain("/privacy");
  });
});

describe("navigation chrome", () => {
  it("builds English header without gated or Export items", () => {
    const nav = getHeaderNav("en");
    const flatLabels = [
      ...nav.groups.flatMap((g) => g.items.map((i) => i.label)),
      ...nav.links.map((l) => l.label),
    ];
    expect(flatLabels).toContain("OEM skincare");
    expect(flatLabels).toContain("How it works");
    expect(flatLabels).not.toContain("Export");
    expect(flatLabels).not.toContain("White pepper");
    expect(flatLabels).not.toContain("Quality");
    expect(nav.groups.find((g) => g.label === "Sarawak pepper")).toBeUndefined();
    expect(nav.quote.href).toBe("/request-a-quote");
  });

  it("puts Export in the footer and Guides without href", () => {
    const footer = getFooterNav("en");
    const exportLink = footer.links.find((l) => l.label === "Export");
    expect(exportLink?.href).toBe("/export");
    const guides = footer.links.find((l) => l.label === "Guides");
    expect(guides?.href).toBeNull();
    expect(footer.links.find((l) => l.label === "Privacy")).toBeUndefined();
  });

  it("hides WhatsApp until the number is verified", () => {
    expect(getWhatsAppHref()).toBeNull();
  });

  it("uses short Malay header links", () => {
    const nav = getHeaderNav("ms");
    expect(nav.quote.label).toBe("Minta sebut harga");
    expect(nav.languageSwitch?.label).toBe("English");
    expect(nav.links.some((l) => l.label === "Kilang OEM")).toBe(true);
  });
});
