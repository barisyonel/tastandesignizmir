import { blogYazilari } from "./blog";
import { hizmetSayfalari } from "./hizmet-sayfalari";
import type { Project } from "./content";

/** Sayfalar arası bağlar tek yerde: her yazının hizmeti ve iki komşu yazısı. */
const yaziBaglari: Record<string, [hizmet: string | null, ...yazilar: string[]]> = {
  "izmir-tadilat-metrekare-hesabi": ["anahtar-teslim-tadilat", "izmir-kesif-ve-olcu", "izmir-tadilat-teklifi-karsilastirma"],
  "izmir-kesif-ve-olcu": ["ev-ic-mimarligi", "izmir-tadilat-metrekare-hesabi", "izmir-ic-mimari-proje-sureci"],
  "izmir-tadilat-is-takibi": ["anahtar-teslim-tadilat", "izmir-anahtar-teslim-tadilat", "izmir-tadilat-teklifi-karsilastirma"],
  "izmir-tadilat-teklifi-karsilastirma": ["anahtar-teslim-tadilat", "izmir-tadilat-butcesi", "izmir-tadilat-metrekare-hesabi"],
  "izmir-tadilat-izni": ["ev-ic-mimarligi", "izmir-kesif-ve-olcu", "izmir-ruhsat-projesi-klinik"],
  "izmir-ilcelerinde-ic-mimarlik": ["ev-ic-mimarligi", "izmir-ic-mimar-secimi", "izmir-kesif-ve-olcu"],
  "izmir-ic-mimar-secimi": ["ev-ic-mimarligi", "izmir-tadilat-teklifi-karsilastirma", "izmir-ic-mimari-proje-sureci"],
  "izmir-ic-mimari-proje-sureci": ["3d-gorsellestirme", "izmir-kesif-ve-olcu", "izmir-tadilat-is-takibi"],
  "izmir-anahtar-teslim-tadilat": ["anahtar-teslim-tadilat", "izmir-tadilat-is-takibi", "izmir-tadilat-teklifi-karsilastirma"],
  "izmir-ev-tadilati-planlama": ["ev-ic-mimarligi", "izmir-tadilat-izni", "izmir-tadilat-butcesi"],
  "izmir-mutfak-yenileme": ["ev-ic-mimarligi", "izmir-banyo-tasarimi", "izmir-tadilat-metrekare-hesabi"],
  "izmir-banyo-tasarimi": ["ev-ic-mimarligi", "izmir-mutfak-yenileme", "izmir-kesif-ve-olcu"],
  "izmir-salon-dekorasyonu": ["ev-ic-mimarligi", "izmir-ev-aydinlatma-plani", "izmir-kucuk-ev-dekorasyonu"],
  "izmir-villa-ic-mimarlik": ["villa-ic-mimarlik", "izmir-yazlik-dekorasyonu", "izmir-kesif-ve-olcu"],
  "izmir-yazlik-dekorasyonu": ["villa-ic-mimarlik", "izmir-villa-ic-mimarlik", "izmir-surdurulebilir-ic-mimarlik"],
  "izmir-ofis-tasarimi": ["ofis-tasarimi", "izmir-ofis-yerlesim-plani", "izmir-is-yeri-tasarimi-nereden-baslar"],
  "izmir-restoran-tasarimi": ["restoran-tasarimi", "izmir-restoran-acilis-tasarimi", "izmir-is-yeri-tasarimi-nereden-baslar"],
  "izmir-magaza-tasarimi": ["magaza-tasarimi", "izmir-magaza-musteri-akisi", "izmir-is-yeri-tasarimi-nereden-baslar"],
  "izmir-klinik-tasarimi": ["klinik-tasarimi", "izmir-ruhsat-projesi-klinik", "izmir-klinik-bekleme-alani-tasarimi"],
  "izmir-ruhsat-projesi-klinik": ["klinik-tasarimi", "izmir-klinik-tasarimi", "izmir-tadilat-izni"],
  "izmir-3d-ic-mimari-gorsellestirme": ["3d-gorsellestirme", "izmir-ic-mimari-proje-sureci", "izmir-salon-dekorasyonu"],
  "izmir-kucuk-ev-dekorasyonu": ["ev-ic-mimarligi", "izmir-salon-dekorasyonu", "izmir-tadilat-metrekare-hesabi"],
  "izmir-surdurulebilir-ic-mimarlik": ["ev-ic-mimarligi", "izmir-tarihi-ev-yenileme", "izmir-tadilat-butcesi"],
  "izmir-ev-aydinlatma-plani": ["ev-ic-mimarligi", "izmir-salon-dekorasyonu", "izmir-kesif-ve-olcu"],
  "izmir-tadilat-butcesi": ["anahtar-teslim-tadilat", "izmir-tadilat-teklifi-karsilastirma", "izmir-tadilat-metrekare-hesabi"],
  "izmir-tarihi-ev-yenileme": ["ev-ic-mimarligi", "izmir-tadilat-izni", "izmir-surdurulebilir-ic-mimarlik"],
  "izmir-is-yeri-tasarimi-nereden-baslar": ["ofis-tasarimi", "izmir-ofis-yerlesim-plani", "izmir-tadilat-is-takibi"],
  "izmir-ofis-yerlesim-plani": ["ofis-tasarimi", "izmir-ofis-tasarimi", "izmir-tadilat-metrekare-hesabi"],
  "izmir-magaza-musteri-akisi": ["magaza-tasarimi", "izmir-magaza-tasarimi", "izmir-ev-aydinlatma-plani"],
  "izmir-restoran-acilis-tasarimi": ["restoran-tasarimi", "izmir-restoran-tasarimi", "izmir-tadilat-is-takibi"],
  "izmir-klinik-bekleme-alani-tasarimi": ["klinik-tasarimi", "izmir-klinik-tasarimi", "izmir-ruhsat-projesi-klinik"],
};

