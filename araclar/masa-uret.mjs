// Giriş sahnesi: tek masa fotoğrafının pembe tablasına taş dokularını yerleştirir.
// Sandalye, zemin ve gölge her çıktıda aynı pikseldir; yalnızca tabla değişir.
// Kullanım: node araclar/masa-uret.mjs  (ardından: npm run gorsel)
import { existsSync, mkdirSync } from "node:fs";
import sharp from "sharp";

const K = "../gorseller/uretim/masa/";
const C = "public/img/masa/";
const taslar = ["rosso", "oro", "verde", "azul"];
// beyaz yazı okunsun diye koyu taşlar bir ton derinleştirilir
const koyult = { azul: [0.86, -14], rosso: [0.86, -6], verde: [0.88, -6] };
mkdirSync(C, { recursive: true });

const EN = 2496;
const { data: s, info } = await sharp(`${K}sahne.png`).removeAlpha().resize({ width: EN, kernel: "lanczos3" }).raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const kis = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// pembelik: kırmızı ve mavinin yeşilden ne kadar yüksek olduğu
const ham = new Float32Array(w * h);
let x0 = w, x1 = 0, y0 = h, y1 = 0;
for (let i = 0; i < w * h; i++) {
  const p = Math.min(s[i * 3], s[i * 3 + 2]) - s[i * 3 + 1];
  ham[i] = kis((p - 30) / 110);
  if (ham[i] > 0.9) { const x = i % w, y = (i / w) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
}
const W = x1 - x0 + 1, H = y1 - y0 + 1;
console.log({ w, h, x0, x1, y0, y1, solPay: x0, sagPay: w - 1 - x1, ustPay: y0, altPay: h - 1 - y1 });

// Netleştirilen sahnenin zemini hafif pembeye kaydı; tabla dışını ilk sahnenin (sahne-2496.png) renk ortalamasına çeker.
if (existsSync(`${K}sahne-2496.png`)) {
  const e = await sharp(`${K}sahne-2496.png`).removeAlpha().resize(w, h).raw().toBuffer();
  const yeni = [0, 0, 0], eski = [0, 0, 0];
  for (let i = 0; i < w * h; i++) if (ham[i] <= 0) for (let k = 0; k < 3; k++) { yeni[k] += s[i * 3 + k]; eski[k] += e[i * 3 + k]; }
  const kat = eski.map((v, k) => v / yeni[k]);
  console.log("renk katsayısı:", kat.map((v) => v.toFixed(3)).join(" "));
  for (let i = 0; i < w * h; i++) if (ham[i] <= 0) for (let k = 0; k < 3; k++) s[i * 3 + k] = kis(Math.round(s[i * 3 + k] * kat[k]), 0, 255);
}

for (const ad of taslar) {
  if (!existsSync(`${K}${ad}.png`)) { console.log("eksik doku:", ad); continue; }
  const t = await sharp(`${K}${ad}.png`).removeAlpha().resize(W, H, { fit: "cover" }).linear(...(koyult[ad] ?? [1, 0])).raw().toBuffer();
  const o = Buffer.from(s);
  for (let y = Math.max(0, y0 - 6); y <= Math.min(h - 1, y1 + 6); y++) for (let x = Math.max(0, x0 - 6); x <= Math.min(w - 1, x1 + 6); x++) {
    const i = y * w + x, a = ham[i];
    if (a <= 0) continue;
    const tx = kis(x - x0, 0, W - 1), ty = kis(y - y0, 0, H - 1), j = (ty * W + tx) * 3;
    // sol üstten gelen pencere ışığı: yumuşak çapraz bantlar
    const d = (x + y * 0.9) / w, isik = 0.93 + 0.1 * (0.5 + 0.5 * Math.sin(d * 11)) + 0.05 * (1 - d);
    // kenara yakın ince pah parlaması
    const r = H / 2, cx = kis(x, x0 + r, x1 - r), u = r - Math.hypot(x - cx, y - (y0 + r));
    const pah = u < 7 ? (y - (y0 + r) + (x - cx) * 0.4 < 0 ? 26 : -22) * (1 - u / 7) : 0;
    for (let k = 0; k < 3; k++) {
      const eski = k === 1 ? s[i * 3 + 1] : Math.min(s[i * 3 + k], s[i * 3 + 1] + 14);
      o[i * 3 + k] = kis((t[j + k] * isik + pah) * a + eski * (1 - a), 0, 255);
    }
  }
  await sharp(o, { raw: { width: w, height: h, channels: 3 } }).jpeg({ quality: 94, mozjpeg: true }).toFile(`${C}${ad}.jpg`);
  console.log("tamam:", ad);
}
