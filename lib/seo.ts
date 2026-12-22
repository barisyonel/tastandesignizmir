import type { Metadata } from "next";
import { anaSorular, projects, services, sorular, type Project } from "./content";
import { bulutAdresi } from "./bulut";
import { isletme } from "./isletme";

function siteAdresi() {
  const ham = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (ham && /^https?:\/\/[^\s]+$/i.test(ham)) return ham.replace(/\/$/, "");
  return "https://www.tastandesign.com";
}

export const SITE = siteAdresi();
export const MARKA = isletme.marka;
export const KURUCU = isletme.kurucu;
export const GUNCELLEME = "2026-12-22";
export const ACIKLAMA = "İzmir iç mimarlık ofisi tastandesign: konut, ofis, restoran, mağaza ve klinik için iç mimari proje, 3D görselleştirme ve anahtar teslim uygulama.";

/** Folkart Towers, Wikipedia / Wikidata: 38°27′13″K 27°10′34″D */
export const GEO = { lat: 38.45361, lng: 27.17611 } as const;

export const bulut = bulutAdresi;

/** Paylaşım görseli, 1200x630. */
export function paylasimGorseli(src: string) {
  return bulut(src, "f_auto,c_fill,g_auto,w_1200,h_630,q_auto");
}

export const OG_GORSEL = bulut("/img/guzelbahce.jpg", "f_auto,c_fill,g_auto,w_1200,h_630,q_auto");
export const LOGO = bulut(isletme.logoYol, "f_auto,q_auto,w_512");

export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function sayfaMeta({
  title, description, path, image, imageAlt, absolute = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  absolute?: boolean;
}): Metadata {
  const gorsel = image ?? OG_GORSEL;
  const paylasim = absolute || title.includes(MARKA) ? title : `${title} | ${MARKA}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path, languages: { "tr-TR": path } },
    openGraph: {
      title: paylasim,
      description,
      url: path,
      locale: "tr_TR",
      type: "website",
      siteName: MARKA,
      images: [{ url: gorsel, width: 1200, height: 630, alt: imageAlt ?? paylasim }],
    },
    twitter: { card: "summary_large_image", title: paylasim, description, images: [gorsel] },
  };
}

export function projeGorsel(p: Project) {
  return paylasimGorseli(p.gorseller[0].src);
}

export function kirinti(ogeler: { ad: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: ogeler.map((o, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: o.ad,
      item: `${SITE}${o.path === "/" ? "" : o.path}`,
    })),
  };
}

export function sssLd(liste: { s: string; c: string }[] = sorular) {
  return {
    "@type": "FAQPage",
    mainEntity: liste.map((q) => ({
      "@type": "Question",
      name: q.s,
      acceptedAnswer: { "@type": "Answer", text: q.c },
    })),
  };
}

export function isletmeGrafi() {
  const isletmeId = `${SITE}/#isletme`;
  const kurumId = `${SITE}/#kurum`;
  const kisiId = `${SITE}/#busra`;
  const siteId = `${SITE}/#site`;
  const sosyal = [isletme.instagram, isletme.harita, isletme.facebook, isletme.linkedin].filter(Boolean);
  const adres = {
    "@type": "PostalAddress",
    streetAddress: isletme.sokak,
    addressLocality: isletme.ilce,
    addressRegion: isletme.sehir,
    addressCountry: isletme.ulke,
    ...(isletme.postaKodu ? { postalCode: isletme.postaKodu } : {}),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": siteId,
        url: SITE,
        name: MARKA,
        alternateName: [isletme.markaAlternatif, "tastandesign İzmir iç mimarlık"],
        description: ACIKLAMA,
        inLanguage: "tr-TR",
        publisher: { "@id": kurumId },
      },
      {
        "@type": "Organization",
        "@id": kurumId,
        name: MARKA,
        alternateName: isletme.markaAlternatif,
        url: SITE,
        logo: LOGO,
        email: isletme.eposta,
        telephone: isletme.telefon,
        founder: { "@id": kisiId },
        foundingDate: "2022",
        sameAs: sosyal,
      },
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": isletmeId,
        name: MARKA,
        alternateName: isletme.markaAlternatif,
        url: SITE,
        description: ACIKLAMA,
        image: OG_GORSEL,
        logo: LOGO,
        telephone: isletme.telefon,
        email: isletme.eposta,
        founder: { "@id": kisiId },
        parentOrganization: { "@id": kurumId },
        address: adres,
        geo: { "@type": "GeoCoordinates", latitude: GEO.lat, longitude: GEO.lng },
        hasMap: isletme.harita,
        areaServed: [
          { "@type": "City", name: "İzmir" },
          ...["Bayraklı", "Bornova", "Konak", "Güzelbahçe"].map((name) => ({ "@type": "AdministrativeArea", name, containedInPlace: { "@type": "City", name: "İzmir" } })),
        ],
        knowsAbout: ["İzmir iç mimarlık", "İzmir anahtar teslim tadilat", "İç mimari proje", "Anahtar teslim uygulama", "3D görselleştirme"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "İzmir iç mimarlık hizmetleri",
          itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text, serviceType: "İzmir iç mimarlık", url: `${SITE}/hizmetler#${s.id}` } })),
        },
        sameAs: sosyal,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: isletme.telefon,
          email: isletme.eposta,
          contactType: "customer service",
          areaServed: "TR",
          availableLanguage: ["Turkish"],
        },
      },
      {
        "@type": "Person",
        "@id": kisiId,
        name: KURUCU,
        jobTitle: "İç mimar",
        knowsAbout: ["İzmir iç mimarlık", "İç mimari proje", "Anahtar teslim uygulama"],
        worksFor: { "@id": isletmeId },
        url: `${SITE}/hakkimizda`,
        sameAs: [isletme.instagram],
      },
    ],
  };
}

