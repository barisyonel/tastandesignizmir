"use client";
import { getImageProps } from "next/image";
import { bulutAdresi } from "@/lib/bulut";
import { useCallback, useEffect, useRef, useState } from "react";

/** Yatay sahne ekran boyuna göre büyür, iki yandan kırpılır; bu yüzden görsel ekrandan geniş olabilir. */
const GENIS = "max(100vw, 200vh)";

type SahneBilgi = { ad: string; src: string; alt: string };

/** Sahnelerin masa ve sandalyeleri birebir aynıdır (araclar/masa-uret.mjs); geçişte yalnızca tablanın taşı değişir. */
const taslar: SahneBilgi[] = [
  { ad: "Rosso Levanto", src: "/img/masa/rosso.jpg", alt: "Yukarıdan görünen yemek masası, tablası kırmızı Rosso Levanto mermeri" },
  { ad: "Calacatta Oro", src: "/img/masa/oro.jpg", alt: "Aynı masa, tablası altın damarlı beyaz Calacatta Oro mermeri" },
  { ad: "Verde Alpi", src: "/img/masa/verde.jpg", alt: "Aynı masa, tablası yeşil Verde Alpi mermeri" },
  { ad: "Azul Macaubas", src: "/img/masa/azul.jpg", alt: "Aynı masa, tablası mavi Azul Macaubas taşı" },
];

/** Sırayla ilerleyen sahneler: ekran dışındayken, odaktayken ve hareket azaltma açıkken durur. */
function useSira(kok: React.RefObject<HTMLDivElement | null>, adet: number, sure: number) {
  const [{ i, once }, setDurum] = useState({ i: 0, once: 0 });
  const [oynuyor, setOynuyor] = useState(true);
  const [bekle, setBekle] = useState(false);
  const [hazir, setHazir] = useState(false);
  const [gorunur, setGorunur] = useState(false);
  const git = useCallback((y: number) => setDurum((d) => { const n = (y + adet) % adet; return n === d.i ? d : { i: n, once: d.i }; }), [adet]);

  useEffect(() => {
    const azalt = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => { setHazir(true); if (azalt) setOynuyor(false); }, 1200);
    const gor = new IntersectionObserver(([e]) => setGorunur(e.isIntersecting), { threshold: 0.3 });
    gor.observe(kok.current!);
    return () => { clearTimeout(t); gor.disconnect(); };
  }, [kok]);

  const akiyor = oynuyor && !bekle && gorunur && hazir;
  useEffect(() => {
    if (!akiyor) return;
    const t = setTimeout(() => git(i + 1), sure);
    return () => clearTimeout(t);
  }, [akiyor, i, git, sure]);

  return { i, once, git, setOynuyor, hazir, odak: { onFocus: () => setBekle(true), onBlur: () => setBekle(false) } };
}

/** Parmakla sağa sola kaydırma. */
function Kaydir({ kok, kaydir, ...ozellik }: { kok: React.RefObject<HTMLDivElement | null>; kaydir: (yon: 1 | -1) => void } & React.ComponentProps<"div">) {
  const bas = useRef<number | null>(null);
  return (
    <div ref={kok} role="group" aria-roledescription="slider" {...ozellik}
      onPointerDown={(e) => { bas.current = e.pointerType === "mouse" ? null : e.clientX; }}
      onPointerUp={(e) => { const b = bas.current; bas.current = null; if (b !== null && Math.abs(e.clientX - b) > 50) kaydir(e.clientX < b ? 1 : -1); }} />
  );
}

/** Telefonda dikey, geniş ekranda yatay sahne; tarayıcı yalnızca birini indirir. Zeminin üst kısmı başlık için boştur (araclar/masa-giris.mjs). */
function Sahne({ s, ilk }: { s: SahneBilgi; ilk: boolean }) {
  const ortak = { alt: s.alt, fill: true, loading: "eager" as const, fetchPriority: ilk ? ("high" as const) : undefined };
  const { props: { srcSet: dik } } = getImageProps({ ...ortak, src: s.src.replace("masa/", "masa/giris-dik-"), sizes: "100vw" });
  const { props } = getImageProps({ ...ortak, src: s.src.replace("masa/", "masa/giris-"), sizes: GENIS });
  return (
    <picture>
      <source media="(max-width: 600px)" srcSet={dik} sizes="100vw" />
      <img {...props} alt={s.alt} decoding={ilk ? "sync" : "async"} />
    </picture>
  );
}

function Sahneler({ sahneler, i, once, hazir }: { sahneler: SahneBilgi[]; i: number; once: number; hazir: boolean }) {
  return sahneler.map((s, n) => (
    <div key={s.ad} className={`kat${n === i ? " onde" : n === once ? " arkada" : ""}`} aria-hidden={n !== i}>
      {(n === 0 || hazir) && <Sahne s={s} ilk={n === 0} />}
    </div>
  ));
}

/** Giriş: sabit masa ve sandalyeler, değişen taş. Bir taş seçilince akış o taşta durur. */
export function MasaSahnesi() {
  const kok = useRef<HTMLDivElement>(null);
  const s = useSira(kok, taslar.length, 4400);
  return (
    <Kaydir kok={kok} kaydir={(y) => s.git(s.i + y)} className="masa-sahne" aria-label="Masa tablasında taş seçenekleri">
      <Sahneler sahneler={taslar} i={s.i} once={s.once} hazir={s.hazir} />
      <div className="numuneler" {...s.odak}>
        {taslar.map((t, n) => (
          <button key={t.ad} type="button" aria-label={t.ad} aria-current={n === s.i || undefined} onClick={() => { s.git(n); s.setOynuyor(false); }} style={{ backgroundImage: `url(${bulutAdresi(t.src, "f_auto,c_limit,w_480,q_auto")})` }} />
        ))}
        <span>{taslar[s.i].ad} <small>Konsept</small></span>
      </div>
    </Kaydir>
  );
}
