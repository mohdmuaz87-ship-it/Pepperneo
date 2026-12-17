"use client";

import Link from "next/link";
import { trackSampleCtaClick } from "@/lib/analytics";
import { quoteHref } from "@/lib/site";

type CtaLinkProps = {
  sourcePath: string;
  label: string;
  lang?: "en" | "ms";
  variant?: "primary" | "secondary" | "secondaryOnDark" | "primaryOnDark";
  href?: string;
  /** Product slug for analytics when known; otherwise null. */
  product?: string | null;
  className?: string;
};

const SAMPLE_LABELS = new Set(["Ask for a sample", "Minta sampel"]);

export function CtaLink({
  sourcePath,
  label,
  lang = "en",
  variant = "primary",
  href,
  product = null,
  className = "",
}: CtaLinkProps) {
  const target = href ?? quoteHref(sourcePath, lang);
  const variantClass =
    variant === "primary"
      ? "btn-primary"
      : variant === "primaryOnDark"
        ? "btn-primary-on-dark"
        : variant === "secondaryOnDark"
          ? "btn-secondary btn-secondary-on-dark"
          : "btn-secondary";

  const isSampleCta = SAMPLE_LABELS.has(label);

  return (
    <Link
      href={target}
      className={`${variantClass} ${className}`}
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
