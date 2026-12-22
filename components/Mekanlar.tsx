import Image from "next/image";
import Link from "next/link";

const buyuk = [
  { ad: "Konut ve villa", yazi: "Eviniz bana değil, size benzesin isterim. Nasıl yaşadığınızı dinler; yerleşimi, mobilyayı ve ışığı ona göre kurarım.", href: "/hizmetler/villa-ic-mimarlik", bag: "Konut tasarımını inceleyin", src: "/img/projeler/bayrakli-konut/04-yatak-odasi.jpg", alt: "Bayraklı konutta ışıklı nişli yatak odası", proje: "Bayraklı konut" },
  { ad: "Restoran ve kafe", yazi: "Bir mekân, lezzeti kadar hissettirdiği atmosferle de akılda kalır. Markanızın enerjisini renkten ışığa her detaya taşırım.", href: "/hizmetler/restoran-tasarimi", bag: "Restoran tasarımını inceleyin", src: "/img/projeler/pop-n-sushi/01-salon-genel.jpg", alt: "Pop’n Sushi salonu, açık mutfak ve duvar illüstrasyonu", proje: "Pop’n Sushi" },
  { ad: "Klinik ve poliklinik", yazi: "Hastanız kapıdan girdiğinde kendini rahat hissetsin isterim. Hijyeni ve işlevi, sıcak bir karşılamayla bir araya getiririm.", href: "/hizmetler/klinik-tasarimi", bag: "Klinik tasarımını inceleyin", src: "/img/projeler/dentanoya/09-giris-ve-karsilama.jpg", alt: "DentaNoya girişinde danışma bankosu ve ışıklı tavan", proje: "DentaNoya" },
];
const kucuk = [
  { ad: "Mağaza", yazi: "Homer Optik, Alsancak", href: "/hizmetler/magaza-tasarimi", src: "/img/projeler/homer-optik/04-magaza-genel.jpg", alt: "Homer Optik'te organik nişler ve ahşap raflar" },
  { ad: "Banyo", yazi: "Bayraklı konut", href: "/projeler/bayrakli-konut", src: "/img/projeler/bayrakli-konut/02-banyo-lavabo.jpg", alt: "Bayraklı konutta yeşil seramikli banyo" },
  { ad: "Ofis", yazi: "Store Yatırım, 3D çizim", href: "/hizmetler/ofis-tasarimi", src: "/img/store-toplanti.jpg", alt: "Store Yatırım ofisi için toplantı ve yönetici alanı çizimi", konsept: true },
];

/** Bitmiş işler yarı görsel yarı yazı; kalan türler küçük kartlarda. Çizimler "Konsept" etiketi taşır. */
export function Mekanlar() {
  return (
    <section className="mekan" aria-labelledby="mk">
      <div className="bolum-bas"><h2 id="mk">Hangi mekânları tasarlıyorum?</h2></div>
      {buyuk.map((m) => (
        <article key={m.ad} className="yari">
          <div className="yari-foto"><Image src={m.src} alt={m.alt} fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
          <div className="yari-yazi">
            <h3>{m.ad}</h3>
            <p>{m.yazi}</p>
            <p>Fotoğraf: {m.proje}</p>
            <Link className="bag" href={m.href}>{m.bag}</Link>
          </div>
        </article>
      ))}
      <ul className="mekan-kucuk">
        {kucuk.map((m) => (
          <li key={m.ad}>
            <Link href={m.href}>
              <span className="cerceve"><Image src={m.src} alt={m.alt} fill sizes="(max-width: 900px) 100vw, 33vw" />{m.konsept && <span className="cizim-et">Konsept</span>}</span>
              <span className="kart-yazi"><strong>{m.ad}</strong><span>{m.yazi}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
