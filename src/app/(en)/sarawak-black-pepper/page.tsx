import { crumbsFor } from "@/components/Breadcrumbs";
import { CtaLink } from "@/components/CtaLink";
import { PageShell, Section } from "@/components/PageShell";
import { SmartLink } from "@/components/SmartLink";
import { IfFacts } from "@/lib/facts-ui";
import { assertPagePublished } from "@/lib/publish";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/sarawak-black-pepper";

export const metadata = buildPageMetadata(PATH);

export default function SarawakBlackPepperPage() {
  assertPagePublished(PATH);
  const page = requirePage(PATH);

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="Black pepper grown in Sarawak, on the island of Borneo. Available in bulk or packed for your brand."
      crumbs={crumbsFor(PATH)}
    >
      <CtaLink sourcePath={PATH} label="Request a specification and price" />

      <Section title="What is Sarawak pepper?">
        <p>
          Sarawak pepper is <em>Piper nigrum</em> grown in the Malaysian state of
          Sarawak. The name is a registered geographical indication in Malaysia,
          so it refers to origin and not only to a style of pepper.
        </p>
      </Section>

      <Section title="Black or white?">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Black pepper</th>
                <th>White pepper</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Picked</td>
                <td>Before fully ripe</td>
                <td>Ripe</td>
              </tr>
              <tr>
                <td>Skin</td>
                <td>Left on, then dried</td>
                <td>Removed, then dried</td>
              </tr>
              <tr>
                <td>Aroma</td>
                <td>Bold and woody</td>
                <td>Milder and earthy</td>
              </tr>
              <tr>
                <td>Good for</td>
                <td>Steaks, rubs, general seasoning</td>
                <td>Soups, pale sauces, marinades</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Compare them in detail →{" "}
          <SmartLink
            href="/guides/black-pepper-vs-white-pepper"
            className="text-vine"
          >
            Black pepper vs white pepper
          </SmartLink>
        </p>
      </Section>

      <IfFacts allOf={["black_pepper_spec"]}>
        {(facts) => (
          <Section title="Specification">
            <p>{facts.black_pepper_spec}</p>
          </Section>
        )}
      </IfFacts>

      <p>
        Also see{" "}
        <SmartLink href="/sarawak-white-pepper" className="text-vine">
          Sarawak white pepper
        </SmartLink>
        .
      </p>

      <CtaLink sourcePath={PATH} label="Request a specification and price" />
    </PageShell>
  );
}
