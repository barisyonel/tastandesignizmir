export type BlogSoru = { s: string; c: string };

export type BlogYazisi = {
  slug: string;
  title: string;
  description: string;
  bolge: string;
  niyet: string;
  odak: string;
  metin: string[];
  sorular: BlogSoru[];
};

const ortakSorular: BlogSoru[] = [
  { s: "İç mimari proje ne zaman başlamalı?", c: "Tadilat ya da taşınma tarihinizden önce. Planı, bütçeyi ve malzemeyi acele etmeden konuşabileceğimiz bir zaman en iyisi." },
  { s: "Hangi hizmetleri veriyorsunuz?", c: "İç mimari proje, 3D görselleştirme, teknik çizim, malzeme seçimi, anahtar teslim uygulama ve saha kontrolü. İhtiyacınıza göre birini ya da hepsini alabilirsiniz." },
];

export const blogYazilari: BlogYazisi[] = [
  {
    slug: "izmir-ilcelerinde-ic-mimarlik",
    title: "İzmir ilçelerinde iç mimarlık nasıl yürür?",
    description: "Ofisim Bayraklı’da. İzmir iç mimarlık işlerimde, mekân hangi ilçede olursa olsun keşfi yerinde yaparım.",
    bolge: "İzmir",
    niyet: "Yerel iç mimarlık",
    odak: "İzmir iç mimarlık",
    metin: [
      "Ben Büşra Taştan, iç mimarım. Ofisim tastandesign, Bayraklı’da Folkart Towers A Kule’nin 28. katında. Bana hangi ilçeden yazarsanız yazın süreç aynı: önce sizi dinlerim, sonra mekânınıza gelip ölçü alırım. Konsept, 3D görsel ve teknik proje bunu izler; isterseniz uygulamayı da biz yaparız.",
      "İzmir’in farklı semtlerinde işlerim var. Güzelbahçe’de deniz gören bir stüdyo, Bayraklı’da bir ev, Alsancak’ta Homer Optik, Bornova’da DentaNoya, Üçyol’da 402 Pizza. Gümüldür’deki villa ile Kuşadası’ndaki yazlık henüz 3D çizim aşamasında.",
      "Bana göre ilçeden çok, mekânın nasıl kullanıldığı fark yaratır. Sahildeki yazlıkta nemi, tuzu ve sezonluk kullanımı düşünürüm. Merkezdeki dairede depolama ve gün ışığı, klinikte ise karşılama ve ruhsat projesi öne çıkar.",
      "İzmir dışında da çalışıyorum. Yalova’daki davet evinin tasarımını da uygulamasını da biz yaptık. Uzaktan projede tasarımı çevrim içi yürütürüz, uygulamayı ayrıca konuşuruz.",
      "İlk görüşme için yaklaşık metrekare, birkaç fotoğraf ve varsa kat planı bana yeter. 0506 910 80 93’ten arayabilir ya da WhatsApp’tan yazabilirsiniz.",
    ],
    sorular: [
      { s: "Ofisiniz hangi ilçede?", c: "Bayraklı’da, Folkart Towers A Kule, kat 28." },
      { s: "Benim ilçemde de çalışıyor musunuz?", c: "Evet, İzmir genelinde çalışıyorum ve keşfi yerinde yapıyorum. Projelerimin yerini, paylaşabildiğim kadarıyla proje sayfalarında yazıyorum." },
    ],
  },
  {
    slug: "izmir-ic-mimar-secimi",
    title: "İzmir’de iç mimar seçerken nelere bakılmalı?",
    description: "İzmir’de iç mimar seçerken neye bakmalısınız? Kapsamı, 3D görseli, saha takibini ve teslimi bir iç mimar olarak anlatıyorum.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "İç mimar seçimi",
    metin: [
      "Bana gelen birine önce şunu sorarım: Yalnızca çizim mi istiyorsunuz, yoksa uygulamayı da biz mi yapalım? Seçeceğiniz iç mimarla da ilk bunu netleştirin. Ben iç mimari proje, anahtar teslim uygulama, kontrolörlük, hızlı danışmanlık ve uzaktan projeyi ayrı hizmetler olarak veriyorum.",
      "Bitmiş işlerin fotoğrafını mutlaka isteyin. Çizimin sahada karşılığını bulup bulmadığını en iyi o gösterir. 3D görsel karar vermenizi kolaylaştırır ama tek başına yetmez; elektrik, tavan, mobilya ve kaplama birleşimleri teknik çizimde yazmalı.",
      "Mekânınızı görmeden kesin fiyat söyleyen birine temkinli yaklaşın. Ölçüyü, tesisatı ve korunacak yerleri görmeden konuşulan bütçe çoğu zaman eksik kalır. İlk görüşmede yaklaşık metrekare ve fotoğraf bana yeter, net kapsamı keşiften sonra yazarım.",
      "Uygulamayı kendi ustanız yapacaksa kontrolörlüğü de sorun. Projeyle saha arasındaki farkı iş sürerken görmek, teslimden sonra düzeltmekten ucuzdur. Bir de sizi gerçekten dinleyip dinlemediğine bakın; eviniz mimarınıza değil, size benzemeli.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-ic-mimari-proje-sureci",
    title: "İzmir iç mimari proje süreci: ilk görüşmeden teslimata",
    description: "İç mimari projede altı adımda ilerlerim: görüşme, keşif, konsept, 3D, teknik proje, uygulama ve kontrol.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "İç mimari proje süreci",
    metin: [
      "Her proje bir sohbetle başlar. İhtiyacınızı, alışkanlıklarınızı ve bütçenizi dinlerim. Ardından mekânınıza gelir, mevcut durumunu inceler ve ölçüsünü alırım.",
      "Konsept aşamasında rengi, malzemeyi, mobilyayı ve ışığı birlikte seçeriz. Sonra bitmiş hâlini 3D olarak gösteririm; uygulama başlamadan mekânınızı görmüş olursunuz. Hızlı danışmanlıkta bu 3D adımı yoktur.",
      "Teknik projede plan, elektrik, tavan ve mobilya detaylarını çizerim. Uygulamayı bize bıraktıysanız işin projeye uygun ilerlediğini sahada kontrol ederim.",
      "Yalnızca proje istediyseniz çizimleri ve malzeme listesini teslim ederim, uygulamayı kendi ekibinizle yaparsınız. Dilerseniz saha kontrolü için yine yanınızda olurum.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-anahtar-teslim-tadilat",
    title: "İzmir anahtar teslim tadilat rehberi",
    description: "Anahtar teslim tadilatta projeyi de uygulamayı da biz üstleniriz. Kapsamı, keşfi ve saha kontrolünü nasıl yürüttüğümü anlatıyorum.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Anahtar teslim uygulama",
    metin: [
      "Anahtar teslimde siz şantiyeyle uğraşmazsınız. Projeyi çizer, uygularız ve mekânınızı konuştuğumuz kapsamda bitmiş olarak teslim ederiz.",
      "402 Pizza’nın Üçyol şubesini böyle yaptık. Konsept, proje, uygulama ve saha kontrolü bizdeydi; şube üç haftada açılışa hazırdı. Ama her mekânın durumu farklı, bu yüzden aynı süreyi herkese söyleyemem.",
      "Anahtar teslim, mekânı görmeden verilen bir paket fiyat değildir. Söküm, altyapı, kaplama, sabit mobilya ve aydınlatma ayrı kalemlerdir. Hangisinin dahil olduğu yazılı olarak netleşmeden işe başlanmamalı.",
      "Teslimden önce son bir kez her şeye bakarım: kaplama birleşimleri, aydınlatma, sabit mobilya, ıslak hacimler. Eksik varsa siz kullanmaya başlamadan kapatırız. Bir projeyi tüm detaylarıyla teslim etmenin mutluluğu bambaşka.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-ev-tadilati-planlama",
    title: "İzmir ev tadilatı nasıl planlanır?",
    description: "Ev tadilatına renkten değil, evin sizi yoran yerinden başlarım. Korunacakları ve iş sırasını nasıl planladığımı yazdım.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Ev tadilatı",
    metin: [
      "Ev tadilatında ilk sorum \"Hangi rengi istersiniz?\" olmaz. \"Evinizin neresi sizi yoruyor?\" diye sorarım. Depolama, dolaşım, ıslak hacim ve elektrik çoğu zaman boyadan önce gelir.",
      "Her şeyi yenilemek her ev için doğru başlangıç değildir. Korunacak zemin, doğrama ya da mobilya varsa söküm listesini ona göre yazarım. Mevcut eşyaları koruyup küçük dokunuşlarla büyük fark yaratmak da mümkün.",
      "Plan netleşince malzemeye ve aydınlatmaya geçeriz. Mutfak ve banyo gibi geri dönüşü zor kararları 3D görselde, uygulamadan önce görürsünüz.",
      "İş sırası genelde şöyledir: koruma ve söküm, altyapı, kaplama, sabit mobilya, boya, montaj. Bu sıra bozulursa yeni bitmiş yüzey zarar görür. O yüzden acele ettirilse de sırayı bozmam.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-mutfak-yenileme",
    title: "İzmir’de mutfak yenileme: plan, malzeme ve uygulama",
    description: "Mutfak yenilemede önce nasıl yemek yaptığınızı öğrenirim. Çalışma düzeni, depolama ve tesisat kaplamadan önce gelir.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Mutfak yenileme",
    metin: [
      "Mutfağa kapak renginden başlamam. O mutfakta kim, günün hangi saatinde çalışıyor, önce onu öğrenirim. Tezgâhın uzunluğunu, depolamayı ve cihazların yerini buna göre kurarım.",
      "Evyenin ya da ocağın yeri değişecekse kararı dolaptan önce veririz. Sonradan kaydırmak hem maliyeti hem süreyi büyütür.",
      "Yoğun kullanılan yüzeyde temizlik ve dayanım, ilk günkü görüntüden önemlidir. Açık raf çok güzel durur ama her mutfağa uygun değildir; bunu size açıkça söylerim.",
      "Bir şefin evinde mutfağı profesyonel ekipmana ve geniş depolamaya göre tasarladık. Estetik kadar kullanım kolaylığı da ön plandaydı; ortaya sade ve zamansız bir mutfak çıktı. Sizin mutfağınız başka olacak, çünkü sizin alışkanlıklarınız başka.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-banyo-tasarimi",
    title: "İzmir’de banyo tasarımı ve yenileme önerileri",
    description: "Banyo tasarımında yerleşimi, havalandırmayı ve tesisatı seramikten önce çözerim. İki projemden örneklerle anlatıyorum.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Banyo tasarımı",
    metin: [
      "Banyolar çoğu zaman dardır. Bu yüzden duşu, klozeti ve lavaboyu kapının açılışı ve tesisatla birlikte düşünürüm.",
      "Bir şefin evinde merdiven boşluğu banyonun içine giriyordu. Bu dezavantajı tasarımın en karakteristik detayına dönüştürdük: duvarı oval yaptık, mermer görünümlü dekoratif boyayla kapladık. Güzelbahçe stüdyoda ise doğal taştan oyulmuş bir lavaboyu koyu dolap ve asma klozetle bir araya getirdik.",
      "Görünüş kadar görünmeyen de önemlidir. Eğim, gider ve birleşim detayı doğru değilse su yolunu bulur, yeni kaplamayı kısa sürede bozar.",
      "Malzemeden önce havalandırmaya bakarım. Pencere yoksa mekanik havalandırmayı konuşuruz, yoksa nem kalır.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-salon-dekorasyonu",
    title: "İzmir’de salon dekorasyonu: ölçülü ve işlevsel çözümler",
    description: "Salonda önce nasıl oturduğunuza bakarım. Oturma, dolaşım ve ışığı birlikte kurunca güçlü parçalar birbirini ezmez.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Salon tasarımı",
    metin: [
      "Salonda ilk baktığım şey koltuk değil, sizsiniz. Kaç kişi, nasıl oturuyorsunuz, odanın neresinden geçiyorsunuz? Mobilya yolunuzu kesiyorsa sorun dekorasyonda değil, yerleşimdedir.",
      "Bayraklı’daki evde müşterimiz ne istediğini bilen, kendi tarzı olan biriydi. Zebra desenli halı, zeytin yeşili koltuk ve koyu damarlı masa aynı salonda buluştu. Duvarları ve parkeyi açık bıraktık, pirinç aydınlatmayı tekrar ettik. Güçlü parçalar, zemin sakinse konuşur.",
      "Güzelbahçe stüdyoda ise başrol denizindi. Manzarayı koruduk, odaları duvar yerine ışığı geçiren bölmelerle ayırdık. Her salon aynı duvar rengini istemez.",
      "Işığı tek bir tavan armatürüne bırakmam. Genel ışığı, okuma ışığını ve vurguyu ayrı düşünürüm; salonunuz akşam da güzel olsun isterim.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-villa-ic-mimarlik",
    title: "İzmir villa iç mimarlığı: projeden uygulamaya",
    description: "Villa iç mimarlığında katları, merdiveni ve bahçeyi birlikte düşünürüm. Bu kararları daireye göre daha erken veririz.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Villa iç mimarlığı",
    metin: [
      "Villada kararlar tek kata sığmaz. Merdiveni, ıslak hacimlerin katlara dağılımını ve bahçeyle salonun ilişkisini en başta konuşurum.",
      "Gümüldür’deki iki katlı ev için farklı malzeme alternatifleri hazırladık. Her alternatif aynı yaşam kurgusuna başka bir karakter kazandırdı ve ev sahibi hepsini yan yana gördü. Bu iş henüz çizim aşamasında, o yüzden görsellerini 3D çizim olarak paylaşıyorum.",
      "Uygulamayı da biz yapacaksak katlar arasındaki iş sırasını ayrıca planlarım. Bir katın ıslak hacmi bitmeden diğerinin sabit mobilyasına geçmek işi uzatır.",
      "Villada keşif daireden uzun sürer. Ölçü almadan, yalnızca kat planına bakarak kesin metraj yazmam.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-yazlik-dekorasyonu",
    title: "İzmir’de yazlık dekorasyonu ve yenileme rehberi",
    description: "Yazlıkta nemi, sezonluk kullanımı ve bakımı düşünerek malzeme seçerim. Kuşadası’ndaki 3D çalışmamı da anlatıyorum.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Yazlık tasarımı",
    metin: [
      "Yazlık çoğu zaman yılın bir bölümünde kullanılır, sonra aylarca kapalı kalır. Kumaşı, ahşabı ve metali neme ve bu bekleyişe göre seçerim.",
      "Kuşadası’ndaki yazlık çalışmamız ilhamını denizin mavisinden aldı. Duvar resmini ve tabloları aynı maviden seçtik, gerisini kum rengine bıraktık. Ferahlığı, doğal ışığı ve sakin yaşam hissini öne çıkardık. Bu iş 3D konsept aşamasında.",
      "Denize yakın bir evde açık pencere ve tuz, yüzeyleri daha hızlı yorar. Temizliği kolay, gerektiğinde yenilenebilen malzemeler sizi uzun vadede rahat ettirir.",
      "Yazlığınızı sezona yetiştirmek istiyorsanız erken konuşalım. Teslim tarihi sabitse keşif ve malzeme kararı iş takviminden önce bitmeli.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-ofis-tasarimi",
    title: "İzmir ofis tasarımı: verimli çalışma alanları",
    description: "Ofis tasarımında karşılamayı, çalışmayı ve toplantıyı ayrı çözerim. Store Yatırım ofisi bunun 3D örneği.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Ofis tasarımı",
    metin: [
      "Bir ofiste misafirinizin ilk gördüğü yer karşılamadır, ekibinizin günü ise çalışma alanında geçer. İkisini aynı mobilya diliyle tasarlarım ama işlevlerini karıştırmam.",
      "Store Yatırım için bahçe içinde, ahşap kaplı bir ofis tasarladık. Dışarıdaki ahşabı karşılama bankosuna taşıdık, toplantı masasını bahçeye çevirdik. Bu proje çizim aşamasında, görselleri 3D.",
      "Toplantı odasında masadan önce sesi ve gün ışığını düşünürüm. Cam bölme ışığı taşır, mahremiyet istiyorsanız onu ayrıca çözeriz.",
      "Kabloyu, prizi ve aydınlatmayı teknik projede çizerim. Sonradan akla gelirse yeni bitmiş duvarı delmek gerekir.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-restoran-tasarimi",
    title: "İzmir restoran iç mimarisi: marka deneyimi kurmak",
    description: "Bazı mekânlar lezzeti kadar atmosferiyle de akılda kalır. Restoran tasarımını kendi projelerim üzerinden anlatıyorum.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Restoran tasarımı",
    metin: [
      "Bazı markalar yalnızca lezzetiyle değil, hissettirdiği atmosferle de akıllarda yer eder. Ama atmosferden önce akış gelir: misafirin yolu ile servisin yolu çakışırsa salon sıkışır. Masa düzenini, mutfak çıkışını ve kasayı birlikte çizerim.",
      "402 Pizza’da markanın enerjisini tek bir harekete indirdik: duvarı kesen kırmızı bir dilim ve kenarından sızan ışık. Simge Restoran’da ise mekânın ruhunu bozmak istemedik. Taş duvarı koruduk, karşısına koyu lambri ve ışıklı raflar getirdik.",
      "Pop’n Sushi’de endüstriyel detayları, sıcak ahşabı ve Japon kültüründen ilham alan dokunuşları bir araya getirdik. Açık mutfağı merkeze aldık. Mutfağınız görünüyorsa temizlik ve ışık da tasarımın parçasıdır.",
      "Açılış tarihiniz belliyse uygulama sırasını ona göre kurarım. Mobilya gelmeden zemin ve elektrik bitmiş olmalı.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-magaza-tasarimi",
    title: "İzmir mağaza tasarımı: vitrinden satış alanına",
    description: "Mağazada ürünün yeri, rafın güzelliğinden önce gelir. Homer Optik ve eczane projelerimden örneklerle anlatıyorum.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Mağaza tasarımı",
    metin: [
      "Bir mağazaya kapıdan baktığınızda neyin nerede olduğunu anlamalısınız. Vitrin sizi içeri çağırır, raf size yolu gösterir.",
      "Alsancak’taki Homer Optik’te Antik Yunan esintisini yalın mobilya çizgileriyle buluşturduk. Patlatma taş, organik nişler ve sıcak ahşap yan yana geldi. Gözlükler nişlerde birer buluntu gibi duruyor. Tasarımını da uygulamasını da biz yaptık.",
      "Eczane tasarımımız ise 3D aşamasında. Bol raf, net düzen ve ferah bir eczane istedik. Kategoriler girişten okunuyor, slot raflar ürüne göre yeniden ayarlanabiliyor.",
      "Işık ürünü göstermeli, renklerini soldurmamalı. Vitrin ışığı gün içinde değişir; akşam nasıl göründüğüne ayrıca bakarım.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-klinik-tasarimi",
    title: "İzmir klinik tasarımı: güven veren karşılama alanları",
    description: "Klinikte ilk izlenim bekleme alanında oluşur. DentaNoya’da lobiye benzeyen, sıcak bir karşılama kurduk.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Klinik tasarımı",
    metin: [
      "Kimse klinikte beklemeyi sevmez. İnsan gerilir. Bu yüzden karşılamayı, oturmayı ve geçişi sakin tutarım.",
      "Bornova’daki DentaNoya diş polikliniğinde yuvarlak hatlı koltuklar, gizli ışık ve cam bölmeler kullandık. Hastaneden çok lobiye benzesin istedik. Tasarımın yanında ruhsat projesini ve danışmanlığı da üstlendik.",
      "Klinikte güzel görünmek yetmez. Tek bir plan üzerinden farklı alternatifler çalışırken her seçenekte hijyeni, işlevselliği ve mekânın nasıl algılandığını gözettik.",
      "Temizlenebilir yüzey, net yönlendirme ve rahat bir bekleme mesafesi benim için dekoratif ışıktan önce gelir.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-ruhsat-projesi-klinik",
    title: "İzmir’de klinik iç mimarisi ve ruhsat projesi",
    description: "Klinikte iç mimari tasarım ile ruhsat projesi ayrı belgelerdir. DentaNoya’da ikisini birlikte yürüttük.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Klinik ruhsat projesi",
    metin: [
      "Klinik açacaklara ilk anlattığım şeylerden biri şu: iç mimari çizim, ruhsat projesinin yerine geçmez. Ruhsat projesi, mekânın o kullanıma uygunluğunu gösteren teknik belgedir.",
      "DentaNoya’da iç mimari tasarımı, ruhsat projesini ve danışmanlığı birlikte üstlendik. Her kliniğin ihtiyacı aynı değildir, sizinkini ilk görüşmede ayırırız.",
      "Onaylı proje ile sahadaki ölçü birbirini tutmadan uygulamaya başlanmamalı. Sonradan yeri değişen bir bölme hem işi hem belgeyi etkiler.",
      "Burada genel bilgi veriyorum. Güncel başvuru şartlarını ilgili kurumdan mutlaka kontrol edin. Süre ya da sonuç için söz vermem, çünkü o karar kuruma ait.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-3d-ic-mimari-gorsellestirme",
    title: "İzmir’de 3D iç mimari görselleştirme neden önemlidir?",
    description: "3D görselle mekânınızı uygulama başlamadan görürsünüz. Çizimle bitmiş işi neden hep ayrı gösterdiğimi de yazdım.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "3D görselleştirme",
    metin: [
      "Karar vermeden önce mekânınızı görün isterim. 3D görselleştirmeyi bunun için yaparım. Malzemeyi, ışığı ve mobilyanın oranını ekranda konuşur, içinize sinmeyeni şantiyede değil orada eleriz.",
      "Yalova davet evinde önce çizimi hazırladık, sonra salonu yaptık. İkisini sitede yan yana paylaşıyorum, çünkü çizdiğimizin gerçekten çıktığını görün istiyorum.",
      "Henüz çizim aşamasındaki işlerimi bitmiş gibi göstermem. Store Yatırım ofisi, eczane, Gümüldür villa ve Kuşadası yazlık bu grupta; görsellerinde çizim olduğu yazar.",
      "Görsel tek başına ustaya yetmez, uygulama için teknik çizim gerekir. Hızlı danışmanlık hizmetimde 3D yoktur, bunu da baştan söylerim.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-kucuk-ev-dekorasyonu",
    title: "İzmir’de küçük ev dekorasyonu için alan kazandıran fikirler",
    description: "Küçük evi büyüten şey daha az eşya değil, doğru yerleşim ve depolamadır. Alan kazandıran fikirlerimi paylaşıyorum.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Küçük ev tasarımı",
    metin: [
      "Küçük evde önce kullanılmayan köşeleri ararım. Yüksek dolap, yatak altı, niş; hepsi metrekare eklemeden size yer açar.",
      "Yolunuzu kesen büyük mobilya odayı daha da küçültür. Koltuk sayısını misafir gelir diye değil, gerçekten nasıl yaşadığınıza göre seçelim.",
      "\"Açık renk büyütür\" sözü her evde tutmaz. Işığın yönü ve tavanın yüksekliği daha belirleyicidir.",
      "Güzelbahçe stüdyo bir çatı katıydı ve tavanı eğimliydi. Bunu kusur saymadık, yerleşimi deniz manzarasını bölmeyecek biçimde kurduk. Küçük mekânda ölçü, katalogdaki fotoğraftan önce gelir.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-surdurulebilir-ic-mimarlik",
    title: "İzmir’de sürdürülebilir iç mimarlık ve malzeme seçimi",
    description: "En pahalı tadilat ikinci kez yapılan tadilattır. Malzemeyi bakımına, onarımına ve ömrüne göre seçerim.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Sürdürülebilir tasarım",
    metin: [
      "Bana göre en pahalı tadilat, ikinci kez yapılan tadilattır. Bu yüzden malzeme seçerken trende değil, nasıl kullanacağınıza ve bakımına bakarım.",
      "Kurtarılabilecek bir zemin, taş ya da doğrama varsa sökmeden önce bir daha düşünürüm. Simge Restoran’da mevcut taş duvarı koruduk, mekânın karakteri de onunla kaldı.",
      "Yoğun kullanılan yerde dayanıklı malzeme daha az atık çıkarır. Bana göre zamansız tasarım, sürdürülebilirliğin en sade hâlidir.",
      "\"Sürdürülebilir\" demek belge ister. Sertifikam ya da ölçülmüş bir karbon değerim yok, o yüzden öyle bir iddiada bulunmuyorum. Söz verebileceğim şey, uzun yıllar kullanılacak kararlar için çalışmak.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-ev-aydinlatma-plani",
    title: "İzmir’de ev aydınlatma planı nasıl hazırlanır?",
    description: "Evinizin ışığını üçe ayırırım: genel ışık, iş ışığı ve vurgu. Noktaları boyadan önce teknik projede çizerim.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Aydınlatma tasarımı",
    metin: [
      "Tek bir tavan ışığı, en güzel evi bile akşam kullanılmaz hâle getirir. Genel ışığı, tezgâh ya da masa ışığını ve vurguyu ayrı anahtarlara bağlamayı severim.",
      "Işığın saklı olanını severim. Güzelbahçe stüdyoda koyu taş yüzeyi arkadan aydınlattık; akşam olunca mekânın ana ışığına dönüşüyor ve ortada armatür görünmüyor.",
      "Bayraklı’daki evde pirinç aydınlatmayı tekrar ederek güçlü mobilyaları aynı dilde topladık.",
      "Anahtar ve priz yerlerini boyadan önce belirleriz. Sonradan eklenen hat, bitmiş duvarı bozar.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-tadilat-butcesi",
    title: "İzmir’de tadilat bütçesi oluşturma rehberi",
    description: "Tadilat bütçesini tek bir toplam olarak değil, kalem kalem konuşurum. Mekânınızı görmeden kesin rakam vermem.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Tadilat bütçesi",
    metin: [
      "Bütçeyi konuşmaktan çekinmeyin, ben en başta sorarım. Sabit mobilya, zemin, ıslak hacim, elektrik ve dekoratif işleri ayrı ayrı yazarız. Tek bir toplam, nereden kısabileceğinizi gizler.",
      "Sitemde metrekare fiyatı bulamazsınız. Mekânınızı görmeden vereceğim rakam eksik olur, sizi de yanıltır.",
      "Önceliği en çok kullandığınız ve geri dönüşü zor işlere veririm. Altyapı bitmeden dekoratif parçaya geçmeyiz.",
      "Bütçe zorluyorsa alternatif malzemeleri uygulama başlamadan yan yana koyarım. Kararı baştan vermek, işin ortasında taviz vermekten iyidir.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-tarihi-ev-yenileme",
    title: "İzmir’de tarihi ev yenileme: karakteri koruyan tasarım",
    description: "Eski bir evi yenilerken izini silmemeye bakarım. Korunacak olanı söküme başlamadan ayırırız.",
    bolge: "İzmir",
    niyet: "İç mimarlık rehberi",
    odak: "Tarihi ev yenileme",
    metin: [
      "Eski bir evde her yüzeyi yenilerseniz karakteri de gider. Önce neyin özgün, neyin sonradan eklendiğini ayırmak gerekir.",
      "Konak ve çevresindeki eski dairelerde tavan, doğrama ya da taş izi korunabilir. Burada belirli bir yapıyı değil, genel yaklaşımımı anlatıyorum: mekânın ruhunu bozmadan bugüne taşımak.",
      "Tesisat yenilenecekse kaplamayı sonra konuşuruz. Eski duvarı delmeden önce hattın nereden geçeceğini bilmek gerekir.",
      "Neyin korunacağı yapıya göre değişir. Gerekli izinleri ve uzman görüşünü tasarımdan ayrı olarak kontrol etmenizi isterim.",
    ],
    sorular: ortakSorular,
  },
  {
    slug: "izmir-is-yeri-tasarimi-nereden-baslar",
    title: "İzmir’de iş yeri tasarımı nereden başlar? Marka, akış ve uygulama",
    description: "İş yeri tasarımına renkten değil, işleyişten başlarım. Müşteri, ekip ve ürün akışını açılış takviminizle birlikte planlarım.",
    bolge: "İzmir",
    niyet: "Ticari mekân rehberi",
    odak: "İş yeri iç mimari tasarımı",
    metin: [
      "Bir iş yerini evden ayıran şey yalnızca tabelası değildir. Müşteriniz kapıdan girince nereye bakacak, ekibiniz nerede çalışacak, ürününüz nerede görünecek, gün sonunda temizlik nasıl yapılacak? Bunların hepsi aynı planın parçası. Bu yüzden iş yeri tasarımına renk kartelasından değil, işin akışından başlarım.",
      "İlk toplantıda ne iş yaptığınız kadar, gün içinde mekânda kaç kişi olduğunu da sorarım. Restoranda servis ve misafir akışı, mağazada vitrin ve kasa, klinikte kayıt ve bekleme, ofiste odaklanma ve toplantı öne çıkar. Tek bir açık plan her işletmeye iyi gelmez.",
      "402 Pizza’nın Üçyol şubesinde konseptten uygulamaya kadar her adımı biz yürüttük. Duvarı kesen kırmızı hareket markanın dilini taşırken, açılış için uygulama sırasını da netleştirdik. Şube üç haftada açılışa hazırdı; ama bu süreyi başka bir mekâna baştan söz veremem.",
      "Ticari projede en erken altyapı kararlarını isterim. Elektrik yükü, data, havalandırma, su ve gider, aydınlatma; hepsi sabit mobilya gelmeden çözülmeli. Sonradan eklenen her hat, bitmiş yüzeye yeniden girmek demektir.",
      "3D görsel size karar verdirir, ustaya ise teknik çizim yol gösterir. Tavan planı, elektrik planı, malzeme tarifi ve özel üretim mobilya ölçüsü yazılı değilse aynı fikir sahada farklı yorumlanır.",
      "İlk görüşmeye mekânın fotoğrafları, yaklaşık metrekaresi, açılış hedefiniz ve nasıl çalıştığınızla gelin, bana yeter. Tasarım, çizim, danışmanlık, uygulama ve kontrolörlükten hangisine ihtiyacınız varsa oradan başlarız.",
    ],
    sorular: [
      { s: "İş yeri tasarımına ne zaman başlanmalı?", c: "Kira sözleşmesi, açılış tarihi ya da tadilat kararı netleşir netleşmez beni arayın. İhtiyacı ve keşfi hemen konuşalım, çünkü altyapı kararları mobilya siparişinden önce verilmeli." },
      { s: "İş yerinde anahtar teslim çalışmak bana ne sağlar?", c: "Tasarım, satın alma, ekip koordinasyonu ve saha kontrolü tek elden yürür. Hangi işlerin dahil olduğunu başlamadan yazılı olarak netleştiririz." },
    ],
  },
  {
    slug: "izmir-ofis-yerlesim-plani",
    title: "İzmir ofis yerleşim planı: ekip büyümeden önce çözülmesi gerekenler",
    description: "Ofiste masa sayısından önce nasıl çalıştığınızı sorarım. Toplantı, ses ve teknik altyapı yerleşimi belirler.",
    bolge: "İzmir",
    niyet: "Ofis tasarımı",
    odak: "İzmir ofis tasarımı",
    metin: [
      "Metrekareyi masalara bölmek hızlı görünür ama çoğu zaman en pahalı hatadır. Telefonda konuşan ekiple, odaklanması gereken ekiple ve misafir ağırlayan ekiple aynı ses ortamını paylaşamazsınız. Ben yerleşim planına organizasyon şemanızdan çok, çalışma alışkanlıklarınıza bakarak başlarım.",
      "Karşılama alanı bir bekleme koltuğundan ibaret değildir; misafiriniz markanızı ilk orada tanır. Store Yatırım ofisi için hazırladığımız 3D çalışmada ahşabı karşılama bankosundan toplantı alanına taşıdık, toplantı masasını bahçeye baktırdık. Bu proje çizim aşamasında.",
      "Açık ofiste herkese aynı masayı vermek yerine işe göre alan ayırmayı severim. Kısa görüşmeler için ayakta bir buluşma noktası, uzun toplantılar için kapalı bir oda, odaklanmak için daha sakin bir köşe. Bunu mekânı bölmeden de yapabiliriz.",
      "Elektrik ve data, tasarımın görünmeyen tarafıdır. Kaç masa, kaç ekran, yazıcı nerede, telefonlar nerede şarj olacak? Bunlar belli olmadan priz yeri seçmem. Sonradan çekilen uzatma kablosu hem görüntüyü hem güvenliği bozar.",
      "Işığı yalnızca tavandan düşünmem. Ekrandaki yansımaya, toplantı masasında yüzlere düşen ışığa ve gün ışığının gün içinde nasıl değiştiğine bakarım. Cam bölme ışığı taşır; ses mahremiyeti gerekiyorsa malzemesini ve detayını ona göre seçeriz.",
      "Taşınıyor, büyüyor ya da yeniden düzenleniyorsanız bana ekip sayınızı, nasıl çalıştığınızı, ne kadar misafir geldiğini ve teknik ihtiyaçlarınızı anlatın. Ben bunları önce yerleşim planına, sonra teknik çizime dönüştürürüm.",
    ],
    sorular: [
      { s: "Açık ofis her ekip için doğru mu?", c: "Hayır. Telefon görüşmesi, gizli toplantı ve odaklanma ihtiyacı yerleşimi değiştirir. Açık alanı farklı çalışma köşeleriyle dengelemek gerekir." },
      { s: "Ofis taşınmadan önce size hangi bilgileri vermeliyim?", c: "Ekip sayınız, büyüme beklentiniz, mevcut ekipmanınız, toplantı sıklığınız ve misafir yoğunluğunuz başlangıç için en faydalı bilgiler." },
    ],
  },
  {
    slug: "izmir-magaza-musteri-akisi",
    title: "Mağaza tasarımında müşteri akışı nasıl planlanır?",
    description: "Mağaza tasarımında müşteri akışını vitrinden kasaya kadar nasıl planladığımı, Homer Optik ve eczane örnekleriyle anlatıyorum.",
    bolge: "İzmir",
    niyet: "Mağaza tasarımı",
    odak: "Mağaza müşteri akışı",
    metin: [
      "Güzel bir raf tek başına yetmez. Müşteriniz kapıdan girince önce yönünü bulmalı, sonra ürünleri karşılaştırmalı, yardım gerektiğinde ekibinize ulaşabilmeli. Vitrinde başlayan bu yolun kesintisiz sürmesini isterim.",
      "Alsancak’taki Homer Optik’te taş doku, sütunlar ve organik nişler mekânın karakterini kurdu. Ama gözlüklerin rahat görülecek yükseklikte ve kategorilere ayrılmış durması da en az onun kadar önemliydi. Nişleri süs olsun diye değil, ürünü öne çıkarsın diye kullandık.",
      "Ürün çeşidi arttıkça kategoriler daha net görünmeli. Eczane tasarımımızda rafları girişten okunacak şekilde yerleştirdik, slot sistemiyle yeniden ayarlanabilir yaptık. Müşteri aradığını kolayca bulsun istedik. Bu proje 3D çizim aşamasında.",
      "Kasa, stok, paketleme ve iade çoğu zaman en son akla gelir. Oysa ekibiniz gün boyu en çok orada yürür. Satış alanını büyütürken burayı unutursak yoğun saatte hem ekip hem müşteri sıkışır.",
      "Işık ürünün rengini değiştirmemeli, vitrinde yansıma yapmamalı. Ayna, ekran ve parlak ambalaj ışığın açısını doğrudan etkiler. Bu yüzden aydınlatmayı raflar takılmadan önce planlarım.",
      "Yeni bir mağaza açıyor ya da mevcudu yeniliyorsanız bana ürün gruplarınızı, stoğunuzu ve satış ritminizi anlatın. Ben bunları yerleşim planına, mobilyaya, ışığa ve uygulama sırasına dönüştürürüm.",
    ],
    sorular: [
      { s: "Küçük mağazada kaç ürün sergilenmeli?", c: "Bir sayı söyleyemem; ürününüze ve satış biçiminize göre değişir. Çok ürün sığdırmaktansa kategorilerin anlaşılır kalmasını tercih ederim." },
      { s: "Vitrini iç mekândan ayrı mı düşünüyorsunuz?", c: "Hayır. Vitrinin verdiği ilk mesaj, girişteki yönlendirme ve içerideki kategoriler aynı dili konuşmalı." },
    ],
  },
  {
    slug: "izmir-restoran-acilis-tasarimi",
    title: "Restoran açılışında iç mimar neyi çözer? Mutfak, salon ve servis akışı",
    description: "Restoran açılışında atmosfer kadar servis rotasını, açık mutfağı ve takvimi de çözerim. Projelerimden örneklerle anlatıyorum.",
    bolge: "İzmir",
    niyet: "Restoran tasarımı",
    odak: "Restoran açılış tasarımı",
    metin: [
      "Restoran tasarlamak masaları güzel dizmek değildir. Misafirin girişten masaya, ekibin mutfaktan salona, kirli bulaşığın geri dönüşe giden yolları birbirine çarpmamalı. Konsepti bu akışın üzerine kurarım.",
      "402 Pizza’da markanın enerjisini tek bir kırmızı harekette topladık. Renkten malzemeye, aydınlatmadan en küçük detaya kadar her kararı bu enerjiyi destekleyecek şekilde kurguladık. Konsept, uygulama projesi, anahtar teslim uygulama ve saha kontrolü bizdeydi. Şube üç haftada açılışa hazırdı; bu süre mekânın durumuna bağlıdır.",
      "Simge Restoran’ın fasıl katında yeni bir kimlik yaratmamız gerekmiyordu, zaten sevilen bir mekândı. Taş duvarı koruduk, karşısına koyu lambri ve ışıklı şişe rafları getirdik. Mekân yenilendi ama tanınan tarafını kaybetmedi.",
      "Açık mutfak, işin sahneye çıktığı yerdir. Pop’n Sushi’de açık mutfağı merkeze aldık, uzun ahşap tezgâhlarla oturma yerleri kurduk. Açık mutfak istiyorsanız temizlik, servis hızı, koku ve ışık da tasarımın parçası olur.",
      "Açılış tarihiniz sabitse sıraya çok dikkat ederim: söküm, altyapı, zemin, tavan, sabit mobilya, ekipman, son montaj. Özel üretim parçaların kararı gecikirse bütün takvim kayar.",
      "İlk görüşmede bana menünüzü, servis biçiminizi, mutfak ekipmanınızı, kaç kişi ağırlamak istediğinizi ve açılış tarihinizi anlatın. Ben bunları salona, malzemeye, ışığa ve uygulama planına dönüştürürüm.",
    ],
    sorular: [
      { s: "Önce mutfağı mı çizersiniz, salonu mu?", c: "İkisini birlikte. Mutfak çıkışı, servis rotası, kasa ve masa düzeni birbirini doğrudan etkiler." },
      { s: "Restoranım yenilenirken açık kalabilir mi?", c: "Kapsama ve iş güvenliğine göre bakarız. Bölüm bölüm ilerlemek bazı projelerde mümkün olabilir. Kararı keşiften ve iş programından sonra veririz." },
    ],
  },
  {
    slug: "izmir-klinik-bekleme-alani-tasarimi",
    title: "Klinik bekleme alanı tasarımı: güven, yön bulma ve mahremiyet",
    description: "Klinik bekleme alanı tasarımında güveni, yön bulmayı ve mahremiyeti birlikte düşünürüm. DentaNoya’dan örnek veriyorum.",
    bolge: "İzmir",
    niyet: "Klinik tasarımı",
    odak: "Klinik bekleme alanı tasarımı",
    metin: [
      "Kliniğe gelen kişinin aklı randevusundadır. Girince nereye gideceğini, nerede kayıt olacağını ve nerede bekleyeceğini hemen anlamak ister. Bekleme alanı tasarlarken koltuk seçmekten önce bu ilk birkaç dakikayı kolaylaştırmaya çalışırım.",
      "Bornova’daki DentaNoya’da yuvarlak hatlı koltuklar, gizli ışık ve cam bölmelerle hastane koridorundan çok lobi hissi veren bir karşılama kurduk. İç mimari tasarımın yanında ruhsat projesini ve danışmanlığı da yürüttük.",
      "Mahremiyet, her yeri kapatmak demek değildir. Kayıtta konuşulanlar bekleme alanına taşmasın, odalara geçiş anlaşılır olsun, cam gerektiğinde yarı saydam olsun isterim. Hangi çözümün doğru olduğunu kliniğinizin çalışma biçimi belirler.",
      "Temizlik ve dayanıklılığı en başta konuşurum. Oturma yüzeyleri, kapı kolları, banko ve zemin her gün çok yük taşır. Yüzeyi yalnızca renk kartelasına bakarak seçmem.",
      "Ruhsat ve kurum koşullarını dekorasyondan ayrı ele alırım. İç mimari görünüş, teknik ve idari gerekliliklerin yerine geçmez. Güncel koşulları başvuracağınız kurumdan doğrulamanızı isterim.",
      "Bana birim sayınızı, hasta yoğunluğunuzu, ekibinizin nasıl hareket ettiğini, mevcut planınızı ve vereceğiniz hizmeti anlatın. Karşılamayı, beklemeyi, geçişleri ve çalışma alanlarını gerçek kullanıma göre planlayayım.",
    ],
    sorular: [
      { s: "Klinikte cam bölme kullanılabilir mi?", c: "Evet. Camın türünü ve yerini sese, mahremiyete, temizliğe ve kullanımınıza göre birlikte seçeriz." },
      { s: "Klinik için ruhsat projesi gerekir mi?", c: "Mekânın türüne ve yapılacak değişikliğe göre değişir. Güncel koşulları ilgili kurumdan ve uzmanlardan teyit etmenizi öneririm." },
    ],
  },
  {
    slug: "izmir-web-tasarim",
    title: "İzmir web tasarım: bu sitede neler yapıldı?",
    description: "Sitemi BCY DİJİTAL ile hazırladık. İzmir web tasarım sürecinde neler yaptığımızı kendi ağzımdan anlatıyorum.",
    bolge: "İzmir",
    niyet: "Web tasarım",
    odak: "İzmir web tasarım",
    metin: [
      "Ben Büşra Taştan. İzmir iç mimarlık ofisim tastandesign’ın işlerini, nasıl çalıştığımı ve bana nasıl ulaşacağınızı tek yerde toplamak istedim. Bu siteyi [BCY DİJİTAL](https://bariscanyonel.com) tasarladı.",
      "Sitede projelerimi, hizmetlerimi, hikâyemi ve blog yazılarımı bulabilirsiniz. Anahtar teslim tadilat, villa iç mimarlığı, restoran, klinik, ofis ve mağaza tasarımı ile 3D görselleştirme için ayrı sayfalar var.",
      "Bitmiş işlerimi fotoğraflarıyla, çizim aşamasındakileri 3D çizim etiketiyle görürsünüz. İletişim formuna yazdığınız mesaj bana e-posta olarak gelir.",
      "Siteye giren biri ofisimin Bayraklı’da olduğunu, hangi mekânları tasarladığımı ve bana nasıl yazacağını hemen anlasın istedim. Sayfa başlıkları, görsel açıklamaları ve site haritası da İzmir iç mimarlık arayanların bizi bulabilmesi için buna göre düzenlendi.",
      "BCY DİJİTAL kimliği, metni, formu ve arama görünürlüğünü birlikte ele alıyor. Kendi çalışma biçimlerini [İzmir web tasarım](https://bariscanyonel.com/izmir-web-tasarim) sayfasında anlatıyorlar; stüdyonun sitesi [bariscanyonel.com](https://bariscanyonel.com).",
      "Sizin mekânınız için ilk adım ise çok basit. Yaklaşık metrekare, birkaç fotoğraf ve varsa kat planı bana yeter. İletişim sayfasından yazabilir ya da 0506 910 80 93’ten arayabilirsiniz.",
    ],
    sorular: [
      { s: "Bu sitenin web tasarımını kim yaptı?", c: "BCY DİJİTAL yaptı. Stüdyoyu Barış Can Yönel yönetiyor." },
      { s: "Sitede hangi sayfalar var?", c: "Ana sayfa, projeler, hizmetler, hizmet açılış sayfaları, hakkımızda, blog, iletişim, gizlilik ve çerez sayfaları." },
      { s: "Neden BCY DİJİTAL ile çalıştınız?", c: "İşlerimi ve iletişim yollarımı tek sitede toplamak istedim. Kurumsal siteyi, içeriği, formu ve arama görünürlüğünü birlikte kuruyorlar." },
    ],
  },
];

export function blogMetni(y: BlogYazisi) {
  return y.metin;
}

const blogBag = /\[([^\]]+)\]\((\/[^\s)]+|https:\/\/(?:www\.)?bariscanyonel\.com(?:\/[^\s)]*)?)\)/g;

export function blogParcalari(metin: string) {
  const parcalar: { tur: "yazi" | "ic" | "dis"; deger: string; href?: string }[] = [];
  let son = 0;
  for (const eslesme of metin.matchAll(blogBag)) {
    const bas = eslesme.index ?? 0;
    if (bas > son) parcalar.push({ tur: "yazi", deger: metin.slice(son, bas) });
    const href = eslesme[2];
    parcalar.push({ tur: href.startsWith("/") ? "ic" : "dis", deger: eslesme[1], href });
    son = bas + eslesme[0].length;
  }
  if (son < metin.length) parcalar.push({ tur: "yazi", deger: metin.slice(son) });
  return parcalar;
}

export const eskiIlceSluglari = [
  "aliaga", "balcova", "bayindir", "bayrakli", "bergama", "beydag", "bornova", "buca", "cesme", "cigli",
  "dikili", "foca", "gaziemir", "guzelbahce", "karabaglar", "karaburun", "karsiyaka", "kemalpasa", "kinik", "kiraz",
  "konak", "menderes", "menemen", "narlidere", "odemis", "seferihisar", "selcuk", "tire", "torbali", "urla",
].map((ilce) => `izmir-${ilce}-ic-mimarlik`);
