import Link from "next/link";

export function Yol({ ogeler }: { ogeler: { ad: string; href?: string }[] }) {
  return (
    <nav className="yol" aria-label="Sayfa yolu">
      <ol>
        {ogeler.map((o) => (
          <li key={o.ad}>{o.href ? <Link href={o.href}>{o.ad}</Link> : <span aria-current="page">{o.ad}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}
