import Link from "next/link";
import { getHeaderNav, getWhatsAppHref } from "@/lib/navigation";
import type { PageLang } from "@/lib/pages";
import { WhatsAppLink } from "./WhatsAppLink";

type MobileCtaBarProps = {
  lang?: PageLang;
};

/**
 * Fixed mobile Quote + WhatsApp bar.
 * Must live outside the sticky/blurred header so `position: fixed` is viewport-relative.
 */
export function MobileCtaBar({ lang = "en" }: MobileCtaBarProps) {
  const nav = getHeaderNav(lang);
  const whatsappHref = getWhatsAppHref();
  const homeHref = lang === "ms" ? "/ms/kilang-oem" : "/";

  if (!nav.quote.href && !whatsappHref) {
    return null;
  }

  return (
    <div className="mobile-cta-bar fixed inset-x-0 bottom-0 z-50 flex border-t border-ink/10 bg-white/95 backdrop-blur-md lg:hidden">
      {nav.quote.href ? (
        <Link
          href={nav.quote.href}
          className="flex flex-1 items-center justify-center bg-vine py-3.5 text-base font-semibold no-underline"
        >
          {nav.quote.label}
        </Link>
      ) : null}
      {whatsappHref ? (
        <WhatsAppLink
          href={whatsappHref}
          lang={lang}
          pagePath={homeHref}
          className="flex flex-1 items-center justify-center bg-ink py-3.5 text-base font-semibold no-underline"
        >
          WhatsApp
        </WhatsAppLink>
      ) : null}
    </div>
  );
}
