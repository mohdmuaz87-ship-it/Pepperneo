import { crumbsFor } from "@/components/Breadcrumbs";
import { CtaLink } from "@/components/CtaLink";
import { PageShell, Section } from "@/components/PageShell";
import { RipeningLine } from "@/components/RipeningLine";
import { IfFacts } from "@/lib/facts-ui";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/how-it-works";

export const metadata = buildPageMetadata(PATH);

const STEP_COLOURS = [
  "var(--ripening-green)",
  "var(--ripening-red)",
  "var(--ripening-black)",
  "var(--ripening-green)",
  "var(--ripening-white)",
] as const;

export default function HowItWorksPage() {
  const page = requirePage(PATH);

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="Five steps, one contact, and no production until you approve the sample."
      crumbs={crumbsFor(PATH)}
    >
      <div className="mb-6 flex items-center gap-3">
        <RipeningLine size="md" />
        <span className="text-sm font-semibold text-ink/60">
          The ripening line marks each step
        </span>
      </div>

      <ol className="space-y-0">
        <li className="relative border-l border-ink/10 py-6 pl-8 first:pt-2">
          <StepDot colour={STEP_COLOURS[0]} />
          <Section title="1. Brief">
            <p>
              You tell us the product, target price, quantity and country. We
              tell you whether it&apos;s a good fit.
            </p>
          </Section>
        </li>

        <li className="relative border-l border-ink/10 py-6 pl-8">
          <StepDot colour={STEP_COLOURS[1]} />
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
        </li>

        <li className="relative border-l border-ink/10 py-6 pl-8">
          <StepDot colour={STEP_COLOURS[2]} />
          <Section title="3. Approve">
            <p>
              You approve the formula, packaging, label wording, price and
              documents in writing.
            </p>
          </Section>
        </li>

        <li className="relative border-l border-ink/10 py-6 pl-8">
          <StepDot colour={STEP_COLOURS[3]} />
          <Section title="4. Produce">
            <p>
              Our manufacturing partner makes your order. We check progress and
              tell you about any change early.
            </p>
            <IfFacts allOf={["lead_time_production"]}>
              {(facts) => (
                <p>Production usually takes {facts.lead_time_production}.</p>
              )}
            </IfFacts>
          </Section>
        </li>

        <li className="relative border-l border-ink/10 py-6 pl-8 last:pb-2">
          <StepDot colour={STEP_COLOURS[4]} bordered />
          <Section title="5. Ship">
            <p>We arrange local delivery or export.</p>
            <IfFacts allOf={["incoterms"]}>
              {(facts) => <p>Terms available: {facts.incoterms}.</p>}
            </IfFacts>
          </Section>
        </li>
      </ol>

      <Section title="What is yours" band>
        <p>
          Your brand, artwork and customer details belong to you. Who owns the
          formula depends on the project, so we put it in writing before work
          starts.
        </p>
      </Section>

      <div className="pt-2">
        <CtaLink sourcePath={PATH} label="Start with a brief" />
      </div>
    </PageShell>
  );
}

function StepDot({
  colour,
  bordered = false,
}: {
  colour: string;
  bordered?: boolean;
}) {
  return (
    <span
      className="absolute -left-[5px] top-8 h-2.5 w-2.5 rounded-full"
      style={{
        backgroundColor: colour,
        boxShadow: bordered ? "inset 0 0 0 1px var(--color-ink)" : undefined,
      }}
      aria-hidden
    />
  );
}
