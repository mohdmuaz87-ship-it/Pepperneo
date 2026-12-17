import { PageShell } from "@/components/PageShell";
import { buildPageMetadata, requirePage } from "@/lib/site";

const PATH = "/thank-you";

export const metadata = buildPageMetadata(PATH);

export default function ThankYouPage() {
  const page = requirePage(PATH);

  return (
    <PageShell path={PATH} h1={page.h1}>
      <p className="text-center text-lg">
        Thank you. We&apos;ve received your request and will reply by email or
        WhatsApp.
      </p>
    </PageShell>
  );
}
