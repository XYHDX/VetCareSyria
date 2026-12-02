'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import HeroVisual from '@/components/home/HeroVisual';
import { Trail } from '@/components/motion/Footprints';
import { WordRise } from '@/components/motion/Motion';

const Hero = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section id="home" dir={isArabic ? 'rtl' : 'ltr'} className="relative isolate overflow-hidden bg-vcs-deep scroll-mt-28 text-white">
      {/* motion only: chickens walk diagonally across the hero — no fixed pattern behind the text */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        style={isArabic ? { transform: 'scaleX(-1)' } : undefined}
        aria-hidden
      >
        <Trail from={[-60, 980]} heading={58} steps={24} opacity={0.16} seed={1} />
        <Trail from={[620, 980]} heading={34} steps={16} opacity={0.14} seed={2} delay={2.4} />
        <Trail from={[1700, 120]} heading={236} steps={20} opacity={0.14} seed={3} delay={4.8} />
        <Trail from={[1080, -60]} heading={208} steps={14} opacity={0.12} seed={4} delay={7.2} accent={null} />
      </svg>
      <div className="container relative z-10 mx-auto grid items-center gap-8 px-4 pb-8 pt-10 md:pt-14 lg:h-[calc(100svh-15.5rem)] lg:min-h-[460px] lg:max-h-[720px] lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pb-14 lg:pt-8">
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

          <h1 className="mt-5 font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl rtl:leading-[1.3]">
            <WordRise key={language} text={isArabic ? 'صحة الحيوان هي اهتمامنا' : 'Animal health is our concern'} delay={0.15} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
          >
            {isArabic
              ? 'نستورد ونوزّع أدوية بيطرية ولقاحات وإضافات علفية مسجّلة لدى مديرية الصحة الحيوانية، مع دعم فني في معظم المحافظات السورية.'
              : 'We import and distribute registered veterinary pharmaceuticals, vaccines and feed additives — backed by technical support across Syria.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-7 flex flex-wrap gap-3"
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

        <div className="h-full min-h-0">
          <HeroVisual isArabic={isArabic} />
        </div>
      </div>

    </section>
  );
};

export default Hero;
