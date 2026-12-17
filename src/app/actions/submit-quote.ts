"use server";

import { headers } from "next/headers";
import { submitQuote } from "@/lib/quote/submit";
import { insertLead, updateWebhookStatus } from "@/lib/quote/supabase";
import type { QuoteFormInput } from "@/lib/quote/schema";
import type { QuoteSubmitResult } from "@/lib/quote/types";
import { sendMakeWebhook } from "@/lib/quote/webhook";

function clientIpFromHeaders(headerList: Headers): string {
  const forwarded = headerList.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return headerList.get("x-real-ip")?.trim() || "unknown";
}

export async function submitQuoteAction(
  raw: QuoteFormInput,
): Promise<QuoteSubmitResult> {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return {
      ok: false,
      code: "config",
      message: "Lead storage is not configured.",
    };
  }

  const headerList = await headers();
  const clientIp = clientIpFromHeaders(headerList);

  return submitQuote(raw, {
    clientIp,
    insertLead,
    updateWebhookStatus,
    sendWebhook: async (payload) => {
      // Webhook URL may be missing in early staging; treat as failure but keep lead.
      await sendMakeWebhook(payload);
    },
  });
}
