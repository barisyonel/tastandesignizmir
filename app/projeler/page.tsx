import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { Kartela, KartelaSecili } from "@/components/Kartela";
import { SayfaBas } from "@/components/SayfaBas";
import { kirinti, sayfaMeta } from "@/lib/seo";

export const metadata: Metadata = sayfaMeta({
  title: "İzmir iç mimarlık projeleri",
  description: "İzmir'de yaptığımız konut, restoran, mağaza, klinik ve ofis projeleri. Bitmiş işler fotoğraflı; tasarım aşamasındakiler 3D çizim.",
  path: "/projeler",
});

export default function Projeler() {
  return (
    <div className="sayfa">
      <SayfaBas yol={[{ ad: "Ana sayfa", href: "/" }, { ad: "Projeler" }]} baslik="İzmir&apos;de yaptığımız projeler"><p>Her birinde başka birinin hayali, zevki ve ihtiyacı var. Bitmiş mekânların fotoğraflarını, tasarım aşamasındakilerin 3D çizimlerini paylaşıyorum. Yalova&apos;daki davet evi de bu listede.</p></SayfaBas>
      <Suspense fallback={<Kartela />}><KartelaSecili /></Suspense>
      <JsonLd data={{ "@context": "https://schema.org", ...kirinti([{ ad: "Ana sayfa", path: "/" }, { ad: "Projeler", path: "/projeler" }]) }} />
    </div>
  );
}
