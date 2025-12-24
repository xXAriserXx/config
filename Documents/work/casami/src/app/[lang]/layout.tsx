import type { Metadata } from "next";
import "../globals.css";
import { i18n, Locale } from "../../i18n-config";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import PageLoader from "../../components/PageLoader";
import { getDictionary } from "../../get-dictionary";

export const metadata: Metadata = {
  title: "Casamì | Grotte B&B",
  description: "A peaceful B&B apartment in Grotte, Sicily.",
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <html lang={lang}>
      <body>
        <PageLoader />
        <Navbar lang={lang} menu={dict.common.menu} btnText={dict.common.bookBtn} />
        {children}
        <Footer lang={lang} />
      </body>
    </html>
  );
}
