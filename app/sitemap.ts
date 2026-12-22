import type { MetadataRoute } from "next";
import { projects } from "@/lib/content";
import { blogYazilari } from "@/lib/blog";
import { hizmetSayfalari } from "@/lib/hizmet-sayfalari";
import { ANA_SAYFA_GORSELLERI, GUNCELLEME, OG_GORSEL, SITE, bulut, projeSitemapGorselleri } from "@/lib/seo";

const tarih = new Date(GUNCELLEME);

export default function sitemap(): MetadataRoute.Sitemap {
  const sayfalar: MetadataRoute.Sitemap = [
    { url: SITE, lastModified: tarih, changeFrequency: "weekly", priority: 1, images: ANA_SAYFA_GORSELLERI },
    { url: `${SITE}/projeler`, lastModified: tarih, changeFrequency: "weekly", priority: 0.9, images: projects.map((p) => bulut(p.gorseller[0].src)) },
    { url: `${SITE}/hizmetler`, lastModified: tarih, changeFrequency: "monthly", priority: 0.9, images: [OG_GORSEL] },
    { url: `${SITE}/hakkimizda`, lastModified: tarih, changeFrequency: "monthly", priority: 0.8, images: [bulut("/img/guzelbahce-tas.jpg"), bulut("/img/guzelbahce-deniz.jpg")] },
    { url: `${SITE}/iletisim`, lastModified: tarih, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/gizlilik`, lastModified: tarih, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/cerezler`, lastModified: tarih, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/kurumsal`, lastModified: tarih, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/blog`, lastModified: tarih, changeFrequency: "weekly", priority: 0.85, images: [OG_GORSEL] },
  ];
  return [
    ...sayfalar,
    ...projects.map((p) => ({
      url: `${SITE}/projeler/${p.slug}`,
      lastModified: tarih,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: projeSitemapGorselleri(p),
    })),
    ...hizmetSayfalari.map((h) => ({
      url: `${SITE}/hizmetler/${h.slug}`,
      lastModified: tarih,
      changeFrequency: "monthly" as const,
      priority: 0.85,
      images: h.projeler.flatMap((slug) => {
        const p = projects.find((x) => x.slug === slug);
        return p ? [bulut(p.gorseller[0].src)] : [];
      }),
    })),
    ...blogYazilari.map((y) => ({ url: `${SITE}/blog/${y.slug}`, lastModified: tarih, changeFrequency: "monthly" as const, priority: 0.7, images: [OG_GORSEL] })),
  ];
}
