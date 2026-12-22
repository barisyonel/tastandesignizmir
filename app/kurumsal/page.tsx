import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SayfaBas } from "@/components/SayfaBas";
import { kirinti, sayfaMeta } from "@/lib/seo";

export const metadata: Metadata = sayfaMeta({ title: "Kurumsal", description: "tastandesign hakkında kurumsal bilgiler, blog ve yasal metinler.", path: "/kurumsal" });

const baglantilar = [
  ["Hakkımızda", "tastandesign’ın yaklaşımını, Büşra Taştan’ı ve tasarım anlayışımızı tanıyın.", "/hakkimizda"],
  ["Biz kimiz?", "İzmir’de konut, ticari mekân ve uygulama projelerinde çalışan iç mimarlık ekibimizi tanıyın.", "/hakkimizda#biz-kimiz"],
  ["Blog", "Süreç, malzeme ve uygulama üzerine yazdığımız notlar.", "/blog"],
  ["KVKK ve gizlilik", "İletişim sırasında paylaşılan verilerin işlenmesi ve gizlilik yaklaşımımız.", "/gizlilik"],
  ["Çerez politikası", "Sitede kullanılan yerel depolama ve üçüncü taraf içeriklere ilişkin bilgi.", "/cerezler"],
] as const;

export default function Kurumsal() {
  return <section className="sayfa kurumsal"><SayfaBas yol={[{ ad: "Ana sayfa", href: "/" }, { ad: "Kurumsal" }]} baslik="Kurumsal"><p>Bizi, yazılarımızı ve yasal metinleri burada topladık.</p></SayfaBas><ul>{baglantilar.map(([ad, aciklama, href]) => <li key={href}><Link href={href}><strong>{ad}</strong><span>{aciklama}</span></Link></li>)}</ul><JsonLd data={{ "@context": "https://schema.org", ...kirinti([{ ad: "Ana sayfa", path: "/" }, { ad: "Kurumsal", path: "/kurumsal" }]) }} /></section>;
}
