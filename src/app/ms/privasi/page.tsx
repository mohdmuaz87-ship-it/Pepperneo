import { crumbsForMs } from "@/components/Breadcrumbs";
import { PageShell, Section } from "@/components/PageShell";
import { getFact } from "@/lib/facts";
import { assertPagePublished } from "@/lib/publish";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/ms/privasi";

export const metadata = buildPageMetadata(PATH);

export default function PrivasiPage() {
  assertPagePublished(PATH);
  const page = requirePage(PATH);
  const entity = getFact("legal_entity");
  const email = getFact("sales_email");
  const address = getFact("office_address");

  return (
    <PageShell
      path={PATH}
      h1={page.h1}
      intro="Cara Pepperneo mengumpul, menggunakan dan melindungi maklumat anda."
      crumbs={crumbsForMs(PATH)}
      lang="ms"
    >
      <p className="border border-honey/40 bg-honey/15 px-4 py-3 text-sm text-ink">
        Draf sementara untuk pembangunan laman. Entiti undang-undang dan teks
        PDPA penuh akan disahkan sebelum pelancaran.
      </p>

      <Section title="Siapa kami">
        <p>
          {entity
            ? `Notis ini dikeluarkan oleh ${entity}.`
            : "Notis ini dikeluarkan oleh Pepperneo."}{" "}
          Ia merangkumi data peribadi yang dikumpul melalui laman web ini di
          bawah Akta Perlindungan Data Peribadi Malaysia.
        </p>
        {address ? <p>Alamat perniagaan: {address}</p> : null}
        {email ? (
          <p>
            Hubungi untuk permintaan privasi:{" "}
            <a href={`mailto:${email}`}>{email}</a>
          </p>
        ) : null}
      </Section>

      <Section title="Apa yang kami kumpul">
        <p>
          Apabila anda menghantar permintaan sebut harga atau sampel, kami
          mengumpul nama, e-mel dan butiran projek yang anda masukkan. Anda juga
          boleh memberi nama syarikat, nombor WhatsApp dan mesej.
        </p>
      </Section>

      <Section title="Mengapa kami kumpul">
        <p>
          Kami menggunakan maklumat ini untuk menjawab pertanyaan anda,
          menyediakan sebut harga atau sampel, dan menyimpan rekod perbualan.
          Kami tidak menjual data peribadi anda.
        </p>
      </Section>

      <Section title="Siapa yang menerimanya">
        <p>
          Pertanyaan anda diurus oleh Pepperneo untuk menjawab anda. Ia mungkin
          disimpan dalam alat pertanyaan kami dan dikongsi dengan rakan
          pengilang jika diperlukan untuk menilai atau memenuhi permintaan.
          Sistem langsung akan dinamakan dalam notis ini apabila laluan hos
          dimuktamadkan.
        </p>
      </Section>

      <Section title="Berapa lama kami simpan">
        <p>
          Kami menyimpan rekod pertanyaan selama diperlukan untuk mengendalikan
          permintaan anda dan untuk rekod perniagaan biasa, kemudian memadam atau
          menganonimkannya apabila tidak lagi diperlukan.
        </p>
      </Section>

      <Section title="Hak anda">
        <p>
          Anda boleh meminta akses kepada data peribadi anda, atau meminta kami
          membetulkan atau memadamnya, dengan menghantar e-mel ke alamat di atas.
          Kami akan menjawab dalam masa yang munasabah.
        </p>
      </Section>
    </PageShell>
  );
}
