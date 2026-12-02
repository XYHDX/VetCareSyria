'use client';

import { motion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { CountUp, Reveal } from '@/components/motion/Motion';

/** Species colour-coding from the guidelines: amber = poultry, teal = large animals. */
const Species = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';

  const items = [
    {
      key: 'poultry',
      pct: 85,
      bg: 'bg-vcs-amber',
      text: 'text-vcs-deep',
      sub: 'text-vcs-deep/75',
      photo: '/brand/photo/poultry-flock-closeup.webp',
      panel: '/brand/pattern/panel-grain-amber.webp',
      title: isArabic ? 'الدواجن' : 'Poultry',
      body: isArabic
        ? 'لقاحات، مضادات كوكسيديا، فيتامينات وإلكتروليتات وإضافات علفية لدجاج اللحم والبياض والأمهات.'
        : 'Vaccines, anticoccidials, vitamins, electrolytes and feed additives for broilers, layers and breeders.'
    },
    {
      key: 'large',
      pct: 15,
      bg: 'bg-vcs-teal',
      text: 'text-white',
      sub: 'text-white/75',
      photo: '/brand/photo/cattle-dairy-cow.webp',
      panel: '/brand/pattern/panel-grain-teal.webp',
      title: isArabic ? 'المواشي' : 'Large animals',
      body: isArabic
        ? 'مضادات حيوية ومضادات طفيليات ومكمّلات للأبقار والأغنام والماعز، مع دعم فني ميداني.'
        : 'Antibiotics, antiparasitics and supplements for cattle, sheep and goats — backed by technical field support.'
    }
  ];

  return (
    <section id="species" dir={isArabic ? 'rtl' : 'ltr'} className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-4">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-vcs-teal">{isArabic ? 'ما نخدمه' : 'What we serve'}</p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-vcs-deep md:text-5xl">
            {isArabic ? 'من المدجنة إلى المزرعة' : 'From the poultry house to the farm'}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.key} dir={i === 0 ? (isArabic ? 'left' : 'right') : isArabic ? 'right' : 'left'} delay={0.1 * i}>
              <motion.article whileHover="hover" className={`group grid h-full grid-rows-[260px_auto] ${it.bg}`}>
                <div className="relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <motion.img
                    src={it.photo}
                    alt={it.title}
                    variants={{ hover: { scale: 1.08 } }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="eager"
                  />
                </div>
                <div className="grid grid-cols-[1fr_auto] items-end gap-6 p-8">
                  <div>
                    <div className={`font-display text-6xl font-bold ${it.text}`} dir="ltr" style={{ textAlign: isArabic ? 'right' : 'left' }}>
                      <CountUp to={it.pct} suffix="%" format={false} />
                    </div>
                    <div className={`mt-1 text-sm font-semibold ${it.sub}`}>{isArabic ? 'من مبيعاتنا' : 'of our sales'}</div>
                    <h3 className={`mt-5 font-display text-2xl font-bold ${it.text}`}>{it.title}</h3>
                    <p className={`mt-2 max-w-md leading-relaxed ${it.sub}`}>{it.body}</p>
                  </div>
                  {/* one complete herd panel — never cropped, never under text */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.panel} alt="" aria-hidden className="hidden h-28 w-40 object-cover sm:block" />
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Species;
