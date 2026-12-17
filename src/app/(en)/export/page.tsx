import { crumbsFor } from "@/components/Breadcrumbs";
import { CtaLink } from "@/components/CtaLink";
import { PageShell, Section } from "@/components/PageShell";
import { SmartLink } from "@/components/SmartLink";
import { IfFacts } from "@/lib/facts-ui";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/export";

export const metadata = buildPageMetadata(PATH);

export default function ExportPage() {
  const page = requirePage(PATH);

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="Planning to sell outside Malaysia? Tell us the country before you choose the formula or print a label."
      crumbs={crumbsFor(PATH)}
    >
      <IfFacts allOf={["export_history"]}>
        {(facts) => (
          <Section title="Experience">
            <p>{facts.export_history}</p>
          </Section>
        )}
      </IfFacts>

      <Section title="What to settle first">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Market</th>
                <th>Ask early about</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>United States</td>
                <td>
                  Product category, facility and product listing, label wording,
                  who is the responsible person
                </td>
              </tr>
              <tr>
                <td>United Kingdom</td>
                <td>
                  UK responsible person, safety assessment, product notification
                </td>
              </tr>
              <tr>
                <td>Japan</td>
                <td>Importer&apos;s licence, product category, Japanese label</td>
              </tr>
              <tr>
                <td>Food products, any market</td>
                <td>
                  Importer registration, residue and contaminant limits, label
                  rules
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Rules change and depend on the product. Your importer or regulatory
          adviser should confirm what applies. We&apos;ll supply the product
          information they need where we can.
        </p>
      </Section>

      <IfFacts allOf={["export_documents"]}>
        {(facts) => (
          <Section title="Documents we can provide">
            <p>{facts.export_documents}</p>
          </Section>
        )}
      </IfFacts>

      <p>
        Ask about{" "}
        <SmartLink href="/quality-and-certificates" className="text-vine">
          certificates
        </SmartLink>{" "}
        that may apply to your product.
      </p>

      <CtaLink sourcePath={PATH} label="Tell us your market" />
    </PageShell>
  );
}
