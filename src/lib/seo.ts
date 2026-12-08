import type { Metadata } from 'next';
import { faq } from '@/data/faq';
import { partners } from '@/data/partners';
import type { Lang } from '@/lib/i18n';

export const SITE_URL = 'https://www.vetcaresyria.com';

export type PageKey = 'home' | 'partners';

const COPY = {
  en: {
    title: 'Veterinary Company in Syria | VETCARESYRIA',
    short: 'VETCARESYRIA — Animal health is our concern',
    description:
      'Veterinary company in Damascus, Syria since 2005. Registered veterinary medicines, poultry vaccines and feed additives, with technical field support.',
    partnersTitle: 'Veterinary Products in Syria: Vaccines & Medicines | VETCARESYRIA',
    partnersDescription:
      'Poultry vaccines, veterinary medicines, premixes and feed additives in Syria from MSD Animal Health, Boehringer Ingelheim, Anpario, Zenex and more.',
    locale: 'en_US'
  },
  ar: {
    title: 'شركة بيطرية في سوريا | السورية للرعاية البيطرية',
    short: 'السورية للرعاية البيطرية — صحة الحيوان هي اهتمامنا',
    description:
      'شركة بيطرية في دمشق، سوريا منذ 2005. استيراد وتوزيع أدوية بيطرية ولقاحات دواجن وإضافات علفية مسجّلة، مع دعم فني في معظم المحافظات السورية.',
    partnersTitle: 'منتجات بيطرية في سوريا: لقاحات وأدوية | السورية للرعاية البيطرية',
    partnersDescription:
      'المنتجات البيطرية التي توزّعها السورية للرعاية البيطرية في سوريا: لقاحات دواجن وإضافات علفية وبريمكسات وأدوية بيطرية من شركاء دوليين.',
    locale: 'ar_SY'
  }
} as const;

export const pageMetadata = (lang: Lang, page: PageKey): Metadata => {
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
        ? ['شركة بيطرية في سوريا', 'شركة أدوية بيطرية سوريا', 'أدوية بيطرية سوريا', 'لقاحات دواجن', 'إضافات علفية', 'السورية للرعاية البيطرية', 'بيطري دمشق', 'صحة الحيوان']
        : ['veterinary company Syria', 'vet company Syria', 'veterinary medicines Syria', 'poultry vaccines Syria', 'feed additives Syria', 'VETCARESYRIA', 'animal health Damascus', 'veterinary distributor Syria'],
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
      title,
      description,
      locale: c.locale,
      alternateLocale: lang === 'ar' ? ['en_US'] : ['ar_SY'],
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'VETCARESYRIA' }]
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    // set GOOGLE_SITE_VERIFICATION in Vercel to verify the site in Google Search Console
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
    formatDetection: { telephone: false }
  };
};

/** schema.org data so search engines and AI answer engines can read who we are, where, and what we sell. */
export const jsonLd = (lang: Lang, page: PageKey) => {
  const ar = lang === 'ar';
  const org = {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: 'VETCARESYRIA',
    alternateName: ['Vetcaresyria', 'السورية للرعاية البيطرية'],
    url: SITE_URL,
    logo: `${SITE_URL}/android-chrome-512x512.png`,
    image: `${SITE_URL}/og-image.png`,
    slogan: ar ? 'صحة الحيوان هي اهتمامنا' : 'Animal health is our concern',
    description: COPY[lang].description,
    foundingDate: '2005',
    sameAs: ['https://www.facebook.com/vetcaresyria', 'https://www.instagram.com/vetcaresyria'],
    foundingLocation: { '@type': 'Place', name: 'Damascus, Syria' },
    founder: [
      { '@type': 'Person', name: 'Dr. Haysam Demeriah', jobTitle: 'Co-Owner & Technical Manager' },
      { '@type': 'Person', name: 'Eng. Anas Al-Nachawati', jobTitle: 'Co-Owner & Sales Manager' }
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Adra Industrial City, Building No. 710',
      addressLocality: 'Adra',
      addressRegion: 'Damascus Countryside',
      postOfficeBoxNumber: '8446',
      addressCountry: 'SY'
    },
    areaServed: { '@type': 'Country', name: 'Syria' },
    telephone: '+963-11-5852338',
    faxNumber: '+963-11-5852340',
    email: 'vetcaresyria@gmail.com',
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'sales', telephone: '+963-11-5852338', areaServed: 'SY', availableLanguage: ['ar', 'en'] },
      { '@type': 'ContactPoint', contactType: 'technical support', telephone: '+963-944-254816', areaServed: 'SY', availableLanguage: ['ar', 'en'] }
    ],
    knowsAbout: ['Veterinary pharmaceuticals', 'Poultry vaccines', 'Feed additives', 'Animal health', 'Livestock', 'Poultry'],
    brand: partners.map((p) => ({ '@type': 'Brand', name: p.name, ...(p.website ? { url: p.website } : {}) })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: ar ? 'المنتجات البيطرية' : 'Veterinary products',
      itemListElement: partners.map((p) => ({
        '@type': 'OfferCatalog',
        name: p.name,
        itemListElement: p.products.map((name, i) => ({ '@type': 'ListItem', position: i + 1, name }))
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
  const path = `${ar ? '/ar' : ''}${page === 'partners' ? '/partners' : ''}`;
  const url = `${SITE_URL}${path || '/'}`;
  const webPage = {
    '@type': page === 'partners' ? 'CollectionPage' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page === 'partners' ? COPY[lang].partnersTitle : COPY[lang].title,
    description: page === 'partners' ? COPY[lang].partnersDescription : COPY[lang].description,
    inLanguage: lang,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` }
  };
  const extra =
    page === 'home'
      ? {
        '@type': 'FAQPage',
        mainEntity: faq[lang].map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
      }
      : {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: ar ? 'الرئيسية' : 'Home', item: `${SITE_URL}${ar ? '/ar' : '/'}` },
          { '@type': 'ListItem', position: 2, name: ar ? 'شركاؤنا' : 'Our partners', item: url }
        ]
      };
  return { '@context': 'https://schema.org', '@graph': [org, site, webPage, extra] };
};

/** Served at /company.json */
export const companyData = () => ({
  name: 'VETCARESYRIA',
  nameArabic: 'السورية للرعاية البيطرية',
  type: 'Veterinary company: importer and distributor of veterinary medicines, poultry vaccines and feed additives',
  country: 'Syria',
  founded: 2005,
  website: SITE_URL,
  description: { en: COPY.en.description, ar: COPY.ar.description },
  address: 'Adra Industrial City, Building No. 710, Damascus Countryside, Syria. P.O. Box 8446, Damascus.',
  contact: { phone: ['+963-11-5852338', '+963-11-5852339'], technicalTeam: '+963-944-254816', fax: '+963-11-5852340', email: 'vetcaresyria@gmail.com' },
  salesSplit: { poultry: '85%', largeAnimals: '15%' },
  partners: partners.map(({ name, website, products }) => ({ name, website, products })),
  faq
});
