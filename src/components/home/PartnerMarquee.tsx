'use client';

import { useLanguage } from '@/context/LanguageContext';
import { partners } from '@/data/partners';
import { Marquee } from '@/components/motion/Motion';

const PartnerMarquee = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const list = partners;

  return (
    <section className="border-b border-vcs-sand bg-white py-8" aria-label={isArabic ? 'شركاؤنا الدوليون' : 'Our international partners'}>
      <div className="container mx-auto mb-5 px-4" dir={isArabic ? 'rtl' : 'ltr'}>
        <p className="eyebrow text-vcs-stone">{isArabic ? 'شركاؤنا الدوليون' : 'Trusted international partners'}</p>
      </div>
      <Marquee rtl={isArabic}>
        {list.map((p) => (
          <a key={p.id} href={p.website} target="_blank" rel="noreferrer" className="group mx-8 flex h-16 w-40 items-center justify-center md:mx-12">
            {p.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={p.logo}
                alt={p.name}
                className="max-h-14 max-w-full object-contain opacity-70 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0"
              />
            ) : (
              <span className="whitespace-nowrap font-display text-xl font-bold text-vcs-stone transition-colors duration-500 group-hover:text-vcs-teal">{p.name}</span>
            )}
          </a>
        ))}
      </Marquee>
    </section>
  );
};

export default PartnerMarquee;
