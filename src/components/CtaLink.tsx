"use client";

import Link from "next/link";
import { trackSampleCtaClick } from "@/lib/analytics";
import { quoteHref } from "@/lib/site";

type CtaLinkProps = {
  sourcePath: string;
  label: string;
  lang?: "en" | "ms";
  variant?: "primary" | "secondary";
  href?: string;
  /** Product slug for analytics when known; otherwise null. */
  product?: string | null;
};

const SAMPLE_LABELS = new Set(["Ask for a sample", "Minta sampel"]);

export function CtaLink({
  sourcePath,
  label,
  lang = "en",
  variant = "primary",
  href,
  product = null,
}: CtaLinkProps) {
  const target = href ?? quoteHref(sourcePath, lang);
  const classes =
    variant === "primary"
      ? "inline-flex items-center justify-center bg-vine px-5 py-3 text-base font-semibold text-white no-underline hover:bg-ink"
      : "inline-flex items-center justify-center border border-ink px-5 py-3 text-base font-semibold text-ink no-underline hover:bg-mist";

  const isSampleCta = SAMPLE_LABELS.has(label);

  return (
    <Link
      href={target}
      className={classes}
      onClick={() => {
        if (isSampleCta) {
          trackSampleCtaClick({
            page_path: sourcePath,
            product,
            language: lang,
          });
        }
      }}
    >
      {label}
    </Link>
  );
}
