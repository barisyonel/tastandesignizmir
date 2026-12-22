import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SayfaBas } from "@/components/SayfaBas";
import { blogGruplari } from "@/lib/baglar";
import { kirinti, sayfaMeta } from "@/lib/seo";

export const metadata: Metadata = sayfaMeta({
  title: "İzmir iç mimarlık rehberi",
  description: "İzmir iç mimarlık, ev yenileme, villa, ofis ve ticari mekânlar için uygulanabilir rehber yazılar.",
  path: "/blog",
});

export default function Blog() {
  return (
    <section className="sayfa blog-liste">
      <SayfaBas yol={[{ ad: "Ana sayfa", href: "/" }, { ad: "Blog" }]} baslik="İzmir iç mimarlık rehberi"><p>Ev, yazlık, ofis ve ticari mekân üzerine bildiklerimi, kendi projelerimden örneklerle burada yazıyorum. Tadilata ya da yeni bir mekâna başlamadan önce okuyun, kafanıza takılanı bana sorun.</p></SayfaBas>
      {blogGruplari.map((g) => (
        <section key={g.ad} aria-labelledby={g.id}>
          <h2 id={g.id}>{g.ad}</h2>
          <ul>
            {g.yazilar.map((y) => (
              <li key={y.slug}><Link href={`/blog/${y.slug}`}><strong>{y.title}</strong><p>{y.description}</p></Link></li>
            ))}
          </ul>
        </section>
      ))}
      <JsonLd data={{ "@context": "https://schema.org", ...kirinti([{ ad: "Ana sayfa", path: "/" }, { ad: "Blog", path: "/blog" }]) }} />
    </section>
  );
}
