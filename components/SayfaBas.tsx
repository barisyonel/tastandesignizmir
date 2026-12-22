import Image from "next/image";
import type { ReactNode } from "react";
import type { Gorsel } from "@/lib/content";
import { Yol } from "./Yol";

/** Bütün iç sayfaların ortak, beyaz zeminli başlığı. */
export function SayfaBas({ yol, baslik, children, gorsel, gorselNotu }: {
  yol: { ad: string; href?: string }[]; baslik: string; children?: ReactNode; gorsel?: Gorsel; gorselNotu?: string;
}) {
  return (
    <header className={gorsel ? "sayfa-bas sayfa-bas-foto" : "sayfa-bas"}>
      <div className="sayfa-bas-yazi">
        <Yol ogeler={yol} />
        <h1>{baslik}</h1>
        {children}
      </div>
      {gorsel && (
        <figure>
          <Image src={gorsel.src} alt={gorsel.alt} fill preload fetchPriority="high" sizes="(max-width: 900px) 100vw, 50vw" />
          {gorselNotu && <figcaption>{gorselNotu}</figcaption>}
        </figure>
      )}
    </header>
  );
}
