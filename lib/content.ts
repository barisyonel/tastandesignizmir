export { contact } from "./isletme";

export const referanslar = [
  "402 Pizza, Üçyol şubesi",
  "Simge Restoran",
  "Ersin Outdoor",
  "Homer Optik",
  "OTTANTA",
  "Pop and Sushi",
  "DentaNoya",
  "Eczane Karadeniz",
  "Eczane Pelin",
  "Tabak Ev Yemekleri",
  "Baklavacı İbrahim Efendi",
  "Betül Davet Evi",
  "Dodi'nin Yeri",
  "GHA Project",
] as const;

/** Adı sitedeki proje kaydıyla örtüşen referanslar detay sayfasına bağlanır. */
export const referansProje: Partial<Record<(typeof referanslar)[number], string>> = {
  "402 Pizza, Üçyol şubesi": "402-pizza",
  "Simge Restoran": "simge-restoran",
  "Homer Optik": "homer-optik",
  "Pop and Sushi": "sushi-restorani",
  "DentaNoya": "dentanoya",
  "Betül Davet Evi": "betul-organizasyon",
  "Tabak Ev Yemekleri": "tabak-ev-yemekleri",
};

export const categories = ["Konut", "Restoran", "Mağaza", "Klinik", "Ofis", "Davet salonu"] as const;
export type Category = (typeof categories)[number];
/** /projeler#... adresindeki tür adı. */
export const turKimligi: Record<Category, string> = { Konut: "konut", Restoran: "restoran", "Mağaza": "magaza", Klinik: "klinik", Ofis: "ofis", "Davet salonu": "davet-salonu" };

export type Gorsel = { src: string; w: number; h: number; alt: string; cizim?: boolean };

export type Project = {
  slug: string;
  name: string;
  place?: string;
  category: Category;
  summary: string;
  metin: string[];
  kapsam: string[];
  /** Metrekare ve süre yalnızca müşteri doğruladıysa yazılır; boşsa kartta görünmez. */
  alan?: number;
  sure?: string;
  /** İlk görsel kapaktır. cizim: 3D çizim, bitmiş iş gibi gösterilmez. */
  gorseller: Gorsel[];
  /** Projenin kendisi henüz çizim aşamasında. */
  render?: boolean;
  /** Fotoğraf kendi oranında, kırpılmadan gösterilir. */
  tamKare?: boolean;
  /** Proje sayfasında fotoğraf galerisinin ardından gösterilen mekân turu. */
  video?: { src: string; poster: string; alt: string };
};

const g = (src: string, w: number, h: number, alt: string, cizim = false): Gorsel => ({ src: `/img/${src}.jpg`, w, h, alt, cizim });

