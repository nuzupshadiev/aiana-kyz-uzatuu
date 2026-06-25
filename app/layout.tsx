import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes, Nunito_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin", "cyrillic"],
  weight: "400",
});

const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Аяна — Кыз Узатуу",
  description:
    "Сиздерди Аянанын «Кыз Узатуу» тоюна арналган салтанатка чакырабыз!",
  openGraph: {
    title: "Аяна — Кыз Узатуу",
    description:
      "15-июль, 17:00 · Ош шаары, «Касиет Гранд» рестораны",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ky"
      className={`${cormorant.variable} ${greatVibes.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
