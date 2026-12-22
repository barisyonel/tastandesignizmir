import { contact } from "@/lib/content";

/** Yalnızca telefonda: ekranın altında sabit iki düğme. */
export function StickyCta() {
  return (
    <aside className="sticky-cta" aria-label="Hızlı iletişim">
      <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a href={contact.phoneHref} aria-label={`Arayın, ${contact.phoneLabel}`}>Arayın</a>
    </aside>
  );
}