export const projects: Project[] = [
  {
    slug: "guzelbahce-studyo", name: "Güzelbahçe stüdyo", place: "Güzelbahçe", category: "Konut",
    summary: "Deniz gören çatı katında taş doku, mermer zemin ve gizli ışık.",
    metin: [
      "Eğimli tavanlı, boş bir çatı katıydı. Elimizdeki en güzel malzeme penceredeki denizdi; geri kalan her şeyi onu bölmeyecek biçimde yerleştirdik.",
      "Odaları duvarla değil, ışığı geçiren dalgalı cam ve dikey lamellerle ayırdık. Arkadan aydınlattığımız koyu taş yüzey, akşam olunca mekânın ana ışığına dönüşüyor.",
    ],
    kapsam: ["İç mimari tasarım", "Uygulama"],
    tamKare: true,
    gorseller: [
      g("guzelbahce", 1800, 1350, "Arkadan aydınlatılmış koyu taş duvar ve mermer zeminli yaşam alanı"),
      g("guzelbahce-cati/04-oturma-alani", 1200, 1600, "Yere kadar camdan deniz manzarası ve dalgalı cam bölme"),
      g("guzelbahce-tas", 1500, 2000, "Gizli ışıkla aydınlatılmış dokulu siyah taş yüzey"),
      g("guzelbahce-salon", 1200, 1600, "Lamel ve dalgalı camdan bölme, arkada televizyon duvarı"),
      g("guzelbahce-bar", 1200, 1600, "Işıklı nişli bar tezgâhı ve iki tabure"),
      g("guzelbahce-cati/12-dus-alani", 1200, 1600, "Koyu taş duvarlı duş alanı ve pirinç armatürler"),
      g("guzelbahce-banyo", 1200, 1600, "Koyu dolaplı, asma klozetli banyo"),
      g("guzelbahce-lavabo", 1500, 1449, "Doğal taştan oyulmuş çanak lavabo ve pirinç batarya"),
    ],
  },
  {
    slug: "guzelyali-konut", name: "Güzelyalı konut projesi", place: "Güzelyalı", category: "Konut",
    summary: "Özel üretim mutfak, cam vitrinler ve doğal taş görünümlü yüzeylerle anahtar teslim bir ev.",
    metin: [
      "Güzelyalı'daki bu evde mutfağı ve banyoyu bir bütün olarak ele aldık. Sıcak gri mobilyalar, siyah çerçeveli cam kapaklar ve doğal taş görünümlü yüzeylerle sade ve zamansız bir karakter kurduk.",
      "Estetik kadar kullanım kolaylığı da önceliğimizdi. Depolama alanlarını eve özel ürettik, cam vitrinleri içten LED ile aydınlattık.",
    ],
    kapsam: ["İç mimari tasarım", "Uygulama projesi", "Anahtar teslim uygulama", "Saha kontrolü"],
    tamKare: true,
    gorseller: [
      g("projeler/guzelyali-konut/01-mutfak-genel", 1029, 1599, "Güzelyalı konut projesinde özel üretim mutfak ve cam kapaklı üst dolaplar"),
      g("projeler/guzelyali-konut/02-mutfak-pencere", 1066, 1599, "Güzelyalı konut projesinde pencere önündeki mutfak çalışma alanı"),
      g("projeler/guzelyali-konut/03-mutfak-ocak", 1080, 1554, "Güzelyalı konut projesinde ocak, taş görünümlü tezgâh ve aydınlatmalı dolaplar"),
      g("projeler/guzelyali-konut/04-vitrin-dolabi", 849, 1600, "Güzelyalı konut projesinde aydınlatmalı cam vitrin ve depolama ünitesi"),
      g("projeler/guzelyali-konut/05-vitrin-detayi", 1500, 2000, "Siyah çerçeveli aydınlatmalı cam vitrin detayı"),
      g("projeler/guzelyali-konut/06-mutfak-aydinlatma", 1500, 2000, "Mutfakta cam kapak ve gizli LED aydınlatma detayı"),
      g("projeler/guzelyali-konut/07-evye-detayi", 1500, 2000, "Güzelyalı konut projesinde evye, tezgâh ve aydınlatma detayı"),
      g("projeler/guzelyali-konut/09-banyo-dus", 926, 1600, "Güzelyalı konut projesinde siyah çerçeveli duş alanı ve banyo mobilyası"),
      g("projeler/guzelyali-konut/10-banyo-genel", 900, 1600, "Güzelyalı konut projesinde oval duvarlı banyo geçişi"),
    ],
    video: { src: "/img/projeler/guzelyali-konut/mekan-turu.mp4", poster: "/img/projeler/guzelyali-konut/01-mutfak-genel.jpg", alt: "Güzelyalı konut mekân turu" },
  },
  {
    slug: "tabak-ev-yemekleri", name: "Tabak Ev Yemekleri", category: "Restoran",
    summary: "Sıcak sarı ve zeytin yeşiliyle, ev samimiyetinde bir ev yemekleri mekânı.",
    metin: [
      "Kapıdan girince kendinizi evde hissedin istedik. Sarı duvarlar, zeytin yeşili lambri ve koyu zeminle yemek alanını, servis bankosunu ve girişi aynı sıcak dilde buluşturduk.",
      "Duvardaki tabaklar ev yemeği fikrini mekânın parçasına dönüştürüyor. Aynı dili cepheye, tabelaya ve basılı marka uygulamalarına da taşıdık.",
    ],
    kapsam: ["İç mimari tasarım", "Uygulama"],
    tamKare: true,
    gorseller: [
      g("projeler/tabak-ev-yemekleri/07-salon-genel", 1086, 1448, "Tabak Ev Yemekleri'nde sarı duvarlı, zeytin yeşili lambri detaylı yemek alanı"),
      g("projeler/tabak-ev-yemekleri/01-giris-koridoru", 1086, 1448, "Tabak Ev Yemekleri giriş koridorunda dolaplar ve koyu zemin"),
      g("projeler/tabak-ev-yemekleri/02-yemek-alani", 917, 1448, "Tabak Ev Yemekleri'nde masa düzeni, duvar tabakları ve servis bankosu"),
      g("projeler/tabak-ev-yemekleri/03-servis-bankosu", 1086, 1448, "Tabak Ev Yemekleri servis bankosu, sarkıtlar ve yemek alanı"),
      g("projeler/tabak-ev-yemekleri/04-duvar-detayi", 1086, 1448, "Tabak Ev Yemekleri'nde sarı duvar üzerindeki dekoratif tabaklar"),
      g("projeler/tabak-ev-yemekleri/12-vitrin", 1086, 1448, "Tabak Ev Yemekleri'nde aydınlatmalı vitrin ve servis bölümü"),
      g("projeler/tabak-ev-yemekleri/09-cephe", 1086, 1448, "Tabak Ev Yemekleri cephe girişi ve dış oturma alanı"),
      g("projeler/tabak-ev-yemekleri/11-tabela", 1080, 1080, "Tabak Ev Yemekleri dış cephe tabelası"),
      g("projeler/tabak-ev-yemekleri/08-logo", 1536, 1536, "Tabak Ev Yemekleri logo uygulaması"),
      g("projeler/tabak-ev-yemekleri/05-ayakli-pano", 1080, 1080, "Tabak Ev Yemekleri ayaklı yönlendirme panosu"),
      g("projeler/tabak-ev-yemekleri/06-kupa", 1080, 1080, "Tabak Ev Yemekleri logo baskılı kupa"),
      g("projeler/tabak-ev-yemekleri/10-mobil-logo", 1080, 1080, "Tabak Ev Yemekleri mobil ekran üzerindeki logo uygulaması"),
      g("projeler/tabak-ev-yemekleri/13-kart", 1080, 1080, "Tabak Ev Yemekleri marka kartı ve masa düzeni"),
    ],
  },
  {
    slug: "402-pizza", name: "402 Pizza", place: "Üçyol", category: "Restoran",
    summary: "Konseptten son dokunuşa, üç haftada anahtar teslim.",
    metin: [
      "Bazı markalar yalnızca lezzetiyle değil, hissettirdiği atmosferle de akılda kalır. 402 Pizza'nın enerjisini tek bir harekete indirdik: duvarı bıçak gibi kesen kırmızı bir dilim ve kenarından sızan ışık.",
      "Renkten malzemeye, aydınlatmadan en küçük detaya kadar her kararı markayı destekleyecek şekilde kurguladık. Konsept, proje, uygulama ve saha kontrolü bizdeydi; şube üç haftada açılışa hazırdı.",
    ],
    kapsam: ["Konsept tasarım", "Uygulama projesi", "Anahtar teslim uygulama", "Kontrolörlük"],
    sure: "3 haftada teslim",
    tamKare: true,
    gorseller: [
      g("402-pizza", 1600, 1200, "402 Pizza'da kırmızı tezgâh, tavan ışıklığı ve neon yazılar"),
      g("402-pizza-kirmizi", 1200, 1600, "402 Pizza'da kırmızı duvar dilimi, dikey PIZZA yazısı ve tavan ışıklığı"),
      g("402-pizza-duvar", 1200, 1600, "402 Pizza'da dikey kırmızı PIZZA yazısı, ışıklı duvar dilimi ve neon pizza"),
      g("402-pizza-tezgah", 1600, 1200, "402 Pizza'da kırmızı tezgâh, menü ekranları ve neon yazılar"),
      g("402-pizza-neon", 1200, 1600, "402 Pizza'da neon yazı ve pencere önündeki oturma alanı"),
      g("402-pizza-teras", 1200, 1600, "402 Pizza dış oturma alanında tente altında masalar"),
      g("402-pizza-teras-tente", 1200, 1600, "402 Pizza dış mekânında tente altında sıralanan masalar"),
      g("402-pizza-cephe", 1600, 1200, "402 Pizza Üçyol cephesinde kırmızı tabela ve dış masalar"),
      g("402-pizza-gece", 1600, 900, "402 Pizza'nın gece cephesi, ışıklı tabela ve dış oturma"),
      g("402-pizza-lavabo", 1200, 1600, "402 Pizza tuvaletinde turuncu dolaplı lavabo ve oval ışıklı ayna"),
      g("402-pizza-wc", 1200, 1600, "402 Pizza tuvaletinde lavabo, asma klozet ve yuvarlak ışıklı ayna"),
      g("402-pizza-tabela", 1200, 1600, "402 Pizza'nın dairesel yol tabelası"),
    ],
  },
  {
    slug: "betul-organizasyon", name: "Betül Organizasyon davet evi", place: "Yalova", category: "Davet salonu",
    summary: "Beyaz tonlarda, tasarımı ve uygulaması bize ait bir davet salonu.",
    metin: [
      "Her hafta başka bir davete dönüşen bir salon. Bu yüzden duvarları sakin tuttuk; rengi çiçeklere, örtülere ve ışığa bıraktık.",
      "Çıtalı duvar panelleri ve cam küre aplikler uzun salona ritim veriyor. Sıcak ışık, beyaz mekânı akşam bal rengine çeviriyor.",
    ],
    kapsam: ["İç mimari tasarım", "3D görselleştirme", "Uygulama"],
    gorseller: [
      g("yalova", 1800, 1200, "Yalova davet evi: beyaz sandalyeli uzun masalarla hazırlanmış salon"),
      g("yalova-cizim", 1536, 969, "Yalova davet salonunun üç boyutlu çizimi: çıtalı duvarlar ve aplikler", true),
      g("yalova-masa", 2000, 1333, "Yalova davet evinde duvar aplikleri boyunca uzanan masa"),
      g("yalova-aplik", 1333, 2000, "Yalova davet evinde çıtalı duvar panelinde cam küre aplikler"),
      g("yalova-mum", 1333, 2000, "Yalova davet evinde mumlar ve altın kenarlı tabaklarla kurulmuş masa"),
      g("yalova-cizim-2", 1536, 1024, "Yalova davet evinde nikâh köşesi ve lamelli duvarın üç boyutlu çizimi", true),
    ],
  },
  {
    slug: "bayrakli-konut", name: "Bayraklı konut", place: "Bayraklı", category: "Konut",
    summary: "Kendi tarzı olan bir müşterimiz için, onun imzasını taşıyan bir ev.",
    metin: [
      "Kendi tarzı olan, ne istediğini bilen ve zevkiyle tasarım sürecimize ilham veren bir müşterimiz vardı. Yeşil koltuğu, zebra desenli halısı ve koyu damarlı masasıyla salon onun karakterini taşıyor; açık duvarlar ve ahşap zemin dengeyi kuruyor.",
      "Mutfakta krem kapakları, pirinç kulpları ve zeytin yeşili seramikleri bir araya getirdik. Banyoda yeşil seramik ve dolaylı ışıkla aynı dili sürdürdük, yatak odasında ışıklı pembe nişi öne çıkardık. Çünkü bizce en güzel mekânlar, içinde yaşayanların imzasını taşıyanlardır.",
    ],
    kapsam: ["İç mimari tasarım", "Anahtar teslim uygulama"],
    tamKare: true,
    gorseller: [
      g("projeler/bayrakli-konut/03-salon", 1600, 900, "İzmir iç mimar Büşra Taştan'ın tasarladığı Bayraklı konut salonu: yeşil koltuk, mermer masa ve zebra desenli halı"),
      g("projeler/bayrakli-konut/01-mutfak", 1086, 1448, "Bayraklı konutta krem mutfak dolapları, yeşil seramik ve pirinç kulplar"),
      g("projeler/bayrakli-konut/04-yatak-odasi", 1086, 1448, "Bayraklı konutta pembe tonlu aydınlatmalı nişli yatak odası"),
      g("projeler/bayrakli-konut/02-banyo-lavabo", 1086, 1448, "Bayraklı konutta yeşil seramikli banyo lavabo alanı"),
      g("projeler/bayrakli-konut/05-dus-alani", 1086, 1448, "Bayraklı konutta yeşil seramik detaylı duş alanı"),
      g("projeler/bayrakli-konut/06-banyo-genel", 1086, 1448, "Bayraklı konutta banyo dolapları, lavabo ve dolaylı aydınlatma"),
    ],
  },
  {
    slug: "homer-optik", name: "Homer Optik", place: "Alsancak", category: "Mağaza",
    summary: "Antik Yunan esintisini bugünün yalın çizgileriyle buluşturan bir optik mağazası.",
    metin: [
      "Antik Yunan'ı bugüne taşımak istedik. Sütunları, büstleri ve taş dokuyu yalın mobilya çizgileriyle yan yana getirdik.",
      "Sıcak aydınlatma ve gizli LED'lerle malzemelerin dokusunu öne çıkardık. Organik formlu nişler gözlükleri birer buluntu gibi sergiliyor.",
    ],
    kapsam: ["İç mimari tasarım", "Uygulama"],
    tamKare: true,
    gorseller: [
      g("projeler/homer-optik/01-salon-genel", 1500, 2000, "Homer Optik satış alanında ahşap mobilyalar, gözlük sergileri ve klasik sütun"),
      g("projeler/homer-optik/02-cephe", 1086, 1448, "Homer Optik mağazasının sokaktan görünen cephesi"),
      g("projeler/homer-optik/03-sergi-alani", 1500, 2000, "Homer Optik'te gözlük sergileme alanı ve taş dokulu duvarlar"),
      g("projeler/homer-optik/04-magaza-genel", 1500, 2000, "Homer Optik'te organik nişler, ahşap raflar ve merkezi satış alanı"),
      g("projeler/homer-optik/05-aydinlatma-detayi", 1500, 2000, "Homer Optik'te tavandaki lineer aydınlatma detayları"),
      g("projeler/homer-optik/07-cephe-aydinlatma", 1500, 2000, "Mağaza girişinde vitrin ve tavan aydınlatması"),
      g("projeler/homer-optik/08-vitrin", 1500, 2000, "Homer Optik vitrininde gözlükler ve klasik büst sergilemesi"),
      g("projeler/homer-optik/10-sergi-detayi", 1500, 2000, "Gözlük sergileme alanındaki ışıklı raf ve taş yüzey detayı"),
      g("projeler/homer-optik/11-zemin-detayi", 1500, 2000, "Homer Optik'te parlak zemin ve aydınlatma yansımaları"),
      g("projeler/homer-optik/12-zemin-ve-aydinlatma", 1500, 2000, "Mağaza geçiş alanında zemin, raflar ve aydınlatma"),
      g("projeler/homer-optik/14-sergi-ve-raf", 1500, 2000, "Ahşap raflarda gözlük sergileme ve mağaza koridoru"),
      g("projeler/homer-optik/15-oncesi-01", 1500, 2000, "Homer Optik uygulama öncesi tavan ve mekan görünümü"),
      g("projeler/homer-optik/16-oncesi-02", 1500, 2000, "Homer Optik uygulama öncesi aydınlatma ve tavan görünümü"),
      g("projeler/homer-optik/17-oncesi-03", 1500, 2000, "Homer Optik uygulama öncesi mağaza alanı"),
    ],
  },
  {
    slug: "dentanoya", name: "DentaNoya", place: "Bornova", category: "Klinik",
    summary: "Sıcak bir karşılama, şeffaf klinik odaları ve yalın detaylarla bir diş polikliniği.",
    metin: [
      "Bir klinikte ilk izlenim bekleme alanında oluşur. Yuvarlak hatlı koltuklar, gizli ışık ve cam bölmelerle hastaneden çok lobiye benzeyen bir karşılama kurduk.",
      "Tek bir plan üzerinden farklı malzeme ve tasarım alternatifleri geliştirdik. Her birinde hijyeni, işlevi ve mekânın nasıl algılandığını gözettik.",
    ],
    kapsam: ["İç mimari tasarım", "Ruhsat projesi", "Danışmanlık"],
    tamKare: true,
    gorseller: [
      g("projeler/dentanoya/03-karsilama", 1086, 1388, "DentaNoya diş polikliniğinde karşılama bankosu, bekleme alanı ve cam bölmeler"),
      g("projeler/dentanoya/09-giris-ve-karsilama", 1086, 1448, "DentaNoya girişinde danışma bankosu ve cam toplantı alanı"),
      g("projeler/dentanoya/08-bekleme-alani", 1086, 1448, "DentaNoya bekleme alanı, danışma bankosu ve ışıklı tavan"),
      g("projeler/dentanoya/01-ikram-alani", 1086, 1448, "DentaNoya'da ikram alanı ve pirinç detaylı sarkıt aydınlatma"),
      g("projeler/dentanoya/02-klinik-koridoru", 1086, 1448, "DentaNoya klinik koridorunda cam kapılar ve lineer aydınlatma"),
      g("projeler/dentanoya/06-yonlendirme", 1086, 1448, "DentaNoya yönlendirme panosu ve ışıklı organik nişler"),
      g("projeler/dentanoya/04-klinik-odasi", 941, 1672, "DentaNoya'da doğal ışık alan diş kliniği odası"),
      g("projeler/dentanoya/05-klinik-detayi", 941, 1672, "DentaNoya klinik odasında tedavi ünitesi ve aydınlatma"),
      g("projeler/dentanoya/07-klinik-genel", 941, 1672, "DentaNoya'da cam bölmeli klinik odası"),
    ],
    video: { src: "/img/projeler/dentanoya/mekan-turu.mp4", poster: "/img/projeler/dentanoya/03-karsilama.jpg", alt: "DentaNoya klinik mekân turu" },
  },
  {
    slug: "simge-restoran", name: "Simge Restoran, fasıl katı", category: "Restoran",
    summary: "Mekânın ruhunu bozmadan yenilediğimiz bir üst kat.",
    metin: [
      "Oturmuş bir restoranda en büyük risk, mekânı tanınmaz hâle getirmektir. Taş duvarı koruduk, karşısına koyu lambri ve ışıklı şişe rafları koyduk.",
    ],
    kapsam: ["İç mimari tasarım", "Uygulama"],
    gorseller: [g("simge", 640, 800, "Simge Restoran'da aydınlatılmış raflar ve taş duvar")],
  },
  {
    slug: "sushi-restorani", name: "Pop’n Sushi", category: "Restoran",
    summary: "Endüstriyel detaylar, sıcak ahşap ve Japon kültüründen ilham alan dokunuşlar.",
    metin: [
      "Endüstriyel detayları, sıcak ahşap dokuları ve Japon kültüründen ilham alan dokunuşları modern bir çizgide bir araya getirdik. Açık mutfağı mekânın merkezine aldık.",
      "Fuji Dağı, turnalar ve bambu illüstrasyonları duvarda hikâyeyi anlatıyor. Uzun ahşap tezgâhlar ve serbest masalarla farklı oturma biçimleri kurduk.",
    ],
    kapsam: ["İç mimari tasarım", "Projelendirme", "Anahtar teslim uygulama"],
    tamKare: true,
    gorseller: [
      g("projeler/pop-n-sushi/01-salon-genel", 1086, 1448, "Pop’n Sushi salonu, açık mutfak ve Fuji dağı duvar illüstrasyonu"),
      g("projeler/pop-n-sushi/02-cephe", 1500, 2000, "Pop’n Sushi restoranının sokak cephesi"),
      g("projeler/pop-n-sushi/03-fuji-duvari", 1086, 1448, "Fuji dağı ve bambu duvar illüstrasyonu önünde restoran oturma alanı"),
      g("projeler/pop-n-sushi/04-karsilama-ve-oturma", 1086, 1448, "Pop’n Sushi’de taş dokulu karşılama bankosu ve oturma alanı"),
      g("projeler/pop-n-sushi/05-urun-raflari", 1086, 1448, "Açık mutfak yanında ürün rafları ve ahşap oturma alanı"),
      g("projeler/pop-n-sushi/06-karsilama-detayi", 1086, 1448, "Taş dokulu karşılama bankosu detayı"),
      g("projeler/pop-n-sushi/07-pencere-onu", 1500, 2000, "Pencere önünde uzun ahşap masa ve siyah sandalyeler"),
      g("projeler/pop-n-sushi/08-salon-ve-fuji", 1086, 1448, "Pop’n Sushi salonunda Fuji dağı, turna ve bambu illüstrasyonları"),
      g("projeler/pop-n-sushi/10-aydinlatma-detayi", 1500, 2000, "Ray spot aydınlatma ve tavan vantilatörü detayı"),
      g("projeler/pop-n-sushi/11-tavan-vantilatorleri", 1500, 2000, "Pop’n Sushi tavanında siyah vantilatörler ve spotlar"),
      g("projeler/pop-n-sushi/12-duvar-dokusu", 1500, 2000, "Restoranda kullanılan dokulu duvar kaplaması"),
    ],
  },
  {
    slug: "sefin-evi", name: "Bir şefin evi", category: "Konut",
    summary: "Bir şefin ihtiyaçlarına göre şekillenen, özel bir yaşam alanı.",
    metin: [
      "Banyodaki merdiven boşluğu bir dezavantajdı, onu tasarımın en karakteristik detayına dönüştürdük. Oval formla alanın sertliğini yumuşattık, yüzeye mermer görünümlü dekoratif boya uyguladık.",
      "Mutfakta şefin çalışma alışkanlıklarını, ekipmanlarını ve geniş depolama ihtiyacını merkeze aldık. Ortaya sade ve zamansız bir mutfak çıktı.",
    ],
    kapsam: ["İç mimari tasarım", "Uygulama"],
    gorseller: [g("sef-evi", 600, 1060, "Şefin evinde oval duvarlı banyo, siyah çerçeveli duş ve beyaz lavabo")],
  },
  {
    slug: "store-yatirim", name: "Store Yatırım ofisi", category: "Ofis", render: true,
    summary: "Bahçe içinde, ahşap kaplı bir ofis için üç boyutlu tasarım.",
    metin: [
      "Yeşilin içinde tek katlı bir ofis. Dışarıdaki ahşabı karşılama bankosuna ve duvarlara taşıdık, toplantı masasını bahçeye çevirdik.",
    ],
    kapsam: ["Konsept tasarım", "3D görselleştirme"],
    gorseller: [
      g("store-karsilama", 1536, 1024, "Store Yatırım ofisi çizimi: ahşap lamelli karşılama bankosu ve halka sarkıt", true),
      g("store-toplanti", 1536, 1024, "Store Yatırım ofisi çizimi: bahçeye bakan toplantı ve yönetici alanı", true),
      g("store-calisma", 1536, 1024, "Store Yatırım ofisi çizimi: iki kişilik çalışma alanı ve çizgisel sarkıtlar", true),
      g("store-bahce", 1536, 1024, "Store Yatırım ofisi çizimi: ahşap kaplı ofisin bahçe terası", true),
    ],
  },
  {
    slug: "eczane", name: "Eczane tasarımı", category: "Mağaza", render: true,
    summary: "Bol raf, net düzen, ferah bir eczane.",
    metin: [
      "Bir eczanede aradığınızı kolayca bulmanız, rafın güzelliğinden önce gelir. Kategorileri kapıdan okunacak şekilde yerleştirdik; slot raflar ürüne göre yeniden ayarlanabiliyor.",
    ],
    kapsam: ["Konsept tasarım", "3D görselleştirme"],
    gorseller: [
      g("eczane-2", 1536, 1024, "Eczane tasarımı çizimi: ahşap lamelli banko ve kategorilere ayrılmış raflar", true),
      g("eczane-3", 1536, 1024, "Eczane tasarımı çizimi: girişten görünüm", true),
      g("eczane", 1024, 1024, "Eczane tasarımı çizimi: ahşap raflı alternatif", true),
    ],
  },
  {
    slug: "gumuldur-villa", name: "Gümüldür villa", place: "Gümüldür", category: "Konut", render: true,
    summary: "İki katlı bir ev için farklı malzeme alternatifleri.",
    metin: [
      "Aynı yaşam kurgusu, farklı karakterler. Malzeme, doku ve detay seçimleriyle alternatifler geliştirdik; ev sahibi karar vermeden önce hepsini üç boyutlu olarak yan yana gördü.",
    ],
    kapsam: ["Konsept tasarım", "3D görselleştirme"],
    gorseller: [g("gumuldur", 640, 360, "Gümüldür villa çizimi: ahşap detaylı, şömineli salon", true)],
  },
  {
    slug: "kusadasi-yazlik", name: "Kuşadası yazlık", place: "Kuşadası", category: "Konut", render: true,
    summary: "Denizin mavisinden ilham alan ferah bir yazlık.",
    metin: [
      "Ferahlığı, doğal ışığı ve sakin yaşam hissini öne aldık. Duvar resmini ve tabloları denizin mavisinden seçtik, gerisini kum rengine bıraktık.",
    ],
    kapsam: ["Konsept tasarım", "3D görselleştirme"],
    gorseller: [g("kusadasi", 640, 305, "Kuşadası yazlık çizimi: deniz manzaralı açık renkli salon", true)],
  },
];

