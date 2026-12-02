'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import Image from 'next/image';
import { partners } from '@/data/partners';
import { href } from '@/lib/i18n';
import { Reveal, Stagger, StaggerItem, VCheck } from '@/components/motion/Motion';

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

        <Stagger className="mt-12 grid grid-cols-1 gap-px bg-vcs-sand md:grid-cols-2 lg:grid-cols-3" gap={0.08}>
          {partners.map((partner) => {
            const preview = partner.products.slice(0, 4);
            const extraCount = partner.products.length - preview.length;
            return (
              <StaggerItem key={partner.id} className="h-full">
                <article className="group flex h-full flex-col bg-white p-7 transition-all duration-500 hover:z-10 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(12,74,83,0.35)]">
                  <div className="flex h-16 items-center justify-between gap-4">
                    {partner.logo ? (
                      <div className="relative h-14 w-36">
                        <Image src={partner.logo} alt={partner.name} fill className="object-contain object-left rtl:object-right" />
                      </div>
                    ) : (
                      <h3 className="font-display text-xl font-bold text-vcs-deep">{partner.name}</h3>
                    )}
                    <VCheck className="h-5 w-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100" color="#E3A23B" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-vcs-deep">{partner.name}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {preview.map((product) => (
                      <li key={product} className="border border-vcs-sand bg-vcs-cream px-3 py-1.5 text-sm font-medium text-vcs-charcoal">
                        {product}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between pt-6 text-sm font-bold">
                    {extraCount > 0 ? (
                      <Link href={href(language, `/partners#${partner.id}`)} className="text-vcs-teal hover:text-vcs-deep">
                        {isArabic ? `+${extraCount} منتجات أخرى` : `+${extraCount} more products`}
                      </Link>
                    ) : <span />}
                    {partner.website && (
                      <a href={partner.website} target="_blank" rel="noreferrer" className="text-vcs-stone transition-colors hover:text-vcs-teal">
                        {isArabic ? 'الموقع ↗' : 'Website ↗'}
                      </a>
                    )}
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
};

export default Products;
