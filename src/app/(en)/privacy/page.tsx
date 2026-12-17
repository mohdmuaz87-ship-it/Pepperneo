import { crumbsFor } from "@/components/Breadcrumbs";
import { PageShell, Section } from "@/components/PageShell";
import { getFact } from "@/lib/facts";
import { assertPagePublished } from "@/lib/publish";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/privacy";

export const metadata = buildPageMetadata(PATH);

/**
 * Published only when legal_entity is verified.
 * Company-specific details come from facts.json only.
 * Full legal review still required before launch (tech spec).
 */
export default function PrivacyPage() {
  assertPagePublished(PATH);
  const page = requirePage(PATH);
  const entity = getFact("legal_entity");
  const email = getFact("sales_email");
  const address = getFact("office_address");

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="How Pepperneo collects, uses and protects the details you send us."
      crumbs={crumbsFor(PATH)}
    >
      <p className="border border-honey/40 bg-honey/15 px-4 py-3 text-sm text-ink">
        Draft placeholder for website development. Legal entity and full PDPA
        wording will be confirmed before launch.
      </p>

      <Section title="Who we are">
        <p>
          {entity
            ? `This notice is issued by ${entity}.`
            : "This notice is issued by Pepperneo."}{" "}
          It covers personal data collected through this website under Malaysia’s
          Personal Data Protection Act.
        </p>
        {address ? <p>Business address: {address}</p> : null}
        {email ? (
          <p>
            Contact for privacy requests:{" "}
            <a href={`mailto:${email}`}>{email}</a>
          </p>
        ) : null}
      </Section>

      <Section title="What we collect">
        <p>
          When you send a quote or sample request we collect your name, email,
          and the details you enter about your project. You may also give a
          company name, WhatsApp number and message.
        </p>
      </Section>

      <Section title="Why we collect it">
        <p>
          We use these details to reply to your enquiry, prepare a quotation or
          sample, and keep a record of the conversation. We do not sell your
          personal data.
        </p>
      </Section>

      <Section title="Who receives it">
        <p>
          Your enquiry is handled by Pepperneo to reply to you. It may be stored
          in our enquiry tools and shared with our manufacturing partner when
          needed to assess or fulfil your request. We will name the live systems
          in this notice once the hosting path is final.
        </p>
      </Section>

      <Section title="How long we keep it">
        <p>
          We keep enquiry records for as long as needed to handle your request
          and for ordinary business record-keeping, then delete or anonymise them
          when they are no longer required.
        </p>
      </Section>

      <Section title="Your rights">
        <p>
          You may ask for access to your personal data, or ask us to correct or
          delete it, by emailing the contact above. We will respond within a
          reasonable time.
        </p>
      </Section>
    </PageShell>
  );
}
