"use client";
import Script from "next/script";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const gtmHam = process.env.NEXT_PUBLIC_GTM_ID;
const gaHam = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || process.env.NEXT_PUBLIC_GA_ID;
const gtm = gtmHam && /^GTM-[A-Z0-9]+$/.test(gtmHam) ? gtmHam : undefined;
const ga = gaHam && /^G-[A-Z0-9]+$/.test(gaHam) ? gaHam : undefined;
const debug = process.env.NEXT_PUBLIC_OLCUM_DEBUG === "1";
const gelistirme = process.env.NODE_ENV !== "production";
const olcumAcik = Boolean(gtm || ga) && (!gelistirme || debug);

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

function katman() {
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

function baglam(el?: Element | null) {
  const proje = el?.closest("[data-project-name]")?.getAttribute("data-project-name")
    || document.querySelector("[data-project-name]")?.getAttribute("data-project-name")
    || undefined;
  const hizmet = el?.closest("[data-service-name]")?.getAttribute("data-service-name")
    || document.querySelector("[data-service-name]")?.getAttribute("data-service-name")
    || undefined;
  return { project_name: proje || undefined, service_name: hizmet || undefined };
}

function yer(el: Element) {
  const isaret = el.closest("[data-olcum-yer]")?.getAttribute("data-olcum-yer");
  if (isaret) return isaret;
  if (el.closest("header.ust")) return "header";
  if (el.closest(".giris")) return "hero";
  if (el.closest("footer.alt")) return "footer";
  if (el.closest(".sticky-cta")) return "floating_button";
  if (el.closest("form.brief")) return "contact_form";
  return "page";
}

let sonOlay = "";
let sonZaman = 0;

function olcumHazir() {
  if (!olcumAcik) return true;
  return localStorage.getItem("td-analytics-consent") === "granted";
}

export function olcumOlay(ad: string, veri: Record<string, string | undefined> = {}) {
  if (typeof window === "undefined" || !olcumHazir()) return;
  const anahtar = `${ad}|${veri.location ?? ""}|${veri.link_url ?? ""}|${veri.page_path ?? location.pathname}|${veri.project_name ?? ""}`;
  const simdi = Date.now();
  if (anahtar === sonOlay && simdi - sonZaman < 700) return;
  sonOlay = anahtar;
  sonZaman = simdi;
  const temiz = Object.fromEntries(Object.entries({
    page_path: `${location.pathname}${location.search}`,
    page_title: document.title,
    ...baglam(),
    ...veri,
  }).filter(([, deger]) => Boolean(deger))) as Record<string, string>;
  katman().push({ event: ad, ...temiz });
  if (!gtm && ga) {
    window.gtag = window.gtag || function gtag() {
      // gtag.js dataLayer içinde Arguments nesnesi bekler.
      // eslint-disable-next-line prefer-rest-params
      katman().push(arguments as unknown as Record<string, unknown>);
    };
    window.gtag("event", ad, temiz);
  }
}

export function Olcum() {
  const yol = usePathname();
  const [onay, setOnay] = useState<boolean | null>(olcumAcik ? null : false);

  useEffect(() => {
    katman();
    if (!olcumAcik) return;
    const kare = requestAnimationFrame(() => setOnay(localStorage.getItem("td-analytics-consent") === "granted"));
    return () => cancelAnimationFrame(kare);
  }, []);

  useEffect(() => {
    const tikla = (e: MouseEvent) => {
      const hedef = (e.target as Element | null)?.closest<HTMLElement>("a, button");
      if (!hedef) return;
      const ortak = { location: yer(hedef), ...baglam(hedef) };
      if (hedef.dataset.olcum === "consultation_cta_click") {
        olcumOlay("consultation_cta_click", ortak);
        return;
      }
      if (!(hedef instanceof HTMLAnchorElement)) return;
      const href = hedef.href;
      if (href.startsWith("tel:")) olcumOlay("phone_click", { ...ortak, link_url: href });
      else if (/wa\.me|whatsapp\.com|api\.whatsapp\.com/.test(href)) olcumOlay("whatsapp_click", { ...ortak, link_url: href });
      else if (href.startsWith("mailto:")) olcumOlay("email_click", { ...ortak, link_url: href });
    };
    document.addEventListener("click", tikla);
    return () => document.removeEventListener("click", tikla);
  }, []);

  useEffect(() => {
    if (!yol || (olcumAcik && onay !== true)) return;
    const anahtar = `${yol}|${document.title}`;
    if (document.documentElement.dataset.olcumSayfa === anahtar) return;
    document.documentElement.dataset.olcumSayfa = anahtar;
    olcumOlay("page_view", {
      page_path: yol,
      page_title: document.title,
      page_location: location.href,
      location: "page",
    });
  }, [yol, onay]);

  if (!olcumAcik || onay === null) return null;
  if (!onay) {
    return (
      <aside className="cerez-onay" role="dialog" aria-label="Çerez tercihi">
        <p>Site trafiğini anlamak için isteğe bağlı analiz çerezleri kullanıyoruz. <a href="/cerezler">Detaylar</a></p>
        <div>
          <button type="button" onClick={() => { localStorage.setItem("td-analytics-consent", "denied"); setOnay(false); }}>Reddet</button>
          <button type="button" className="dugme" onClick={() => { localStorage.setItem("td-analytics-consent", "granted"); setOnay(true); }}>Kabul et</button>
        </div>
      </aside>
    );
  }

  return (
    <>
      {gtm && (
        <>
          <Script id="gtm" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'${ga ? `,'ga4_measurement_id':'${ga}'` : ""}});`}</Script>
          <Script src={`https://www.googletagmanager.com/gtm.js?id=${gtm}`} strategy="afterInteractive" />
          <noscript>
            <iframe title="Google Tag Manager" src={`https://www.googletagmanager.com/ns.html?id=${gtm}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
          </noscript>
        </>
      )}
      {!gtm && ga && (
        <>
          <Script id="ga4-stub" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments);};`}</Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.gtag('js', new Date());window.gtag('config','${ga}', { send_page_view: false${debug ? ", debug_mode: true" : ""} });`}</Script>
        </>
      )}
    </>
  );
}
