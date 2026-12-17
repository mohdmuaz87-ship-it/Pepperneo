export type WebhookStatus = "pending" | "sent" | "failed";

export type LeadRecord = {
  id: string;
  language: "en" | "ms";
  name: string;
  company: string | null;
  email: string;
  whatsapp: string | null;
  target_country: string;
  product: string;
  order_quantity: string;
  stage: string;
  message: string | null;
  source_page: string | null;
  landing_page: string | null;
  referrer: string | null;
  utm: Record<string, string>;
  status: "new" | "spam";
  webhook_status: WebhookStatus;
};

export type LeadInsert = Omit<LeadRecord, "id">;

export type QuoteSubmitResult =
  | {
      ok: true;
      leadId: string;
      webhookStatus: WebhookStatus;
      redirectTo?: string;
    }
  | {
      ok: false;
      code:
        | "validation"
        | "spam"
        | "rate_limit"
        | "product_unavailable"
        | "config"
        | "persist";
      fieldErrors?: Record<string, string[]>;
      message?: string;
    };
