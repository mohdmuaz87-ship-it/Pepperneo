import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { CONTENT_LASTMOD, getSitemapPages } from "@/lib/seo";
import { canonicalFor } from "@/lib/site";

/**
 * XML sitemap: published + indexable pages only.
 * Omits gated/unpublished routes and always omits /thank-you.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const pages = getSitemapPages();
  const lastModified = CONTENT_LASTMOD;

  return pages.map((page) => {
    const entry: MetadataRoute.Sitemap[number] = {
      url: canonicalFor(page.path),
      lastModified,
      changeFrequency: page.path === "/" ? "weekly" : "monthly",
      priority: page.path === "/" ? 1 : 0.7,
    };

    // hreflang only for the true quote-form translation pair
    if (page.path === "/request-a-quote") {
      entry.alternates = {
        languages: {
          en: canonicalFor("/request-a-quote"),
          ms: canonicalFor("/ms/minta-sebut-harga"),
        },
      };
    }
    if (page.path === "/ms/minta-sebut-harga") {
      entry.alternates = {
        languages: {
          en: canonicalFor("/request-a-quote"),
          ms: canonicalFor("/ms/minta-sebut-harga"),
        },
      };
    }

    return entry;
  });
}
