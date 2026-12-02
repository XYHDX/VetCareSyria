'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { partners } from '@/data/partners';
import { href } from '@/lib/i18n';
import { Reveal } from '@/components/motion/Motion';
import PartnerCard from '@/components/home/PartnerCard';

const Products = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  return (
    <section id="products" className="scroll-mt-28 bg-vcs-cream py-20 md:py-28" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-vcs-teal">{isArabic ? 'شركاؤنا' : 'Our partners'}</p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-vcs-deep md:text-5xl">
              {isArabic ? 'منتجات عالمية، متوفرة في سوريا' : 'World-class products, available in Syria'}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-vcs-charcoal/80">
              {isArabic
                ? 'لمحة عن أبرز منتجات شركائنا الدوليين. للتفاصيل الكاملة، تصفّح صفحة الشركاء.'
                : 'A preview of our international partners’ flagship products. Explore the partners page for the full range.'}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <Link href={href(language, '/partners')} className="group inline-flex items-center gap-3 bg-vcs-deep px-6 py-3.5 font-bold text-white transition-colors hover:bg-vcs-teal">
              {isArabic ? 'كل الشركاء والمنتجات' : 'All partners & products'}
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner, i) => (
            <PartnerCard
              key={partner.id}
              partner={partner}
              index={i}
              isArabic={isArabic}
              moreHref={href(language, `/partners#${partner.id}`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
