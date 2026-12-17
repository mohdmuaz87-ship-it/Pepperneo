import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isSiteIndexable } from "@/lib/indexable";
import { getPageByPath } from "@/lib/pages";

/**
 * SEO proxy:
 * 1. Lowercase path + strip trailing slash (canonical URL rules)
 * 2. X-Robots-Tag: noindex while SITE_INDEXABLE is false; always on /thank-you
 *
 * Staging password protection is a hosting concern (not implemented here).
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Skip Next internals and static assets
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const lower = pathname.toLowerCase();
  const canonicalPath =
    lower.length > 1 && lower.endsWith("/") ? lower.slice(0, -1) : lower;

  if (canonicalPath !== pathname) {
    // Build absolute URL manually — NextURL.pathname can re-append a slash.
    const destination = new URL(
      `${canonicalPath}${search}`,
      request.nextUrl.origin,
    );
    return NextResponse.redirect(destination, 308);
  }

  const response = NextResponse.next();

  const page = getPageByPath(pathname);
  const forceNoindex =
    !isSiteIndexable() ||
    page?.index === false ||
    pathname === "/thank-you";

  if (forceNoindex) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|.*\\.(?:ico|png|jpg|jpeg|gif|webp|svg|txt|xml)$).*)",
  ],
};
