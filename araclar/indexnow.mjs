// Sayfa adreslerini IndexNow ile Bing ve diğer katılımcı arama motorlarına bildirir.
// Yayından sonra çalıştırın: npm run bildir
const SITE = "https://www.tastandesign.com";
const key = "1ca3e1a7bd9c2ea88ab01cb130977dff"; // Gizli değil: aynı adla sitede yayımlanır.

const anahtar = await fetch(`${SITE}/${key}.txt`);
if (!anahtar.ok || (await anahtar.text()).trim() !== key) throw new Error("Anahtar dosyası henüz yayında değil, önce siteyi yayınlayın.");
const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(SITE));
const yanit = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${key}.txt`, urlList }),
});
if (!yanit.ok) throw new Error(`IndexNow ${yanit.status} döndü.`);
console.log(`${urlList.length} adres bildirildi (${yanit.status}).`);
