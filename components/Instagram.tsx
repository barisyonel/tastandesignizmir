import { contact } from "@/lib/content";
import { sonPaylasimlar } from "@/lib/instagram";
import { InstagramKart } from "./InstagramKart";

export async function Instagram() {
  const liste = (await sonPaylasimlar()).slice(0, 4);
  return (
    <section className="ig" aria-labelledby="ig-b">
      <div className="bolum-bas">
        <h2 id="ig-b">Instagram&apos;da paylaştıklarım</h2>
        <a className="bag" href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram&apos;da takip edin</a>
      </div>
      <ul>{liste.map((p) => <li key={p.id}><InstagramKart p={p} /></li>)}</ul>
    </section>
  );
}
