import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cagri } from "@/components/Cagri";
import { HizmetListe } from "@/components/HizmetListe";
import { Instagram } from "@/components/Instagram";
import { JsonLd } from "@/components/JsonLd";
import { MasaSahnesi } from "@/components/MasaSahnesi";
import { Mekanlar } from "@/components/Mekanlar";
import { OnceSonra } from "@/components/OnceSonra";
import { Vitrin } from "@/components/Vitrin";
import { anaSorular, kisaSurec, projects, reviews } from "@/lib/content";
import { anaSayfaLd, sayfaMeta } from "@/lib/seo";

export const metadata: Metadata = sayfaMeta({
  title: "İzmir İç Mimar ve İç Mimarlık Ofisi | tastandesign",
  description: "İzmir iç mimar Büşra Taştan'ın iç mimarlık ofisi tastandesign: konut, ofis, restoran, mağaza ve klinik için proje, 3D çizim ve anahtar teslim uygulama.",
  path: "/",
  absolute: true,
  imageAlt: "Güzelbahçe stüdyoda taş duvar ve mermer zeminli yaşam alanı",
});

export default function Home() {
  return (
    <>
      <section className="giris">
        <div className="giris-bas" data-yazi>
          <h1>İzmir iç mimarlık ofisi</h1>
          <p>Önce sizi dinler, sonra evinizi ya da iş yerinizi size göre tasarlarım.</p>
          <Link className="dugme yalniz-mobil" href="/iletisim" data-olcum="consultation_cta_click" data-olcum-yer="hero">Ücretsiz ön görüşme</Link>
          <Link className="bag yalniz-genis" href="/projeler">Projelerimi görün</Link>
        </div>
        <MasaSahnesi />
      </section>

      <section className="tanitim" aria-labelledby="tn">
        <div>
          <h2 id="tn">İzmir iç mimar Büşra Taştan</h2>
          <figure>
            <span className="kare"><Image src="/img/bizden-kareler/05-dentanoya-teslim.jpg" alt="DentaNoya diş polikliniğinin teslim gününde karşılama bankosunun önünde iki kişi" fill sizes="(max-width: 900px) 100vw, 26vw" /></span>
            <figcaption>DentaNoya, teslim günü</figcaption>
          </figure>
        </div>
        <div>
          <p className="tanitim-soz">Merhaba, ben Büşra Taştan. İzmir iç mimarlık ofisim tastandesign&apos;ı 2022&apos;de kurdum. Bence en güzel mekânlar, içinde yaşayanların imzasını taşır.</p>
          <p className="tanitim-ek">Konut, ofis, restoran, mağaza ve klinik tasarlıyorum. Her detayı sizin karakterinize, alışkanlıklarınıza ve isteklerinize göre şekillendiriyorum. İsterseniz ekibimle uygulamayı da üstleniyor, mekânınızı anahtar teslim veriyorum.</p>
          <dl className="kunye">
            <div><dt>Kurucu iç mimar</dt><dd>Büşra Taştan</dd></div>
            <div><dt>Ofis</dt><dd>Folkart Towers A Kule, Bayraklı</dd></div>
            <div><dt>Bitmiş işlerimin semtleri</dt><dd>Bayraklı, Bornova, Alsancak, Güzelyalı, Güzelbahçe, Üçyol</dd></div>
          </dl>
          <Link className="bag" href="/hakkimizda">Hikâyemi okuyun</Link>
        </div>
      </section>

      <Vitrin />
      <Cagri soru="Sizin de hayalinizde bir mekân mı var?" yer="projects" />
      <HizmetListe />
      <Mekanlar />

      <section className="donusum" aria-labelledby="ds">
        <div className="bolum-bas">
          <h2 id="ds">Güzelbahçe stüdyo, öncesi ve sonrası</h2>
          <Link className="bag" href="/projeler/guzelbahce-studyo">Projeyi görün</Link>
          <p>Boş bir çatı katıydı. Denizi bölmeden, ışığı ve taşı öne çıkararak ona yeni bir karakter kazandırdık.</p>
        </div>
        <OnceSonra />
      </section>
      <Cagri soru="Sizin mekânınızı da birlikte dönüştürelim" yer="before_after" />

      <section className="adimlar" aria-labelledby="ad">
        <div className="bolum-bas">
          <h2 id="ad">Birlikte nasıl ilerliyoruz?</h2>
          <Link className="bag" href="/hizmetler#surec">Süreci ayrıntılı görün</Link>
        </div>
        <ol>{kisaSurec.map((a) => <li key={a.title}><h3>{a.title}</h3><p>{a.text}</p></li>)}</ol>
      </section>

      <section className="yorumlar" aria-labelledby="yr">
        <h2 id="yr">Müşterilerim ne diyor?</h2>
        <ul>
          {reviews.map((r) => {
            const p = projects.find((x) => x.slug === r.proje);
            return (
              <li key={r.by}>
                {p && <Link href={`/projeler/${p.slug}`} className="cerceve"><Image src={p.gorseller[0].src} alt={p.gorseller[0].alt} fill sizes="(max-width: 900px) 100vw, 33vw" /></Link>}
                <blockquote><p>{r.text}</p><footer>{r.by}{p && `, ${p.name}`}</footer></blockquote>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="sorular ana-sorular" aria-labelledby="so">
        <h2 id="so">Merak ettikleriniz</h2>
        <div>{anaSorular.map((q) => <details key={q.s}><summary>{q.s}</summary><p>{q.c}</p></details>)}
          <Link className="bag" href="/blog/izmir-ic-mimar-secimi">İzmir iç mimar seçimi rehberim</Link></div>
      </section>

      <Instagram />
      <JsonLd data={anaSayfaLd()} />
    </>
  );
}
