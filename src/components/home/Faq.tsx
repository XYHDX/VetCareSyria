'use client';

import { Plus } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { faq } from '@/data/faq';

const Faq = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  return (
    <section id="faq" dir={isArabic ? 'rtl' : 'ltr'} className="scroll-mt-28 bg-white py-20 md:py-28">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow text-vcs-teal">{isArabic ? 'أسئلة شائعة' : 'FAQ'}</p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-vcs-deep md:text-5xl">
            {isArabic ? 'شركتكم البيطرية في سوريا' : 'Your veterinary company in Syria'}
          </h2>
        </div>
        <div className="border-t border-vcs-sand">
          {faq[language].map(({ q, a }, i) => (
            <details key={q} open={i === 0} className="group border-b border-vcs-sand">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold text-vcs-deep [&::-webkit-details-marker]:hidden">
                <h3>{q}</h3>
                <Plus className="h-5 w-5 shrink-0 text-vcs-teal transition-transform duration-300 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="pb-6 leading-relaxed text-vcs-charcoal/85">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
