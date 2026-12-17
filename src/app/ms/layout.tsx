import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function MalayLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div lang="ms" className="flex min-h-full flex-col">
      <Header lang="ms" />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <Footer lang="ms" />
    </div>
  );
}
