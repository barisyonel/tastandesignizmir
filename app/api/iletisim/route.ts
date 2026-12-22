import { Resend } from "resend";
import { contact, services } from "@/lib/content";

const mekanlar = new Set(["Ev", "Restoran veya kafe", "Mağaza veya eczane", "Klinik", "Ofis", "Davet salonu", "Diğer"]);
const hizmetler = new Set([...services.map((s) => s.title), "Henüz karar vermedim"]);
const zamanlar = new Set(["Hemen", "1-3 ay içinde", "Bu yıl", "Henüz araştırıyorum"]);
const epostaKalibi = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const govdeSiniri = 8000;
const pencereMs = 10 * 60 * 1000;
const istekTavani = 6;
const izler = new Map<string, number[]>();

type Govde = {
  ad?: string;
  eposta?: string;
  telefon?: string;
  mekan?: string;
  hizmet?: string;
  semt?: string;
  alan?: string;
  zaman?: string;
  not?: string;
  website?: string;
};

function temiz(deger: unknown, sinir: number) {
  return typeof deger === "string" ? deger.trim().slice(0, sinir) : "";
}

function kacis(deger: string) {
  return deger.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);
}

function istemciIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "yerel";
}

function limitAsildi(anahtar: string) {
  const simdi = Date.now();
  if (izler.size > 4000) {
    for (const [ip, zamanlar] of izler) {
      const kalan = zamanlar.filter((t) => simdi - t < pencereMs);
      if (kalan.length) izler.set(ip, kalan);
      else izler.delete(ip);
    }
  }
  const once = (izler.get(anahtar) ?? []).filter((t) => simdi - t < pencereMs);
  if (once.length >= istekTavani) {
    izler.set(anahtar, once);
    return true;
  }
  once.push(simdi);
  izler.set(anahtar, once);
  return false;
}

function ayniKaynak(request: Request) {
  const host = request.headers.get("host");
  const kaynak = request.headers.get("origin") || request.headers.get("referer");
  if (!host || !kaynak) return false;
  try {
    return new URL(kaynak).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!ayniKaynak(request)) return Response.json({ hata: "İstek kabul edilmedi." }, { status: 403 });
  if (limitAsildi(istemciIp(request))) return Response.json({ hata: "Çok fazla deneme yapıldı. Biraz sonra yeniden deneyin." }, { status: 429 });

  const tur = request.headers.get("content-type") || "";
  if (!tur.toLowerCase().includes("application/json")) return Response.json({ hata: "Form okunamadı." }, { status: 415 });

  const uzunluk = Number(request.headers.get("content-length") || "0");
  if (uzunluk > govdeSiniri) return Response.json({ hata: "Form çok uzun." }, { status: 413 });

  const anahtar = process.env.RESEND_API_KEY;
  const kimden = process.env.RESEND_FROM;
  const kime = process.env.CONTACT_TO || contact.email;
  if (!anahtar || !kimden) return Response.json({ hata: "E-posta ayarı eksik." }, { status: 503 });

  let ham = "";
  try {
    ham = await request.text();
  } catch {
    return Response.json({ hata: "Form okunamadı." }, { status: 400 });
  }
  if (ham.length > govdeSiniri) return Response.json({ hata: "Form çok uzun." }, { status: 413 });

  let govde: Govde;
  try {
    govde = JSON.parse(ham) as Govde;
  } catch {
    return Response.json({ hata: "Form okunamadı." }, { status: 400 });
  }
  if (!govde || typeof govde !== "object") return Response.json({ hata: "Form okunamadı." }, { status: 400 });

  if (temiz(govde.website, 80)) return Response.json({ ok: true });

  const ad = temiz(govde.ad, 80);
  const eposta = temiz(govde.eposta, 120).toLocaleLowerCase("tr");
  const telefon = temiz(govde.telefon, 30);
  const mekan = temiz(govde.mekan, 40);
  const hizmet = temiz(govde.hizmet, 60);
  const semt = temiz(govde.semt, 60);
  const alan = temiz(govde.alan, 12);
  const zaman = temiz(govde.zaman, 40);
  const not = temiz(govde.not, 600);

  if (ad.length < 2) return Response.json({ hata: "Adınızı yazın." }, { status: 400 });
  if (!epostaKalibi.test(eposta)) return Response.json({ hata: "Geçerli bir e-posta yazın." }, { status: 400 });
  if (!mekanlar.has(mekan)) return Response.json({ hata: "Mekân türünü seçin." }, { status: 400 });
  if (hizmet && !hizmetler.has(hizmet)) return Response.json({ hata: "Hizmeti seçin." }, { status: 400 });
  if (zaman && !zamanlar.has(zaman)) return Response.json({ hata: "Başlangıç zamanını seçin." }, { status: 400 });
  if (alan && (!/^\d{1,6}$/.test(alan) || Number(alan) < 1 || Number(alan) > 100000)) {
    return Response.json({ hata: "Alanı metrekare olarak yazın." }, { status: 400 });
  }

  const satirlar = [
    ["Ad", ad],
    ["E-posta", eposta],
    ["Telefon", telefon],
    ["Mekân", mekan],
    ["Hizmet", hizmet],
    ["Konum", semt],
    ["Alan", alan ? `${alan} m²` : ""],
    ["Başlangıç", zaman],
    ["Not", not],
  ].filter(([, deger]) => deger);

  const text = ["Web sitesinden yeni proje talebi.", "", ...satirlar.map(([adAlan, deger]) => `${adAlan}: ${deger}`)].join("\n");
  const html = `<p>Web sitesinden yeni proje talebi.</p><table>${satirlar.map(([adAlan, deger]) => `<tr><th align="left">${kacis(adAlan)}</th><td>${kacis(deger).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`;

  const resend = new Resend(anahtar);
  const { error } = await resend.emails.send({
    from: kimden,
    to: [kime],
    replyTo: eposta,
    subject: `Yeni proje talebi: ${mekan}`,
    text,
    html,
  });

  if (error) return Response.json({ hata: "Mesaj gönderilemedi. Biraz sonra yeniden deneyin." }, { status: 502 });
  return Response.json({ ok: true });
}
