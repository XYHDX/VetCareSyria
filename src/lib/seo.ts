import type { Metadata } from 'next';
import { partners } from '@/data/partners';
import type { Lang } from '@/lib/i18n';

export const SITE_URL = 'https://www.vetcaresyria.com';

const COPY = {
  en: {
    title: 'VETCARESYRIA — Veterinary medicines, poultry vaccines & feed additives in Syria',
    short: 'VETCARESYRIA — Animal health is our concern',
    description:
      'VETCARESYRIA (since 2005, Damascus) imports and distributes registered veterinary pharmaceuticals, poultry vaccines and feed additives from Boehringer Ingelheim, MSD Animal Health, Zenex, Anpario, Sanzyme and more — with technical support across Syria.',
    partnersTitle: 'Partners & products — VETCARESYRIA',
    partnersDescription:
      'Veterinary products VETCARESYRIA distributes in Syria from Boehringer Ingelheim, MSD Animal Health, Zenex, Anpario, Sanzyme, Alestesharia and Vemo: poultry vaccines, feed additives, premixes and veterinary medicines.',
    locale: 'en_US'
  },
  ar: {
    title: 'السورية للرعاية البيطرية — أدوية بيطرية ولقاحات دواجن وإضافات علفية في سوريا',
    short: 'السورية للرعاية البيطرية — صحة الحيوان هي اهتمامنا',
    description:
      'السورية للرعاية البيطرية (منذ 2005، دمشق) تستورد وتوزّع أدوية بيطرية ولقاحات دواجن وإضافات علفية مسجّلة من بورينغر إنغلهايم وMSD للصحة الحيوانية وزينكس وأنباريو وسانزايم وغيرها، مع دعم فني في جميع المحافظات السورية.',
    partnersTitle: 'الشركاء والمنتجات — السورية للرعاية البيطرية',
    partnersDescription:
      'المنتجات البيطرية التي توزّعها السورية للرعاية البيطرية في سوريا: لقاحات دواجن وإضافات علفية وبريمكسات وأدوية بيطرية من شركاء دوليين.',
    locale: 'ar_SY'
  }
} as const;

export const pageMetadata = (lang: Lang, page: 'home' | 'partners'): Metadata => {
  const c = COPY[lang];
  const path = page === 'home' ? '' : '/partners';
  const url = `${lang === 'ar' ? '/ar' : ''}${path}` || '/';
  const title = page === 'home' ? c.title : c.partnersTitle;
  const description = page === 'home' ? c.description : c.partnersDescription;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: 'VETCARESYRIA',
    keywords:
      lang === 'ar'
        ? ['أدوية بيطرية سوريا', 'لقاحات دواجن', 'إضافات علفية', 'السورية للرعاية البيطرية', 'بيطري دمشق', 'صحة الحيوان']
        : ['veterinary medicines Syria', 'poultry vaccines Syria', 'feed additives Syria', 'VETCARESYRIA', 'animal health Damascus', 'veterinary distributor Syria'],
    alternates: {
      canonical: url,
      languages: { en: path || '/', ar: `/ar${path}`, 'x-default': path || '/' }
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/favicon.svg', type: 'image/svg+xml' }
      ],
      apple: '/apple-touch-icon.png'
    },
    manifest: '/site.webmanifest',
    openGraph: {
      type: 'website',
      url,
      siteName: 'VETCARESYRIA',
      title: c.short,
      description,
      locale: c.locale,
      alternateLocale: lang === 'ar' ? ['en_US'] : ['ar_SY'],
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'VETCARESYRIA' }]
    },
    twitter: { card: 'summary_large_image', title: c.short, description, images: ['/og-image.png'] },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false }
  };
};

