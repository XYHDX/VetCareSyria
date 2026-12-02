'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import GrainHerd from '@/components/motion/GrainHerd';
import { CountUp, WordRise } from '@/components/motion/Motion';

const Hero = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const Arrow = isArabic ? ArrowLeft : ArrowRight;
  const stats = [
    { to: 2005, format: false, suffix: '', en: 'Founded in Damascus', ar: 'التأسيس في دمشق', still: true },
    { to: 85, format: false, suffix: '%', en: 'Poultry', ar: 'الدواجن' },
    { to: 15, format: false, suffix: '%', en: 'Large animals', ar: 'المواشي' },
    { to: 1400, format: true, suffix: ' m²', en: 'Offices & warehouse', ar: 'مكاتب ومستودعات' }
  ];

  return (
    <section id="home" dir={isArabic ? 'rtl' : 'ltr'} className="relative overflow-hidden bg-grain-deep animate-grain-drift scroll-mt-28 text-white">
      <div className="container relative mx-auto grid items-center gap-10 px-4 pb-10 pt-14 md:pt-20 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow inline-flex items-center gap-3 text-vcs-amber"
          >
            <span className="inline-block h-[3px] w-10 bg-vcs-amber" />
            {isArabic ? 'منذ 2005 · دمشق، سوريا' : 'Since 2005 · Damascus, Syria'}
          </motion.p>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            <WordRise key={language} text={isArabic ? 'صحة الحيوان هي اهتمامنا' : 'Animal health is our concern'} delay={0.15} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl"
          >
            {isArabic
              ? 'نستورد ونوزّع أدوية بيطرية ولقاحات وإضافات علفية مسجّلة لدى مديرية الصحة الحيوانية، مع دعم فني في معظم المحافظات السورية.'
              : 'We import and distribute registered veterinary pharmaceuticals, vaccines and feed additives — backed by technical support across Syria.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link href="#contact" className="group inline-flex items-center gap-3 bg-vcs-amber px-7 py-4 font-bold text-vcs-deep transition-colors hover:bg-white">
              {isArabic ? 'تواصل معنا' : 'Contact us'}
              <Arrow className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
            <Link href="#products" className="inline-flex items-center border border-white/40 px-7 py-4 font-bold text-white transition-colors hover:border-white hover:bg-white/10">
              {isArabic ? 'شركاؤنا ومنتجاتهم' : 'Partners & products'}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto w-full max-w-[620px]"
        >
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 3 }}>
            <GrainHerd className="h-auto w-full" />
          </motion.div>
        </motion.div>
      </div>

      <div className="relative border-t border-white/15">
        <div className="container mx-auto grid grid-cols-2 px-4 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.en}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * i + 0.4 }}
              className={`py-7 ${i > 0 ? 'md:border-s md:border-white/15 md:ps-8' : ''} ${i % 2 === 1 ? 'border-s border-white/15 ps-6 md:ps-8' : ''}`}
            >
              <div className="whitespace-nowrap font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl" dir="ltr" style={{ textAlign: isArabic ? 'right' : 'left' }}>
                {'still' in s ? s.to : <CountUp to={s.to} suffix={s.suffix} format={s.format} />}
              </div>
              <div className="mt-1 text-sm font-semibold text-vcs-mist">{isArabic ? s.ar : s.en}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
