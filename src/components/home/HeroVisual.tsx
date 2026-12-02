'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { VCheck } from '@/components/motion/Motion';

type Slide = { src: string; en: string; ar: string; tag: string; tagText: string };

const SLIDES: Slide[] = [
  { src: '/brand/photo/poultry-hen.webp', en: 'Layers & broilers', ar: 'البياض واللاحم', tag: 'bg-vcs-amber', tagText: 'text-vcs-deep' },
  { src: '/brand/photo/poultry-biosecurity-team.webp', en: 'Vaccination & biosecurity', ar: 'التحصين والأمن الحيوي', tag: 'bg-vcs-amber', tagText: 'text-vcs-deep' },
  { src: '/brand/photo/poultry-chick-in-hands.webp', en: 'Hatcheries & chicks', ar: 'المفاقس والصيصان', tag: 'bg-vcs-amber', tagText: 'text-vcs-deep' },
  { src: '/brand/photo/poultry-flock-wall.webp', en: 'Flock health', ar: 'صحة القطيع', tag: 'bg-vcs-amber', tagText: 'text-vcs-deep' },
  { src: '/brand/photo/poultry-eggs-tray.webp', en: 'Egg production', ar: 'إنتاج البيض', tag: 'bg-vcs-amber', tagText: 'text-vcs-deep' }
];
const DURATION = 5500;

/** Hero visual: field photography that slowly zooms and crossfades by species, with a credential card. */
const HeroVisual = ({ isArabic }: { isArabic: boolean }) => {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), DURATION);
    return () => clearInterval(t);
  }, []);

  const s = SLIDES[i];

  return (
    <div className="relative mx-auto h-full w-full max-w-[640px]">
      <motion.div
        initial={{ clipPath: 'inset(0 0 100% 0)' }}
        animate={{ clipPath: 'inset(0 0 0% 0)' }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="relative aspect-[4/3] overflow-hidden bg-vcs-ink lg:aspect-auto lg:h-full"
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={s.src}
            src={s.src}
            alt={isArabic ? s.ar : s.en}
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: reduce ? 1 : 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: DURATION / 1000 + 1.2, ease: 'linear' } }}
          />
        </AnimatePresence>

        {/* species tag */}
        <div className="absolute start-0 top-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={s.en}
              initial={{ x: isArabic ? 40 : -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: isArabic ? -40 : 40, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className={`${s.tag} ${s.tagText} px-5 py-2.5 text-sm font-bold uppercase tracking-[0.2em] rtl:tracking-normal`}
            >
              {isArabic ? s.ar : s.en}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* progress segments */}
        <div className="absolute inset-x-6 bottom-6 flex gap-2" dir="ltr">
          {SLIDES.map((sl, k) => (
            <button key={sl.src} type="button" onClick={() => setI(k)} aria-label={sl.en} className="relative h-1 flex-1 bg-white/35">
              {k === i && (
                <motion.span
                  key={`bar-${i}`}
                  className="absolute inset-y-0 left-0 bg-white"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: DURATION / 1000, ease: 'linear' }}
                />
              )}
              {k < i && <span className="absolute inset-0 bg-white" />}
            </button>
          ))}
        </div>
      </motion.div>

      {/* credential card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-10 start-[-1.5rem] hidden max-w-[280px] bg-white p-4 text-vcs-deep shadow-[0_30px_60px_-25px_rgba(0,0,0,0.5)] sm:block lg:start-[-3rem]"
      >
        <div className="flex items-start gap-3">
          <VCheck className="mt-1 h-5 w-6 shrink-0" delay={1.5} />
          <p className="text-[15px] font-semibold leading-snug">
            {isArabic
              ? 'جميع منتجاتنا مسجّلة ومعتمدة من مديرية الصحة الحيوانية'
              : 'Every product registered and approved by the Directorate of Animal Health'}
          </p>
        </div>
      </motion.div>

      {/* amber corner accent */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="absolute -end-4 -top-4 h-20 w-20 origin-center bg-vcs-amber md:-end-6 md:-top-6"
        aria-hidden
      />
    </div>
  );
};

export default HeroVisual;
