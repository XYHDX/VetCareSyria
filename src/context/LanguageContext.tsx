'use client';

import { createContext, useContext, useMemo, ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { switchPath, type Lang } from '@/lib/i18n';

interface LanguageContextValue {
  language: Lang;
  setLanguage: (lang: Lang) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

/**
 * The language comes from the URL (English at "/", Arabic at "/ar") so both versions
 * are real, indexable pages. Switching language navigates to the other URL.
 */
export const LanguageProvider = ({ lang, children }: { lang: Lang; children: ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname() || '/';

  const value = useMemo(() => {
    const go = (to: Lang) => {
      if (to === lang) return;
      const hash = typeof window !== 'undefined' ? window.location.hash : '';
      router.push(switchPath(pathname, to) + hash);
    };
    return { language: lang, setLanguage: go, toggleLanguage: () => go(lang === 'en' ? 'ar' : 'en') };
  }, [lang, pathname, router]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
};
