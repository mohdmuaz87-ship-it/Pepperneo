import { crumbsFor } from "@/components/Breadcrumbs";
import { CtaLink } from "@/components/CtaLink";
import { PageShell, Section } from "@/components/PageShell";
import { IfFacts } from "@/lib/facts-ui";
import { assertPagePublished } from "@/lib/publish";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/quality-and-certificates";

export const metadata = buildPageMetadata(PATH);

export default function QualityPage() {
  assertPagePublished(PATH);
  const page = requirePage(PATH);

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="The certificates below belong to our manufacturing partner. Each covers certain products and sites, so ask us which ones apply to yours."
      crumbs={crumbsFor(PATH)}
    >
      <Section>
        <dl className="space-y-4">
          <IfFacts allOf={["gmp_cosmetic"]}>
            {(facts) => (
              <div>
                <dt className="font-semibold">Cosmetic GMP</dt>
                <dd>{facts.gmp_cosmetic}</dd>
              </div>
            )}
          </IfFacts>
          <IfFacts allOf={["gmp_food"]}>
            {(facts) => (
              <div>
                <dt className="font-semibold">Food GMP</dt>
                <dd>{facts.gmp_food}</dd>
              </div>
            )}
          </IfFacts>
          <IfFacts allOf={["halal"]}>
            {(facts) => (
              <div>
                <dt className="font-semibold">Halal</dt>
                <dd>{facts.halal}</dd>
              </div>
            )}
          </IfFacts>
          <IfFacts allOf={["haccp"]}>
            {(facts) => (
              <div>
                <dt className="font-semibold">HACCP</dt>
                <dd>{facts.haccp}</dd>
              </div>
            )}
          </IfFacts>
        </dl>
      </Section>

      <IfFacts allOf={["batch_testing"]}>
        {(facts) => (
          <Section title="Testing">
            <p>{facts.batch_testing}</p>
          </Section>
        )}
      </IfFacts>

      <Section title="Ask for documents">
        <p>
          Serious buyers can request copies. We share them under a
          confidentiality agreement because they name our partner.
        </p>
      </Section>

      <CtaLink sourcePath={PATH} label="Ask about certificates" />
    </PageShell>
  );
}
