const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "equukuyw";

const kimlik = (src: string) => `tastandesign/${src.replace(/^\//, "").replace(/\.[^./]+$/, "")}`;

/** /img yolunu Cloudinary adresine çevirir. Dosyaları araclar/cloudinary-yukle.mjs yükler; dış adresler olduğu gibi kalır. */
export function bulutAdresi(src: string, donusum = "f_auto,c_limit,w_1600,q_auto") {
  if (/^https?:\/\//.test(src)) return src;
  return `https://res.cloudinary.com/${CLOUD}/image/upload/${donusum}/${kimlik(src)}`;
}

export function bulutVideo(src: string) {
  return `https://res.cloudinary.com/${CLOUD}/video/upload/q_auto,vc_h264/${kimlik(src)}.mp4`;
}
