import Link from "next/link";
import { MarkaDalga } from "@/components/MarkaDalga";
import { contact, projects } from "@/lib/content";
import { hizmetSayfalari } from "@/lib/hizmet-sayfalari";

const harita = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.adres)}`;

/** Vitrinde ve menüde yer almayan bitmiş işler; aynı bağlantı bir sayfada tekrar etmesin diye. */
const seckin = ["sushi-restorani", "simge-restoran", "tabak-ev-yemekleri", "sefin-evi"].map((s) => projects.find((p) => p.slug === s)!);

export function Alt() {
  return (
    <footer className="alt">
      <div className="alt-ust">
        <MarkaDalga />
        <div className="alt-soz">
          <p className="alt-cagri">Projenizi konuşalım</p>
          <div className="alt-dugmeler">
            <Link className="dugme" href="/iletisim" data-olcum="consultation_cta_click" data-olcum-yer="footer">Ücretsiz ön görüşme</Link>
            <a className="bag" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" data-olcum-yer="footer">WhatsApp&apos;tan yazın</a>
          </div>
        </div>
      </div>
      <div className="alt-sutun">
        <div className="alt-kimlik">
          <p>Konut ve ticari mekânlar için iç mimari proje, 3D görselleştirme ve anahtar teslim uygulama.</p>
          <address>
            <a href={contact.phoneHref} data-olcum-yer="footer">{contact.phoneLabel}</a>
            <a href={`mailto:${contact.email}`} data-olcum-yer="footer">{contact.email}</a>
            <a href={harita} target="_blank" rel="noopener noreferrer">{contact.adres}</a>
          </address>
        </div>
        <nav aria-labelledby="alt-h"><h2 id="alt-h">Hizmetler</h2><ul>{hizmetSayfalari.map((h) => <li key={h.slug}><Link href={`/hizmetler/${h.slug}`}>{h.ad}</Link></li>)}</ul></nav>
        <nav aria-labelledby="alt-p"><h2 id="alt-p">Projeler</h2><ul>{seckin.map((p) => <li key={p.slug}><Link href={`/projeler/${p.slug}`}>{p.name}</Link></li>)}</ul></nav>
        <nav aria-labelledby="alt-s"><h2 id="alt-s">Kurumsal</h2><ul>
          <li><Link href="/hakkimizda">Hakkımızda</Link></li><li><Link href="/blog">Blog</Link></li><li><Link href="/iletisim">İletişim</Link></li>
          <li><a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li><li><Link href="/gizlilik">KVKK ve gizlilik</Link></li><li><Link href="/cerezler">Çerezler</Link></li>
        </ul></nav>
      </div>
      <div className="alt-son"><div><p>© tastandesign, Büşra Taştan</p><p className="alt-kredi">Media : <a href="https://bariscanyonel.com" target="_blank" rel="noopener noreferrer">BCY DİJİTAL</a></p></div></div>
    </footer>
  );
}
