import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SayfaBas } from "@/components/SayfaBas";
import { contact } from "@/lib/content";
import { kirinti, sayfaMeta } from "@/lib/seo";

export const metadata: Metadata = sayfaMeta({
  title: "Gizlilik",
  description: "Bu site hangi bilgileri tutar, hangilerini tutmaz.",
  path: "/gizlilik",
});

export default function Gizlilik() {
  return (
    <div className="sayfa duz">
      <SayfaBas yol={[{ ad: "Ana sayfa", href: "/" }, { ad: "Gizlilik" }]} baslik="KVKK ve gizlilik"><p>Son güncelleme: 19 Aralık 2026</p></SayfaBas>
      <h2>Veri sorumlusu ve kapsam</h2>
      <p>Bu metin, tastandesign web sitesini ziyaret ederken ve bizimle iletişim kurarken işlenebilecek kişisel verilere ilişkin genel bilgilendirme amacı taşır. Veri sorumlusu ile iletişim için <a href={`mailto:${contact.email}`}>{contact.email}</a> adresini kullanabilirsiniz.</p>
      <h2>İletişim formu</h2>
      <p>Formda adınız, e-postanız, varsa telefonunuz ve mekân bilgileriniz sunucumuza gelir. Bu bilgiler sitede bir veritabanına yazılmaz; Resend üzerinden Büşra Taştan&apos;ın e-posta adresine iletilir. Yanıt, formda yazdığınız e-postaya gönderilir. WhatsApp bağlantısını kullanırsanız WhatsApp&apos;ın kendi koşulları geçerli olur.</p>
      <h2>İsteğe bağlı analiz</h2>
      <p>Google Tag Manager veya Google Analytics kimliği tanımlandığında, kabul etmeniz halinde sayfa görüntüleme ve iletişim tıklamaları ölçülebilir. Form içeriği bu ölçüme yazılmaz. Kimlik yoksa analiz aracı yüklenmez.</p>
      <h2>Görseller</h2>
      <p>Proje ve sayfa görselleri ile videolar Cloudinary üzerinden gelir. Ana sayfadaki Instagram görselleri yedek olarak Cloudinary&apos;den veya Instagram CDN&apos;inden yüklenir. Bir videonun üzerine gelir ya da bir gönderiyi açarsanız tarayıcınız doğrudan Instagram&apos;a bağlanır.</p>
      <h2>Bilgilerinizle ilgili talepler</h2>
      <p>WhatsApp, telefon ya da e-posta ile paylaştığınız bilgilerin silinmesini veya düzeltilmesini <a href={`mailto:${contact.email}`}>{contact.email}</a> adresinden isteyebilirsiniz. Talebinizi değerlendirirken kimlik doğrulaması için ek bilgi isteyebiliriz.</p>
      <h2>Üçüncü taraf platformlar</h2>
      <p>WhatsApp, Google Haritalar, Instagram, Cloudinary ve Resend gibi hizmetlere yönlendirildiğinizde veya bu hizmetler kullanıldığında ilgili platformların kendi gizlilik koşulları geçerlidir. Bu metin, bu platformların veri işleme faaliyetlerini kapsamaz.</p>
      <JsonLd data={{ "@context": "https://schema.org", ...kirinti([{ ad: "Ana sayfa", path: "/" }, { ad: "Gizlilik", path: "/gizlilik" }]) }} />
    </div>
  );
}
