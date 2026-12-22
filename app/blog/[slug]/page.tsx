import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SayfaBas } from "@/components/SayfaBas";
import { blogMetni, blogParcalari, blogYazilari } from "@/lib/blog";
import { contact } from "@/lib/content";
import { SITE, sayfaMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => blogYazilari.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const y = blogYazilari.find((item) => item.slug === slug);
  return y ? sayfaMeta({ title: y.title, description: y.description, path: `/blog/${y.slug}` }) : {};
}

export default async function BlogYazisi({ params }: Props) {
  const { slug } = await params;
  const y = blogYazilari.find((item) => item.slug === slug);
  if (!y) notFound();
  const path = `/blog/${y.slug}`;
  const metin = blogMetni(y);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: y.title,
        description: y.description,
        url: `${SITE}${path}`,
        inLanguage: "tr-TR",
        author: { "@id": `${SITE}/#busra` },
        publisher: { "@id": `${SITE}/#isletme` },
        mainEntityOfPage: `${SITE}${path}`,
        about: y.odak === "İzmir web tasarım" ? ["İzmir web tasarım", "tastandesign", "BCY DİJİTAL"] : ["İzmir iç mimarlık", y.odak],
        datePublished: "2026-12-19",
        dateModified: "2026-12-22",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana sayfa", item: SITE },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
          { "@type": "ListItem", position: 3, name: y.title, item: `${SITE}${path}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: y.sorular.map((q) => ({
          "@type": "Question",
          name: q.s,
          acceptedAnswer: { "@type": "Answer", text: q.c },
        })),
      },
    ],
  };

  return (
    <article className="sayfa blog-yazi">
      <SayfaBas yol={[{ ad: "Ana sayfa", href: "/" }, { ad: "Blog", href: "/blog" }, { ad: y.title }]} baslik={y.title}><p>{y.description}</p></SayfaBas>
      <div className="blog-govde">
        {metin.map((p) => (
          <p key={p}>
            {blogParcalari(p).map((parca, i) => {
              switch (parca.tur) {
                case "yazi":
                  return parca.deger;
                case "ic":
                  return <Link key={`${parca.href}-${i}`} href={parca.href!}>{parca.deger}</Link>;
                case "dis":
                  return <a key={`${parca.href}-${i}`} href={parca.href} target="_blank" rel="noopener noreferrer">{parca.deger}</a>;
                default: {
                  const _eksik: never = parca.tur;
                  return _eksik;
                }
              }
            })}
          </p>
        ))}
        <aside className="blog-baglanti"><h2>{y.odak === "İzmir web tasarım" ? "Siteyi ve süreci inceleyin" : "İç mimarlık sürecini inceleyin"}</h2><p>{y.odak === "İzmir web tasarım" ? <><Link href="/projeler">Projelere</Link>, <Link href="/hizmetler">hizmetlere</Link> ve <Link href="/iletisim">iletişim sayfasına</Link> bakın. Web çalışması <a href="https://bariscanyonel.com" target="_blank" rel="noopener noreferrer">BCY DİJİTAL</a> tarafından yapıldı.</> : <><Link href="/hizmetler">Hizmet kapsamlarına</Link>, <Link href="/projeler">yaptığım projelere</Link> ve <Link href="/blog">İzmir iç mimarlık rehberlerine</Link> göz atın.</>}</p></aside>
        <h2>Merak ettikleriniz</h2>
        {y.sorular.map((q) => <details key={q.s}><summary>{q.s}</summary><p>{q.c}</p></details>)}
        <p>
          <Link className="dugme" href="/iletisim" data-olcum="consultation_cta_click">Ücretsiz ön görüşme</Link>
          {" "}
          <a className="bag" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp&apos;tan yazın</a>
        </p>
      </div>
      <JsonLd data={schema} />
    </article>
  );
}
