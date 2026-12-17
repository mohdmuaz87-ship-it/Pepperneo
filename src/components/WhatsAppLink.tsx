"use client";

import type { ReactNode } from "react";
import { trackWhatsAppClick } from "@/lib/analytics";
import type { PageLang } from "@/lib/pages";

type WhatsAppLinkProps = {
  href: string;
  lang?: PageLang;
  pagePath?: string;
  className?: string;
  children: ReactNode;
};

export function WhatsAppLink({
  href,
  lang = "en",
  pagePath = "/",
  className,
  children,
}: WhatsAppLinkProps) {
  return (
    <a
      href={href}
      className={className}
      rel="noopener noreferrer"
      target="_blank"
      onClick={() => {
        trackWhatsAppClick({
          page_path: pagePath,
          product: null,
          language: lang,
        });
      }}
    >
      {children}
    </a>
  );
}
