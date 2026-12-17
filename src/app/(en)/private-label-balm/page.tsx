import { crumbsFor } from "@/components/Breadcrumbs";
import { CtaLink } from "@/components/CtaLink";
import { PageShell, Section } from "@/components/PageShell";
import { SmartLink } from "@/components/SmartLink";
import { IfFacts } from "@/lib/facts-ui";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/private-label-balm";

export const metadata = buildPageMetadata(PATH);

export default function PrivateLabelBalmPage() {
  const page = requirePage(PATH);

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="Put your brand on a balm with a story people remember: pepper from Sarawak, blended with honey."
      crumbs={crumbsFor(PATH)}
    >
      <CtaLink sourcePath={PATH} label="Ask for a sample" />

      <Section title="Balms for your range">
        <ul className="space-y-2">
          <li>
            <strong>Body balm.</strong> A warming scent and feel, with pepper as
            the lead ingredient.
          </li>
          <li>
            <strong>Lip balm.</strong> A honey-led balm for everyday care.
          </li>
          <li>
            <strong>Gift and travel sizes.</strong> For hotels, spas and
            souvenir shops.
          </li>
        </ul>
      </Section>

      <IfFacts allOf={["balm_packaging"]}>
        {(facts) => (
          <Section title="Packaging">
            <p>{facts.balm_packaging}</p>
          </Section>
        )}
      </IfFacts>

      <IfFacts allOf={["moq_balm", "sample_time"]}>
        {(facts) => (
          <Section title="Start small, then scale">
            <p>
              Samples take {facts.sample_time}. Orders start from{" "}
              {facts.moq_balm}.
            </p>
          </Section>
        )}
      </IfFacts>

      <Section title="What you can change">
        <p>
          Scent, size, container, label and box. Changing the formula itself
          takes longer, because the product needs to be tested again.
        </p>
      </Section>

      <Section title="What we won't print on your label">
        <p>
          A balm sold as a cosmetic cannot claim to treat pain or illness. If you
          want a medicated balm, the product category, approvals and cost are
          different. Tell us early and we&apos;ll explain what is possible.
        </p>
      </Section>

      <Section title="Questions">
        <dl className="space-y-6">
          <div>
            <dt className="font-semibold">
              Can I combine pepper and honey in one balm?
            </dt>
            <dd>
              Yes, that is our speciality. We&apos;ll send a sample so you can
              judge the scent and feel.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Is it suitable for vegans?</dt>
            <dd>
              Honey and beeswax are not vegan. Ask us about an option without
              them.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Can I sell it in the US or UK?</dt>
            <dd>
              It depends on the formula, label and claims. Tell us your market
              first, so this is checked before production. See{" "}
              <SmartLink href="/export" className="text-vine">
                selling in the US or UK
              </SmartLink>
              .
            </dd>
          </div>
        </dl>
      </Section>

      <p>
        Looking for{" "}
        <SmartLink href="/oem-skincare-malaysia" className="text-vine">
          other skincare products
        </SmartLink>
        ?
      </p>

      <CtaLink sourcePath={PATH} label="Request a quote" />
    </PageShell>
  );
}
