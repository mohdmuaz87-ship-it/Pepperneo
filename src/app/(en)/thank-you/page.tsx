import { CtaLink } from "@/components/CtaLink";
import { PageShell } from "@/components/PageShell";
import { RipeningLine } from "@/components/RipeningLine";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/thank-you";

export const metadata = buildPageMetadata(PATH);

export default function ThankYouPage() {
  const page = requirePage(PATH);

  return (
    <PageShell path={PATH} h1={page.h1} showHeader={false}>
      <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 py-20 text-center lg:px-6">
        <RipeningLine size="md" className="mb-6" />
        <h1 className="font-heading text-3xl text-ink lg:text-4xl">{page.h1}</h1>
        <p className="mt-5 max-w-md text-lg text-ink/85">
          Thank you. We&apos;ve received your request and will reply by email or
          WhatsApp.
        </p>
        <div className="mt-8">
          <CtaLink
            sourcePath={PATH}
            label="Back to home"
            variant="secondary"
            href="/"
          />
        </div>
      </div>
    </PageShell>
  );
}
