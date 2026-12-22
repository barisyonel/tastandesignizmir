import type { Metadata } from "next";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SayfaOlayi } from "@/components/SayfaOlayi";
import { Yol } from "@/components/Yol";
import { bulutAdresi, bulutVideo } from "@/lib/bulut";
import { projeHizmeti } from "@/lib/baglar";
import { projects } from "@/lib/content";
import { projeGorsel, projeLd, sayfaMeta, projeYeri } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const proje = projects.find((x) => x.slug === slug);
  if (!proje) return {};
  const yer = proje.place ? `, ${proje.place}` : "";
  return sayfaMeta({
    title: `${proje.name}, ${proje.category.toLocaleLowerCase("tr")} projesi`,
    description: `${proje.summary.replace(/[.]$/, "")}${yer}. tastandesign iç mimarlık projesi.`,
    path: `/projeler/${slug}`,
    image: projeGorsel(proje),
    imageAlt: proje.gorseller[0].alt,
  });
}

export default async function ProjeSayfasi({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i], onceki = projects[(i - 1 + projects.length) % projects.length], sonraki = projects[(i + 1) % projects.length];
  const [kapak, ...galeri] = p.gorseller;
  const hizmet = projeHizmeti(p);
  return (
    <article className={`proje${p.tamKare ? " proje-tam" : ""}`} data-project-name={p.name} data-service-name={p.category}>
      <SayfaOlayi ad="project_view" project_name={p.name} service_name={p.category} />
      <ViewTransition name={`panel-${p.slug}`} share="panel" default="none">
      <header className="proje-bas">
        <div className="proje-baslik">
          <Yol ogeler={[{ ad: "Ana sayfa", href: "/" }, { ad: "Projeler", href: "/projeler" }, { ad: p.name }]} />
          <h1>{p.name}</h1>
          <p>{p.summary}</p>
        </div>
        <ViewTransition name={`proje-${p.slug}`} share="morph" default="none">
        <figure>
          <Image src={kapak.src} alt={kapak.alt} fill preload fetchPriority="high" sizes="(max-width: 900px) 100vw, 58vw" />
          {kapak.cizim && <span className="cizim-et">3D çizim</span>}
        </figure>
        </ViewTransition>
      </header>
      </ViewTransition>

      <div className="proje-govde">
        <div className="proje-metin">{p.metin.map((m) => <p key={m}>{m}</p>)}
          {p.render && <p className="not">Bu proje henüz tasarım aşamasında. Görseller 3D çizim.</p>}
        </div>
        <dl>
          <dt>Durum</dt><dd>{p.render ? "Tasarım aşaması, 3D çizim" : "Bitmiş iş"}</dd>
          <dt>Tür</dt><dd>{p.category}</dd>
          {p.place && <><dt>Yer</dt><dd>{projeYeri(p.place)}</dd></>}
          <dt>İç mimar</dt><dd><Link href="/hakkimizda">Büşra Taştan</Link></dd>
          <dt>Yaptıklarımız</dt><dd>{p.kapsam.map((k) => <span key={k}>{k}</span>)}</dd>
          {hizmet && <><dt>İlgili hizmet</dt><dd><Link href={`/hizmetler/${hizmet.slug}`}>{hizmet.ad}</Link></dd></>}
          <dt>Süreç</dt><dd><Link href="/hizmetler#sr">Altı adımı görün</Link></dd>
          <dt>Önceki</dt><dd><Link href={`/projeler/${onceki.slug}`} transitionTypes={["nav-back"]}>{onceki.name}</Link></dd>
        </dl>
      </div>

      <div className="galeri">
        {galeri.map((g) => (
          <figure key={g.src} className={g.w > g.h * 1.15 ? "yatay" : undefined}>
            <Image src={g.src} alt={g.alt} fill sizes="(max-width: 900px) 100vw, 33vw" />
            {g.cizim && <span className="cizim-et">3D çizim</span>}
          </figure>
        ))}
      </div>

      {p.video && <section className="proje-video" aria-labelledby="video-baslik">
        <h2 id="video-baslik">Mekânı videoda gezin</h2>
        <video controls playsInline preload="metadata" poster={bulutAdresi(p.video.poster, "f_auto,c_limit,w_1600,q_auto")} aria-label={p.video.alt}>
          <source src={bulutVideo(p.video.src)} type="video/mp4" />
          Tarayıcınız bu videoyu oynatamıyor.
        </video>
      </section>}

      <ViewTransition name={`panel-${sonraki.slug}`} share="panel" default="none">
      <Link className="sonraki" href={`/projeler/${sonraki.slug}`} transitionTypes={["nav-forward"]}>
        <span>Sıradaki proje</span><strong>{sonraki.name}</strong>
      </Link>
      </ViewTransition>
      <JsonLd data={projeLd(p)} />
    </article>
  );
}
