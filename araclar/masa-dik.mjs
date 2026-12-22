// Telefon için dikey masa sahneleri: public/img/masa/{taş}.jpg dosyalarını çeyrek tur çevirip dik-{taş}.jpg yazar.
// masa-uret.mjs çalıştıktan sonra: node araclar/masa-dik.mjs && npm run gorsel
import path from "node:path";
import sharp from "sharp";
const K = path.join(import.meta.dirname, "../public/img/masa/");
for (const ad of ["rosso", "oro", "verde", "azul"]) await sharp(`${K}${ad}.jpg`).rotate(90).jpeg({ quality: 92, mozjpeg: true }).toFile(`${K}dik-${ad}.jpg`);
