// Azul ve Oro dokularının damar yapısından üç taş daha türetir (renk eşleme + farklı kesit).
import sharp from "sharp";
const K = "../gorseller/uretim/masa/";
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
async function esle(kaynak, hedef, hazirla, duraklar, olc) {
  const { data, info } = await hazirla(sharp(K + kaynak).removeAlpha()).raw().toBuffer({ resolveWithObject: true });
  const d = duraklar.map(([t, r]) => [t, hex(r)]), o = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 3) {
    const v = Math.min(1, Math.max(0, olc(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255)));
    let n = 1; while (n < d.length - 1 && v > d[n][0]) n++;
    const [a, A] = d[n - 1], [b, B] = d[n], u = Math.min(1, Math.max(0, (v - a) / (b - a)));
    for (let k = 0; k < 3; k++) o[i + k] = A[k] + (B[k] - A[k]) * u;
  }
  await sharp(o, { raw: info }).png().toFile(K + hedef);
}
const isik = (r, g, b) => 0.3 * r + 0.59 * g + 0.11 * b;
await Promise.all([
  esle("azul.png", "rosso.png", (i) => i.flop(), [[0.08, "#2a0509"], [0.3, "#7d0d1c"], [0.46, "#a81a2b"], [0.62, "#c9636b"], [0.8, "#f3dcd8"], [1, "#fff6f2"]], isik),
  esle("azul.png", "verde.png", (i) => i.flip(), [[0.08, "#031f17"], [0.3, "#07503b"], [0.46, "#12715a"], [0.62, "#5fa48c"], [0.8, "#d3e8dc"], [1, "#f6fbf6"]], isik),
  // Viola: beyaz zemine göre koyuluk ve sarılık damar sayılır
  esle("oro.png", "viola.png", (i) => i.flop().flip(), [[0, "#fbf6f1"], [0.1, "#f3e9e6"], [0.28, "#b98aa6"], [0.5, "#7a2354"], [0.8, "#3b0d2a"]], (r, g, b) => (1 - isik(r, g, b)) * 0.75 + (Math.max(r, g) - b) * 0.75),
]);
