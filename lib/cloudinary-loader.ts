"use client";

import { bulutAdresi } from "./bulut";

/** next/image yükleyicisi. Genişlikler dört boya yuvarlanır; Cloudinary'de gereksiz türev oluşmaz. */
export default function cloudinaryLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  const en = width <= 480 ? 480 : width <= 960 ? 960 : width <= 1600 ? 1600 : 2400;
  return bulutAdresi(src, `f_auto,c_limit,w_${en},q_${quality ?? "auto"}`);
}
