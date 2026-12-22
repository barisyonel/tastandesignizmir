"use client";
import Image from "next/image";
import { useRef } from "react";
import type { Paylasim } from "@/lib/instagram";

export function InstagramKart({ p }: { p: Paylasim }) {
  const v = useRef<HTMLVideoElement>(null);
  const oynat = () => { if (!matchMedia("(prefers-reduced-motion: reduce)").matches) v.current?.play().catch(() => {}); };
  const dur = () => { v.current?.pause(); };
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer" onPointerEnter={oynat} onPointerLeave={dur} onFocus={oynat} onBlur={dur}>
      <span className="ig-foto">
        <Image src={p.gorsel} alt={p.metin || "tastandesign Instagram gönderisi"} fill sizes="(max-width: 900px) 50vw, 25vw" />
        {p.video && <video ref={v} src={p.video} muted loop playsInline preload="none" onPlaying={(e) => e.currentTarget.classList.add("oynuyor")} />}
        {p.reel && <span className="ig-reel" aria-hidden="true" />}
      </span>
      <span className="ig-metin">{p.metin || "Instagram gönderisi"}</span>
      <span className="gizli">{p.reel ? "Reels videosunu" : "Gönderiyi"} Instagram&apos;da açın, yeni sekme</span>
    </a>
  );
}
