import { crumbsFor } from "@/components/Breadcrumbs";
import { CtaLink } from "@/components/CtaLink";
import { PageShell, Section } from "@/components/PageShell";
import { IfFacts } from "@/lib/facts-ui";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/about";

export const metadata = buildPageMetadata(PATH);

export default function AboutPage() {
  const page = requirePage(PATH);

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="Pepperneo is a Malaysian private label company built around one ingredient: pepper."
      crumbs={crumbsFor(PATH)}
    >
      <Section title="Why pepper">
        <p>
          Pepperneo starts somewhere specific: the pepper vine. One plant gives
          black pepper and white pepper, depending on when the berries are picked
          and how they are treated. In Sarawak, on the island of Borneo, pepper
          has long been grown by farming families and is known by the name of the
          place it comes from.
        </p>
        <p>
          We pair that pepper with honey and turn it into products other brands
          can call their own: balms, personal care and the pepper itself. You
          bring the brand and the market. We bring the ingredient story, the
          product development and a manufacturing partner.
        </p>
      </Section>

      <Section title="The name">
        <p>Pepper + Borneo.</p>
      </Section>

      <Section title="How we work">
        <p>
          We develop the product, manage the project and stay your contact. Our
          manufacturing partner makes the goods. We tell you this openly because
          you should know who does what.
        </p>
      </Section>

      <IfFacts allOf={["founder_story"]}>
        {(facts) => (
          <Section title="Who started it">
            <p>{facts.founder_story}</p>
          </Section>
        )}
      </IfFacts>

      <IfFacts allOf={["legal_entity", "registration_no"]}>
        {(facts) => (
          <Section title="Company details">
            <p>
              {facts.legal_entity} ({facts.registration_no})
            </p>
          </Section>
        )}
      </IfFacts>

      <CtaLink sourcePath={PATH} label="Talk to us" />
    </PageShell>
  );
}
