'use client';

import { motion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { CountUp, VCheck } from '@/components/motion/Motion';
import { partners } from '@/data/partners';

/** Key numbers + the registration credential, placed below the About section. */
const StatsBand = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const stats = [
    { to: 2005, still: true, suffix: '', en: 'Founded in Damascus', ar: 'التأسيس في دمشق' },
    { to: 85, suffix: '%', en: 'Of sales in poultry', ar: 'من مبيعاتنا للدواجن' },
    { to: partners.length, suffix: '', en: 'International partners', ar: 'شركاء دوليون' },
    { to: 1400, suffix: ' m²', en: 'Offices & warehouse', ar: 'مكاتب ومستودعات', format: true }
  ];

  return (
    <section dir={isArabic ? 'rtl' : 'ltr'} className="bg-vcs-deep text-white" aria-label={isArabic ? 'أرقامنا' : 'Key figures'}>
      <div className="container mx-auto grid grid-cols-2 px-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.en}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 * i }}
            className={`py-8 ${i > 0 ? 'md:border-s md:border-white/15 md:ps-8' : ''} ${i % 2 === 1 ? 'border-s border-white/15 ps-6 md:ps-8' : ''}`}
          >
            <div className="whitespace-nowrap font-display text-3xl font-bold md:text-5xl" dir="ltr" style={{ textAlign: isArabic ? 'right' : 'left' }}>
              {s.still ? s.to : <CountUp to={s.to} suffix={s.suffix} format={!!s.format} />}
            </div>
            <div className="mt-1 text-sm font-semibold text-vcs-mist">{isArabic ? s.ar : s.en}</div>
          </motion.div>
        ))}
      </div>
      <div className="border-t border-white/15">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="container mx-auto flex items-center gap-4 px-4 py-5"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-white">
            <VCheck className="h-5 w-6" />
          </span>
          <p className="text-[15px] font-semibold leading-snug md:text-base">
            {isArabic
              ? 'جميع منتجاتنا مسجّلة ومعتمدة من مديرية الصحة الحيوانية في وزارة الزراعة السورية.'
              : 'Every product we supply is registered and approved by the Syrian Directorate of Animal Health.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsBand;
