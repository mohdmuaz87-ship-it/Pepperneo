import { CtaLink } from "@/components/CtaLink";
import { Hero } from "@/components/Hero";
import { ContentBlock, PageShell, Section } from "@/components/PageShell";
import { RipeningDivider } from "@/components/RipeningLine";
import { IfFacts } from "@/lib/facts-ui";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/ms/kilang-oem";

export const metadata = buildPageMetadata(PATH);

export default function KilangOemPage() {
  const page = requirePage(PATH);

  return (
    <PageShell path={PATH} h1={page.h1} lang="ms" showHeader={false}>
      <Hero
        h1={page.h1}
        intro="Nak keluarkan produk jenama sendiri? Pepperneo bantu anda dari idea hingga produk siap. Rakan pengilang kami yang membuat produk, dan anda berurusan dengan satu pihak sahaja."
        brandFirst
        lang="ms"
      >
        <CtaLink
          sourcePath={PATH}
          label="Minta sebut harga"
          lang="ms"
          variant="primaryOnDark"
        />
      </Hero>

      <ContentBlock>
        <Section title="Produk yang boleh dibangunkan">
          <ul className="space-y-2">
            <li>Balm badan dan balm bibir</li>
            <li>Produk penjagaan diri dan kosmetik</li>
            <li>Lada putih Sarawak dengan jenama anda</li>
          </ul>
        </Section>

        <RipeningDivider />

        <Section title="Apa itu OEM?">
          <p>
            OEM bermaksud produk dibuat oleh pengilang, tetapi dijual dengan
            jenama anda. Anda fokus pada jenama dan jualan. Kami uruskan
            pembangunan produk bersama rakan pengilang.
          </p>
        </Section>

        <Section title="Cara ia berfungsi" band>
          <ol className="space-y-3">
            <li>
              <strong>Ceritakan idea anda.</strong> Jenis produk, bajet dan
              kuantiti.
            </li>
            <li>
              <strong>Cuba sampel.</strong> Anda uji dahulu sebelum membuat
              keputusan.
            </li>
            <li>
              <strong>Sahkan.</strong> Formula, label, harga dan dokumen.
            </li>
            <li>
              <strong>Pengeluaran.</strong> Produk dibuat oleh rakan pengilang
              kami.
            </li>
            <li>
              <strong>Penghantaran.</strong> Produk dihantar kepada anda.
            </li>
          </ol>
        </Section>

        <IfFacts allOf={["moq_balm"]}>
          {(facts) => (
            <Section title="Kuantiti minimum">
              <p>Tempahan balm bermula dari {facts.moq_balm}.</p>
            </Section>
          )}
        </IfFacts>

        <Section title="Soalan lazim">
          <dl className="space-y-6">
            <div>
              <dt className="font-semibold">
                Adakah Pepperneo sebuah kilang?
              </dt>
              <dd>
                Tidak. Kami membangunkan dan menguruskan produk anda. Pembuatan
                dilakukan oleh rakan pengilang kami.
              </dd>
            </div>
            <div>
              <dt className="font-semibold">
                Perlukah produk kosmetik didaftarkan dengan NPRA?
              </dt>
              <dd>
                Produk kosmetik perlu dinotifikasikan kepada NPRA sebelum dijual
                di Malaysia. Kami akan bincangkan siapa yang menjadi pemegang
                notifikasi sejak awal.
              </dd>
            </div>
            <div>
              <dt className="font-semibold">
                Bolehkah label menyatakan balm ini melegakan sakit?
              </dt>
              <dd>
                Tidak, jika produk dijual sebagai kosmetik. Produk berubat
                mempunyai kategori dan kelulusan yang berbeza.
              </dd>
            </div>
          </dl>
        </Section>

        <div className="pt-2">
          <CtaLink sourcePath={PATH} label="Minta sebut harga" lang="ms" />
        </div>
      </ContentBlock>
    </PageShell>
  );
}
