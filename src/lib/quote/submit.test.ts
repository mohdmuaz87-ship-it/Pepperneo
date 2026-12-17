import { describe, expect, it, vi } from "vitest";
import { submitQuote, type QuoteSubmitDeps } from "./submit";
import {
  createMemoryRateLimitStore,
  hashIp,
  isHoneypotTripped,
  isSubmittedTooFast,
  MIN_FORM_MS,
  checkRateLimit,
  RATE_LIMIT_MAX,
} from "./spam";
import {
  assertProductAllowed,
  getAvailableProducts,
  quoteFormSchema,
  type QuoteFormInput,
} from "./schema";

function validInput(
  overrides: Partial<QuoteFormInput> = {},
): QuoteFormInput {
  return {
    language: "en",
    name: "Amina Lee",
    company: "North Brand",
    email: "amina@example.com",
    whatsapp: "+60123456789",
    countryPreset: "Malaysia",
    product: "balm",
    orderQuantity: "under_500",
    stage: "existing_brand",
    message: "Need a sample first.",
    sourcePage: "/request-a-quote",
    landingPage: "/request-a-quote",
    referrer: "https://google.com",
    website: "",
    formStartedAt: Date.now() - MIN_FORM_MS - 100,
    ...overrides,
  };
}

function mockDeps(
  overrides: Partial<QuoteSubmitDeps> = {},
): QuoteSubmitDeps {
  return {
    clientIp: "203.0.113.10",
    allowBlackPepper: false,
    rateLimitStore: createMemoryRateLimitStore(),
    insertLead: vi.fn(async () => ({ id: "lead-1" })),
    updateWebhookStatus: vi.fn(async () => undefined),
    sendWebhook: vi.fn(async () => undefined),
    now: () => Date.now(),
    ...overrides,
  };
}

describe("quoteFormSchema", () => {
  it("accepts a complete valid payload", () => {
    const result = quoteFormSchema.safeParse(validInput());
    expect(result.success).toBe(true);
  });

  it("rejects missing required fields", () => {
    const result = quoteFormSchema.safeParse(
      validInput({ name: "", email: "not-an-email" }),
    );
    expect(result.success).toBe(false);
  });

  it("requires countryOther when preset is other", () => {
    const result = quoteFormSchema.safeParse(
      validInput({ countryPreset: "other", countryOther: "" }),
    );
    expect(result.success).toBe(false);
  });
});

describe("product gating", () => {
  it("hides black pepper while unverified", () => {
    expect(getAvailableProducts(false)).not.toContain("black_pepper");
    expect(assertProductAllowed("black_pepper", false)).toBe(false);
  });

  it("includes black pepper when allowed", () => {
    expect(getAvailableProducts(true)).toContain("black_pepper");
    expect(assertProductAllowed("black_pepper", true)).toBe(true);
  });
});

describe("spam helpers", () => {
  it("trips honeypot when website is filled", () => {
    expect(isHoneypotTripped("http://spam.test")).toBe(true);
    expect(isHoneypotTripped("")).toBe(false);
  });

  it("rejects submissions that are too fast", () => {
    const now = 1_000_000;
    expect(isSubmittedTooFast(now - 500, now)).toBe(true);
    expect(isSubmittedTooFast(now - MIN_FORM_MS - 1, now)).toBe(false);
  });

  it("hashes IPs without returning the raw value", () => {
    const hashed = hashIp("203.0.113.10", "test-secret");
    expect(hashed).not.toContain("203.0.113");
    expect(hashed).toHaveLength(64);
  });

  it("rate-limits after the max attempts", () => {
    const store = createMemoryRateLimitStore();
    const key = "abc";
    const now = 5_000_000;
    for (let i = 0; i < RATE_LIMIT_MAX; i += 1) {
      expect(checkRateLimit(key, store, now)).toBe(true);
    }
    expect(checkRateLimit(key, store, now)).toBe(false);
  });
});

describe("submitQuote", () => {
  it("saves the lead, sends webhook, and redirects English success", async () => {
    const deps = mockDeps();
    const result = await submitQuote(validInput(), deps);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.leadId).toBe("lead-1");
      expect(result.webhookStatus).toBe("sent");
      expect(result.redirectTo).toBe("/thank-you");
    }
    expect(deps.insertLead).toHaveBeenCalledOnce();
    expect(deps.sendWebhook).toHaveBeenCalledOnce();
    expect(deps.updateWebhookStatus).toHaveBeenCalledWith("lead-1", "sent");
  });

  it("shows Malay success in place (no redirect)", async () => {
    const deps = mockDeps();
    const result = await submitQuote(
      validInput({ language: "ms", sourcePage: "/ms/minta-sebut-harga" }),
      deps,
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.redirectTo).toBeUndefined();
    }
  });

  it("returns validation errors without inserting", async () => {
    const deps = mockDeps();
    const result = await submitQuote(validInput({ email: "bad" }), deps);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.code).toBe("validation");
    }
    expect(deps.insertLead).not.toHaveBeenCalled();
  });

  it("rejects black pepper while unverified", async () => {
    const deps = mockDeps({ allowBlackPepper: false });
    const result = await submitQuote(
      validInput({ product: "black_pepper" }),
      deps,
    );
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.code).toBe("product_unavailable");
    }
    expect(deps.insertLead).not.toHaveBeenCalled();
  });

  it("treats honeypot as spam", async () => {
    const deps = mockDeps();
    const result = await submitQuote(
      validInput({ website: "https://bot.example" }),
      deps,
    );
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.code).toBe("spam");
    }
    expect(deps.insertLead).not.toHaveBeenCalled();
  });

  it("treats too-fast submit as spam", async () => {
    const now = 2_000_000;
    const deps = mockDeps({ now: () => now });
    const result = await submitQuote(
      validInput({ formStartedAt: now - 100 }),
      deps,
    );
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.code).toBe("spam");
    }
  });

  it("keeps the lead and still succeeds when the webhook fails", async () => {
    const deps = mockDeps({
      sendWebhook: vi.fn(async () => {
        throw new Error("timeout");
      }),
    });
    const result = await submitQuote(validInput(), deps);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.webhookStatus).toBe("failed");
      expect(result.redirectTo).toBe("/thank-you");
    }
    expect(deps.insertLead).toHaveBeenCalledOnce();
    expect(deps.updateWebhookStatus).toHaveBeenCalledWith("lead-1", "failed");
  });

  it("returns persist error when insert fails", async () => {
    const deps = mockDeps({
      insertLead: vi.fn(async () => {
        throw new Error("db down");
      }),
    });
    const result = await submitQuote(validInput(), deps);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.code).toBe("persist");
    }
  });
});
