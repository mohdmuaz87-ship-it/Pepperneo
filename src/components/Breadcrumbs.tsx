import Link from "next/link";
import { getPageByPath } from "@/lib/pages";

export type Crumb = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: Crumb[];
};

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink/70">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {item.href && !isLast ? (
                <Link href={item.href} className="text-vine no-underline hover:underline">
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? "text-ink" : undefined}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function crumbsFor(path: string, homeLabel = "Home"): Crumb[] {
  if (path === "/") {
    return [];
  }
  const page = getPageByPath(path);
  return [
    { label: homeLabel, href: "/" },
    { label: page?.h1 ?? path, href: undefined },
  ];
}

export function crumbsForMs(path: string): Crumb[] {
  if (path === "/ms/kilang-oem") {
    return [];
  }
  const page = getPageByPath(path);
  return [
    { label: "Kilang OEM", href: "/ms/kilang-oem" },
    { label: page?.h1 ?? path, href: undefined },
  ];
}
