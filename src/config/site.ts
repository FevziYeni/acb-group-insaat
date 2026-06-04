const whatsappMessage =
  "Merhaba ACB Group & İnşaat, projem hakkında bilgi almak istiyorum.";

export const siteConfig = {
  brandName: "ACB Group & İnşaat",
  legalName: "ACB Group & İnşaat Güvenal Kuyumculuk",
  slogan: "Yuvanız Güvenal'tında",
  url: "https://acbgroup.com.tr",
  readableUrl: "acbgroup.com.tr",
  email: "info@acbgroup.com.tr",
  emailDisplay: "İnfo@acbgroup.com.tr",
  phoneDisplay: "+90 (533) 472 45 45",
  phoneHref: "+905334724545",
  whatsappNumber: "905334724545",
  whatsappMessage,
  whatsappUrl: `https://wa.me/905334724545?text=${encodeURIComponent(
    whatsappMessage
  )}`,
  address: "Güngören / İstanbul",
  addressLocality: "Güngören",
  addressRegion: "İstanbul",
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  additionalType: "https://schema.org/GeneralContractor",
  name: siteConfig.legalName,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phoneHref,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.addressLocality,
    addressRegion: siteConfig.addressRegion,
  addressCountry: "TR",
  },
  areaServed: ["İstanbul", "Güngören", "Kartal", "Zeytinburnu", "Bahçelievler"],
  serviceType: [
    "Kentsel dönüşüm",
    "Konut inşaatı",
    "Kat karşılığı inşaat",
    "Anahtar teslim proje",
  ],
};
