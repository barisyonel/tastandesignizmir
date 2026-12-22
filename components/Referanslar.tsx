import Link from "next/link";
import { referansProje, referanslar } from "@/lib/content";

export function Referanslar() {
  return (
    <section id="referanslar" className="referans" aria-labelledby="ref-b">
      <h2 id="ref-b">Referanslar</h2>
      <ul>{referanslar.map((ad) => <li key={ad}>{referansProje[ad] ? <Link href={`/projeler/${referansProje[ad]}`}>{ad}</Link> : ad}</li>)}</ul>
    </section>
  );
}
