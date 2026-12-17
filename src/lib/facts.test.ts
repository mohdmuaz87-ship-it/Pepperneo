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

  it("exposes only owner-cleared chrome and GI facts as verified", () => {
    expect(getFact("sales_email")).toBe("pepperneo@gmail.com");
    expect(getFact("office_address")).toContain("Dengkil");
    expect(getFact("whatsapp_number")).toBe("+60176048406");
    expect(getFact("legal_entity")).toContain("working name");
    expect(getFact("gi_name_use")).toContain("geographic origin");
    expect(getFact("registration_no")).toBeNull();
    expect(getFact("black_pepper_supplied")).toBeNull();
    expect(getFact("gmp_cosmetic")).toBeNull();
    expect(isFactVerified("halal")).toBe(false);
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
    expect(isPagePublished(page)).toBe(true);
    expect(
      isPagePublished(page, () => null),
    ).toBe(false);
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
    expect(isPagePublished(getPageByPath("/privacy")!)).toBe(true);
    expect(isPagePublished(getPageByPath("/terms")!)).toBe(true);
    expect(isPagePublished(getPageByPath("/privacy")!, () => null)).toBe(false);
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
    expect(paths).toContain("/sarawak-white-pepper");
    expect(paths).toContain("/privacy");
    expect(paths).toContain("/terms");
    expect(paths).not.toContain("/quality-and-certificates");
    expect(paths).not.toContain("/sarawak-black-pepper");
  });
});

describe("navigation chrome", () => {
  it("builds English header without Export or still-gated items", () => {
    const nav = getHeaderNav("en");
    const flatLabels = [
      ...nav.groups.flatMap((g) => g.items.map((i) => i.label)),
      ...nav.links.map((l) => l.label),
    ];
    expect(flatLabels).toContain("OEM skincare");
    expect(flatLabels).toContain("How it works");
    expect(flatLabels).toContain("White pepper");
    expect(flatLabels).not.toContain("Export");
    expect(flatLabels).not.toContain("Black pepper");
    expect(flatLabels).not.toContain("Quality");
    expect(nav.groups.find((g) => g.label === "Sarawak pepper")).toBeDefined();
    expect(nav.quote.href).toBe("/request-a-quote");
  });

  it("puts Export in the footer and Guides without href", () => {
    const footer = getFooterNav("en");
    const exportLink = footer.links.find((l) => l.label === "Export");
    expect(exportLink?.href).toBe("/export");
    const guides = footer.links.find((l) => l.label === "Guides");
    expect(guides?.href).toBeNull();
    expect(footer.links.find((l) => l.label === "Privacy")?.href).toBe(
      "/privacy",
    );
    expect(footer.company.email).toBe("pepperneo@gmail.com");
    expect(footer.company.whatsapp).toBe("+60176048406");
  });

  it("exposes WhatsApp when the number is verified", () => {
    expect(getWhatsAppHref()).toBe("https://wa.me/60176048406");
  });

  it("uses short Malay header links", () => {
    const nav = getHeaderNav("ms");
    expect(nav.quote.label).toBe("Minta sebut harga");
    expect(nav.languageSwitch?.label).toBe("English");
    expect(nav.links.some((l) => l.label === "Kilang OEM")).toBe(true);
  });
});
