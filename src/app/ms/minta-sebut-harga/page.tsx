import { crumbsForMs } from "@/components/Breadcrumbs";
import { PageShell, Section } from "@/components/PageShell";
import { QuoteFormShell } from "@/components/QuoteFormShell";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/ms/minta-sebut-harga";

export const metadata = buildPageMetadata(PATH);

export default function MintaSebutHargaPage() {
  const page = requirePage(PATH);

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="Beritahu kami produk yang anda mahu hasilkan. Kami akan semak dan balas dengan cadangan seterusnya."
      crumbs={crumbsForMs(PATH)}
      lang="ms"
    >
      <Section>
        <QuoteFormShell lang="ms" sourcePath={PATH} />
      </Section>
    </PageShell>
  );
}