/** Sütun sırası: hizmetler tablosu. */
export const kalemler = ["Yerinde inceleme", "Yerleşim planı", "3D görseller", "Teknik çizimler", "Malzeme ve mobilya seçimi", "Uygulama", "Saha kontrolü"] as const;

export const services = [
  { id: "proje", title: "İç mimari proje", text: "Mekânınızı yerinde inceler; yerleşim planını, 3D görselleri, teknik çizimleri ve malzeme listesini hazırlarım.", kime: "Uygulamayı kendi ustasıyla yapacaklara.", var: [1, 1, 1, 1, 1, 0, 0] },
  { id: "anahtar-teslim", title: "Anahtar teslim uygulama", text: "Tasarımı da uygulamayı da biz üstleniriz. Siz şantiyeyle uğraşmaz, mekânınızı bitmiş olarak teslim alırsınız.", kime: "Şantiyeyle uğraşmak istemeyenlere.", var: [1, 1, 1, 1, 1, 1, 1] },
  { id: "kontrol", title: "Kontrolörlük", text: "Ustanız hazırsa sahaya gelir; ölçüyü, malzemeyi ve iş sırasını projeyle karşılaştırır, sapmayı size bildiririm.", kime: "Projesi ve ustası hazır olanlara.", var: [1, 0, 0, 0, 0, 0, 1] },
  { id: "danismanlik", title: "Hızlı danışmanlık", text: "Küçük dokunuşlarla büyük fark yaratmak mümkün. Yerleşimi, mobilyayı, aydınlatmayı ve aksesuarları birlikte seçeriz.", kime: "Yeni evine taşınanlara.", var: [0, 1, 0, 0, 1, 0, 0] },
  { id: "uzaktan", title: "Uzaktan proje", text: "İzmir dışındaysanız tasarımı çevrim içi, adım adım birlikte yürütürüz.", kime: "Başka şehirde yaşayanlara.", var: [0, 1, 1, 1, 1, 0, 0] },
];

