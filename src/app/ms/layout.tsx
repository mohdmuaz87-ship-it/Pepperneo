import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCtaBar } from "@/components/MobileCtaBar";

export default function MalayLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div lang="ms" className="surface-page flex min-h-full flex-1 flex-col">
      <Header lang="ms" />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <Footer lang="ms" />
      <MobileCtaBar lang="ms" />
    </div>
  );
}
