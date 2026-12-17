import { getFact } from "./facts";
import { isPathPublished, type PageLang } from "./pages";

export type NavLink = {
  label: string;
  href: string | null;
};

export type NavGroup = {
  label: string;
  items: NavLink[];
};

/**
 * Header IA follows docs/02-sitemap.md (not raw pages.json menu strings).
 * Unpublished / gated paths are omitted. Phase-2 Guides: text without href.
 */
export function getHeaderNav(lang: PageLang = "en"): {
  groups: NavGroup[];
  links: NavLink[];
  quote: NavLink;
  languageSwitch: NavLink | null;
} {
  if (lang === "ms") {
    return {
      groups: [],
      links: [
        publishedOrOmit("Kilang OEM", "/ms/kilang-oem"),
      ].filter(isPresent),
      quote: { label: "Minta sebut harga", href: "/ms/minta-sebut-harga" },
      languageSwitch: { label: "English", href: "/" },
    };
  }

  const privateLabelItems = [
    publishedOrOmit("OEM skincare", "/oem-skincare-malaysia"),
    publishedOrOmit("Balm and lip balm", "/private-label-balm"),
    publishedOrOmit("Pepper and spices", "/private-label-pepper-and-spices"),
  ].filter(isPresent);

  const sarawakItems = [
    publishedOrOmit("White pepper", "/sarawak-white-pepper"),
    publishedOrOmit("Black pepper", "/sarawak-black-pepper"),
  ].filter(isPresent);

  const groups: NavGroup[] = [];
  if (privateLabelItems.length > 0) {
    groups.push({ label: "Private label", items: privateLabelItems });
  }
  if (sarawakItems.length > 0) {
    groups.push({ label: "Sarawak pepper", items: sarawakItems });
  }

  const links: NavLink[] = [
    publishedOrOmit("How it works", "/how-it-works"),
    publishedOrOmit("Quality", "/quality-and-certificates"),
    publishedOrOmit("About", "/about"),
  ].filter(isPresent);

  return {
    groups,
    links,
    quote: { label: "Request a quote", href: "/request-a-quote" },
    languageSwitch: publishedOrOmit("Bahasa Melayu", "/ms/kilang-oem"),
  };
}

/**
 * Footer links. Export is footer-only. Guides shown without href until Phase 2.
 * Company details and WhatsApp only when verified.
 */
export function getFooterNav(lang: PageLang = "en"): {
  links: NavLink[];
  company: {
    name: string | null;
    registration: string | null;
    address: string | null;
    email: string | null;
    whatsapp: string | null;
  };
} {
  const serviceLinks: NavLink[] = [
    publishedOrOmit("OEM skincare", "/oem-skincare-malaysia"),
    publishedOrOmit("Balm and lip balm", "/private-label-balm"),
    publishedOrOmit("Pepper and spices", "/private-label-pepper-and-spices"),
    publishedOrOmit("White pepper", "/sarawak-white-pepper"),
    publishedOrOmit("Black pepper", "/sarawak-black-pepper"),
  ].filter(isPresent);

  const utilityLinks: NavLink[] = [
    publishedOrOmit("How it works", "/how-it-works"),
    publishedOrOmit("Export", "/export"),
    publishedOrOmit("About", "/about"),
    // Phase 2: show text without href until guides publish
    { label: "Guides", href: null },
    lang === "ms"
      ? publishedOrOmit("Privasi", "/ms/privasi")
      : publishedOrOmit("Privacy", "/privacy"),
    publishedOrOmit("Terms", "/terms"),
  ].filter(isPresent);

  return {
    links: [...serviceLinks, ...utilityLinks],
    company: {
      name: getFact("legal_entity"),
      registration: getFact("registration_no"),
      address: getFact("office_address"),
      email: getFact("sales_email"),
      whatsapp: getFact("whatsapp_number"),
    },
  };
}

export function getWhatsAppHref(): string | null {
  const number = getFact("whatsapp_number");
  if (!number) {
    return null;
  }
  const digits = number.replace(/[^\d+]/g, "");
  if (!digits) {
    return null;
  }
  return `https://wa.me/${digits.replace(/^\+/, "")}`;
}

function publishedOrOmit(label: string, href: string): NavLink | null {
  if (!isPathPublished(href)) {
    return null;
  }
  return { label, href };
}

function isPresent(link: NavLink | null): link is NavLink {
  return link !== null;
}
