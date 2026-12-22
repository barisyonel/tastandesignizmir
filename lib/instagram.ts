import "server-only";
import { contact } from "./content";

export type Paylasim = { id: string; url: string; gorsel: string; video?: string; metin: string; reel: boolean };

/** Bağlantı kurulmadan ya da Instagram yanıt vermediğinde gösterilen, hesaptaki gerçek gönderiler. */
const yedek: Paylasim[] = ([
  ["DgvEyP1N8nG", "bayrakli", "Bayraklı konut projesi tamamlandı."],
  ["DeI7RkJoA4W", "gumuldur", "Gümüldür'de iki katlı evin 3D tasarım süreci."],
  ["DduKWInAkRR", "homer-optik", "Homer Optik, Antik Yunan estetiği ve yalın çizgiler."],
  ["DdJ5utAAdql", "sushi", "Japon kültüründen ilham alan restoran."],
  ["DbyAdugM-He", "sef-evi", "Bir şefin ihtiyaçlarına göre şekillenen ev."],
  ["DbYkCbKsk50", "dentanoya", "DentaNoya diş polikliniği tamamlandı."],
  ["Da-6jTgsePQ", "402-pizza", "402 Pizza Üçyol şubesi teslim edildi."],
  ["DZvJgRws1-s", "kusadasi", "Denizin mavisinden ilham alan yazlık."],
] as const).map(([id, g, metin]) => ({ id, url: `${contact.instagram}reel/${id}/`, gorsel: `/img/${g}.jpg`, metin, reel: true }));

/** Ana sayfada başka bölümde fotoğrafı olmayan işler önce gelir; aynı iş iki kez görünmez. */
const once = ["DeI7RkJoA4W", "DbyAdugM-He", "DdJ5utAAdql", "DZvJgRws1-s"];
yedek.sort((a, b) => Number(once.includes(b.id)) - Number(once.includes(a.id)));

type Medya = { id?: unknown; caption?: unknown; media_type?: unknown; media_url?: unknown; thumbnail_url?: unknown; permalink?: unknown };

const izinli = (u: unknown, alanlar: string[]): u is string => {
  if (typeof u !== "string" || !URL.canParse(u)) return false;
  const { protocol, hostname } = new URL(u);
  return protocol === "https:" && alanlar.some((a) => hostname === a || hostname.endsWith(`.${a}`));
};
const cdn = ["cdninstagram.com", "fbcdn.net"];

/** Son gönderiler saatte bir yenilenir. Anahtar yalnızca sunucuda okunur, tarayıcıya gitmez. */
export async function sonPaylasimlar(adet = 8): Promise<Paylasim[]> {
  const anahtar = process.env.INSTAGRAM_TOKEN, hesap = process.env.INSTAGRAM_HESAP_ID;
  if (!anahtar || !hesap || !/^\d+$/.test(hesap)) return yedek.slice(0, adet);
  try {
    const r = await fetch(`https://graph.facebook.com/${hesap}/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&limit=${adet * 2}`, {
      headers: { Authorization: `Bearer ${anahtar}` }, next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(`Instagram ${r.status}`);
    const { data } = (await r.json()) as { data?: Medya[] };
    const liste = (data ?? []).flatMap((m): Paylasim[] => {
      const video = m.media_type === "VIDEO";
      const gorsel = video ? m.thumbnail_url : m.media_url;
      if (!izinli(m.permalink, ["instagram.com"]) || !izinli(gorsel, cdn)) return [];
      const metin = typeof m.caption === "string" ? m.caption.split("\n")[0].replace(/#\S+/g, "").trim().slice(0, 110) : "";
      return [{ id: String(m.id), url: m.permalink, gorsel, video: video && izinli(m.media_url, cdn) ? m.media_url : undefined, metin, reel: video }];
    }).slice(0, adet);
    return liste.length ? liste : yedek.slice(0, adet);
  } catch (h) {
    console.error("Instagram akışı alınamadı:", h instanceof Error ? h.message : "bilinmeyen hata");
    return yedek.slice(0, adet);
  }
}
