import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import type { PageLang } from "@/lib/pages";

type SiteShellProps = {
  lang: PageLang;
  children: React.ReactNode;
};

export function SiteShell({ lang, children }: SiteShellProps) {
  return (
    <>
      <Header lang={lang} />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <Footer lang={lang} />
    </>
  );
}
