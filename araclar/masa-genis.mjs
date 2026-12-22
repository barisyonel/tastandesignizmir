// Geniş ekran sahneleri: masa ve sandalyelere dokunmadan iki yandaki boş zemini uzatır, genis-{taş}.jpg yazar.
// masa-uret.mjs çalıştıktan sonra: node araclar/masa-genis.mjs && npm run gorsel
import path from "node:path";
import sharp from "sharp";
const K = path.join(import.meta.dirname, "../public/img/masa/");
const ORAN = 1.85, KENAR = 0.085;
for (const ad of ["rosso", "oro", "verde", "azul"]) {
  const { data: s, info: { width: w, height: h } } = await sharp(`${K}${ad}.jpg`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = Math.round(h * ORAN), ek = (W - w) / 2, d = w * KENAR, u = d + ek, o = Buffer.alloc(W * h * 3);
  // iç sınırda eğim 1, dışa doğru sabit esneme: birleşim görünmez
  const kay = (t) => { const g = 0.25, m = (d / u - g / 2) / (1 - g / 2), q = t / u; return u * (q < g ? q - ((1 - m) * q * q) / (2 * g) : g - ((1 - m) * g) / 2 + m * (q - g)); };
  const son = kay(u);
  for (let x = 0; x < W; x++) {
    const sx = x < u ? d - (kay(u - x) * d) / son : x > W - 1 - u ? w - 1 - d + (kay(x - (W - 1 - u)) * d) / son : x - ek;
    const a = Math.min(w - 2, Math.max(0, Math.floor(sx))), f = Math.min(1, Math.max(0, sx - a));
    for (let y = 0; y < h; y++) for (let k = 0; k < 3; k++) { const i = (y * w + a) * 3 + k; o[(y * W + x) * 3 + k] = s[i] * (1 - f) + s[i + 3] * f; }
  }
  await sharp(o, { raw: { width: W, height: h, channels: 3 } }).jpeg({ quality: 92, mozjpeg: true }).toFile(`${K}genis-${ad}.jpg`);
}
