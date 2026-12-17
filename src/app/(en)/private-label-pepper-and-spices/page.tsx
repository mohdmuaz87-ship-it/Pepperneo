import { crumbsFor } from "@/components/Breadcrumbs";
import { CtaLink } from "@/components/CtaLink";
import { PageShell, Section } from "@/components/PageShell";
import { SmartLink } from "@/components/SmartLink";
import { IfFacts } from "@/lib/facts-ui";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/private-label-pepper-and-spices";

export const metadata = buildPageMetadata(PATH);

export default function PrivateLabelPepperPage() {
  const page = requirePage(PATH);

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="Sell pepper under your own brand, packed for shops, restaurants or gifts."
      crumbs={crumbsFor(PATH)}
    >
      <CtaLink sourcePath={PATH} label="Request a quote" />

      <Section title="What you choose">
        <ul className="space-y-2">
          <li>White pepper, whole or ground</li>
          <li>Pack type and size</li>
          <li>Label design and language</li>
          <li>Outer carton and barcode</li>
        </ul>
        <IfFacts allOf={["black_pepper_supplied"]}>
          <p>Black pepper is also available.</p>
        </IfFacts>
      </Section>

      <IfFacts allOf={["spice_range"]}>
        {(facts) => (
          <Section title="Other spices">
            <p>{facts.spice_range}</p>
          </Section>
        )}
      </IfFacts>

      <Section title="Who it suits">
        <p>
          Grocery brands, gift companies, hotels, restaurants and importers who
          want a named origin on the pack.
        </p>
      </Section>

      <Section title="What we need from you">
        <p>
          Your logo, target country, pack size and first order quantity.
          We&apos;ll reply with a suggested pack and price.
        </p>
      </Section>

      <p>
        Interested in{" "}
        <SmartLink href="/sarawak-white-pepper" className="text-vine">
          Sarawak white pepper
        </SmartLink>
        ?
      </p>

      <CtaLink sourcePath={PATH} label="Request a quote" />
    </PageShell>
  );
}
