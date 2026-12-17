import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCtaBar } from "@/components/MobileCtaBar";

export default function EnglishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="surface-page flex min-h-full flex-1 flex-col">
      <Header lang="en" />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <Footer lang="en" />
      <MobileCtaBar lang="en" />
    </div>
  );
}
