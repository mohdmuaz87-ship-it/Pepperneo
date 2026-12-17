import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { StructuredData } from "./StructuredData";

type PageShellProps = {
  path: string;
  h1: string;
  intro?: string;
  crumbs?: Crumb[];
  lang?: "en" | "ms";
  children: ReactNode;
};

export function PageShell({
  path,
  h1,
  intro,
  crumbs = [],
  lang = "en",
  children,
}: PageShellProps) {
  return (
    <article lang={lang} className="mx-auto max-w-6xl px-4 py-12 lg:px-6 lg:py-16">
      <StructuredData path={path} />
      {crumbs.length > 0 ? <Breadcrumbs items={crumbs} /> : null}
      <header className="mb-10 max-w-[65ch]">
        <h1 className="font-heading text-3xl text-ink lg:text-4xl">{h1}</h1>
        {intro ? <p className="mt-4 text-lg text-ink/85">{intro}</p> : null}
      </header>
      <div className="prose-pepperneo space-y-10 max-w-[65ch]">{children}</div>
    </article>
  );
}

type SectionProps = {
  title?: string;
  children: ReactNode;
};

export function Section({ title, children }: SectionProps) {
  return (
    <section className="space-y-4">
      {title ? (
        <h2 className="font-heading text-2xl text-ink">{title}</h2>
      ) : null}
      {children}
    </section>
  );
}
