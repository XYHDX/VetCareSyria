'use client';

import { motion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { CountUp, Reveal } from '@/components/motion/Motion';
import { Trail } from '@/components/motion/Footprints';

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
      photos: [{ src: '/brand/photo/poultry-flock-closeup.webp', alt: isArabic ? 'دجاج أبيض' : 'White chickens', pos: 'object-center' }],
      print: '#0C4A53',
      accent: '#FFFFFF',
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
      photos: [
        { src: '/brand/photo/cattle-dairy-cow.webp', alt: isArabic ? 'أبقار' : 'Cows', pos: 'object-[72%_50%]' },
        { src: '/brand/photo/awassi-sheep.webp', alt: isArabic ? 'أغنام العواس' : 'Awassi sheep', pos: 'object-left' }
      ],
      print: '#FFFFFF',
      accent: '#E3A23B',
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
                <div className="flex overflow-hidden">
                  {it.photos.map((p) => (
                    <div key={p.src} className="relative flex-1 overflow-hidden">
                      <motion.img
                        src={p.src}
                        alt={p.alt}
                        variants={{ hover: { scale: 1.08 } }}
                        transition={{ duration: 0.8 }}
                        className={`absolute inset-0 h-full w-full object-cover ${p.pos}`}
                        loading="eager"
                      />
                    </div>
                  ))}
                </div>
                <div className="relative overflow-hidden p-8 sm:pe-48">
                  {/* a chicken walked across the card: free prints, no frame, kept clear of the text */}
                  <svg
                    viewBox="0 0 200 320"
                    preserveAspectRatio="xMaxYMax meet"
                    className="pointer-events-none absolute bottom-0 end-0 hidden h-full w-48 sm:block"
                    style={isArabic ? { transform: 'scaleX(-1)' } : undefined}
                    aria-hidden
                  >
                    <Trail from={[40, 360]} heading={22} steps={7} stride={52} gait={13} scale={0.66} color={it.print} accent={it.accent} opacity={0.42} stepTime={0.18} seed={i + 5} mode="inView" delay={0.4} />
                  </svg>
                  <div className="relative">
                    <div className={`font-display text-6xl font-bold ${it.text}`} dir="ltr" style={{ textAlign: isArabic ? 'right' : 'left' }}>
                      <CountUp to={it.pct} suffix="%" format={false} />
                    </div>
                    <div className={`mt-1 text-sm font-semibold ${it.sub}`}>{isArabic ? 'من مبيعاتنا' : 'of our sales'}</div>
                    <h3 className={`mt-5 font-display text-2xl font-bold ${it.text}`}>{it.title}</h3>
                    <p className={`mt-2 max-w-md leading-relaxed ${it.sub}`}>{it.body}</p>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        {/* attribution required by the photo's CC BY-SA licence */}
        <p className="mt-4 text-xs text-vcs-charcoal/60">
          {isArabic ? 'صورة أغنام العواس: ' : 'Awassi photo: '}
          <a href="https://commons.wikimedia.org/wiki/File:Awassi_sheep_Bulgaria_01.jpg" target="_blank" rel="noreferrer" className="underline"><bdi>Томасина</bdi></a>
          {isArabic ? '، ' : ', '}
          <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noreferrer" className="underline"><bdi>CC BY-SA 4.0</bdi></a>
          {isArabic ? '، مقتطعة' : ', cropped'}
        </p>
      </div>
    </section>
  );
};

export default Species;
