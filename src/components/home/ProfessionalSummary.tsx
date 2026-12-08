'use client';

import { useLanguage } from '@/context/LanguageContext';
import { ParallaxImage, Reveal, Stagger, StaggerItem, VCheck } from '@/components/motion/Motion';

const ProfessionalSummary = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';

  const points = isArabic
    ? [
      'منتجات مسجّلة ومعتمدة من مديرية الصحة الحيوانية.',
      'شركاء دوليون موثوقون.',
      'دعم فني ميداني في معظم المحافظات السورية.',
      'منشأة بمساحة 1400 م² في المدينة الصناعية بعدرا.'
    ]
    : [
      'Every product registered and approved by the Directorate of Animal Health.',
      'Trusted international partners.',
      'Technical field support across most Syrian governorates.',
      'A 1,400 m² facility in Adra Industrial City — offices and warehouse.'
    ];

  return (
    <section id="about" dir={isArabic ? 'rtl' : 'ltr'} className="scroll-mt-28 bg-vcs-cream py-20 md:py-28">
      <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2 lg:gap-20">
        <Reveal dir={isArabic ? 'left' : 'right'} className="relative">
          <ParallaxImage src="/brand/photo/poultry-flock-wall.webp" alt={isArabic ? 'قطيع دجاج سليم' : 'A healthy flock of hens'} className="aspect-[4/5] w-full" />
          <div className="absolute bottom-0 start-0 bg-vcs-deep px-6 py-5 text-white">
            <div className="font-display text-4xl font-bold">20+</div>
            <div className="text-sm text-vcs-mist">{isArabic ? 'عاماً في خدمة مربي الدواجن السوريين' : 'years serving Syrian Poultry farmers'}</div>
          </div>
          <div className="absolute -end-3 -top-3 h-24 w-24 bg-vcs-amber md:-end-5 md:-top-5" aria-hidden />
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow text-vcs-teal">{isArabic ? 'من نحن' : 'Who we are'}</p>
            <h2 className={`mt-4 font-display text-4xl font-bold text-vcs-deep md:text-5xl ${isArabic ? 'leading-normal md:leading-normal' : 'leading-tight'}`}>
              {isArabic ? 'شريك مربي الدواجن السوريين منذ 2005' : 'Partner to Syrian Poultry farmers since 2005'}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-vcs-charcoal/85">
              {isArabic
                ? 'أسس الدكتور هيثم ضميرية والمهندس أنس نشواتي السورية للرعاية البيطرية في دمشق عام 2005. نستورد ونوزّع أدوية بيطرية ولقاحات وإضافات علفية عالية الجودة من شركات عالمية معروفة، ونلتزم التزاماً كاملاً بأنظمة الاستيراد البيطرية في سوريا.'
                : 'Founded in Damascus in 2005 by Dr. Haysam Demeriah and Eng. Anas Al-Nachawati, VETCARESYRIA imports and distributes high-quality veterinary medicines, vaccines and feed additives from well-known international manufacturers — in full compliance with Syrian veterinary import regulations.'}
            </p>
          </Reveal>

          <Stagger className="mt-8 space-y-4" gap={0.12}>
            {points.map((p, i) => (
              <StaggerItem key={p} className="flex items-start gap-4 border-b border-vcs-sand pb-4">
                <VCheck className="mt-1 h-5 w-6 shrink-0" delay={0.15 * i + 0.2} />
                <span className="text-[17px] font-medium text-vcs-charcoal">{p}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalSummary;
