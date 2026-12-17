import { describe, expect, it } from "vitest";
import { fillFactTemplate } from "./facts-ui";
import { assertPagePublished } from "./publish";
import { isPathPublished } from "./pages";

describe("fillFactTemplate", () => {
  it("returns null when a token fact is unverified", () => {
    expect(fillFactTemplate("Orders start from {{moq_balm}}.")).toBeNull();
  });
});

describe("gated phase-1 paths with current facts", () => {
  it("leaves Sarawak, quality, privacy and terms unpublished", () => {
    expect(isPathPublished("/sarawak-white-pepper")).toBe(false);
    expect(isPathPublished("/sarawak-black-pepper")).toBe(false);
    expect(isPathPublished("/quality-and-certificates")).toBe(false);
    expect(isPathPublished("/privacy")).toBe(false);
    expect(isPathPublished("/ms/privasi")).toBe(false);
    expect(isPathPublished("/terms")).toBe(false);
  });

  it("keeps always-on phase-1 paths published", () => {
    expect(isPathPublished("/")).toBe(true);
    expect(isPathPublished("/oem-skincare-malaysia")).toBe(true);
    expect(isPathPublished("/private-label-balm")).toBe(true);
    expect(isPathPublished("/private-label-pepper-and-spices")).toBe(true);
    expect(isPathPublished("/how-it-works")).toBe(true);
    expect(isPathPublished("/export")).toBe(true);
    expect(isPathPublished("/about")).toBe(true);
    expect(isPathPublished("/request-a-quote")).toBe(true);
    expect(isPathPublished("/thank-you")).toBe(true);
    expect(isPathPublished("/ms/kilang-oem")).toBe(true);
    expect(isPathPublished("/ms/minta-sebut-harga")).toBe(true);
  });

  it("keeps phase-2 guide paths unpublished (text without href)", () => {
    expect(isPathPublished("/guides")).toBe(false);
    expect(isPathPublished("/guides/oem-vs-odm")).toBe(false);
  });

  it("assertPagePublished throws the Next notFound sentinel for gated paths", () => {
    expect(() => assertPagePublished("/sarawak-white-pepper")).toThrow();
  });
});
