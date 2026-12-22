"use client";
import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore, ViewTransition } from "react";
import { categories, projects, turKimligi } from "@/lib/content";

const izle = (f: () => void) => {
  window.addEventListener("hashchange", f); window.addEventListener("popstate", f);
  return () => { window.removeEventListener("hashchange", f); window.removeEventListener("popstate", f); };
};
const sec = (kimlik: string) => {
  history.replaceState(history.state, "", kimlik ? `#${kimlik}` : location.pathname);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
};

/** Bütün projeler aynı oranda, iki sütunda. Seçili tür adresteki #konut gibi ekten okunur. */
export function Kartela() {
  const ek = useSyncExternalStore(izle, () => location.hash.slice(1), () => "");
  const tur = categories.find((c) => turKimligi[c] === ek) ?? "Tümü";
  const liste = projects.filter((p) => tur === "Tümü" || p.category === tur);
  return (
    <>
      <div className="suzgec" role="group" aria-label="Proje türü">
        {(["Tümü", ...categories] as const).map((c) => <button key={c} type="button" aria-pressed={tur === c} onClick={() => sec(c === "Tümü" ? "" : turKimligi[c])}>{c}</button>)}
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
