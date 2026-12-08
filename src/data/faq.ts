import type { Lang } from '@/lib/i18n';

/** One source for the visible FAQ and its structured data: search engines require the two to match. */
export const faq: Record<Lang, { q: string; a: string }[]> = {
  en: [
    { q: 'What is VETCARESYRIA?', a: 'VETCARESYRIA is a veterinary company in Syria, founded in Damascus in 2005. It imports and distributes veterinary medicines, poultry vaccines and feed additives registered with the Directorate of Animal Health.' },
    { q: 'Which companies does VETCARESYRIA represent in Syria?', a: 'MSD Animal Health, Anpario, Zenex, Vemo, Boehringer Ingelheim, Alestesharia for Poultry & Feed, and Sanzyme.' },
    { q: 'Which sectors does VETCARESYRIA serve?', a: 'Mainly poultry (about 85% of sales), plus cattle, sheep and goats (about 15%), with technical field support across most Syrian governorates.' },
    { q: 'Where is VETCARESYRIA located and how do I contact it?', a: 'Adra Industrial City, Building No. 710, Damascus Countryside, Syria. Call +963 11 5852338 or email vetcaresyria@gmail.com.' }
  ],
  ar: [
    { q: 'ما هي السورية للرعاية البيطرية؟', a: 'شركة بيطرية في سوريا تأسست في دمشق عام 2005، تستورد وتوزّع أدوية بيطرية ولقاحات دواجن وإضافات علفية مسجّلة لدى مديرية الصحة الحيوانية في وزارة الزراعة السورية.' },
    { q: 'ما الشركات التي تمثلها السورية للرعاية البيطرية في سوريا؟', a: 'MSD للصحة الحيوانية، أنباريو، زينكس، فيمو، بورينغر إنغلهايم، الاستشارية للدواجن والأعلاف، وسانزايم.' },
    { q: 'ما القطاعات التي تخدمها الشركة؟', a: 'الدواجن بشكل رئيسي (نحو 85% من المبيعات)، والأبقار والأغنام والماعز (نحو 15%)، مع دعم فني ميداني في معظم المحافظات السورية.' },
    { q: 'أين تقع الشركة وكيف أتواصل معها؟', a: 'المدينة الصناعية بعدرا، مبنى 710، ريف دمشق، سوريا. هاتف: ‎+963 11 5852338، البريد الإلكتروني: vetcaresyria@gmail.com.' }
  ]
};
