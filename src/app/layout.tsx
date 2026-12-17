import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { ConsentAnalytics } from "@/components/ConsentAnalytics";
import { getBrandName } from "@/lib/facts";
import { isSiteIndexable } from "@/lib/indexable";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-instrument",
  display: "swap",
});

const brand = getBrandName();

const siteIndexable = isSiteIndexable();

export const metadata: Metadata = {
  title: {
    default: brand,
    template: `%s | ${brand}`,
  },
  description:
    "Private label balms, personal care and pepper products. Send a brief and ask for a sample.",
  // SITE_INDEXABLE stays false until launch checklist is cleared.
  robots: siteIndexable
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-white font-body text-ink antialiased">
        <ConsentAnalytics />
        {children}
      </body>
    </html>
  );
}
