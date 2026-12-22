"use client";

import { bulutAdresi } from "./bulut";

/** next/image yükleyicisi. Genişlikler beş boya yuvarlanır; Cloudinary'de gereksiz türev oluşmaz. */
export default function cloudinaryLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  const en = width <= 480 ? 480 : width <= 960 ? 960 : width <= 1600 ? 1600 : width <= 2400 ? 2400 : 3200;
  return bulutAdresi(src, `f_auto,c_limit,w_${en},q_${quality ?? "auto"}`);
}
