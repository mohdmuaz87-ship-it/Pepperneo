import { CtaLink } from "@/components/CtaLink";
import { Hero } from "@/components/Hero";
import { ContentBlock, PageShell, Section } from "@/components/PageShell";
import { RipeningDivider, RipeningLine } from "@/components/RipeningLine";
import { SmartLink } from "@/components/SmartLink";
import { IfFacts } from "@/lib/facts-ui";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/";

export const metadata = buildPageMetadata(PATH);

export default function HomePage() {
  const page = requirePage(PATH);

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      showHeader={false}
    >
      <Hero
        h1={page.h1}
        intro="Pepperneo develops balms, personal care and pepper products for brands that want a real ingredient story. You bring the brand. We handle the product with our manufacturing partner."
        brandFirst
      >
        <CtaLink
          sourcePath={PATH}
          label="Request a quote"
          variant="primaryOnDark"
        />
        <CtaLink
          sourcePath={PATH}
          label="See how it works"
          variant="secondaryOnDark"
          href="/how-it-works"
        />
      </Hero>

      <ContentBlock>
        <Section title="What would you like to make?">
          <ul className="space-y-5">
            <li className="border-l-2 border-vine/40 pl-4">
              <SmartLink
                href="/private-label-balm"
                className="font-semibold text-vine no-underline hover:underline"
              >
                Balms and lip balms.
              </SmartLink>{" "}
              Pepper and honey balms under your label.
            </li>
            <li className="border-l-2 border-berry/35 pl-4">
              <SmartLink
                href="/oem-skincare-malaysia"
                className="font-semibold text-vine no-underline hover:underline"
              >
                Skincare and personal care.
              </SmartLink>{" "}
              Develop a range for the Malaysian market or for export.
            </li>
            <li className="border-l-2 border-ink/30 pl-4">
              <SmartLink
                href="/sarawak-white-pepper"
                className="font-semibold text-vine no-underline hover:underline"
              >
                Sarawak white pepper.
              </SmartLink>{" "}
              In bulk or packed for your brand.
            </li>
            <li className="border-l-2 border-honey/50 pl-4">
              <SmartLink
                href="/private-label-pepper-and-spices"
                className="font-semibold text-vine no-underline hover:underline"
              >
                Private label pepper.
              </SmartLink>{" "}
              Your label, your pack size.
            </li>
          </ul>
        </Section>

        <RipeningDivider />

        <Section title="One vine, two ingredients" band>
          <div className="mb-5">
            <RipeningLine size="md" />
          </div>
          <p>
            Black and white pepper come from the same plant. Berries dried with
            their skin on become black pepper. Ripe berries with the skin removed
            become white pepper. That simple story gives your product something a
            generic formula cannot: a place, a plant and a reason to exist.
          </p>
        </Section>

        <Section title="From brief to shipment">
          <ol className="space-y-4">
            {[
              ["Brief", "Tell us the product, market and quantity."],
              ["Sample", "Test it before you commit."],
              ["Approve", "Agree the formula, label, price and documents."],
              ["Produce", "Our manufacturing partner makes your order."],
              ["Ship", "We arrange collection or export."],
            ].map(([title, body], index) => (
              <li key={title} className="flex gap-4">
                <span
                  className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{
                    backgroundColor:
                      [
                        "var(--ripening-green)",
                        "var(--ripening-red)",
                        "var(--ripening-black)",
                        "var(--ripening-green)",
                        "var(--ripening-white)",
                      ][index % 5],
                    boxShadow:
                      index === 4
                        ? "inset 0 0 0 1px var(--color-ink)"
                        : undefined,
                  }}
                  aria-hidden
                />
                <span>
                  <strong>{title}.</strong> {body}
                </span>
              </li>
            ))}
          </ol>
        </Section>

        <IfFacts allOf={["gmp_cosmetic"]}>
          {(facts) => (
            <Section title="Made under recognised standards">
              <p>
                Our manufacturing partner holds {facts.gmp_cosmetic}. Ask us for
                the certificate and what it covers.
              </p>
            </Section>
          )}
        </IfFacts>

        <IfFacts allOf={["export_history"]}>
          {(facts) => (
            <Section title="Export experience">
              <p>{facts.export_history}</p>
            </Section>
          )}
        </IfFacts>

        <Section title="Have a product in mind?">
          <p>
            Send us a short brief. If it isn&apos;t something we can make well,
            we&apos;ll tell you.
          </p>
          <div className="pt-2">
            <CtaLink sourcePath={PATH} label="Request a quote" />
          </div>
        </Section>
      </ContentBlock>
    </PageShell>
  );
}
