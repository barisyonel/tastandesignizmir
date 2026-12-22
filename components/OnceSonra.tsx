"use client";
import Image from "next/image";
import { useState, type CSSProperties } from "react";

export function OnceSonra() {
  const [pos, setPos] = useState(50);
  return (
    <div className="os" style={{ "--pos": `${pos}%` } as CSSProperties}>
      <Image src="/img/sonra.jpg" alt="Güzelbahçe'deki stüdyonun bitmiş hâli: mermer zemin, dalgalı cam bölme ve gizli ışıklar" fill sizes="(max-width: 900px) 100vw, 55vw" />
      <div className="os-once"><Image src="/img/once.jpg" alt="Aynı mekân tadilat sırasında: beton zemin ve boyanmamış duvarlar" fill sizes="(max-width: 900px) 100vw, 55vw" /></div>
      <span className="os-et os-sol">Öncesi</span><span className="os-et os-sag">Sonrası</span>
      <span className="os-cizgi" aria-hidden="true" />
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Öncesi ve sonrası karşılaştırması" aria-valuetext={`Görselin yüzde ${pos} kadarı öncesini gösteriyor`} />
    </div>
  );
}
