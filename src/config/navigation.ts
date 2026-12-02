import { href } from '@/lib/i18n';

export type NavLink = { href: string; label: string };

export const getNavLinks = (isArabic: boolean): NavLink[] => {
  const l = isArabic ? 'ar' : 'en';
  return isArabic
    ? [
      { href: href(l, '#home'), label: 'الرئيسية' },
      { href: href(l, '#about'), label: 'من نحن' },
      { href: href(l, '#products'), label: 'شركاؤنا' },
      { href: href(l, '#contact'), label: 'تواصل معنا' }
    ]
    : [
      { href: href(l, '#home'), label: 'Home' },
      { href: href(l, '#about'), label: 'About' },
      { href: href(l, '#products'), label: 'Our partners' },
      { href: href(l, '#contact'), label: 'Contact' }
    ];
};
