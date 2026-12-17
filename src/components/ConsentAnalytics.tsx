"use client";

import { useEffect } from "react";

/**
 * Loads GA only after consent.
 * Consent is not implemented as a banner yet (privacy pages are draft placeholders).
 * This component wires the loader so Step 5 / launch can flip consent on.
 * Until then, events stay no-ops (trackEvent checks __pepperneoAnalyticsConsent).
 */
export function ConsentAnalytics() {
  useEffect(() => {
    const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
    if (!gaId) {
      return;
    }

    // Hook for a future consent UI: set true only after explicit opt-in.
    if (!window.__pepperneoAnalyticsConsent) {
      return;
    }

    if (document.getElementById("pepperneo-ga")) {
      return;
    }

    window.dataLayer = window.dataLayer ?? [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaId, { anonymize_ip: true });

    const script = document.createElement("script");
    script.id = "pepperneo-ga";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);
  }, []);

  return null;
}
