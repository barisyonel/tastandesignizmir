"use client";
import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { contact, services } from "@/lib/content";
import { olcumOlay } from "./Olcum";

const mekanlar = ["Ev", "Restoran veya kafe", "Mağaza veya eczane", "Klinik", "Ofis", "Davet salonu", "Diğer"];
const zamanlar = ["Hemen", "1-3 ay içinde", "Bu yıl", "Henüz araştırıyorum"];

export function BriefFormu() {
  const router = useRouter();
  const [v, setV] = useState({ ad: "", eposta: "", telefon: "", mekan: "Ev", hizmet: "Henüz karar vermedim", semt: "", alan: "", zaman: "", not: "", website: "" });
  const [durum, setDurum] = useState<"bos" | "gonderiliyor" | "hata">("bos");
  const [hata, setHata] = useState("");
  const basladi = useRef(false);
  const gitti = useRef(false);
  const yaz = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });
  const formBasla = () => {
    if (basladi.current) return;
    basladi.current = true;
    olcumOlay("form_start", { location: "contact_form", service_name: v.hizmet });
  };

  const mesaj = [
    "Merhaba, web sitenizden yazıyorum.",
    v.ad.trim() && `Ad: ${v.ad.trim()}`,
    v.eposta.trim() && `E-posta: ${v.eposta.trim()}`,
    v.telefon.trim() && `Telefon: ${v.telefon.trim()}`,
    `Mekân: ${v.mekan}`, `Hizmet: ${v.hizmet}`,
    v.semt.trim() && `Konum: ${v.semt.trim()}`, v.alan && `Alan: ${v.alan} m²`, v.zaman && `Başlangıç: ${v.zaman}`,
    v.not.trim() && `Not: ${v.not.trim()}`,
  ].filter(Boolean).join("\n");

  async function gonder(e: FormEvent) {
    e.preventDefault();
    if (durum === "gonderiliyor" || gitti.current) return;
    setDurum("gonderiliyor");
    setHata("");
    try {
      const yanit = await fetch("/api/iletisim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ad: v.ad, eposta: v.eposta, telefon: v.telefon, mekan: v.mekan, hizmet: v.hizmet,
          semt: v.semt, alan: v.alan, zaman: v.zaman, not: v.not, website: v.website,
        }),
      });
      const sonuc = await yanit.json() as { hata?: string };
      if (!yanit.ok) {
        setDurum("hata");
        setHata(sonuc.hata || "Mesaj gönderilemedi.");
        return;
      }
      gitti.current = true;
      olcumOlay("form_submit", { location: "contact_form", service_name: v.hizmet });
      router.push("/tesekkurler");
    } catch {
      setDurum("hata");
      setHata("Bağlantı kurulamadı. Biraz sonra yeniden deneyin.");
    }
  }

  const secenek = (ad: "mekan" | "hizmet" | "zaman", liste: string[]) => liste.map((m) => (
    <label key={m} className="secenek"><input type="radio" name={ad} value={m} checked={v[ad] === m} onChange={yaz(ad)} /><span>{m}</span></label>
  ));

  return (
    <form className="brief" onSubmit={gonder} onFocus={formBasla}>
      <div className="brief-alanlar">
        <div className="ikili">
          <label>Adınız<input value={v.ad} onChange={yaz("ad")} maxLength={80} autoComplete="name" required /></label>
          <label>E-posta<input value={v.eposta} onChange={yaz("eposta")} type="email" maxLength={120} autoComplete="email" required /></label>
        </div>
        <label>Telefon<input value={v.telefon} onChange={yaz("telefon")} type="tel" maxLength={30} autoComplete="tel" /></label>
        <div className="gizli" aria-hidden="true"><label>Site<input value={v.website} onChange={yaz("website")} tabIndex={-1} autoComplete="off" aria-hidden="true" /></label></div>
        <fieldset><legend>Nasıl bir mekân?</legend><div className="secenekler">{secenek("mekan", mekanlar)}</div></fieldset>
        <fieldset><legend>Hangi hizmet?</legend><div className="secenekler">{secenek("hizmet", [...services.map((s) => s.title), "Henüz karar vermedim"])}</div></fieldset>
        <div className="ikili">
          <label>Semt veya şehir<input value={v.semt} onChange={yaz("semt")} maxLength={60} autoComplete="address-level2" /></label>
          <label>Yaklaşık alan (m²)<input value={v.alan} onChange={yaz("alan")} type="number" inputMode="numeric" min={1} max={100000} /></label>
        </div>
        <fieldset><legend>Ne zaman başlamak istersiniz?</legend><div className="secenekler">{secenek("zaman", zamanlar)}</div></fieldset>
        <label>Eklemek istedikleriniz<textarea value={v.not} onChange={yaz("not")} rows={4} maxLength={600} /></label>
      </div>
      <aside className="fis">
        <h2>Mesajınız</h2>
        <output>{mesaj}</output>
        <button className="dugme" type="submit" disabled={durum === "gonderiliyor"}>{durum === "gonderiliyor" ? "Gönderiliyor" : "Mesajı gönder"}</button>
        {hata && <p className="brief-hata" role="alert">{hata}</p>}
        <p>Mesajınız bana e-posta olarak gelir. Yanıtımı yazdığınız adrese gönderirim.</p>
        <a className="bag" href={`${contact.whatsapp}?text=${encodeURIComponent(mesaj)}`} target="_blank" rel="noopener noreferrer">WhatsApp’tan da yazabilirsiniz</a>
      </aside>
    </form>
  );
}
