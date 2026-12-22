import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BizdenKareler } from "@/components/BizdenKareler";
import { JsonLd } from "@/components/JsonLd";
import { Referanslar } from "@/components/Referanslar";
import { SayfaBas } from "@/components/SayfaBas";
import { bitmisIsler, cizimIsler, reviews, teslimYaklasimi } from "@/lib/content";
import { kirinti, sayfaMeta } from "@/lib/seo";

export const metadata: Metadata = sayfaMeta({
  title: "İzmir iç mimar Büşra Taştan",
  description: "Büşra Taştan 2022'de tastandesign'ı İzmir'de kurdu. Konut ve ticari mekânlarda iç mimari tasarım, proje ve anahtar teslim uygulama yapıyoruz.",
  path: "/hakkimizda",
  imageAlt: "Güzelbahçe stüdyoda gizli ışıkla aydınlatılmış dokulu siyah taş yüzey",
});

export default function Hakkimizda() {
  return (
    <div className="sayfa hakkimizda">
      <SayfaBas yol={[{ ad: "Ana sayfa", href: "/" }, { ad: "Hakkımızda" }]} baslik="İzmir iç mimar Büşra Taştan"><p>İyi bir oda, içinde yaşayana benzer. Bu yüzden her projeye önce insanı dinleyerek başlarım.</p></SayfaBas>
      <div><figure className="hk-foto"><Image src="/img/guzelbahce-tas.jpg" alt="Güzelbahçe stüdyoda gizli ışıkla aydınlatılmış dokulu siyah taş yüzey" width={1500} height={2000} preload fetchPriority="high" sizes="(max-width: 800px) 100vw, 42vw" /></figure></div>
      <div id="biz-kimiz" className="hk-metin">
        <p className="hk-giris">Ben Büşra Taştan, iç mimarım. 2022&apos;de İzmir&apos;de kendi iç mimarlık ofisimi, tastandesign&apos;ı kurdum. İlk çizimden anahtar teslime kadar işin başında dururum.</p>
        <p>2018&apos;de mezun oldum. 2022&apos;ye kadar mimarlık ve inşaat ofislerinde çalıştım. Orada bir projenin çizimle bitmediğini gördüm; sonucu doğru detay, doğru uygulama sırası ve sahadaki koordinasyon belirliyor. tastandesign&apos;ı bu birikimle kurdum.</p>
        <p>Bugün evlerin yanı sıra restoran, mağaza, klinik, ofis ve davet salonları da tasarlıyorum. Güzelbahçe&apos;de gün ışığını mekânın ana malzemesi yaptık. Homer Optik&apos;te taşı, ahşabı ve gözlükleri aynı hikâyede buluşturduk. DentaNoya&apos;da sıcak ve sakin bir karşılama kurduk. Hazır bir tarzım yok, çünkü her müşterimin karakteri, zevki ve ihtiyacı başka.</p>
        <p>Benden yalnızca projeyi isteyebilirsiniz; çizimleri ve malzeme listesini teslim ederim, uygulamayı kendi ekibinizle yaparsınız. Anahtar teslim isterseniz satın almayı, ustaları ve saha takibini de biz üstleniriz. Danışmanlık ve kontrolörlük de veriyorum.</p>
        <p>Malzemenin dürüst olanını, ışığın saklı olanını, tasarımın zamansız olanını severim. Bir mekânın kusuru beni korkutmaz; bir merdiven boşluğu ya da alçak bir tavan, projenin en karakteristik detayına dönüşebilir. Bütçeyi ve zamanı da en baştan konuşurum, çünkü en pahalı tadilat ikinci kez yapılan tadilattır.</p>
        <p><Link className="bag" href="/projeler">Projelerimi inceleyin</Link> <Link className="bag" href="/hizmetler">Hizmet kapsamını görün</Link></p>
      </div>
      <section className="hk-zaman" aria-labelledby="hz"><h2 id="hz">Yolculuk</h2><ol><li><strong>2018</strong><span>Mezuniyet sonrası profesyonel çalışma hayatına başlangıç.</span></li><li><strong>2018–2022</strong><span>Mimarlık ve inşaat ofislerinde proje, uygulama ve saha deneyimi.</span></li><li><strong>2022</strong><span>tastandesign&apos;ın kurulması; konut ve ticari mekân projelerine odaklanma.</span></li><li><strong>Bugün</strong><span>Tasarım, çizim, danışmanlık, uygulama ve kontrolörlük hizmetleri.</span></li></ol></section>
      <section className="hk-guven" aria-labelledby="hk-g">
        <h2 id="hk-g">Yaptığım işler</h2>
        <p>{bitmisIsler.length} bitmiş işin fotoğrafını paylaşıyorum. {cizimIsler.length} iş henüz tasarım aşamasında; görselleri 3D çizim. Her birinin kendi sayfası var.</p>
        <ul>{[...bitmisIsler, ...cizimIsler].map((p) => <li key={p.slug}><Link href={`/projeler/${p.slug}`}>{p.name}</Link><span>{p.render ? "3D çizim" : "Bitmiş iş"}</span></li>)}</ul>
      </section>
      <section className="hk-teslim" aria-labelledby="hk-t">
        <h2 id="hk-t">Kapsam ve teslim</h2>
        <ul>{teslimYaklasimi.map((t) => <li key={t.title}><strong>{t.title}</strong><span>{t.text}</span></li>)}</ul>
      </section>
      <BizdenKareler />
      <section className="hk-yorum" aria-labelledby="hk-y">
        <h2 id="hk-y">Müşterilerim ne diyor?</h2>
        <div>{reviews.map((r) => <blockquote key={r.by}><p>{r.text}</p><footer>{r.by}</footer></blockquote>)}</div>
      </section>
      <Referanslar />
      <figure className="hk-genis"><Image src="/img/guzelbahce-deniz.jpg" alt="Güzelbahçe stüdyoda yere kadar camdan deniz manzarası" width={1500} height={2000} sizes="100vw" /></figure>
      <JsonLd data={{ "@context": "https://schema.org", ...kirinti([{ ad: "Ana sayfa", path: "/" }, { ad: "Hakkımızda", path: "/hakkimizda" }]) }} />
    </div>
  );
}