/** schema.org data so search engines and AI answer engines can read who we are, where, and what we sell. */
export const jsonLd = (lang: Lang) => {
  const ar = lang === 'ar';
  const org = {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: 'VETCARESYRIA',
    alternateName: ['Vetcaresyria', 'السورية للرعاية البيطرية'],
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo/logo_vertical_fullcolor.svg`,
    image: `${SITE_URL}/og-image.png`,
    slogan: ar ? 'صحة الحيوان هي اهتمامنا' : 'Animal health is our concern',
    description: COPY[lang].description,
    foundingDate: '2005',
    sameAs: ['https://www.facebook.com/vetcaresyria', 'https://www.instagram.com/vetcaresyria', 'https://x.com/vetcaresyria'],
    foundingLocation: { '@type': 'Place', name: 'Damascus, Syria' },
    founder: [
      { '@type': 'Person', name: 'Dr. Haysam Demeriah', jobTitle: 'Co-Owner & Technical Manager' },
      { '@type': 'Person', name: 'Eng. Anas Al-Nachawati', jobTitle: 'Co-Owner & Sales Manager' }
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Adra Industrial City, Chemical Zone, Building No. 710',
      addressLocality: 'Adra',
      addressRegion: 'Damascus Countryside',
      postOfficeBoxNumber: '8446',
      addressCountry: 'SY'
    },
    areaServed: { '@type': 'Country', name: 'Syria' },
    telephone: '+963-11-5852338',
    faxNumber: '+963-11-5852340',
    email: 'vetcaresyria@gmail.com',
    knowsAbout: ['Veterinary pharmaceuticals', 'Poultry vaccines', 'Feed additives', 'Animal health', 'Livestock', 'Poultry'],
    brand: partners.map((p) => ({ '@type': 'Brand', name: p.name, ...(p.website ? { url: p.website } : {}) })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: ar ? 'المنتجات البيطرية' : 'Veterinary products',
      itemListElement: partners.map((p) => ({
        '@type': 'OfferCatalog',
        name: p.name,
        itemListElement: p.products.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Product', name, brand: { '@type': 'Brand', name: p.name } } }))
      }))
    }
  };
  const site = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'VETCARESYRIA',
    inLanguage: ar ? 'ar' : 'en',
    publisher: { '@id': `${SITE_URL}/#organization` }
  };
  const faq = {
    '@type': 'FAQPage',
    mainEntity: (ar
      ? [
        ['ما هي السورية للرعاية البيطرية؟', 'شركة سورية تأسست عام 2005 في دمشق، تستورد وتوزّع أدوية بيطرية ولقاحات وإضافات علفية مسجّلة لدى مديرية الصحة الحيوانية.'],
        ['من هم شركاء السورية للرعاية البيطرية؟', 'بورينغر إنغلهايم، MSD للصحة الحيوانية، زينكس، أنباريو، سانزايم، الاستشارية للدواجن والأعلاف، وفيمو.'],
        ['أين تقع الشركة؟', 'المدينة الصناعية بعدرا، المنطقة الكيماوية، مبنى 710، ريف دمشق، سوريا. ص.ب 8446 دمشق.'],
        ['ما القطاعات التي تخدمها الشركة؟', 'الدواجن (نحو 85% من المبيعات) والمواشي (نحو 15%)، مع دعم فني ميداني في معظم المحافظات.']
      ]
      : [
        ['What is VETCARESYRIA?', 'A Syrian company founded in Damascus in 2005 that imports and distributes registered veterinary pharmaceuticals, vaccines and feed additives approved by the Directorate of Animal Health.'],
        ['Which companies does VETCARESYRIA represent?', 'Boehringer Ingelheim, MSD Animal Health, Zenex, Anpario, Sanzyme, Alestesharia for Poultry & Feed, and Vemo.'],
        ['Where is VETCARESYRIA located?', 'Adra Industrial City, Chemical Zone, Building No. 710, Damascus Countryside, Syria (P.O. Box 8446, Damascus).'],
        ['Which sectors does VETCARESYRIA serve?', 'Mainly poultry (about 85% of sales) and large animals (about 15%), with technical field support across most Syrian governorates.']
      ]
    ).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
  };
  return { '@context': 'https://schema.org', '@graph': [org, site, faq] };
};
