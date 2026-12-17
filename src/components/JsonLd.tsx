import type { JsonLd } from "@/lib/seo";

type JsonLdProps = {
  data: JsonLd | JsonLd[];
};

/** Renders JSON-LD script tags. Escapes `<` to reduce XSS risk. */
export function JsonLdScript({ data }: JsonLdProps) {
  const graphs = Array.isArray(data) ? data : [data];
  if (graphs.length === 0) {
    return null;
  }

  return (
    <>
      {graphs.map((graph, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
