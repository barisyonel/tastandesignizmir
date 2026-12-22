import type { Metadata } from "next";
import { BriefFormu } from "@/components/BriefFormu";
import { JsonLd } from "@/components/JsonLd";
import { SayfaBas } from "@/components/SayfaBas";
import { contact } from "@/lib/content";
import { kirinti, sayfaMeta } from "@/lib/seo";

const harita = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.adres)}`;

export const metadata: Metadata = sayfaMeta({
  title: "İletişim, İzmir iç mimarlık ofisi",
  description: "Mekânınızı birkaç soruda anlatın. Mesaj İzmir iç mimarlık ofisine e-posta olarak gider. tastandesign, Bayraklı.",
  path: "/iletisim",
});

export default function Iletisim() {
  return (
    <div className="sayfa">
      <SayfaBas yol={[{ ad: "Ana sayfa", href: "/" }, { ad: "İletişim" }]} baslik="İzmir iç mimarlık ofisine yazın"><p>Bana mekânınızı ve hayalinizdekini anlatın, birkaç seçim yeterli. Konuşmayı tercih ederseniz beni arayın: <a href={contact.phoneHref} data-olcum-yer="page">{contact.phoneLabel}</a>.</p></SayfaBas>
      <BriefFormu />
      <address className="iletisim-bilgi">
        <a href={contact.phoneHref} data-olcum-yer="page">{contact.phoneLabel}</a>
        <a href={`mailto:${contact.email}`} data-olcum-yer="page">{contact.email}</a>
        <a href={harita} target="_blank" rel="noopener noreferrer">{contact.adres}</a>
      </address>
      <JsonLd data={{ "@context": "https://schema.org", ...kirinti([{ ad: "Ana sayfa", path: "/" }, { ad: "İletişim", path: "/iletisim" }]) }} />
    </div>
  );
}