export const sorular = [
  { s: "İzmir'de iç mimarlık projesi hangi aşamalardan oluşur?", c: "Önce ihtiyaçlarınızı dinliyoruz. Ardından keşif ve ölçü, konsept tasarım, 3D görselleştirme, teknik proje ve detaylar, uygulama ve kontrollükle ilerliyoruz." },
  { s: "Anahtar teslim tadilat ile yalnızca proje hizmeti arasındaki fark nedir?", c: "Yalnızca proje isterseniz çizimleri ve malzeme listesini alır, uygulamayı kendi ekibinizle yürütürsünüz. Anahtar teslimde tasarımın yanında satın alma, usta koordinasyonu ve saha kontrolünü de biz yürütürüz." },
  { s: "İç mimarlık projesi için ilk görüşmeye ne getirmeliyim?", c: "Mekânın yaklaşık metrekaresi, fotoğrafları, varsa kat planı, hedef başlangıç tarihi ve beğendiğiniz örnekler ilk görüşme için yeter." },
  { s: "Uygulama başlamadan önce tasarımı görebilir miyim?", c: "Evet. Kapsama göre üç boyutlu görseller ve teknik çizimler hazırlarız. Malzeme, mobilya ve aydınlatma kararını uygulamadan önce birlikte netleştiririz." },
  { s: "tastandesign İzmir dışında da çalışıyor mu?", c: "Evet. İzmir dışındaki tasarım süreçlerini çevrim içi yürütüyoruz. Uygulama kapsamını ise projenin konumuna ve ihtiyacına göre birlikte konuşuruz." },
  { s: "Teklif için hangi metrekareyi yazmalıyım?", c: "Net alanı biliyorsanız onu, bilmiyorsanız tapudaki brüt alanı yazın ve hangisi olduğunu belirtin. Kesin metrajı keşifte aldığım ölçüden çıkarırım." },
  { s: "Uzaktan projede ölçüyü kim alır?", c: "Siz ya da güvendiğiniz bir usta alır. Hangi ölçüler gerektiğini ben söylerim, çizime başlamadan birlikte kontrol ederiz." },
  { s: "tastandesign ofisi nerede?", c: "Ofisimiz Folkart Towers A Kule, kat 28, Bayraklı, İzmir'de. İzmir iç mimarlık işlerinde keşfi yerinde yaparız." },
];

