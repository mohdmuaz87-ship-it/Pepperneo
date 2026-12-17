import Link from "next/link";
import { quoteHref } from "@/lib/site";

type CtaLinkProps = {
  sourcePath: string;
  label: string;
  lang?: "en" | "ms";
  variant?: "primary" | "secondary";
  href?: string;
};

export function CtaLink({
  sourcePath,
  label,
  lang = "en",
  variant = "primary",
  href,
}: CtaLinkProps) {
  const target = href ?? quoteHref(sourcePath, lang);
  const classes =
    variant === "primary"
      ? "inline-flex items-center justify-center bg-vine px-5 py-3 text-base font-semibold text-white no-underline hover:bg-ink"
      : "inline-flex items-center justify-center border border-ink px-5 py-3 text-base font-semibold text-ink no-underline hover:bg-mist";

  return (
    <Link href={target} className={classes}>
      {label}
    </Link>
  );
}
