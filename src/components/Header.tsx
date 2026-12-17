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

  return (
    <header className="sticky top-0 z-40 border-b border-mist bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
        <Link
          href={lang === "ms" ? "/ms/kilang-oem" : "/"}
          className="group flex shrink-0 items-center gap-2 text-ink no-underline"
        >
          <RipeningLine size="sm" />
          <span className="font-heading text-xl font-semibold tracking-tight">
            {brand}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-5 lg:flex"
          aria-label={lang === "ms" ? "Navigasi utama" : "Main"}
        >
          {nav.groups.map((group) => (
            <div key={group.label} className="relative group/menu">
              <span className="cursor-default text-base font-semibold text-ink">
                {group.label}
              </span>
              <ul className="invisible absolute left-0 top-full z-50 min-w-48 bg-white py-2 opacity-0 shadow-md transition group-hover/menu:visible group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:opacity-100">
                {group.items.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="block px-4 py-2 text-base text-ink no-underline hover:bg-mist"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span className="block px-4 py-2 text-base text-ink/60">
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
                className="text-base font-semibold text-ink no-underline hover:text-vine"
              >
                {link.label}
              </Link>
            ) : (
              <span key={link.label} className="text-base text-ink/60">
                {link.label}
              </span>
            ),
          )}

          {nav.languageSwitch?.href ? (
            <Link
              href={nav.languageSwitch.href}
              className="text-base text-ink no-underline hover:text-vine"
              hrefLang={lang === "ms" ? "en" : "ms"}
            >
              {nav.languageSwitch.label}
            </Link>
          ) : null}
        </nav>

        <div className="flex items-center gap-2">
          {nav.quote.href ? (
            <Link
              href={nav.quote.href}
              className="inline-flex items-center justify-center bg-vine px-4 py-2 text-base font-semibold text-white no-underline hover:bg-ink"
            >
              {nav.quote.label}
            </Link>
          ) : null}
        </div>
      </div>

      {/* Mobile bottom bar: Quote + WhatsApp (WhatsApp only when verified) */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-mist bg-white lg:hidden">
        {nav.quote.href ? (
          <Link
            href={nav.quote.href}
            className={`flex flex-1 items-center justify-center bg-vine py-3 text-base font-semibold text-white no-underline ${
              whatsappHref ? "" : ""
            }`}
          >
            {nav.quote.label}
          </Link>
        ) : null}
        {whatsappHref ? (
          <WhatsAppLink
            href={whatsappHref}
            lang={lang}
            pagePath={lang === "ms" ? "/ms/kilang-oem" : "/"}
            className="flex flex-1 items-center justify-center bg-ink py-3 text-base font-semibold text-white no-underline"
          >
            WhatsApp
          </WhatsAppLink>
        ) : null}
      </div>
    </header>
  );
}
