import { crumbsFor } from "@/components/Breadcrumbs";
import { CtaLink } from "@/components/CtaLink";
import { PageShell, Section } from "@/components/PageShell";
import { RipeningLine } from "@/components/RipeningLine";
import { IfFacts } from "@/lib/facts-ui";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/how-it-works";

export const metadata = buildPageMetadata(PATH);

export default function HowItWorksPage() {
  const page = requirePage(PATH);

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="Five steps, one contact, and no production until you approve the sample."
      crumbs={crumbsFor(PATH)}
    >
      <div className="mb-2">
        <RipeningLine size="md" />
      </div>

      <Section title="1. Brief">
        <p>
          You tell us the product, target price, quantity and country. We tell
          you whether it&apos;s a good fit.
        </p>
      </Section>

      <Section title="2. Sample">
        <IfFacts allOf={["sample_time", "sample_cost"]}>
          {(facts) => (
            <p>
              Samples take {facts.sample_time} and cost {facts.sample_cost}.
            </p>
          )}
        </IfFacts>
        <p>
          You test the product and send comments. We adjust where possible.
        </p>
      </Section>

      <Section title="3. Approve">
        <p>
          You approve the formula, packaging, label wording, price and documents
          in writing.
        </p>
      </Section>

      <Section title="4. Produce">
        <p>
          Our manufacturing partner makes your order. We check progress and tell
          you about any change early.
        </p>
        <IfFacts allOf={["lead_time_production"]}>
          {(facts) => (
            <p>Production usually takes {facts.lead_time_production}.</p>
          )}
        </IfFacts>
      </Section>

      <Section title="5. Ship">
        <p>We arrange local delivery or export.</p>
        <IfFacts allOf={["incoterms"]}>
          {(facts) => <p>Terms available: {facts.incoterms}.</p>}
        </IfFacts>
      </Section>

      <Section title="What is yours">
        <p>
          Your brand, artwork and customer details belong to you. Who owns the
          formula depends on the project, so we put it in writing before work
          starts.
        </p>
      </Section>

      <CtaLink sourcePath={PATH} label="Start with a brief" />
    </PageShell>
  );
}
