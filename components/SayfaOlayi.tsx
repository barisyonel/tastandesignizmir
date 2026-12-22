"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { olcumOlay } from "./Olcum";

export function SayfaOlayi({ ad, project_name, service_name }: { ad: "project_view"; project_name?: string; service_name?: string }) {
  const yol = usePathname();
  useEffect(() => {
    const anahtar = `${ad}:${yol}`;
    if (document.documentElement.dataset.olcumProje === anahtar) return;
    document.documentElement.dataset.olcumProje = anahtar;
    olcumOlay(ad, { location: "project_page", project_name, service_name, page_path: yol });
  }, [ad, project_name, service_name, yol]);
  return null;
}
