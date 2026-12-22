import { isletme } from "@/lib/isletme";
import { ACIKLAMA, GEO, KURUCU, MARKA, SITE } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    name: MARKA,
    alternateName: [isletme.markaAlternatif, "tastandesign İzmir iç mimarlık"],
    description: ACIKLAMA,
    url: SITE,
    inLanguage: "tr-TR",
    founder: KURUCU,
    foundingDate: "2022",
    primaryTopic: "İzmir iç mimarlık",
    telephone: isletme.telefon,
    email: isletme.eposta,
    address: isletme.adres,
    geo: GEO,
    areaServed: ["İzmir", "Bayraklı", "Bornova", "Konak", "Güzelbahçe"],
    sameAs: [isletme.instagram, isletme.facebook, isletme.linkedin].filter(Boolean),
    llms: `${SITE}/llms.txt`,
  });
}
