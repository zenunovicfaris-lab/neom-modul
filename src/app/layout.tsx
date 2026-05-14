import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOEM Modul | Ručno izrađene vanjske saune po mjeri",
  icons: { icon: "/logo/logo.png" },
  description:
    "NOEM modul d.o.o. izrađuje vanjske saune i drvene objekte po mjeri. Jastrebarsko, Hrvatska. Ručna izrada, premium kvaliteta, jedinstveni dizajn.",
  keywords: [
    "vanjska sauna",
    "sauna po mjeri",
    "drvena sauna",
    "glamping kućica",
    "NOEM modul",
    "Jastrebarsko",
    "Hrvatska",
    "sauna cijena",
  ],
  openGraph: {
    title: "NOEM Modul | Ručno izrađene vanjske saune po mjeri",
    description:
      "Vanjske saune i drveni objekti po mjeri. Ručna izrada, premium kvaliteta.",
    type: "website",
    locale: "hr_HR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hr" className={`${cormorant.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
