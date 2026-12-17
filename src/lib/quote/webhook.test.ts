import { describe, expect, it, vi } from "vitest";
import { sendMakeWebhook } from "./webhook";

describe("sendMakeWebhook", () => {
  it("posts JSON to the webhook URL", async () => {
    const fetchImpl = vi.fn(async () => new Response(null, { status: 200 }));
    await sendMakeWebhook(
      { leadId: "1" },
      fetchImpl as unknown as typeof fetch,
      "https://hook.example/lead",
    );
    expect(fetchImpl).toHaveBeenCalledOnce();
    const call = fetchImpl.mock.calls[0] as unknown as [
      string,
      RequestInit | undefined,
    ];
    expect(call[0]).toBe("https://hook.example/lead");
    expect(call[1]?.method).toBe("POST");
  });

  it("throws when the webhook URL is missing", async () => {
    await expect(
      sendMakeWebhook({ leadId: "1" }, fetch, undefined),
    ).rejects.toThrow(/MAKE_LEAD_WEBHOOK_URL/);
  });

  it("throws on non-OK HTTP status", async () => {
    const fetchImpl = vi.fn(async () => new Response(null, { status: 500 }));
    await expect(
      sendMakeWebhook(
        { leadId: "1" },
        fetchImpl as unknown as typeof fetch,
        "https://hook.example/lead",
      ),
    ).rejects.toThrow(/500/);
  });
});
