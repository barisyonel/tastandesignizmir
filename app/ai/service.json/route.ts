import { services } from "@/lib/content";
import { hizmetSayfalari } from "@/lib/hizmet-sayfalari";
import { MARKA, SITE } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    name: MARKA,
    url: `${SITE}/hizmetler`,
    areaServed: "İzmir",
    serviceType: "İzmir iç mimarlık",
    services: services.map((s) => ({
      id: s.id,
      name: s.title,
      description: s.text,
      audience: s.kime,
      url: s.id === "anahtar-teslim" ? `${SITE}/hizmetler/anahtar-teslim-tadilat` : `${SITE}/hizmetler#${s.id}`,
    })),
    pages: hizmetSayfalari.map((h) => ({
      slug: h.slug,
      name: h.h1,
      description: h.description,
      url: `${SITE}/hizmetler/${h.slug}`,
    })),
  });
}
