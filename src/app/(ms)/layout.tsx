import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import { getBrandName } from "@/lib/facts";
import "../globals.css";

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

export const metadata: Metadata = {
  title: {
    default: brand,
    template: `%s | ${brand}`,
  },
  description:
    "Balm, penjagaan diri dan produk lada jenama sendiri. Hantar permintaan anda.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MalayRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ms"
      className={`${bricolage.variable} ${instrument.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-white font-body text-ink antialiased">
        <SiteShell lang="ms">{children}</SiteShell>
      </body>
    </html>
  );
}
