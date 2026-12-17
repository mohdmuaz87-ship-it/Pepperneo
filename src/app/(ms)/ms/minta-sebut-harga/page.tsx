import type { Metadata } from "next";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { getFact } from "@/lib/facts";
import { getPageByPath, isPathPublished } from "@/lib/pages";

const page = getPageByPath("/ms/minta-sebut-harga");

export const metadata: Metadata = {
  title:
    page?.title.replace(/\s*\|\s*Pepperneo\s*$/, "") ?? "Minta sebut harga",
  description: page?.description,
  alternates: {
    canonical: "/ms/minta-sebut-harga",
    languages: {
      en: "/request-a-quote",
      ms: "/ms/minta-sebut-harga",
    },
  },
};

/**
 * Minimal shell for the Malay quote form.
 * Success is shown in place (no thank-you redirect).
 */
export default function MintaSebutHargaPage() {
  const allowBlackPepper = getFact("black_pepper_supplied") !== null;
  const replyTime = getFact("reply_time");
  const privacyHref = isPathPublished("/ms/privasi") ? "/ms/privasi" : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 lg:px-6 lg:py-16">
      <h1 className="font-heading mb-8 text-3xl text-ink lg:text-4xl">
        {page?.h1 ?? "Minta sebut harga"}
      </h1>
      <QuoteForm
        lang="ms"
        allowBlackPepper={allowBlackPepper}
        privacyHref={privacyHref}
        replyTime={replyTime}
        sourcePage="/ms/minta-sebut-harga"
      />
    </div>
  );
}
