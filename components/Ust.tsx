"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categories, contact, projects, turKimligi } from "@/lib/content";
import { hizmetSayfalari } from "@/lib/hizmet-sayfalari";

const duz = [["/iletisim", "İletişim"]] as const;
/** Her açılır menüde tek fotoğraf: kategorisini en iyi anlatan proje. */
const vitrin = { projeler: "402-pizza", hizmetler: "betul-organizasyon", kurumsal: "guzelbahce-studyo" };

type Panel = "projeler" | "hizmetler" | "kurumsal" | null;

export function Ust() {
  const yol = usePathname();
  const kok = useRef<HTMLElement>(null);
  const [acik, setAcik] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const kapat = () => { setAcik(false); setPanel(null); };

  useEffect(() => {
    if (!acik && !panel) return;
    const tus = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      kok.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
      setAcik(false); setPanel(null);
    };
    const dis = (e: PointerEvent) => { if (!kok.current?.contains(e.target as Node)) setPanel(null); };
    window.addEventListener("keydown", tus); window.addEventListener("pointerdown", dis);
    return () => { window.removeEventListener("keydown", tus); window.removeEventListener("pointerdown", dis); };
  }, [acik, panel]);
  // Açılış bölümü ekrandayken alttaki telefon düğmesi gizli kalır.
  useEffect(() => {
    const k = document.documentElement, b = document.querySelector("[data-yazi]");
    if (!b) return;
    const g = new IntersectionObserver(([e]) => k.toggleAttribute("data-gecti", !e.isIntersecting), { rootMargin: "0px 0px -80% 0px" });
    g.observe(b);
    return () => { g.disconnect(); k.removeAttribute("data-gecti"); };
  }, [yol]);
  useEffect(() => { document.body.style.overflow = acik ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [acik]);

  const uzerinde = (p: Panel) => ({
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === "mouse") setPanel(p); },
    onPointerLeave: (e: React.PointerEvent) => { if (e.pointerType === "mouse") setPanel(null); },
  });
  const ok = (p: Panel, ad: string) => (
    <button type="button" className="menu-ok" aria-expanded={panel === p} aria-controls={`panel-${p}`} onClick={() => setPanel(panel === p ? null : p)}>
      <span className="gizli">{ad} alt menüsü</span><i aria-hidden="true" />
    </button>
  );
  const foto = (p: keyof typeof vitrin) => {
    const pr = projects.find((x) => x.slug === vitrin[p])!;
    return (
      <Link className="mp-foto" href={`/projeler/${pr.slug}`} onClick={kapat}>
        <span><Image src={pr.gorseller[0].src} alt={pr.gorseller[0].alt} fill sizes="34rem" /></span><strong>{pr.name}</strong>
      </Link>
    );
  };
  // Proje listesi zaten açıksa sayfa yenilenmez, yalnızca süzgeç değişir.
  const turSec = (e: React.MouseEvent, kimlik: string) => {
    kapat();
    if (yol !== "/projeler" || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    location.hash = kimlik;
    window.scrollTo(0, 0);
  };
  const aktif = (h: string) => (yol.startsWith(h) ? ("page" as const) : undefined);

  return (
    <header ref={kok} className={`ust${acik ? " ust-acik" : ""}${panel ? " ust-panelli" : ""}`}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setPanel(null); }}>
      <Link href="/" className="marka" aria-label="tastandesign ana sayfa" onClick={kapat}>
        <span className="marka-td" aria-hidden="true" /><span>tastandesign<small>İzmir iç mimarlık</small></span>
      </Link>

      <nav id="menu" aria-label="Ana menü" className="menu">
        <div className="menu-govde">
        <div className="menu-oge" {...uzerinde("projeler")}>
          <Link href="/projeler" aria-current={aktif("/projeler")} onClick={kapat}>Projeler</Link>{ok("projeler", "Projeler")}
          <div id="panel-projeler" className="menu-panel" hidden={panel !== "projeler"}>
            <div className="mp-giris"><p>İzmir ve çevresinden projeler</p><Link className="bag" href="/projeler" onClick={kapat}>Bütün projeler</Link></div>
            <ul className="mp-liste">
              {categories.map((c) => <li key={c}><Link href={`/projeler#${turKimligi[c]}`} onClick={(e) => turSec(e, turKimligi[c])}>{c}</Link></li>)}
            </ul>
            {foto("projeler")}
          </div>
        </div>
        <div className="menu-oge" {...uzerinde("hizmetler")}>
          <Link href="/hizmetler" aria-current={aktif("/hizmetler")} onClick={kapat}>Hizmetler</Link>{ok("hizmetler", "Hizmetler")}
          <div id="panel-hizmetler" className="menu-panel" hidden={panel !== "hizmetler"}>
            <div className="mp-giris"><p>Projeden anahtar teslim uygulamaya</p><Link className="bag" href="/hizmetler" onClick={kapat}>Bütün hizmetler</Link></div>
            <ul className="mp-liste">
              {hizmetSayfalari.map((h) => <li key={h.slug}><Link href={`/hizmetler/${h.slug}`} onClick={kapat}>{h.ad}</Link></li>)}
            </ul>
            {foto("hizmetler")}
          </div>
        </div>
        <div className="menu-oge menu-oge-kurumsal" {...uzerinde("kurumsal")}>
          <button type="button" className="kurumsal-ac" aria-expanded={panel === "kurumsal"} aria-controls="panel-kurumsal" onClick={() => setPanel(panel === "kurumsal" ? null : "kurumsal")}>Kurumsal<i aria-hidden="true" /></button>
          <div id="panel-kurumsal" className="menu-panel" hidden={panel !== "kurumsal"}>
            <div className="mp-giris"><p>İç mimar Büşra Taştan ve ekibi</p><Link className="bag" href="/kurumsal" onClick={kapat}>Kurumsal</Link></div>
            <ul className="mp-liste">
              <li><Link href="/hakkimizda" onClick={kapat}>Hakkımızda</Link></li>
              <li><Link href="/hakkimizda#biz-kimiz" onClick={kapat}>Biz kimiz?</Link></li>
              <li><Link href="/blog" onClick={kapat}>Blog</Link></li>
              <li><Link href="/gizlilik" onClick={kapat}>KVKK ve gizlilik</Link></li>
              <li><Link href="/cerezler" onClick={kapat}>Çerez politikası</Link></li>
            </ul>
            {foto("kurumsal")}
          </div>
        </div>
        {duz.map(([h, ad]) => <div key={h} className="menu-oge"><Link href={h} aria-current={aktif(h)} onClick={kapat}>{ad}</Link></div>)}
        <div className="menu-mobil">
          <Link className="dugme" href="/iletisim" onClick={kapat} data-olcum="consultation_cta_click" data-olcum-yer="header">Ücretsiz ön görüşme</Link>
          <a className="bag" href={contact.phoneHref} data-olcum-yer="header">{contact.phoneLabel}</a>
        </div>
        </div>
        <a className="menu-kredi" href="https://bariscanyonel.com" target="_blank" rel="noopener noreferrer" onClick={kapat}>Media : <strong>BCY DİJİTAL</strong></a>
      </nav>

      <div className="ust-sag">
        <a className="ust-tel" href={contact.phoneHref} data-olcum-yer="header">{contact.phoneLabel}</a>
        <Link href="/iletisim" className="dugme ust-cta" aria-current={aktif("/iletisim")} onClick={kapat} data-olcum="consultation_cta_click" data-olcum-yer="header">Ücretsiz ön görüşme</Link>
        <button type="button" className="menu-ac" aria-expanded={acik} aria-controls="menu" aria-label={acik ? "Menüyü kapat" : "Menüyü aç"} onClick={() => { setPanel(null); setAcik(!acik); }}>
          <span className="menu-ikon" aria-hidden="true"><i /><i /></span>
        </button>
      </div>
    </header>
  );
}
