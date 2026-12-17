import { crumbsFor } from "@/components/Breadcrumbs";
import { CtaLink } from "@/components/CtaLink";
import { PageShell, Section } from "@/components/PageShell";
import { SmartLink } from "@/components/SmartLink";
import { IfFacts } from "@/lib/facts-ui";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/oem-skincare-malaysia";

export const metadata = buildPageMetadata(PATH);

export default function OemSkincarePage() {
  const page = requirePage(PATH);

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="Looking for a cosmetic manufacturer in Malaysia? Pepperneo manages your skincare or personal care product from first brief to finished stock, and our manufacturing partner makes it. You deal with one contact throughout."
      crumbs={crumbsFor(PATH)}
    >
      <CtaLink sourcePath={PATH} label="Request a quote" />

      <Section title="What we can develop">
        <IfFacts allOf={["personal_care_range"]}>
          {(facts) => <p>{facts.personal_care_range}</p>}
        </IfFacts>
        <p>
          Balms are our strongest starting point. If you need something else,
          send the brief and we&apos;ll confirm whether we can do it.
        </p>
      </Section>

      <Section title="OEM, ODM or private label?">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Option</th>
                <th>What it means</th>
                <th>Suits you if</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Private label</td>
                <td>An existing formula with your brand on it</td>
                <td>You want to launch sooner</td>
              </tr>
              <tr>
                <td>ODM</td>
                <td>We adapt or develop a formula for you</td>
                <td>You want something different</td>
              </tr>
              <tr>
                <td>OEM</td>
                <td>We have your own formula made</td>
                <td>You already have a formula</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Read the full guide:{" "}
          <SmartLink href="/guides/oem-vs-odm" className="text-vine">
            OEM vs ODM
          </SmartLink>
        </p>
      </Section>

      <IfFacts allOf={["moq_skincare", "lead_time_production"]}>
        {(facts) => (
          <Section title="Minimum order and timing">
            <p>
              Orders start from {facts.moq_skincare}. Production usually takes{" "}
              {facts.lead_time_production} after you approve the sample and
              label.
            </p>
          </Section>
        )}
      </IfFacts>

      <Section title="Selling in Malaysia">
        <p>
          Cosmetic products must be notified with the National Pharmaceutical
          Regulatory Agency (NPRA) before they are sold. The company that places
          the product on the market, called the notification holder, is
          responsible for it. We&apos;ll agree at the start who that will be.
        </p>
        <IfFacts allOf={["npra_support"]}>
          {(facts) => <p>{facts.npra_support}</p>}
        </IfFacts>
      </Section>

      <Section title="Questions">
        <dl className="space-y-6">
          <div>
            <dt className="font-semibold">Are you the factory?</dt>
            <dd>
              No. We develop and manage the product, and a manufacturing partner
              makes it. You get one contact, one quotation and one person
              responsible for answers.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Can I use my own formula?</dt>
            <dd>
              Send us the ingredient list and target market. We&apos;ll check
              whether our partner can make it. We can sign a confidentiality
              agreement first.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Can I visit the factory?</dt>
            <dd>
              Tell us about your project first. Visits and audits are arranged
              case by case under a confidentiality agreement.
            </dd>
          </div>
          <IfFacts allOf={["halal"]}>
            {(facts) => (
              <div>
                <dt className="font-semibold">Is it halal?</dt>
                <dd>{facts.halal}</dd>
              </div>
            )}
          </IfFacts>
        </dl>
      </Section>

      <p>
        Looking for{" "}
        <SmartLink href="/private-label-balm" className="text-vine">
          private label balm
        </SmartLink>
        , or want to{" "}
        <SmartLink href="/how-it-works" className="text-vine">
          see the five steps
        </SmartLink>
        ?
      </p>

      <CtaLink sourcePath={PATH} label="Request a quote" />
    </PageShell>
  );
}
