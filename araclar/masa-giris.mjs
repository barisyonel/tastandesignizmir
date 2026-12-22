// Giriş sahneleri: masaya ve sandalyelere dokunmadan boş zemini uzatır; başlık bu boşluğa oturur.
// Yatay giris-{taş}.jpg ve telefon için dikey giris-dik-{taş}.jpg yazar.
// masa-uret.mjs çalıştıktan sonra: node araclar/masa-giris.mjs && npm run gorsel
import path from "node:path";
import sharp from "sharp";
const K = path.join(import.meta.dirname, "../public/img/masa/");
const oku = async (s) => { const { data, info } = await s.removeAlpha().raw().toBuffer({ resolveWithObject: true }); return { b: data, w: info.width, h: info.height }; };
const ham = (g) => sharp(g.b, { raw: { width: g.w, height: g.h, channels: 3 } });
const cevir = (g, aci) => oku(ham(g).rotate(aci));

const yumusat = (d, w, r) => { const o = new Float32Array(d.length); for (let x = 0; x < w; x++) for (let c = 0; c < 3; c++) { let t = 0, a = 0; for (let k = -2 * r; k <= 2 * r; k++) { const xx = Math.min(w - 1, Math.max(0, x + k)), g = Math.exp(-(k * k) / (r * r)); t += d[xx * 3 + c] * g; a += g; } o[x * 3 + c] = t / a; } return o; };
/** Derz gibi ince çizgileri siler: her noktanın çevresindeki ortanca. */
const ortanca = (d, w, r) => { const o = new Float32Array(d.length); for (let x = 0; x < w; x++) for (let c = 0; c < 3; c++) { const v = []; for (let k = -r; k <= r; k++) v.push(d[Math.min(w - 1, Math.max(0, x + k)) * 3 + c]); o[x * 3 + c] = v.sort((a, b) => a - b)[r]; } return o; };

/** Üst kenarı `ek` piksel uzatır: gün ışığı kendi açısında düz devam eder, derzler uzar, taş dokusu kendi ölçeğinde kalır. */
function ustUzat({ b, w, h }, ek, D = 150) {
  const satir = (y0, n) => { const o = new Float32Array(w * 3); for (let y = y0; y < y0 + n; y++) for (let i = 0; i < w * 3; i++) o[i] += b[y * w * 3 + i] / n; return o; };
  const isikli = (y0) => yumusat(ortanca(satir(y0, 12), w, 22), w, 12);
  const kenar = satir(0, 12), isik = isikli(0), alt = isikli(D), ic = satir(D, 12);
  // gerçek derz, kenarda da içeride de aynı yerde koyudur; leke değildir
  const derz = (i) => kenar[i] - isik[i] < -5 && Math.min(...[-3, 0, 3].map((k) => (ic[i + k] ?? 255) - alt[i])) < -5;
  // ışığın açısı: kenardaki satırla D piksel içerideki satır en iyi hangi kaymayla örtüşüyor
  let egim = 0, en = Infinity;
  for (let k = -1.6; k <= 1.6; k += 0.02) { let t = 0, a = 0; for (let x = 0; x < w; x += 4) { const x2 = Math.round(x - k * D); if (x2 < 0 || x2 >= w) continue; t += (isik[x * 3] - alt[x2 * 3]) ** 2; a++; } if (t / a < en) { en = t / a; egim = k; } }
  const H = h + ek, o = Buffer.alloc(w * H * 3), yari = 14, doku = new Float32Array(D * w * 3);
  for (let i = 0; i < w * 3; i++) for (let y = 0; y < D; y++) { let t = 0; for (let k = -yari; k <= yari; k++) t += b[Math.abs(y + k) * w * 3 + i]; doku[y * w * 3 + i] = Math.max(-5, Math.min(5, b[y * w * 3 + i] - t / (2 * yari + 1))); }
  for (let y = 0; y < ek; y++) {
    const t = ek - y, tur = Math.floor((t - 1) / D), p = (t - 1) % D, dy = tur % 2 ? D - 1 - p : p, sola = tur * 397;
    for (let x = 0; x < w; x++) {
      const sx = Math.min(w - 1.001, Math.max(0, x - egim * t)), a = Math.floor(sx), f = sx - a, dx = (x + sola) % w;
      for (let c = 0; c < 3; c++) {
        const L = isik[a * 3 + c] * (1 - f) + isik[(a + 1) * 3 + c] * f, r = kenar[x * 3 + c] - isik[x * 3 + c];
        o[(y * w + x) * 3 + c] = Math.max(0, Math.min(255, Math.round(L + (derz(x * 3 + c) ? r : r * Math.exp(-t / 45)) + doku[(dy * w + dx) * 3 + c])));
      }
    }
  }
  b.copy(o, ek * w * 3);
  return { b: o, w, h: H };
}
const kes = (g, alt) => oku(ham(g).extract({ left: 0, top: 0, width: g.w, height: g.h - alt }));
const yaz = (g, ad) => ham(g).jpeg({ quality: 92, mozjpeg: true }).toFile(K + ad);

await Promise.all((process.argv[2]?.split(",") ?? ["rosso", "oro", "verde", "azul"]).map(async (ad) => {
  const { width, height } = await sharp(`${K}${ad}.jpg`).metadata();
  const asil = await oku(sharp(`${K}${ad}.jpg`).extract({ left: 8, top: 8, width: width - 16, height: height - 16 })); // dış kenardaki koyu çizgi
  let y = await kes(asil, 160);
  for (let n = 0; n < 2; n++) y = await cevir(ustUzat(await cevir(y, n ? 270 : 90), 640), n ? 90 : 270);
  await yaz(ustUzat(y, 230), `giris-${ad}.jpg`);
  await yaz(ustUzat(await kes(await cevir(asil, 90), 110), 950), `giris-dik-${ad}.jpg`);
}));
