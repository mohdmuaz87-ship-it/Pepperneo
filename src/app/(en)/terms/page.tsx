import { crumbsFor } from "@/components/Breadcrumbs";
import { PageShell, Section } from "@/components/PageShell";
import { getFact } from "@/lib/facts";
import { assertPagePublished } from "@/lib/publish";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/terms";

export const metadata = buildPageMetadata(PATH);

/**
 * Published only when legal_entity is verified.
 * Legal review still required before launch.
 */
export default function TermsPage() {
  assertPagePublished(PATH);
  const page = requirePage(PATH);
  const entity = getFact("legal_entity");

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="Terms for using the Pepperneo website."
      crumbs={crumbsFor(PATH)}
    >
      <p className="border border-honey/40 bg-honey/15 px-4 py-3 text-sm text-ink">
        Draft placeholder for website development. Replace with counsel-reviewed
        terms before launch. Legal entity is not yet confirmed.
      </p>

      <Section title="About these terms">
        <p>
          This website is operated by{" "}
          {entity ?? "Pepperneo"}. By using the site you agree to these terms.
          They cover the website only and do not form a supply contract for
          products.
        </p>
      </Section>

      <Section title="Information on this site">
        <p>
          Product descriptions are general. Quotations, specifications and
          certificates are confirmed in writing for each project. We may update
          pages without notice.
        </p>
      </Section>

      <Section title="Enquiries">
        <p>
          Sending a quote request does not create an obligation on either side
          to buy or supply. Any order is subject to a separate written agreement.
        </p>
      </Section>

      <Section title="Intellectual property">
        <p>
          Text and design on this site belong to Pepperneo or its licensors. You
          may not copy them for commercial use without permission.
        </p>
      </Section>

      <Section title="Governing law">
        <p>These terms are governed by the laws of Malaysia.</p>
      </Section>
    </PageShell>
  );
}
