import Link from "next/link";
import { getBrandName } from "@/lib/facts";
import { getFooterNav } from "@/lib/navigation";
import type { PageLang } from "@/lib/pages";
import { RipeningLine } from "./RipeningLine";

type FooterProps = {
  lang?: PageLang;
};

export function Footer({ lang = "en" }: FooterProps) {
  const brand = getBrandName();
  const { links, company } = getFooterNav(lang);
  const hasCompanyBlock =
    company.name ||
    company.registration ||
    company.address ||
    company.email ||
    company.whatsapp;

  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 lg:px-6">
        <div className="mb-8 flex items-center gap-3">
          <RipeningLine size="md" />
          <span className="font-heading text-xl font-semibold">{brand}</span>
        </div>

        <ul className="mb-10 flex flex-wrap gap-x-6 gap-y-3">
          {links.map((link) => (
            <li key={link.label}>
              {link.href ? (
                <Link
                  href={link.href}
                  className="text-base text-white/90 no-underline hover:text-white"
                >
                  {link.label}
                </Link>
              ) : (
                <span className="text-base text-white/50">{link.label}</span>
              )}
            </li>
          ))}
        </ul>

        {hasCompanyBlock ? (
          <address className="mb-8 not-italic text-base text-white/80">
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
            {company.whatsapp ? <p>WhatsApp: {company.whatsapp}</p> : null}
          </address>
        ) : null}

        <p className="text-sm text-white/50">© {brand}</p>
      </div>
    </footer>
  );
}
