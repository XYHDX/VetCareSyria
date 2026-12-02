'use client';

import Link from 'next/link';
import { partners as groups } from '@/data/partners';
import { useLanguage, LanguageProvider } from '@/context/LanguageContext';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { MotionRoot, Reveal, Stagger, StaggerItem, VCheck } from '@/components/motion/Motion';

const PartnersContent = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  return (
    <div className="flex min-h-screen flex-col bg-vcs-cream" dir={isArabic ? 'rtl' : 'ltr'}>
      <Header />
      <main className="flex-1">
        <section className="bg-prints-deep text-white">
          <div className="container mx-auto flex flex-col gap-6 px-4 py-16 md:flex-row md:items-end md:justify-between md:py-20">
            <Reveal className="max-w-3xl">
              <p className="eyebrow text-vcs-amber">{isArabic ? 'شركاؤنا' : 'Our partners'}</p>
              <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-6xl">
                {isArabic ? 'شركاؤنا ومنتجاتهم' : 'Partners and their products'}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-white/75">
                {isArabic
                  ? 'تعرّف على الشركاء الدوليين الذين نعمل معهم وأبرز منتجاتهم المتاحة في السوق السوري.'
                  : 'The international partners we work with, and the flagship products we bring to the Syrian market.'}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <Link href={href(language, '#products')} className="inline-flex items-center border border-white/40 px-6 py-3.5 font-bold text-white transition-colors hover:border-white hover:bg-white/10">
                {isArabic ? 'العودة إلى الرئيسية' : 'Back to homepage'}
              </Link>
            </Reveal>
          </div>
        </section>

        <div className="container mx-auto px-4 py-14">
          <Stagger className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3" gap={0.07}>
            {groups.map((partner) => (
              <StaggerItem key={partner.id}>
                <article id={partner.id} className="scroll-mt-32 bg-white p-7 transition-shadow duration-500 hover:shadow-[0_24px_50px_-20px_rgba(12,74,83,0.35)]">
                  <div className="flex items-center justify-between gap-4">
                    {partner.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={partner.logo} alt={partner.name} className="h-14 w-36 object-contain object-left rtl:object-right" />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center bg-vcs-cream text-sm font-bold text-vcs-teal">{partner.name.slice(0, 2)}</div>
                    )}
                    {partner.website && (
                      <a href={partner.website} target="_blank" rel="noreferrer" className="text-sm font-bold text-vcs-stone transition-colors hover:text-vcs-teal">
                        {isArabic ? 'الموقع ↗' : 'Website ↗'}
                      </a>
                    )}
                  </div>
                  <h2 className="mt-5 font-display text-xl font-bold text-vcs-deep">{partner.name}</h2>
                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {partner.products.map((product) => (
                      <li key={product} className="flex items-center gap-2 border border-vcs-sand bg-vcs-cream px-3 py-2 text-sm font-medium text-vcs-charcoal">
                        <VCheck className="h-3 w-3.5 shrink-0" />
                        {product}
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </main>
      <Footer />
    </div>
  );
};

import type { Lang } from '@/lib/i18n';
import { href } from '@/lib/i18n';

const PartnersPage = ({ lang }: { lang: Lang }) => (
  <LanguageProvider lang={lang}>
    <MotionRoot>
      <PartnersContent />
    </MotionRoot>
  </LanguageProvider>
);

export default PartnersPage;
