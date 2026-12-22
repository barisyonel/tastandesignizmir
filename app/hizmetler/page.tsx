import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SayfaBas } from "@/components/SayfaBas";
import { kalemler, olcuVeTakip, services, sorular, steps } from "@/lib/content";
import { hizmetSayfalari } from "@/lib/hizmet-sayfalari";
import { hizmetLd, sayfaMeta } from "@/lib/seo";

export const metadata: Metadata = sayfaMeta({
  title: "İzmir iç mimarlık hizmetleri",
  description: "İç mimari proje, anahtar teslim uygulama, kontrolörlük, hızlı danışmanlık ve uzaktan proje. Hangi hizmette ne var, tek tabloda.",
  path: "/hizmetler",
});

export default function Hizmetler() {
  return (
    <div className="sayfa">
      <SayfaBas yol={[{ ad: "Ana sayfa", href: "/" }, { ad: "Hizmetler" }]} baslik="İzmir iç mimarlık hizmetleri"><p>İlk çizimden anahtar teslime kadar yanınızdayım. İsterseniz yalnızca ihtiyacınız olan kısmı üstlenirim.</p></SayfaBas>

      <section className="hizmet-acilislar" aria-labelledby="ha">
        <h2 id="ha">Mekân ve iş türüne göre</h2>
        <ul>
          {hizmetSayfalari.map((h) => (
            <li key={h.slug}><Link href={`/hizmetler/${h.slug}`}><strong>{h.ad}</strong><span>{h.ozet}</span></Link></li>
          ))}
        </ul>
      </section>

      <div className="hizmetler">
        {services.map((s) => (
          <section key={s.id} id={s.id}><h2>{s.id === "anahtar-teslim" ? <Link href="/hizmetler/anahtar-teslim-tadilat">{s.title}</Link> : s.title}</h2><p>{s.text}</p><p className="kime">{s.kime}</p></section>
        ))}
      </div>

      <section className="cizim-gercek" aria-labelledby="cg">
        <h2 id="cg">Ne çizdiysek o çıkar</h2>
        <div>
          <figure><span className="kare"><Image src="/img/yalova-cizim.jpg" alt="Yalova davet salonunun üç boyutlu çizimi" fill sizes="(max-width: 900px) 100vw, 50vw" /></span><figcaption>Yalova davet salonu, çizim</figcaption></figure>
          <figure><span className="kare"><Image src="/img/yalova.jpg" alt="Yalova davet salonunun bitmiş hâli, davet düzeninde" fill sizes="(max-width: 900px) 100vw, 50vw" /></span><figcaption>Aynı salon, bitmiş hâli</figcaption></figure>
        </div>
      </section>

      <section className="tablo-bolum" aria-labelledby="tb">
        <h2 id="tb">Hangisinde ne var?</h2>
        <div className="tablo-kap" tabIndex={0} role="region" aria-labelledby="tb">
          <table>
            <thead><tr><td />{services.map((s) => <th key={s.id} scope="col">{s.title}</th>)}</tr></thead>
            <tbody>{kalemler.map((k, i) => (
              <tr key={k}><th scope="row">{k}</th>{services.map((s) => <td key={s.id}>{s.var[i] ? <><span className="var" aria-hidden="true" /><span className="gizli">Var</span></> : <span className="gizli">Yok</span>}</td>)}</tr>
            ))}</tbody>
          </table>
        </div>
      </section>

      <section id="surec" className="surec" aria-labelledby="sr">
        <h2 id="sr">Altı adımda ilerleriz</h2>
        <ol>{steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p><p className="surec-not">{s.not}</p></li>)}</ol>
      </section>

      <section id="olcu" className="surec olcu" aria-labelledby="ot">
        <h2 id="ot">Ölçü, metrekare ve iş takibi</h2>
        <ul>{olcuVeTakip.map((o) => <li key={o.title}><h3>{o.title}</h3><div><p>{o.text}</p><p><Link className="bag" href={`/blog/${o.yazi}`}>{o.bag}</Link></p></div></li>)}</ul>
      </section>

      <section className="sorular" aria-labelledby="so">
        <h2 id="so">Sık sorulanlar</h2>
        <div>{sorular.map((q) => <details key={q.s}><summary>{q.s}</summary><p>{q.c}</p></details>)}</div>
      </section>
      <p className="sayfa-son"><Link className="dugme" href="/iletisim" data-olcum="consultation_cta_click">Ücretsiz ön görüşme</Link></p>
      <JsonLd data={hizmetLd()} />
    </div>
  );
}