/** Ana sayfadaki sorular. Hizmetler sayfasındakilerle tekrar etmez. */
export const anaSorular = [
  { s: "İzmir'de iç mimar ne iş yapar?", c: "İç mimar; mekânın yerleşim planını, malzeme, mobilya ve aydınlatma kararlarını ve uygulama çizimlerini hazırlar. Ben İzmir'de isteyene yalnızca projeyi teslim ediyorum, isteyene ekibimle uygulamayı da yapıyorum." },
  { s: "İzmir iç mimarlık fiyatları neye göre belirlenir?", c: "Fiyatı metrekare, mekânın mevcut durumu, istenen hizmet ve malzeme seçimi belirler. Bu yüzden mekânınızı görmeden kesin fiyat söylemem. Kapsamı keşif ve ölçüden sonra yazarım." },
  { s: "Bir iç mimarlık projesi ne kadar sürer?", c: "Süre, kapsama ve mekânın durumuna göre değişir. Örneğin Üçyol'daki 402 Pizza'yı konseptten son dokunuşa üç haftada anahtar teslim tamamladık. Sizin takviminizi keşiften sonra birlikte konuşuruz." },
  { s: "İzmir'in hangi semtlerinde çalışıyorsunuz?", c: "Bitmiş işlerim Bayraklı, Bornova, Alsancak, Güzelyalı, Güzelbahçe ve Üçyol'da. İzmir'in diğer ilçelerindeki projelerde de keşfi yerinde yaparım." },
  { s: "İzmir iç mimar arayışında nelere bakmalıyım?", c: "Bitmiş işlerin fotoğraflarına, kapsamın yazılı olup olmadığına, 3D görsel ile teknik çizimin birlikte verilip verilmediğine ve sahayı kimin takip edeceğine bakın. Bir de sizi gerçekten dinleyip dinlemediğine; eviniz mimarınıza değil, size benzemeli." },
];

