import { buildPageJsonLd } from "@/lib/seo";
import { JsonLdScript } from "./JsonLd";

type StructuredDataProps = {
  path: string;
};

/** Server component: Organization / Service / BreadcrumbList for a page. */
export function StructuredData({ path }: StructuredDataProps) {
  const graphs = buildPageJsonLd(path);
  return <JsonLdScript data={graphs} />;
}
