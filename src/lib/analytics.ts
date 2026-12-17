/**
 * Analytics events from docs/04-technical-spec.md.
 * Payload fields: page_path, product, language only. Never send PII.
 * GA loads only after consent (see ConsentAnalytics).
 */

export const ANALYTICS_EVENTS = [
  "quote_start",
  "quote_submit",
  "whatsapp_click",
  "sample_cta_click",
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[number];

export type AnalyticsPayload = {
  page_path: string;
  product: string | null;
  language: "en" | "ms";
};

export type TrackedEvent = {
  name: AnalyticsEventName;
  /** Key conversion event per technical spec. */
  keyEvent: boolean;
  params: AnalyticsPayload;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    /** Set true only after the visitor consents to analytics. */
    __pepperneoAnalyticsConsent?: boolean;
  }
}

export function isKeyEvent(name: AnalyticsEventName): boolean {
  return name === "quote_submit";
}

export function buildTrackedEvent(
  name: AnalyticsEventName,
  params: AnalyticsPayload,
): TrackedEvent {
  return {
    name,
    keyEvent: isKeyEvent(name),
    params: {
      page_path: params.page_path,
      product: params.product,
      language: params.language,
    },
  };
}

/** Sanitize so only the three allowed params are ever sent. */
export function sanitizeAnalyticsParams(
  params: Partial<AnalyticsPayload> & Pick<AnalyticsPayload, "page_path" | "language">,
): AnalyticsPayload {
  return {
    page_path: params.page_path,
    product: params.product ?? null,
    language: params.language,
  };
}

/**
 * Fire a GA4 event when consent is granted and NEXT_PUBLIC_GA_ID is set.
 * Safe no-op otherwise. Never includes personal details.
 */
export function trackEvent(
  name: AnalyticsEventName,
  params: AnalyticsPayload,
): void {
  if (typeof window === "undefined") {
    return;
  }

  const event = buildTrackedEvent(name, sanitizeAnalyticsParams(params));

  if (!window.__pepperneoAnalyticsConsent) {
    return;
  }

  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  if (!gaId || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", event.name, {
    page_path: event.params.page_path,
    product: event.params.product,
    language: event.params.language,
    ...(event.keyEvent ? { send_to: gaId } : {}),
  });
}

export function trackQuoteStart(params: AnalyticsPayload): void {
  trackEvent("quote_start", params);
}

export function trackQuoteSubmit(params: AnalyticsPayload): void {
  trackEvent("quote_submit", params);
}

export function trackWhatsAppClick(params: AnalyticsPayload): void {
  trackEvent("whatsapp_click", params);
}

export function trackSampleCtaClick(params: AnalyticsPayload): void {
  trackEvent("sample_cta_click", params);
}
