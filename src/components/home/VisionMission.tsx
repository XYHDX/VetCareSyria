'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Motion';

const VisionMission = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';

  const blocks = [
    {
      k: isArabic ? 'الرؤية' : 'Vision',
      t: isArabic
        ? 'أن نكون شركة رائدة في الأدوية البيطرية والإضافات العلفية، معروفة محلياً وإقليمياً بحلولها المبتكرة والموثوقة.'
        : 'To become a leading company in veterinary pharmaceuticals and feed additives, recognised locally and regionally for innovative and trusted solutions.'
    },
    {
      k: isArabic ? 'الرسالة' : 'Mission',
      t: isArabic
        ? 'تقديم أدوية بيطرية وإضافات علفية عالية الجودة تلبي باستمرار الاحتياجات المتغيرة للسوق السوري.'
        : 'To provide high-quality veterinary pharmaceuticals and feed additives that continuously meet the changing needs of the Syrian market.'
    }
  ];

  const values = isArabic
    ? [
      ['الانتماء', 'نساهم في تطوير قطاع الثروة الحيوانية، أحد أهم قطاعات الاقتصاد السوري.'],
      ['الالتزام والشراكة', 'علاقات طويلة الأمد بين مربي الدواجن السوريين وموردينا العالميين، مع خدمة فنية واحترام كامل لالتزاماتنا.'],
      ['تطوير الكوادر', 'نستثمر في مهارات فريقنا لبناء كادر متمكّن يرفع أداء مؤسستنا.']
    ]
    : [
      ['Patriotism', 'We contribute to developing Syria’s livestock sector — one of the most important sectors of the economy.'],
      ['Commitment & Partnership', 'Long-lasting relationships between Syrian Poultry farmers and our international suppliers, backed by technical service.'],
      ['People Development', 'We invest in our team’s skills to build an empowered staff that improves our performance.']
    ];

  return (
    <section id="vision" dir={isArabic ? 'rtl' : 'ltr'} className="bg-print-dots-deep py-20 text-white md:py-28">
      <div className="container mx-auto px-4">
        <div className="grid gap-px bg-white/15 md:grid-cols-2">
          {blocks.map((b, i) => (
            <Reveal key={b.k} delay={0.15 * i} className="bg-vcs-deep p-8 md:p-12">
              <p className="eyebrow text-vcs-amber">{b.k}</p>
              <p className="mt-5 font-display text-2xl font-bold leading-snug md:text-3xl">{b.t}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <p className="eyebrow text-vcs-mist">{isArabic ? 'قيمنا' : 'Our values'}</p>
        </Reveal>
        <Stagger className="mt-6 grid gap-10 md:grid-cols-3" gap={0.15}>
          {values.map(([t, d], i) => (
            <StaggerItem key={t} className="group">
              <div className="font-display text-6xl font-bold text-vcs-amber transition-transform duration-500 group-hover:-translate-y-1">
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="mt-4 h-px w-full bg-white/20">
                <div className="h-px w-0 bg-vcs-amber transition-all duration-700 group-hover:w-full" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold">{t}</h3>
              <p className="mt-3 leading-relaxed text-white/75">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default VisionMission;
