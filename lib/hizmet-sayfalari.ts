export type HizmetSoru = { s: string; c: string };

export type HizmetSayfasi = {
  slug: string;
  ad: string;
  title: string;
  description: string;
  h1: string;
  ozet: string;
  metin: string[];
  surec: { title: string; text: string }[];
  projeler: string[];
  blog: string;
  sorular: HizmetSoru[];
};

export const hizmetSayfalari: HizmetSayfasi[] = [
  {
    slug: "anahtar-teslim-tadilat",
    ad: "Anahtar teslim tadilat",
    title: "İzmir anahtar teslim tadilat",
    description: "İzmir'de anahtar teslim tadilat: proje, satın alma, uygulama ve saha kontrolünü aynı ekipte yürütürüz. Bitmiş mekân örnekleriyle süreç.",
    h1: "İzmir anahtar teslim tadilat",
    ozet: "Tasarımı da uygulamayı da biz üstleniriz. Siz her ustayla ayrı ayrı uğraşmaz, mekânınızı konuştuğumuz kapsam bitince teslim alırsınız.",
    metin: [
      "Anahtar teslim işte tasarım ile şantiyeyi ayırmayız. Keşif, çizim, malzeme seçimi, usta koordinasyonu ve saha kontrolü aynı yerden yürür. Her ustayla ayrı ayrı muhatap olmazsınız.",
      "Yalnızca proje isterseniz çizimleri alır, uygulamayı kendi ekibinizle yaparsınız. Anahtar teslimde satın alma ve uygulama da kapsamdadır. Hangisinin size uyduğunu ilk görüşmede ayırırız.",
      "Süre mekâna, ruhsata ve malzeme tedarikine göre değişir. Keşif olmadan kesin süre veya fiyat söylemeyiz. 402 Pizza şubesinde konseptten açılışa kadar olan iş üç haftada bitti; bu, o işin süresi, her tadilatın süresi değil.",
    ],
    surec: [
      { title: "Ön görüşme", text: "İhtiyaç, kullanım ve hedef tarihi dinleriz. Kapsamın anahtar teslim olup olmadığını burada netleştiririz." },
      { title: "Keşif ve ölçü", text: "Mekânı yerinde inceleriz. Korunacak işler, tesisat ve ölçü çizimden önce çıkar." },
      { title: "Proje ve 3D", text: "Yerleşim, malzeme ve aydınlatmayı konuşuruz. Uygulamadan önce mekânın bitmiş hâlini görürsünüz." },
      { title: "Uygulama", text: "Satın alma, ustalar ve saha sırası projeye göre yürür. Sapma varsa yerinde düzeltiriz." },
      { title: "Teslim", text: "Konuşulan kapsam bitince mekânı teslim ederiz. Eksik kalan kalemi teslimden önce kapatırız." },
    ],
    projeler: ["402-pizza", "bayrakli-konut", "sushi-restorani", "guzelbahce-studyo"],
    blog: "izmir-anahtar-teslim-tadilat",
    sorular: [
      { s: "Anahtar teslim tadilatta ne teslim edilir?", c: "Kapsamda yazdığımız proje, uygulama ve saha kontrolü biter. Konuşulan işler tamamlanınca mekânı teslim ederiz." },
      { s: "Uygulamayı kendi ustamla yaptırabilir miyim?", c: "Evet. O durumda iç mimari proje alırız; isterseniz kontrolörlüğü ayrıca konuşuruz." },
      { s: "Keşiften önce fiyat verilir mi?", c: "Hayır. Ölçü, mevcut durum ve malzemeyi görmeden kesin rakam söylemeyiz." },
    ],
  },
  {
    slug: "villa-ic-mimarlik",
    ad: "Villa iç mimarlığı",
    title: "İzmir villa iç mimarlığı",
    description: "İzmir villa iç mimarlığında kat ilişkisi, merdiven ve dış mekân bağını daireden önce planlarız. Villa işimiz Gümüldür için hazırladığımız 3D çalışmadır.",
    h1: "İzmir villa iç mimarlığı",
    ozet: "Villada önce katları, merdiveni ve bahçeyi birlikte düşünürüm. Kararı, uygulama başlamadan çizim ve 3D ile sizinle netleştiririm.",
    metin: [
      "Villa iç mimarlığı, daire tadilatından daha erken plan ister. Giriş, merdiven, ıslak hacimler ve dışarıya açılan odalar birbirine bağlıdır. Bir kattaki karar, diğer katın dolaşımını bozabilir.",
      "Burada paylaştığımız villa işi Gümüldür villadır. Henüz tasarım aşamasında; aynı plan için farklı malzeme alternatiflerini yan yana koyduk. Bitmiş villa fotoğrafı değil, 3D çizim.",
      "Güzelbahçe stüdyo, Bayraklı konut ve şefin evi daire ve stüdyo işlerimiz. Villa sayfasında örnek diye koymuyoruz. Kuşadası yazlığımız ayrı bir kullanım biçimi; o da 3D çalışma.",
    ],
    surec: [
      { title: "Ön görüşme", text: "Kaç kat kullanıldığını, kimlerin yaşadığını ve dış mekânla bağı konuşuruz." },
      { title: "Keşif", text: "Plan, kot farkı, merdiven ve mevcut tesisatı yerinde okuruz." },
      { title: "Yerleşim", text: "Katları birlikte çözeriz. Depolama, ıslak hacim ve geçişler mobilyadan önce oturur." },
      { title: "3D ve malzeme", text: "Alternatifleri yan yana görürsünüz. Gümüldür villada karar bu karşılaştırmayla ilerledi." },
      { title: "Uygulama kapsamı", text: "Proje teslimi ile anahtar teslim uygulamayı ayrı seçeriz. Kapsamı keşiften sonra yazarız." },
    ],
    projeler: ["gumuldur-villa"],
    blog: "izmir-villa-ic-mimarlik",
    sorular: [
      { s: "Sitede uygulanmış villa örneği var mı?", c: "Hayır. Gümüldür villayı 3D çizim olarak paylaşıyoruz. Bitmiş konut fotoğraflarımız daire ve stüdyo işleri." },
      { s: "Villa projesinde önce ne çözülür?", c: "Kat ilişkisi, merdiven, ıslak hacimler ve dışarıyla bağ. Mobilya ve kaplama bu yerleşimden sonra gelir." },
      { s: "İzmir dışında villa çizilir mi?", c: "Tasarımı çevrim içi de yürütürüz. Uygulama kapsamını yapının konumuna göre ayrıca konuşuruz." },
    ],
  },
  {
    slug: "restoran-tasarimi",
    ad: "Restoran tasarımı",
    title: "İzmir restoran tasarımı",
    description: "İzmir restoran tasarımında misafir yolu, servis ve marka birlikte kurulur. 402 Pizza, Simge Restoran ve sushi restoranı örnekleri.",
    h1: "İzmir restoran tasarımı",
    ozet: "Bir restoran, lezzeti kadar atmosferiyle de akılda kalır. Salonu, mutfak çıkışını ve kasayı aynı planda çözer, markanızı mekâna taşırım.",
    metin: [
      "Restoran tasarımında müşterinin oturduğu yer ile servisin geçtiği yer çakışırsa salon sıkışır. Masa düzeni, mutfak kapısı ve bekleme alanını birlikte çizeriz.",
      "402 Pizza'da duvarı kesen kırmızı dilim ve kenarından sızan ışık markanın tek hareketidir. Simge Restoran'da mevcut taş duvarı koruduk, karşısına koyu lambri getirdik. Sushi restoranında açık mutfağı sahne, uzun tezgâhı en iyi koltuk olarak ele aldık.",
      "Açılış tarihi sabitse uygulama sırasını buna göre kurarız. Zemin ve elektrik, mobilyadan önce bitmiş olmalıdır.",
    ],
    surec: [
      { title: "Marka ve kullanım", text: "Kimlerin geldiğini, servis biçimini ve açılış tarihini konuşuruz." },
      { title: "Keşif", text: "Mutfak, baca, ıslak hacim ve mevcut taşıyıcıları yerinde görürüz." },
      { title: "Akış planı", text: "Misafir, servis ve kasa yollarını ayırırız. Masa sayısı bu akıştan sonra netleşir." },
      { title: "3D ve malzeme", text: "Işık, oturma ve yüzeyleri uygulama öncesi görürsünüz. Temizlik, açık mutfakta tasarımın parçasıdır." },
      { title: "Uygulama", text: "Açılışa yetişecek sırayı kurarız. 402 Pizza'da konsept, proje, uygulama ve kontrol birlikte yürüdü." },
    ],
    projeler: ["402-pizza", "simge-restoran", "sushi-restorani"],
    blog: "izmir-restoran-tasarimi",
    sorular: [
      { s: "Restoran projesinde ilk bakılan şey nedir?", c: "Misafir yolu ile servis yolunun çakışıp çakışmadığı. Masa düzeni bundan sonra gelir." },
      { s: "Mevcut bir restoran yenilenebilir mi?", c: "Evet. Simge Restoran'da mekânın kimliğini koruyarak üst katı yeniledik." },
      { s: "Açılış tarihi tasarıma girer mi?", c: "Evet. Tarih sabitse zemin, elektrik ve mobilya sırasını buna göre kurarız." },
    ],
  },
  {
    slug: "klinik-tasarimi",
    ad: "Klinik tasarımı",
    title: "İzmir klinik tasarımı",
    description: "İzmir klinik tasarımında ilk izlenim karşılama alanında oluşur. DentaNoya'da iç mimari tasarım, ruhsat projesi ve danışmanlık birlikte yürüdü.",
    h1: "İzmir klinik tasarımı",
    ozet: "Hastanız kapıdan girdiğinde rahatlasın isterim. Karşılamayı, beklemeyi ve mahremiyeti birlikte çözerim; ruhsat projesi ayrı bir belgedir.",
    metin: [
      "Bir klinikte ilk izlenim bekleme alanında oluşur. Hasta, muayene odasına girmeden önce mekânın sakin olup olmadığını okur.",
      "DentaNoya diş polikliniğinde yuvarlak hatlı koltuklar, gizli ışık ve cam bölmelerle hastaneden çok lobiye benzeyen bir karşılama kurduk. Tasarımın yanında ruhsat projesini ve danışmanlığı da üstlendik.",
      "Ruhsat projesi, mekânın ilgili kullanıma uygunluğunu gösteren teknik belgedir. İç mimari çizim bunun yerine geçmez. Her klinik için aynı ruhsat sonucunu vaat etmeyiz; kapsama yapıya ve kullanıma göre ayrıca bakarız.",
    ],
    surec: [
      { title: "Kullanım", text: "Hasta akışını, bekleme süresini ve mahremiyet ihtiyacını konuşuruz." },
      { title: "Keşif", text: "Mevcut plan, ıslak hacim ve teknik hacimleri yerinde inceleriz." },
      { title: "Karşılama ve odalar", text: "Bekleme, banko ve muayene ilişkisini yerleşimde ayırırız." },
      { title: "Ruhsat belgesi", text: "İstenirse ruhsat projesini iç mimari çalışmayla birlikte yürütürüz. İkisi ayrı belgedir." },
      { title: "Uygulama veya teslim", text: "Çizimleri teslim ederiz ya da uygulama kapsamını ayrıca konuşuruz." },
    ],
    projeler: ["dentanoya"],
    blog: "izmir-klinik-tasarimi",
    sorular: [
      { s: "Klinik tasarımında ilk izlenim nerede oluşur?", c: "Karşılama ve bekleme alanında. DentaNoya'da bu alanı lobi gibi kurduk." },
      { s: "Ruhsat projesi iç mimari projenin parçası mıdır?", c: "Ayrı bir teknik belgedir. DentaNoya'da ikisini birlikte yürüttük. Her iş için sonucu önceden söylemeyiz." },
      { s: "Sitede başka klinik örneği var mı?", c: "Burada paylaştığımız klinik işi DentaNoya. Başka klinik adı veya sonucu eklemiyoruz." },
    ],
  },
  {
    slug: "ofis-tasarimi",
    ad: "Ofis tasarımı",
    title: "İzmir ofis tasarımı",
    description: "İzmir ofis tasarımında karşılama, çalışma ve toplantıyı ayrı çözeriz. Ofis işimiz Store Yatırım için hazırladığımız 3D çalışmadır.",
    h1: "İzmir ofis tasarımı",
    ozet: "Ofiste ilk görülen yer karşılama, günün çoğu ise çalışma alanıdır. İkisini aynı dilde tasarlar, işlevlerini karıştırmam.",
    metin: [
      "Ofis tasarımında karşılama, çalışma ve toplantıyı ayrı çözeriz. Kablo, priz ve aydınlatma sonradan eklenirse yeni bitmiş yüzey delinir; bunları teknik projede çizeriz.",
      "Burada paylaştığımız ofis işi Store Yatırım ofisi. Bahçe içindeki ahşap kaplı yapı için konsept ve 3D görselleştirme yaptık. Görseller çizim; bitmiş ofis fotoğrafı değil.",
      "Karşılamadaki ahşap, dışarıdaki kaplamayı içeri taşır. Toplantı masası bahçeye bakar. Çalışma alanında iki kişilik düzen ve çizgisel sarkıtlar vardır.",
    ],
    surec: [
      { title: "Çalışma biçimi", text: "Kaç kişinin nasıl çalıştığını ve ziyaretçinin nereden girdiğini konuşuruz." },
      { title: "Keşif", text: "Gün ışığı, mevcut bölmeler ve tesisatı yerinde görürüz." },
      { title: "Yerleşim", text: "Karşılama, çalışma ve toplantıyı ayrı çözeriz. Dolaşım masaların arasından geçer." },
      { title: "3D", text: "Malzeme ve ışığı uygulama öncesi görürsünüz. Store Yatırım işini bu aşamada paylaşıyoruz." },
      { title: "Teknik proje", text: "Priz, kablo ve aydınlatma noktalarını çizimde tutarız. Uygulama kapsamını ayrıca seçeriz." },
    ],
    projeler: ["store-yatirim"],
    blog: "izmir-ofis-tasarimi",
    sorular: [
      { s: "Sitedeki ofis görselleri bitmiş iş mi?", c: "Hayır. Store Yatırım ofisini 3D çizim olarak paylaşıyoruz. Bitmiş ofis fotoğrafı gibi göstermiyoruz." },
      { s: "Ofiste önce ne ayrılır?", c: "Karşılama, çalışma ve toplantı. Ziyaretçi ile çalışan aynı yolu kullanmak zorunda kalmaz." },
      { s: "Elektrik noktaları ne zaman belli olur?", c: "Teknik projede. Uygulama bittikten sonra eklenen hat, bitmiş yüzeyi bozar." },
    ],
  },
  {
    slug: "magaza-tasarimi",
    ad: "Mağaza tasarımı",
    title: "İzmir mağaza tasarımı",
    description: "İzmir mağaza tasarımında ürünün yeri, rafın görünümünden önce gelir. Homer Optik uygulanmış, eczane ise 3D çalışmadır.",
    h1: "İzmir mağaza tasarımı",
    ozet: "Mağazanızda kapıdan bakınca ürün okunmalı. Vitrini, rafı ve kasayı bu görüş hattına göre yerleştiririm.",
    metin: [
      "Mağaza tasarımında ürünün nerede durduğu, rafın süsünden önce gelir. Müşteri içeri girdiğinde kategoriyi bulamazsa mekân ne kadar bakımlı olursa olsun işini yapmaz.",
      "Homer Optik'i Alsancak'ta uyguladık. Taş duvar, sütun ve organik nişler gözlükleri sergiler; satış alanı aydınlıktır. Eczane tasarımı ise 3D çalışmamız. Kapıdan bakınca kategoriler okunur, slot raflar ürüne göre ayarlanır.",
      "Çizim ile bitmiş mağaza aynı şey değildir. Eczane görsellerini çizim olarak işaretliyoruz.",
    ],
    surec: [
      { title: "Ürün ve akış", text: "Ne satıldığını, vitrinin ne söylediğini ve kasanın yerini konuşuruz." },
      { title: "Keşif", text: "Cephe, giriş, depo ve mevcut tesisatı yerinde görürüz." },
      { title: "Yerleşim", text: "Görüş hattı, raf ve dolaşımı birlikte kurarız." },
      { title: "3D ve malzeme", text: "Işık ürünü göstermelidir. Kararı, uygulama öncesi görselde netleştiririz." },
      { title: "Uygulama", text: "Homer Optik'te tasarım ve uygulamayı birlikte yürüttük. Kapsamı her işte ayrıca yazarız." },
    ],
    projeler: ["homer-optik", "eczane"],
    blog: "izmir-magaza-tasarimi",
    sorular: [
      { s: "Mağazada ilk çözülen şey nedir?", c: "Ürünün nerede durduğu ve kapıdan neyin göründüğü. Raf biçimi bundan sonra gelir." },
      { s: "Homer Optik uygulanmış bir iş mi?", c: "Evet. Alsancak'taki optik mağazasını tasarladık ve uyguladık." },
      { s: "Eczane görselleri gerçek mekân mı?", c: "Hayır. Eczane tasarımı 3D çizim. Bitmiş mağaza fotoğrafı olarak göstermiyoruz." },
    ],
  },
  {
    slug: "3d-gorsellestirme",
    ad: "3D görselleştirme",
    title: "İzmir 3D iç mimari görselleştirme",
    description: "3D görselle malzeme ve hacmi uygulama öncesi gösteririz. Yalova davet evinde çizim ile bitmiş salonu yan yana paylaşıyoruz.",
    h1: "İzmir 3D iç mimari görselleştirme",
    ozet: "Mekânınızı uygulama başlamadan görün isterim. Alternatifleri üç boyutlu hazırlar, kararı yan yana bakarak vermenizi sağlarım.",
    metin: [
      "3D görselleştirmeyi karar için yaparız. Duvar, zemin, mobilya ve ışık yan yana görülür; beğenilmeyen alternatif şantiyede değil, ekranda elenir.",
      "Yalova davet evinde önce üç boyutlu çizimi, sonra salonun kendisini yaptık. Çıtalı duvar ve aplikleri çizimde kurduk, uygulama buna göre ilerledi. Çizim ile fotoğrafı yan yana koyuyoruz ki fark görülsün.",
      "Gümüldür villa, Kuşadası yazlık, Store Yatırım ofisi ve eczane henüz 3D aşamasında. Bunlar bitmiş mekân fotoğrafı değil. Hızlı danışmanlık 3D içermez.",
    ],
    surec: [
      { title: "Ölçü ve ihtiyaç", text: "Plan, fotoğraf ve kullanım bilgisi olmadan görsel üretmeyiz." },
      { title: "Yerleşim", text: "Önce planı oturturuz. Görseli yerleşimi süslemek için değil, göstermek için yaparız." },
      { title: "Malzeme alternatifleri", text: "Kararsız kalınan yüzeyleri yan yana çizeriz. Gümüldür villada süreç böyle ilerledi." },
      { title: "Görsel teslimi", text: "Seçilen görünüşleri teslim ederiz. Teknik çizim, görselin yerine geçmez." },
      { title: "Uygulama", text: "İstenirse uygulamayı ayrıca yürütürüz. Yalova davet evinde çizimden sonra salonu uyguladık." },
    ],
    projeler: ["betul-organizasyon", "gumuldur-villa", "store-yatirim", "eczane", "kusadasi-yazlik"],
    blog: "izmir-3d-ic-mimari-gorsellestirme",
    sorular: [
      { s: "3D görsel bitmiş iş midir?", c: "Hayır. Görsel karar içindir. Bitmiş işi uygulama sonrası fotoğrafla gösteririz. Yalova davet evinde ikisini de paylaşıyoruz." },
      { s: "Hangi işler henüz çizim aşamasında?", c: "Gümüldür villa, Kuşadası yazlık, Store Yatırım ofisi ve eczane. Görsellerinde çizim olduğu yazar." },
      { s: "Hızlı danışmanlıkta 3D var mı?", c: "Hayır. Hızlı danışmanlık yerleşim, mobilya, aydınlatma ve aksesuar seçimidir." },
    ],
  },
];

export function hizmetSayfasi(slug: string) {
  return hizmetSayfalari.find((h) => h.slug === slug);
}