export const steps = [
  { title: "Ön görüşme", text: "Önce sizi dinlerim: ihtiyaçlarınızı, beklentilerinizi, alışkanlıklarınızı ve bütçenizi.", not: "İhtiyaç analizi bu aşamada başlar." },
  { title: "Keşif ve ölçü", text: "Mekânınıza gelir; duvar, tavan, kapı, pencere ve tesisat noktalarının ölçüsünü alırım.", not: "Doğru ölçü, doğru tasarımın temelidir." },
  { title: "Konsept tasarım", text: "Renk, malzeme, mobilya ve ışıkla mekânınızın tasarım dilini kurarım.", not: "Mekânın kimliği bu aşamada şekillenir." },
  { title: "3D görselleştirme", text: "Mekânınızın bitmiş hâlini uygulamadan önce gerçekçi 3D görsellerle gösteririm.", not: "Kararı görerek verirsiniz." },
  { title: "Teknik proje ve detaylar", text: "Onayladığınız tasarıma göre plan, elektrik, tavan, mobilya ve uygulama detaylarını hazırlarım.", not: "Tasarımın uygulanabilir olması için teknik detaylar şarttır." },
  { title: "Uygulama ve kontrollük", text: "Uygulama boyunca sahayı takip eder, ustaları projeye göre yönlendiririm.", not: "Ne çizdiysek onun çıkmasını isterim." },
];

