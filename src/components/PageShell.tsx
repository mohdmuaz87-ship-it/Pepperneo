import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { RipeningDivider } from "./RipeningLine";
import { StructuredData } from "./StructuredData";

type PageShellProps = {
  path: string;
  h1: string;
  intro?: string;
  crumbs?: Crumb[];
  lang?: "en" | "ms";
  /** Standard inner page header, or omit when a page supplies its own Hero. */
  showHeader?: boolean;
  children: ReactNode;
};

export function PageShell({
  path,
  h1,
  intro,
  crumbs = [],
  lang = "en",
  showHeader = true,
  children,
}: PageShellProps) {
  return (
    <article lang={lang} className="pb-4">
      <StructuredData path={path} />
      {showHeader ? (
        <div className="mx-auto max-w-6xl px-4 pt-10 lg:px-6 lg:pt-14">
          {crumbs.length > 0 ? <Breadcrumbs items={crumbs} /> : null}
          <header className="measure mb-2 max-w-[65ch]">
            <h1 className="font-heading text-3xl text-ink lg:text-4xl">{h1}</h1>
            {intro ? (
              <p className="mt-4 text-lg text-ink/85">{intro}</p>
            ) : null}
          </header>
          <RipeningDivider className="mb-10 mt-8 max-w-xl" />
        </div>
      ) : null}
      <div
        className={
          showHeader
            ? "prose-pepperneo mx-auto max-w-6xl space-y-12 px-4 lg:space-y-14 lg:px-6"
            : undefined
        }
      >
        {children}
      </div>
    </article>
  );
}

type SectionProps = {
  title?: string;
  children: ReactNode;
  className?: string;
  /** Wider band with mist wash for visual rhythm. */
  band?: boolean;
};

export function Section({
  title,
  children,
  className = "",
  band = false,
}: SectionProps) {
  const inner = (
    <section className={`space-y-4 ${className}`}>
      {title ? (
        <h2 className="font-heading text-2xl text-ink lg:text-[1.65rem]">
          {title}
        </h2>
      ) : null}
      {children}
    </section>
  );

  if (!band) {
    return inner;
  }

  return (
    <div className="surface-mist -mx-4 px-4 py-10 lg:-mx-6 lg:px-6 lg:py-12">
      {inner}
    </div>
  );
}

type ContentBlockProps = {
  children: ReactNode;
  className?: string;
};

/** Constrained content column for pages that own their own hero. */
export function ContentBlock({ children, className = "" }: ContentBlockProps) {
  return (
    <div
      className={`prose-pepperneo mx-auto max-w-6xl space-y-12 px-4 py-14 lg:space-y-14 lg:px-6 lg:py-16 ${className}`}
    >
      {children}
    </div>
  );
}