export function yaziBagi(slug: string) {
  const [hizmet, ...yazilar] = yaziBaglari[slug] ?? [null];
  return {
    hizmet: hizmetSayfalari.find((h) => h.slug === hizmet),
    yazilar: yazilar.map((s) => blogYazilari.find((y) => y.slug === s)).filter((y) => y !== undefined),
  };
}

/** Bir hizmete bağlı bütün rehber yazılar; hizmetin ana yazısı başta. */
export const hizmetYazilari = (slug: string, ana: string) =>
  blogYazilari.filter((y) => yaziBaglari[y.slug]?.[0] === slug).sort((a, b) => Number(b.slug === ana) - Number(a.slug === ana));

const turHizmeti: Record<Project["category"], string> = {
  Konut: "ev-ic-mimarligi", Restoran: "restoran-tasarimi", "Mağaza": "magaza-tasarimi", Klinik: "klinik-tasarimi", Ofis: "ofis-tasarimi", "Davet salonu": "3d-gorsellestirme",
};

/** Projenin hizmet sayfası: önce onu örnek gösteren sayfa, yoksa türünün sayfası. */
export function projeHizmeti(p: Project) {
  const tur = hizmetSayfalari.find((h) => h.slug === turHizmeti[p.category]);
  return tur?.projeler.includes(p.slug) ? tur : hizmetSayfalari.find((h) => h.projeler.includes(p.slug)) ?? tur;
}

const temel = ["izmir-tadilat-metrekare-hesabi", "izmir-kesif-ve-olcu", "izmir-tadilat-teklifi-karsilastirma", "izmir-tadilat-butcesi", "izmir-tadilat-is-takibi", "izmir-tadilat-izni", "izmir-ic-mimar-secimi", "izmir-ic-mimari-proje-sureci", "izmir-anahtar-teslim-tadilat", "izmir-3d-ic-mimari-gorsellestirme"];
const evHizmetleri = ["ev-ic-mimarligi", "villa-ic-mimarlik"];

const grupla = (y: (typeof blogYazilari)[number]) => {
  if (temel.includes(y.slug)) return "temel";
  const hizmet = yaziBaglari[y.slug]?.[0];
  if (!hizmet || y.slug === "izmir-ilcelerinde-ic-mimarlik") return "ofis";
  return evHizmetleri.includes(hizmet) ? "ev" : "is";
};

/** Blog sayfasındaki bölümler. Yeni yazı, bağlı olduğu hizmete göre kendi yerine girer. */
export const blogGruplari = [
  { id: "temel", ad: "Ölçü, bütçe ve iş takibi" },
  { id: "ev", ad: "Ev, villa ve yazlık" },
  { id: "is", ad: "Restoran, mağaza, klinik ve ofis" },
  { id: "ofis", ad: "Ofisim ve bu site" },
].map((g) => ({ ...g, yazilar: blogYazilari.filter((y) => grupla(y) === g.id) }));
