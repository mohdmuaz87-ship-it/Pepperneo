import type { Metadata } from "next";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { getFact } from "@/lib/facts";
import { getPageByPath, isPathPublished } from "@/lib/pages";

const page = getPageByPath("/request-a-quote");

export const metadata: Metadata = {
  title: page?.title.replace(/\s*\|\s*Pepperneo\s*$/, "") ?? "Request a quote",
  description: page?.description,
  alternates: {
    canonical: "/request-a-quote",
    languages: {
      en: "/request-a-quote",
      ms: "/ms/minta-sebut-harga",
    },
  },
};

/**
 * Minimal shell for the English quote form.
 * Full marketing copy around the form belongs to the launch-pages step;
 * this page mounts the reusable QuoteForm for Step 3.
 */
export default function RequestQuotePage() {
  const allowBlackPepper = getFact("black_pepper_supplied") !== null;
  const replyTime = getFact("reply_time");
  const privacyHref = isPathPublished("/privacy") ? "/privacy" : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 lg:px-6 lg:py-16">
      <h1 className="font-heading mb-8 text-3xl text-ink lg:text-4xl">
        {page?.h1 ?? "Request a quote"}
      </h1>
      <QuoteForm
        lang="en"
        allowBlackPepper={allowBlackPepper}
        privacyHref={privacyHref}
        replyTime={replyTime}
        sourcePage="/request-a-quote"
      />
    </div>
  );
}
