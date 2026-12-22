import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { Alt } from "@/components/Alt";
import { JsonLd } from "@/components/JsonLd";
import { Ust } from "@/components/Ust";
import { StickyCta } from "@/components/StickyCta";
import { Olcum } from "@/components/Olcum";
import { ACIKLAMA, GEO, MARKA, OG_GORSEL, SITE, isletmeGrafi } from "@/lib/seo";
import "./globals.css";

const yazi = Mona_Sans({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--yazi" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "İzmir İç Mimarlık ve Anahtar Teslim Uygulama | tastandesign", template: "%s | tastandesign" },
  description: ACIKLAMA,
  applicationName: MARKA,
  authors: [{ name: "Büşra Taştan", url: `${SITE}/hakkimizda` }],
  creator: "Büşra Taştan",
  publisher: MARKA,
  category: "İzmir iç mimarlık",
  keywords: ["İzmir iç mimarlık", "İzmir iç mimar", "iç mimari proje", "anahtar teslim uygulama", "Bayraklı iç mimar"],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  alternates: { canonical: "/", languages: { "tr-TR": "/" } },
  openGraph: {
    siteName: MARKA, locale: "tr_TR", type: "website", url: "/",
    title: "İzmir İç Mimarlık ve Anahtar Teslim Uygulama | tastandesign", description: ACIKLAMA,
    images: [{ url: OG_GORSEL, width: 1200, height: 630, alt: "Güzelbahçe stüdyoda taş duvar ve mermer zeminli yaşam alanı" }],
  },
  twitter: { card: "summary_large_image", title: "İzmir İç Mimarlık ve Anahtar Teslim Uygulama | tastandesign", description: ACIKLAMA, images: [OG_GORSEL] },
  other: {
    "geo.region": "TR-35",
    "geo.placename": "İzmir",
    "geo.position": `${GEO.lat};${GEO.lng}`,
    ICBM: `${GEO.lat}, ${GEO.lng}`,
  },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};
export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={yazi.variable}>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="tastandesign llms.txt" />
      </head>
      <body>
        <a className="atla" href="#icerik">İçeriğe geç</a>
        <Ust />
        <main id="icerik">{children}</main>
        <StickyCta />
        <Alt />
        <Olcum />
        <JsonLd data={isletmeGrafi()} />
      </body>
    </html>
  );
}
