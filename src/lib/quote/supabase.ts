import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { LeadInsert, WebhookStatus } from "./types";

export function getSupabaseAdmin(): SupabaseClient {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function insertLead(
  row: LeadInsert,
  client: SupabaseClient = getSupabaseAdmin(),
): Promise<{ id: string }> {
  const { data, error } = await client
    .from("leads")
    .insert({
      language: row.language,
      name: row.name,
      company: row.company,
      email: row.email,
      whatsapp: row.whatsapp,
      target_country: row.target_country,
      product: row.product,
      order_quantity: row.order_quantity,
      stage: row.stage,
      message: row.message,
      source_page: row.source_page,
      landing_page: row.landing_page,
      referrer: row.referrer,
      utm: row.utm,
      status: row.status,
      webhook_status: row.webhook_status,
    })
    .select("id")
    .single();

  if (error || !data?.id) {
    throw new Error(error?.message ?? "Lead insert failed");
  }
  return { id: data.id as string };
}

export async function updateWebhookStatus(
  id: string,
  status: WebhookStatus,
  client: SupabaseClient = getSupabaseAdmin(),
): Promise<void> {
  const { error } = await client
    .from("leads")
    .update({ webhook_status: status })
    .eq("id", id);
  if (error) {
    throw new Error(error.message);
  }
}
