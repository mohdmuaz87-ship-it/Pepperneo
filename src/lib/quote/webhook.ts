const WEBHOOK_TIMEOUT_MS = 5_000;

/**
 * POST the lead payload to Make.com. Times out after 5 seconds.
 * Throws on network/HTTP failure so the caller can mark webhook_status=failed.
 */
export async function sendMakeWebhook(
  payload: Record<string, unknown>,
  fetchImpl: typeof fetch = fetch,
  url = process.env.MAKE_LEAD_WEBHOOK_URL,
): Promise<void> {
  if (!url) {
    throw new Error("Missing MAKE_LEAD_WEBHOOK_URL");
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);

  try {
    const response = await fetchImpl(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Webhook HTTP ${response.status}`);
    }
  } finally {
    clearTimeout(timer);
  }
}