/** Hizmetler sayfası: ölçüden teslime kadar işin nasıl izlendiği. Sıklık, süre ve garanti sözü içermez. */
export const olcuVeTakip = [
  { title: "Ölçü", text: "Duvarları, tavan yüksekliğini, kapı ve pencereleri, kolon ve kirişleri, su, gider ve elektrik noktalarını yerinde ölçerim. Kat planınız olsa da ölçüyü doğrularım.", yazi: "izmir-kesif-ve-olcu", bag: "Keşif ve ölçü rehberi" },
  { title: "Metrekare ve metraj", text: "Yerleşimi net alana göre çizerim. Zemin, duvar ve tavanı metrekareyle, süpürgelik ve tezgâhı metreyle, kapı ve armatürü adetle hesaplarız.", yazi: "izmir-tadilat-metrekare-hesabi", bag: "Metrekare hesabı rehberi" },
  { title: "Kapsam ve teklif", text: "Ne yapılacağını, hangi malzemeyle yapılacağını ve neyin hariç olduğunu keşiften sonra kalem kalem yazarım.", yazi: "izmir-tadilat-teklifi-karsilastirma", bag: "Teklif karşılaştırma rehberi" },
  { title: "İş takibi", text: "İş sırasını ve siparişleri birlikte planlar, sahadaki işi çizimle karşılaştırırım. Duvar ya da zemin kapanmadan altındaki tesisata bakılır.", yazi: "izmir-tadilat-is-takibi", bag: "İş takibi rehberi" },
  { title: "Değişiklik ve izin", text: "Yolda bir değişiklik gerekirse bedelini ve takvime etkisini iş yapılmadan konuşuruz. Duvar ya da ıslak hacim değişiyorsa izin durumuna önce bakılır.", yazi: "izmir-tadilat-izni", bag: "Tadilat izni rehberi" },
] as const;

