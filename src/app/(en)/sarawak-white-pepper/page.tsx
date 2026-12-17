import { crumbsFor } from "@/components/Breadcrumbs";
import { CtaLink } from "@/components/CtaLink";
import { PageShell, Section } from "@/components/PageShell";
import { RipeningLine } from "@/components/RipeningLine";
import { SmartLink } from "@/components/SmartLink";
import { IfFacts } from "@/lib/facts-ui";
import { assertPagePublished } from "@/lib/publish";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/sarawak-white-pepper";

export const metadata = buildPageMetadata(PATH);

export default function SarawakWhitePepperPage() {
  assertPagePublished(PATH);
  const page = requirePage(PATH);

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="White pepper from Sarawak, Malaysia, supplied in bulk or packed under your own brand."
      crumbs={crumbsFor(PATH)}
    >
      <div className="flex flex-wrap items-center gap-4">
        <CtaLink sourcePath={PATH} label="Request a specification and price" />
        <RipeningLine size="md" activeIndex={3} />
      </div>

      <Section title="What makes it different" band>
        <p>
          White pepper is made from ripe berries. The outer skin is softened in
          water and removed, then the seed is dried. The result is pale,
          clean-looking and milder in aroma than black pepper, with its own
          steady heat. It suits soups, sauces, marinades and dishes where dark
          specks would show.
        </p>
        <p>
          &quot;Sarawak Pepper&quot; is a registered geographical indication in
          Malaysia. The name tells buyers where the pepper was grown.
        </p>
      </Section>

      <IfFacts allOf={["white_pepper_spec"]}>
        {(facts) => (
          <Section title="Specification">
            <p>{facts.white_pepper_spec}</p>
          </Section>
        )}
      </IfFacts>

      <IfFacts allOf={["pepper_origin_trace"]}>
        {(facts) => (
          <Section title="Origin">
            <p>{facts.pepper_origin_trace}</p>
          </Section>
        )}
      </IfFacts>

      <Section title="How we supply it">
        <ul className="space-y-2">
          <li>Whole or ground</li>
          <li>Bulk packs for food producers and importers</li>
          <li>
            Retail packs under your brand →{" "}
            <SmartLink
              href="/private-label-pepper-and-spices"
              className="text-vine"
            >
              pepper under your own brand
            </SmartLink>
          </li>
        </ul>
        <IfFacts allOf={["moq_pepper_kg"]}>
          {(facts) => <p>Orders start from {facts.moq_pepper_kg}.</p>}
        </IfFacts>
      </Section>

      <Section title="Information to include in your enquiry">
        <p>
          Whole or ground, quantity, destination country, pack size and any test
          or certificate you need.
        </p>
      </Section>

      <p>
        Also see{" "}
        <SmartLink href="/sarawak-black-pepper" className="text-vine">
          Sarawak black pepper
        </SmartLink>
        .
      </p>

      <div className="pt-2">
        <CtaLink sourcePath={PATH} label="Request a specification and price" />
      </div>
    </PageShell>
  );
}
