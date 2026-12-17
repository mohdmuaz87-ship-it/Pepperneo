import { describe, expect, it } from "vitest";
import {
  ANALYTICS_EVENTS,
  buildTrackedEvent,
  isKeyEvent,
  sanitizeAnalyticsParams,
} from "./analytics";

describe("analytics events", () => {
  it("defines the four required events", () => {
    expect(ANALYTICS_EVENTS).toEqual([
      "quote_start",
      "quote_submit",
      "whatsapp_click",
      "sample_cta_click",
    ]);
  });

  it("marks quote_submit as the key event", () => {
    expect(isKeyEvent("quote_submit")).toBe(true);
    expect(isKeyEvent("quote_start")).toBe(false);
  });

  it("only keeps page_path, product and language", () => {
    const input = {
      page_path: "/request-a-quote",
      product: "balm" as string | null,
      language: "en" as const,
      email: "secret@example.com",
    };
    const sanitized = sanitizeAnalyticsParams(input);
    expect(sanitized).toEqual({
      page_path: "/request-a-quote",
      product: "balm",
      language: "en",
    });
    expect(Object.keys(sanitized).sort()).toEqual([
      "language",
      "page_path",
      "product",
    ]);
  });

  it("builds a tracked event with keyEvent flag", () => {
    const event = buildTrackedEvent("quote_submit", {
      page_path: "/ms/minta-sebut-harga",
      product: "skincare",
      language: "ms",
    });
    expect(event).toEqual({
      name: "quote_submit",
      keyEvent: true,
      params: {
        page_path: "/ms/minta-sebut-harga",
        product: "skincare",
        language: "ms",
      },
    });
  });
});
