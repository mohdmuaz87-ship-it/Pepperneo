import { CtaLink } from "@/components/CtaLink";
import { PageShell, Section } from "@/components/PageShell";
import { RipeningLine } from "@/components/RipeningLine";
import { SmartLink } from "@/components/SmartLink";
import { IfFacts } from "@/lib/facts-ui";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/";

export const metadata = buildPageMetadata(PATH);

export default function HomePage() {
  const page = requirePage(PATH);

  return (
    <PageShell path={PATH} h1={page.h1} intro="Pepperneo develops balms, personal care and pepper products for brands that want a real ingredient story. You bring the brand. We handle the product with our manufacturing partner.">
      <div className="flex flex-wrap gap-3">
        <CtaLink sourcePath={PATH} label="Request a quote" />
        <CtaLink
          sourcePath={PATH}
          label="See how it works"
          variant="secondary"
          href="/how-it-works"
        />
      </div>

      <Section title="What would you like to make?">
        <ul className="space-y-3">
          <li>
            <SmartLink href="/private-label-balm" className="font-semibold text-vine no-underline hover:underline">
              Balms and lip balms.
            </SmartLink>{" "}
            Pepper and honey balms under your label.
          </li>
          <li>
            <SmartLink href="/oem-skincare-malaysia" className="font-semibold text-vine no-underline hover:underline">
              Skincare and personal care.
            </SmartLink>{" "}
            Develop a range for the Malaysian market or for export.
          </li>
          <li>
            <SmartLink href="/sarawak-white-pepper" className="font-semibold text-vine no-underline hover:underline">
              Sarawak white pepper.
            </SmartLink>{" "}
            In bulk or packed for your brand.
          </li>
          <li>
            <SmartLink href="/private-label-pepper-and-spices" className="font-semibold text-vine no-underline hover:underline">
              Private label pepper.
            </SmartLink>{" "}
            Your label, your pack size.
          </li>
        </ul>
      </Section>

      <Section title="One vine, two ingredients">
        <div className="mb-4">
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
        <ol className="space-y-3">
          <li>
            <strong>Brief.</strong> Tell us the product, market and quantity.
          </li>
          <li>
            <strong>Sample.</strong> Test it before you commit.
          </li>
          <li>
            <strong>Approve.</strong> Agree the formula, label, price and
            documents.
          </li>
          <li>
            <strong>Produce.</strong> Our manufacturing partner makes your order.
          </li>
          <li>
            <strong>Ship.</strong> We arrange collection or export.
          </li>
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
        <CtaLink sourcePath={PATH} label="Request a quote" />
      </Section>
    </PageShell>
  );
}
