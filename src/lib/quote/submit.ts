import { getFact } from "@/lib/facts";
import {
  assertProductAllowed,
  quoteFormSchema,
  resolveOrderQuantity,
  resolveTargetCountry,
  type QuoteFormInput,
  type ProductValue,
} from "./schema";
import {
  checkRateLimit,
  hashIp,
  isHoneypotTripped,
  isSubmittedTooFast,
  type RateLimitStore,
} from "./spam";
import type {
  LeadInsert,
  QuoteSubmitResult,
  WebhookStatus,
} from "./types";

export type QuoteSubmitDeps = {
  insertLead: (row: LeadInsert) => Promise<{ id: string }>;
  updateWebhookStatus: (
    id: string,
    status: WebhookStatus,
  ) => Promise<void>;
  sendWebhook: (payload: Record<string, unknown>) => Promise<void>;
  rateLimitStore?: RateLimitStore;
  hashIpFn?: (ip: string) => string;
  now?: () => number;
  allowBlackPepper?: boolean;
  clientIp: string;
};

/**
 * Shared submit pipeline: validate → spam checks → Supabase insert → Make webhook.
 * Webhook failure keeps the lead and still returns success.
 */
export async function submitQuote(
  raw: QuoteFormInput,
  deps: QuoteSubmitDeps,
): Promise<QuoteSubmitResult> {
  const now = deps.now ?? Date.now;
  const allowBlackPepper =
    deps.allowBlackPepper ?? getFact("black_pepper_supplied") !== null;

  const parsed = quoteFormSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".") || "_form";
      fieldErrors[key] ??= [];
      fieldErrors[key].push(issue.message);
    }
    return { ok: false, code: "validation", fieldErrors };
  }

  const data = parsed.data;

  if (!assertProductAllowed(data.product as ProductValue, allowBlackPepper)) {
    return {
      ok: false,
      code: "product_unavailable",
      fieldErrors: { product: ["unavailable"] },
    };
  }

  if (isHoneypotTripped(data.website)) {
    return { ok: false, code: "spam" };
  }

  if (isSubmittedTooFast(data.formStartedAt, now())) {
    return { ok: false, code: "spam" };
  }

  const ipHash = (deps.hashIpFn ?? hashIp)(deps.clientIp);
  if (!checkRateLimit(ipHash, deps.rateLimitStore, now())) {
    return { ok: false, code: "rate_limit" };
  }

  const utm: Record<string, string> = {};
  if (data.utmSource) utm.source = data.utmSource;
  if (data.utmMedium) utm.medium = data.utmMedium;
  if (data.utmCampaign) utm.campaign = data.utmCampaign;
  if (data.utmTerm) utm.term = data.utmTerm;
  if (data.utmContent) utm.content = data.utmContent;

  const lead: LeadInsert = {
    language: data.language,
    name: data.name,
    company: data.company ?? null,
    email: data.email,
    whatsapp: data.whatsapp ?? null,
    target_country: resolveTargetCountry(data),
    product: data.product,
    order_quantity: resolveOrderQuantity(data),
    stage: data.stage,
    message: data.message ?? null,
    source_page: data.sourcePage ?? null,
    landing_page: data.landingPage ?? null,
    referrer: data.referrer ?? null,
    utm,
    status: "new",
    webhook_status: "pending",
  };

  let leadId: string;
  try {
    const inserted = await deps.insertLead(lead);
    leadId = inserted.id;
  } catch {
    return {
      ok: false,
      code: "persist",
      message: "Could not save the lead.",
    };
  }

  let webhookStatus: WebhookStatus = "pending";
  try {
    await deps.sendWebhook({
      leadId,
      ...lead,
    });
    webhookStatus = "sent";
    await deps.updateWebhookStatus(leadId, "sent");
  } catch {
    webhookStatus = "failed";
    try {
      await deps.updateWebhookStatus(leadId, "failed");
    } catch {
      // Lead is already saved; do not fail the user-facing result.
    }
  }

  return {
    ok: true,
    leadId,
    webhookStatus,
    redirectTo: data.language === "en" ? "/thank-you" : undefined,
  };
}