/** Ana sayfadaki kısa süreç. Altı adımlı ayrıntısı hizmetler sayfasında. */
export const kisaSurec = [
  { title: "Ön görüşme", text: "Önce sizi dinlerim: ihtiyacınızı, alışkanlıklarınızı, bütçenizi." },
  { title: "Keşif ve ölçü", text: "Mekânınızı yerinde görür, ölçüsünü alır, kapsamı yazarım." },
  { title: "Tasarım ve 3D", text: "Alternatifleri hazırlar, bitmiş hâlini size üç boyutlu gösteririm." },
  { title: "Teknik proje", text: "Plandan elektriğe, tavandan mobilyaya her detayı çizerim." },
  { title: "Uygulama", text: "Sahayı takip ederim. Anahtar teslimde mekânınızı bitmiş alırsınız." },
];

export const bitmisIsler = projects.filter((p) => !p.render);
export const cizimIsler = projects.filter((p) => p.render);

/** Sitede yayımlanan teslim yaklaşımı. Süre, fiyat veya ruhsat sonucu sözü içermez. */
export const teslimYaklasimi = [
  { title: "Kapsam", text: "İşin kapsamını keşif ve ölçüden sonra yazarım. Ne yapılacağı orada netleşir." },
  { title: "Süre ve bedel", text: "Mekânınızı görmeden kesin süre ya da fiyat söylemem." },
  { title: "Teslim", text: "Anahtar teslim işte, konuştuğumuz kapsam bitince mekânı teslim ediyoruz. Eksik kalan kalemi teslimden önce kapatıyoruz." },
  { title: "Ruhsat", text: "Ruhsat sonucu ilgili kurumun kararına bağlıdır. Süre ya da sonuç için söz vermem." },
] as const;

/** proje: yorumun ait olduğu iş. Eşleşme müşteriden doğrulanınca slug yazılır, ana sayfada fotoğrafı görünür. */
export const reviews: { text: string; by: string; proje?: string }[] = [
  { text: "Sabırla bizleri dinleyip, anlayıp, doğru çizimler ile uygulamayı bitirip güzel evimizi bize teslim ettiği için Büşra Taştan'a teşekkürlerimizi sunuyoruz.", by: "Jale ve Mert Erenler" },
  { text: "Bana en güzel evi yaptığı için, hayallerimi malzemelere ve ürünlere aktardığı için Büşra Taştan'a ve ekibine çok teşekkür ediyorum.", by: "Barış Balcı" },
  { text: "tastandesign ekibine ve Büşra Taştan'a göstermiş olduğu özveri ve işini eksiksiz teslim etmesinden dolayı sonsuz teşekkürlerimizi iletiyoruz.", by: "Açar Ailesi" },
];
