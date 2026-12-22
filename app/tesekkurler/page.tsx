import type { Metadata } from "next";
import Link from "next/link";
import { SayfaBas } from "@/components/SayfaBas";
import { sayfaMeta } from "@/lib/seo";

export const metadata: Metadata = { ...sayfaMeta({ title: "Teşekkürler", description: "Mesajınız için teşekkürler. tastandesign ile projenizi konuşun.", path: "/tesekkurler" }), robots: { index: false, follow: false } };

export default function Tesekkurler() {
  return <section className="sayfa tesekkur"><SayfaBas yol={[{ ad: "Ana sayfa", href: "/" }, { ad: "İletişim", href: "/iletisim" }, { ad: "Teşekkürler" }]} baslik="Teşekkürler."><p>Mesajınız bize ulaştı. İhtiyaçlarınızı değerlendirip yazdığınız e-posta adresine dönüş yapacağız.</p></SayfaBas><div className="tesekkur-kart"><h2>Bu arada projelerimize göz atın.</h2><p>Farklı ölçekte konut, restoran, klinik, mağaza ve ofis projelerimizi inceleyebilirsiniz.</p><div><Link className="dugme" href="/projeler">Projeleri görün</Link><Link className="bag" href="/hizmetler">Hizmetleri inceleyin</Link></div></div></section>;
}
