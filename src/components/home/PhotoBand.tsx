'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';

const PHOTOS = [
  ['poultry-flock', 'Hens around a feeder', 'دجاج حول معلف'],
  ['poultry-chicks', 'Chicks with a hen', 'صيصان مع دجاجة'],
  ['poultry-coop', 'Hens in a poultry house', 'دجاج في المدجنة'],
  ['poultry-feeder', 'Rooster and hen at a feeder', 'ديك ودجاجة عند المعلف'],
  ['poultry-biosecurity-team', 'Veterinary team handling poultry', 'فريق بيطري يفحص الدواجن'],
  ['poultry-eggs-tray', 'Fresh eggs', 'بيض طازج'],
  ['cattle-dairy-cow', 'Dairy cows', 'أبقار حلوب'],
  ['poultry-flock-wall', 'Flock of hens', 'قطيع دجاج']
];

/** A strip of field photography that slides sideways as you scroll. */
const PhotoBand = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x1 = useTransform(scrollYProgress, [0, 1], isArabic ? ['-20%', '0%'] : ['0%', '-20%']);
  const x2 = useTransform(scrollYProgress, [0, 1], isArabic ? ['0%', '-20%'] : ['-20%', '0%']);

  const row = (items: string[][], x: typeof x1, tall: boolean) => (
    <motion.div style={{ x }} className="flex w-max gap-4">
      {[...items, ...items].map(([f, en, ar], i) => (
        <div key={`${f}-${i}`} className={`relative shrink-0 overflow-hidden ${tall ? 'h-64 w-80 md:h-80 md:w-[26rem]' : 'h-48 w-64 md:h-60 md:w-80'}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/brand/photo/${f}.webp`} alt={isArabic ? ar : en} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
        </div>
      ))}
    </motion.div>
  );

  return (
    <section ref={ref} className="overflow-hidden bg-white py-16" aria-label={isArabic ? 'صور من الميدان' : 'Photos from the field'}>
      <div className="space-y-4" dir="ltr">
        {row(PHOTOS.slice(0, 4), x1, true)}
        {row(PHOTOS.slice(3), x2, false)}
      </div>
    </section>
  );
};

export default PhotoBand;
