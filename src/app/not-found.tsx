import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header lang="en" />
      <main className="flex-1 pb-20 lg:pb-0">
        <div className="mx-auto max-w-6xl px-4 py-24 lg:px-6">
          <h1 className="font-heading text-3xl text-ink">Page not found</h1>
          <p className="mt-4 max-w-[65ch] text-lg text-ink/80">
            This page is unavailable. It may not be published yet, or the
            address may be wrong.
          </p>
          <p className="mt-8">
            <Link
              href="/"
              className="font-semibold text-vine no-underline hover:underline"
            >
              Back to home
            </Link>
          </p>
        </div>
      </main>
      <Footer lang="en" />
    </>
  );
}
