import Link from "next/link";
import type { ReactNode } from "react";
import { isPathPublished } from "@/lib/pages";

type SmartLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/**
 * Renders a real link when the target page is published.
 * Otherwise shows the text without an href (unpublished / Phase-2 guides).
 */
export function SmartLink({ href, children, className }: SmartLinkProps) {
  if (!isPathPublished(href)) {
    return <span className={className}>{children}</span>;
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
