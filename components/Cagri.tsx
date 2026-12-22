import Link from "next/link";
import { contact } from "@/lib/content";

/** Sayfa arası iletişim çağrısı. */
export function Cagri({ soru, yer }: { soru: string; yer: string }) {
  return (
    <aside className="cagri" aria-label="İletişim" data-olcum-yer={yer}>
      <p>{soru}</p>
      <div>
        <Link className="dugme" href="/iletisim" data-olcum="consultation_cta_click">Ücretsiz ön görüşme</Link>
        <a className="bag" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp&apos;tan yazın</a>
      </div>
    </aside>
  );
}
