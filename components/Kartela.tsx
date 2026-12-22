"use client";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, ViewTransition } from "react";
import { categories, projects, type Category } from "@/lib/content";

type Tur = Category | "Tümü";

/** Menüden gelen ?tur= seçimini okur. */
export function KartelaSecili() {
  const t = useSearchParams().get("tur");
  const tur = categories.find((c) => c === t) ?? "Tümü";
  return <Kartela key={tur} ilk={tur} />;
}

/** Bütün projeler aynı oranda, iki sütunda. */
export function Kartela({ ilk = "Tümü" }: { ilk?: Tur }) {
  const [tur, setTur] = useState<Tur>(ilk);
  const liste = projects.filter((p) => tur === "Tümü" || p.category === tur);
  return (
    <>
      <div className="suzgec" role="group" aria-label="Proje türü">
        {(["Tümü", ...categories] as const).map((c) => <button key={c} type="button" aria-pressed={tur === c} onClick={() => setTur(c)}>{c}</button>)}
      </div>
      <p className="gizli" role="status">{liste.length} proje gösteriliyor</p>
      <ul className="kartela">
        {liste.map((p) => {
          const g = p.gorseller[0];
          return (
            <li key={p.slug}>
              <Link href={`/projeler/${p.slug}`} transitionTypes={["nav-forward"]}>
                <ViewTransition name={`proje-${p.slug}`} share="morph" default="none"><span className="cerceve"><Image src={g.src} alt={g.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />{p.render && <span className="cizim-et">3D çizim</span>}</span></ViewTransition>
                <span className="kart-yazi"><strong>{p.name}</strong><span>{[p.category, p.place].filter(Boolean).join(", ")}</span></span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
