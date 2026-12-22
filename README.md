# tastandesign

İzmir iç mimarlık ofisi tastandesign'ın web sitesi. Next.js (App Router), TypeScript ve düz CSS.

## Çalıştırma

1. `npm install`
2. `.env.example` dosyasını `.env.local` olarak kopyalayıp değerleri doldurun.
3. `npm run dev`

## Görseller

Görsel ve videolar depoda değil, Cloudinary'de `tastandesign/img/` altında durur. Kodda `/img/...` yolu yazılır, adresi `lib/bulut.ts` kurar.

Yeni görseli `public/img/` altına koyup `npm run gorsel` çalıştırın; yalnızca eksikler yüklenir. Değişen bir görselin üzerine yazmak için: `npm run gorsel -- --guncelle`
