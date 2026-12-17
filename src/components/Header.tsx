import Link from "next/link";
import { getBrandName } from "@/lib/facts";
import { getHeaderNav, getWhatsAppHref } from "@/lib/navigation";
import type { PageLang } from "@/lib/pages";
import { RipeningLine } from "./RipeningLine";
import { WhatsAppLink } from "./WhatsAppLink";

type HeaderProps = {
  lang?: PageLang;
};

export function Header({ lang = "en" }: HeaderProps) {
  const brand = getBrandName();
  const nav = getHeaderNav(lang);
  const whatsappHref = getWhatsAppHref();
  const homeHref = lang === "ms" ? "/ms/kilang-oem" : "/";

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 lg:px-6">
        <Link
          href={homeHref}
          className="group flex shrink-0 items-center gap-2.5 text-ink no-underline"
        >
          <RipeningLine size="sm" />
          <span className="font-heading text-xl font-semibold tracking-tight transition-colors group-hover:text-vine">
            {brand}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label={lang === "ms" ? "Navigasi utama" : "Main"}
        >
          {nav.groups.map((group) => (
            <div key={group.label} className="relative group/menu">
              <button
                type="button"
                className="cursor-default px-3 py-2 text-base font-semibold text-ink"
                aria-haspopup="true"
              >
                {group.label}
              </button>
              <ul className="invisible absolute left-0 top-full z-50 min-w-52 border border-ink/10 bg-white py-2 opacity-0 shadow-[0_12px_32px_-16px_rgba(23,33,27,0.45)] transition group-hover/menu:visible group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:opacity-100">
                {group.items.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="block px-4 py-2.5 text-base text-ink no-underline hover:bg-mist hover:text-vine"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span className="block px-4 py-2.5 text-base text-ink/55">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {nav.links.map((link) =>
            link.href ? (
              <Link
                key={link.label}
                href={link.href}
                className="px-3 py-2 text-base font-semibold text-ink no-underline hover:text-vine"
              >
                {link.label}
              </Link>
            ) : (
              <span key={link.label} className="px-3 py-2 text-base text-ink/55">
                {link.label}
              </span>
            ),
          )}

          {nav.languageSwitch?.href ? (
            <Link
              href={nav.languageSwitch.href}
              className="ml-1 px-3 py-2 text-base text-ink/80 no-underline hover:text-vine"
              hrefLang={lang === "ms" ? "en" : "ms"}
            >
              {nav.languageSwitch.label}
            </Link>
          ) : null}
        </nav>

        <div className="flex items-center gap-2">
          {whatsappHref ? (
            <WhatsAppLink
              href={whatsappHref}
              lang={lang}
              pagePath={homeHref}
              className="hidden items-center justify-center border border-ink/15 px-3 py-2 text-sm font-semibold text-ink no-underline hover:border-vine hover:text-vine lg:inline-flex"
            >
              WhatsApp
            </WhatsAppLink>
          ) : null}
          {nav.quote.href ? (
            <Link
              href={nav.quote.href}
              className="btn-primary !px-4 !py-2.5 text-base"
            >
              {nav.quote.label}
            </Link>
          ) : null}
        </div>
      </div>
    </header>
  );
}
