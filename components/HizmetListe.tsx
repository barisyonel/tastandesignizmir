"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/content";

const gorsel: Record<string, { src: string; alt: string; cizim?: boolean }> = {
  proje: { src: "/img/yalova-cizim.jpg", alt: "Yalova davet salonunun üç boyutlu çizimi", cizim: true },
  "anahtar-teslim": { src: "/img/402-pizza-tezgah.jpg", alt: "Anahtar teslim tamamlanan 402 Pizza şubesi" },
  kontrol: { src: "/img/once.jpg", alt: "Güzelbahçe stüdyoda uygulama sırasında çalışan ekip" },
  danismanlik: { src: "/img/projeler/bayrakli-konut/03-salon.jpg", alt: "Bayraklı konutta yeşil koltuklu, yemek masalı salon" },
  uzaktan: { src: "/img/yalova-masa.jpg", alt: "İzmir dışında tamamlanan Yalova davet evi" },
};

/** Satırın üzerine gelince ya da odaklanınca soldaki görsel değişir. */
export function HizmetListe() {
  const [secili, setSecili] = useState("anahtar-teslim");
  return (
    <section className="hizmet-ozet" aria-labelledby="ho">
      <div>
        <h2 id="ho">Size nasıl yardımcı olabilirim?</h2>
        <div className="hizmet-foto">
          {services.map((s) => (
            <span key={s.id} className={s.id === secili ? "acik" : undefined} aria-hidden={s.id !== secili}>
              <Image src={gorsel[s.id].src} alt={gorsel[s.id].alt} fill sizes="(max-width: 900px) 1px, 36vw" />
              {gorsel[s.id].cizim && <span className="cizim-et">3D çizim</span>}
            </span>
          ))}
        </div>
      </div>
      <ul>
        {services.map((s) => (
          <li key={s.id}>
            <Link href={`/hizmetler#${s.id}`} className={s.id === secili ? "secili" : undefined} onPointerEnter={() => setSecili(s.id)} onFocus={() => setSecili(s.id)}>
              <strong>{s.title}</strong><span>{s.text}</span><i className="ok" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
