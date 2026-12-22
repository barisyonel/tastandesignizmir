import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Sayfa bulunamadı", robots: { index: false, follow: true } };

export default function Yok() {
  return <div className="sayfa duz"><header className="sayfa-bas r-murdum" data-yazi="acik"><div className="sayfa-bas-yazi"><h1>Bu oda planda yok</h1><p>Aradığınız sayfa taşınmış ya da hiç çizilmemiş olabilir.</p></div></header><Link className="dugme" href="/">Ana sayfaya dönün</Link></div>;
}
