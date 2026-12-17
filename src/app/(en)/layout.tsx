import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function EnglishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header lang="en" />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <Footer lang="en" />
    </>
  );
}