/** Ana sayfa, "İzmir iç mimarlık" konusunun ana kaynağıdır. */
export function anaSayfaLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE}/#sayfa`,
        url: SITE,
        name: "İzmir iç mimarlık ofisi tastandesign",
        description: ACIKLAMA,
        inLanguage: "tr-TR",
        dateModified: GUNCELLEME,
        isPartOf: { "@id": `${SITE}/#site` },
        about: { "@id": `${SITE}/#isletme` },
        primaryImageOfPage: OG_GORSEL,
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".tanitim-soz", ".ana-sorular"] },
      },
      { ...sssLd(anaSorular), "@id": `${SITE}/#sorular`, isPartOf: { "@id": `${SITE}/#sayfa` } },
    ],
  };
}

export function hizmetLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      kirinti([{ ad: "Ana sayfa", path: "/" }, { ad: "İzmir iç mimarlık hizmetleri", path: "/hizmetler" }]),
      sssLd(),
      ...services.map((s) => ({
        "@type": "Service",
        name: s.title,
        description: s.text,
        serviceType: "İzmir iç mimarlık",
        provider: { "@id": `${SITE}/#isletme` },
        areaServed: { "@type": "City", name: "İzmir" },
        url: s.id === "anahtar-teslim" ? `${SITE}/hizmetler/anahtar-teslim-tadilat` : `${SITE}/hizmetler#${s.id}`,
      })),
    ],
  };
}

/** İlçe adının yanına ilini yazar; yazılan yer kendi başına anlaşılsın diye. */
export const projeYeri = (yer: string) => yer === "Yalova" ? yer : `${yer}, ${yer === "Kuşadası" ? "Aydın" : "İzmir"}`;

export function projeLd(p: Project) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      kirinti([
        { ad: "Ana sayfa", path: "/" },
        { ad: "Projeler", path: "/projeler" },
        { ad: p.name, path: `/projeler/${p.slug}` },
      ]),
      {
        "@type": "CreativeWork",
        name: p.name,
        description: p.summary,
        url: `${SITE}/projeler/${p.slug}`,
        image: p.gorseller.map((g) => bulut(g.src)),
        inLanguage: "tr-TR",
        creator: [{ "@id": `${SITE}/#busra` }, { "@id": `${SITE}/#isletme` }],
        creativeWorkStatus: p.render ? "Tasarım aşaması" : "Tamamlandı",
        genre: "İç mimarlık",
        keywords: p.kapsam.join(", "),
        about: p.category,
        ...(p.place ? { locationCreated: { "@type": "Place", name: projeYeri(p.place) } } : {}),
      },
    ],
  };
}

export function projeSitemapGorselleri(p: Project) {
  return p.gorseller.map((g) => bulut(g.src));
}

export const ANA_SAYFA_GORSELLERI = [
  "/img/masa/azul.jpg",
  "/img/projeler/bayrakli-konut/03-salon.jpg",
  "/img/store-toplanti.jpg",
  "/img/once.jpg",
  "/img/sonra.jpg",
  "/img/yalova-cizim.jpg",
  "/img/yalova.jpg",
  ...["guzelbahce-studyo", "guzelyali-konut", "tabak-ev-yemekleri", "homer-optik", "bayrakli-konut", "dentanoya", "402-pizza", "sushi-restorani", "simge-restoran", "sefin-evi"]
    .map((s) => projects.find((p) => p.slug === s)!.gorseller[0].src),
].map((src) => bulut(src));
