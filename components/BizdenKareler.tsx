import Image from "next/image";

const kareler = [
  { src: "/img/bizden-kareler/01-homer-mutlu-musteriler.jpg", alt: "DentaNoya bekleme alanındaki duvar görselinin önünde iki kişi", w: 1600, h: 900, sinif: "bizden-onecikan" },
  { src: "/img/bizden-kareler/02-homer-ekip.jpg", alt: "Homer Optik'te müşteri ve tasarım ekibi", w: 1536, h: 2048 },
  { src: "/img/bizden-kareler/03-homer-teslim.jpg", alt: "Homer Optik teslim gününde müşteri ve ekip", w: 1200, h: 1600 },
  { src: "/img/bizden-kareler/04-memnun-musteri.jpg", alt: "Tamamlanan proje sonrasında mutlu müşteri", w: 1368, h: 1824 },
  { src: "/img/bizden-kareler/05-dentanoya-teslim.jpg", alt: "DentaNoya projesi teslim gününde müşteri ve tasarım ekibi", w: 1200, h: 1600 },
];

export function BizdenKareler() {
  return (
    <section className="bizden-kareler" aria-labelledby="bizden-kareler-baslik">
      <header className="bizden-kareler-bas">
        <h2 id="bizden-kareler-baslik">Bizden kareler</h2>
        <p>Bir projeyi tüm detaylarıyla teslim etmenin mutluluğunu, mekânın sahipleriyle paylaştığımız anlar.</p>
      </header>
      <div className="bizden-kareler-grid">
        {kareler.map((kare) => (
          <figure key={kare.src} className={kare.sinif}>
            <Image src={kare.src} alt={kare.alt} width={kare.w} height={kare.h} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
          </figure>
        ))}
      </div>
    </section>
  );
}
