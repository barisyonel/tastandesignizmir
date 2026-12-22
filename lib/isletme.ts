/** Yayımlanmış işletme bilgileri. Bilinmeyen alanlar boş bırakılır; şemaya yazılmaz. */
export const isletme = {
  marka: "tastandesign",
  markaAlternatif: "Tastan Design",
  kurucu: "Büşra Taştan",
  telefonEtiket: "0506 910 80 93",
  telefon: "+905069108093",
  telefonHref: "tel:+905069108093",
  whatsapp: "https://wa.me/905069108093",
  eposta: "busra@tastandesign.com",
  adres: "Folkart Towers A Kule, kat 28, Bayraklı, İzmir",
  sokak: "Folkart Towers A Kule, kat 28",
  ilce: "Bayraklı",
  sehir: "İzmir",
  bolge: "İzmir",
  ulke: "TR",
  instagram: "https://www.instagram.com/tastandesign/",
  /** Ofisin Google İşletme Profili. */
  harita: "https://www.google.com/maps?cid=2491107557229451811",
  logoYol: "/img/td.png",
  // TODO: Facebook, LinkedIn, posta kodu ve çalışma saatleri sitede yayımlanmadı.
  facebook: "",
  linkedin: "",
  postaKodu: "",
  calismaSaatleri: "",
} as const;

export const contact = {
  phoneLabel: isletme.telefonEtiket,
  phoneHref: isletme.telefonHref,
  whatsapp: isletme.whatsapp,
  email: isletme.eposta,
  adres: isletme.adres,
  instagram: isletme.instagram,
};
