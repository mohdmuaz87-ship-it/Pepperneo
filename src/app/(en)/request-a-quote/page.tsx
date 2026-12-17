import { crumbsFor } from "@/components/Breadcrumbs";
import { PageShell, Section } from "@/components/PageShell";
import { QuoteFormShell } from "@/components/QuoteFormShell";
import { getFact } from "@/lib/facts";
import { IfFacts } from "@/lib/facts-ui";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/request-a-quote";

export const metadata = buildPageMetadata(PATH);

export default function RequestQuotePage() {
  const page = requirePage(PATH);
  const email = getFact("sales_email");

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="Tell us what you want to make. The more we know about the market and quantity, the more useful our reply will be."
      crumbs={crumbsFor(PATH)}
    >
      <IfFacts allOf={["reply_time"]}>
        {(facts) => <p>We reply within {facts.reply_time}.</p>}
      </IfFacts>

      {email ? (
        <p className="text-base text-ink/80">
          Prefer email?{" "}
          <a href={`mailto:${email}`} className="font-semibold text-vine">
            {email}
          </a>
        </p>
      ) : null}

      <Section>
        <QuoteFormShell lang="en" sourcePath={PATH} />
      </Section>
    </PageShell>
  );
}
