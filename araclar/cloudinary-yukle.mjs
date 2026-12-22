// public/img altındaki asıl görselleri ve videoları Cloudinary'ye yükler: tastandesign/img/... Değişmeyen dosyayı atlar.
// Yalnızca karşılaştır: node --env-file=.env.local araclar/cloudinary-yukle.mjs
// Eksikleri yükle: --yukle   İçeriği değişmiş olanların da üzerine yaz: --yukle --guncelle
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const { CLOUDINARY_CLOUD_NAME: bulut, CLOUDINARY_API_KEY: anahtar, CLOUDINARY_API_SECRET: gizli } = process.env;
if (!bulut || !anahtar || !gizli) throw new Error("Cloudinary bilgileri .env.local içinde yok");
const yukle = process.argv.includes("--yukle"), guncelle = process.argv.includes("--guncelle");
const kok = path.join(import.meta.dirname, "../public/img");
const api = `https://api.cloudinary.com/v1_1/${bulut}`;

const uzak = new Map();
for (const tur of ["image", "video"]) for (let imlec = ""; imlec !== undefined;) {
  const c = await fetch(`${api}/resources/${tur}/upload?prefix=tastandesign/&max_results=500${imlec && `&next_cursor=${imlec}`}`, { headers: { Authorization: `Basic ${Buffer.from(`${anahtar}:${gizli}`).toString("base64")}` } });
  if (!c.ok) throw new Error(`Liste alınamadı: ${c.status}`);
  const j = await c.json();
  for (const r of j.resources) uzak.set(`${tur}:${r.public_id}`, r);
  imlec = j.next_cursor;
}

const dosyalar = (await readdir(kok, { recursive: true })).filter((d) => /\.(jpe?g|png|webp|mp4)$/i.test(d) && !d.startsWith("v/")).sort();
const yeni = [], farkli = [];
let ayni = 0;
for (const d of dosyalar) {
  const veri = await readFile(path.join(kok, d));
  const id = `tastandesign/img/${d.replace(/\.[^.]+$/, "")}`;
  const tur = d.endsWith(".mp4") ? "video" : "image", u = uzak.get(`${tur}:${id}`), is = { d, id, veri, u, tur };
  if (!u) yeni.push(is); else if (u.etag ? u.etag !== createHash("md5").update(veri).digest("hex") : u.bytes !== veri.length) farkli.push(is); else ayni++;
}
console.log(`${dosyalar.length} dosya, bulutta ${uzak.size}: ${ayni} aynı, ${yeni.length} eksik, ${farkli.length} farklı`);
for (const { d, veri, u } of farkli) console.log("farklı", d, veri.length, "bulut:", u.bytes, `${u.width}x${u.height}`, u.created_at);
for (const { d, veri } of [...yeni, ...farkli]) if (veri.length > 10e6) console.log("10 MB üstü", d, veri.length);

if (yukle) {
  const isler = [...yeni, ...(guncelle ? farkli : [])];
  let n = 0;
  const isci = async () => {
    for (let is; (is = isler.shift());) {
      const p = { invalidate: "true", overwrite: "true", public_id: is.id, timestamp: String(Math.floor(Date.now() / 1000)) };
      const imza = createHash("sha1").update(Object.keys(p).sort().map((k) => `${k}=${p[k]}`).join("&") + gizli).digest("hex");
      const f = new FormData();
      for (const [k, v] of Object.entries({ ...p, api_key: anahtar, signature: imza })) f.set(k, v);
      f.set("file", new Blob([is.veri]), path.basename(is.d));
      const c = await fetch(`${api}/${is.tur}/upload`, { method: "POST", body: f });
      if (c.ok) n++; else { process.exitCode = 1; console.log("yüklenemedi", is.d, c.status, (await c.json()).error?.message); }
    }
  };
  await Promise.all(Array.from({ length: 6 }, isci));
  console.log(`${n} dosya yüklendi`);
}
