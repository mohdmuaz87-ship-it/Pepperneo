import Link from "next/link";
import { getBrandName } from "@/lib/facts";
import { getFooterNav, getWhatsAppHref } from "@/lib/navigation";
import type { PageLang } from "@/lib/pages";
import { RipeningLine } from "./RipeningLine";
import { WhatsAppLink } from "./WhatsAppLink";

type FooterProps = {
  lang?: PageLang;
};

export function Footer({ lang = "en" }: FooterProps) {
  const brand = getBrandName();
  const { links, company } = getFooterNav(lang);
  const whatsappHref = getWhatsAppHref();
  const hasCompanyBlock =
    company.name ||
    company.registration ||
    company.address ||
    company.email ||
    company.whatsapp;

  return (
    <footer className="surface-ink mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-14 lg:px-6 lg:py-16">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <RipeningLine size="md" onDark />
              <span className="font-heading text-2xl font-semibold tracking-tight">
                {brand}
              </span>
            </div>
            <p className="max-w-md text-base text-white/70">
              {lang === "ms"
                ? "Label persendirian untuk balm, penjagaan diri dan lada — dengan rakan pengilang."
                : "Private label balms, personal care and pepper — developed with a manufacturing partner."}
            </p>
          </div>
          {whatsappHref || company.email ? (
            <div className="flex flex-wrap gap-3">
              {company.email ? (
                <a
                  href={`mailto:${company.email}`}
                  className="btn-secondary btn-secondary-on-dark !py-2.5 text-sm"
                >
                  {company.email}
                </a>
              ) : null}
              {whatsappHref ? (
                <WhatsAppLink
                  href={whatsappHref}
                  lang={lang}
                  pagePath={lang === "ms" ? "/ms/kilang-oem" : "/"}
                  className="inline-flex items-center justify-center bg-honey px-4 py-2.5 text-sm font-semibold text-ink no-underline hover:bg-white"
                >
                  WhatsApp
                </WhatsAppLink>
              ) : null}
            </div>
          ) : null}
        </div>

        <ul className="mb-12 flex flex-wrap gap-x-6 gap-y-3 border-y border-white/10 py-8">
          {links.map((link) => (
            <li key={link.label}>
              {link.href ? (
                <Link
                  href={link.href}
                  className="text-base text-white/85 no-underline hover:text-white"
                >
                  {link.label}
                </Link>
              ) : (
                <span className="text-base text-white/45">{link.label}</span>
              )}
            </li>
          ))}
        </ul>

        {hasCompanyBlock ? (
          <address className="mb-8 space-y-1 not-italic text-base text-white/70">
            {company.name ? <p>{company.name}</p> : null}
            {company.registration ? <p>{company.registration}</p> : null}
            {company.address ? <p>{company.address}</p> : null}
            {company.email ? (
              <p>
                <a
                  href={`mailto:${company.email}`}
                  className="text-white no-underline hover:underline"
                >
                  {company.email}
                </a>
              </p>
            ) : null}
            {company.whatsapp ? (
              <p>
                WhatsApp:{" "}
                {whatsappHref ? (
                  <WhatsAppLink
                    href={whatsappHref}
                    lang={lang}
                    pagePath={lang === "ms" ? "/ms/kilang-oem" : "/"}
                    className="text-white no-underline hover:underline"
                  >
                    {company.whatsapp}
                  </WhatsAppLink>
                ) : (
                  company.whatsapp
                )}
              </p>
            ) : null}
          </address>
        ) : null}

        <p className="text-sm text-white/45">© {brand}</p>
      </div>
    </footer>
  );
}
