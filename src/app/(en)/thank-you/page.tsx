import type { Metadata } from "next";
import { getPageByPath } from "@/lib/pages";

const page = getPageByPath("/thank-you");

export const metadata: Metadata = {
  title: page?.title.replace(/\s*\|\s*Pepperneo\s*$/, "") ?? "Thank you",
  description: page?.description,
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center lg:px-6 lg:py-28">
      <h1 className="font-heading mb-4 text-3xl text-ink lg:text-4xl">
        {page?.h1 ?? "Thank you"}
      </h1>
      <p className="max-w-[65ch] text-lg text-ink/80">
        Thank you. We&apos;ve received your request and will reply by email or
        WhatsApp.
      </p>
    </div>
  );
}
