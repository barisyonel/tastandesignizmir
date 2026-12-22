import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SayfaBas } from "@/components/SayfaBas";
import { hizmetYazilari } from "@/lib/baglar";
import { contact, projects } from "@/lib/content";
import { hizmetSayfalari, hizmetSayfasi } from "@/lib/hizmet-sayfalari";
import { SITE, kirinti, sayfaMeta, paylasimGorseli } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => hizmetSayfalari.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const h = hizmetSayfasi(slug);
  if (!h) return {};
  const ornek = projects.find((p) => p.slug === h.projeler[0]);
  const gorsel = ornek && ((h.slug === "3d-gorsellestirme" && ornek.gorseller.find((g) => g.cizim)) || ornek.gorseller[0]);
  return sayfaMeta({
    title: h.title,
    description: h.description,
    path: `/hizmetler/${h.slug}`,
    image: gorsel ? paylasimGorseli(gorsel.src) : undefined,
    imageAlt: gorsel?.alt,
  });
}

export default async function HizmetAcilis({ params }: Props) {
  const { slug } = await params;
  const h = hizmetSayfasi(slug);
  if (!h) notFound();
  const ornekler = h.projeler.map((s) => projects.find((p) => p.slug === s)).filter((p) => p !== undefined);
  const kapak = ornekler[0];
  const kapakGorsel = kapak && ((h.slug === "3d-gorsellestirme" && kapak.gorseller.find((g) => g.cizim)) || kapak.gorseller[0]);
  const path = `/hizmetler/${h.slug}`;
  const yazilar = hizmetYazilari(h.slug, h.blog).slice(0, 6);

  return (
    <article className="sayfa hizmet-acilis" data-service-name={h.ad}>
      <SayfaBas yol={[{ ad: "Ana sayfa", href: "/" }, { ad: "Hizmetler", href: "/hizmetler" }, { ad: h.ad }]} baslik={h.h1} gorsel={kapakGorsel} gorselNotu={kapak && kapakGorsel ? [kapak.name, kapak.place, (kapak.render || kapakGorsel.cizim) && "3D çizim"].filter(Boolean).join(", ") : undefined}><p>{h.ozet}</p></SayfaBas>


      <div className="hizmet-metin">
        {h.metin.map((p) => <p key={p}>{p}</p>)}
      </div>

      <section className="surec" aria-labelledby="hs">
        <h2 id="hs">Süreç</h2>
        <ol>{h.surec.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
      </section>

      <section className="hizmet-ornekler" aria-labelledby="ho">
        <h2 id="ho">Yaptığım işlerden</h2>
        <ul>
          {ornekler.map((p) => {
            const g = (h.slug === "3d-gorsellestirme" && p.gorseller.find((x) => x.cizim)) || p.gorseller[0];
            const cizim = Boolean(p.render || g.cizim);
            return (
              <li key={p.slug}>
                <Link href={`/projeler/${p.slug}`}>
                  <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(max-width: 900px) 100vw, 40vw" />
                  <span>{[cizim ? "3D çizim" : p.category, p.place].filter(Boolean).join(", ")}</span>
                  <strong>{p.name}</strong>
                  <p>{p.summary}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="sorular" aria-labelledby="hq">
        <h2 id="hq">Sık sorulanlar</h2>
        <div>{h.sorular.map((q) => <details key={q.s}><summary>{q.s}</summary><p>{q.c}</p></details>)}</div>
      </section>

      <section className="hizmet-yazi" aria-labelledby="hy">
        <h2 id="hy">Bu konuda yazdıklarım</h2>
        <ul className="ilgili">{yazilar.map((y) => <li key={y.slug}><Link href={`/blog/${y.slug}`}>{y.title}</Link></li>)}</ul>
      </section>
      <p className="hizmet-ilgili"><Link className="bag" href="/hizmetler#olcu">Ölçü ve iş takibi</Link> <Link className="bag" href="/hizmetler">Bütün hizmetler</Link></p>
      <p className="sayfa-son">
        <Link className="dugme" href="/iletisim" data-olcum="consultation_cta_click">Ücretsiz ön görüşme</Link>
        {" "}
        <a className="bag" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp&apos;tan yazın</a>
      </p>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          kirinti([
            { ad: "Ana sayfa", path: "/" },
            { ad: "Hizmetler", path: "/hizmetler" },
            { ad: h.ad, path },
          ]),
          {
            "@type": "Service",
            name: h.h1,
            description: h.description,
            serviceType: h.ad,
            provider: { "@id": `${SITE}/#isletme` },
            areaServed: { "@type": "City", name: "İzmir" },
            url: `${SITE}${path}`,
          },
          {
            "@type": "FAQPage",
            mainEntity: h.sorular.map((q) => ({
              "@type": "Question",
              name: q.s,
              acceptedAnswer: { "@type": "Answer", text: q.c },
            })),
          },
        ],
      }} />
    </article>
  );
}
