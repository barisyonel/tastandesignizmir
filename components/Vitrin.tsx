import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { projects } from "@/lib/content";

/** İlki tam genişlikte, diğerleri eşit dört kartta gösterilir. */
const secili: { slug: string; kare?: number }[] = [{ slug: "bayrakli-konut" }, { slug: "guzelyali-konut", kare: 1 }, { slug: "dentanoya" }, { slug: "homer-optik" }, { slug: "402-pizza", kare: 1 }];

export function Vitrin() {
  return (
    <section className="vitrin" aria-labelledby="vt">
      <div className="bolum-bas">
        <h2 id="vt">İzmir ve çevresinden projeler</h2>
        <Link className="bag" href="/projeler">Bütün projeler</Link>
      </div>
      <ul>
        {secili.map(({ slug, kare = 0 }, n) => {
          const p = projects.find((x) => x.slug === slug)!, g = p.gorseller[kare];
          return (
            <li key={slug}>
              <Link href={`/projeler/${slug}`} transitionTypes={["nav-forward"]}>
                <ViewTransition name={`proje-${slug}`} share="morph" default="none"><span className="cerceve"><Image src={g.src} alt={g.alt} fill sizes={n === 0 ? "100vw" : "(max-width: 900px) 50vw, 25vw"} /></span></ViewTransition>
                <span className="vitrin-yazi">
                  <strong>{p.name}</strong>
                  <span>{[p.category, p.place, p.alan && `${p.alan} m²`, p.sure].filter(Boolean).join(", ")}</span>
                  <span>{p.kapsam.join(", ")}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
