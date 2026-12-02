'use client';

import { useId } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();
  const pillId = useId(); // unique per toggle (desktop + mobile both render one)
  const opts: { id: 'en' | 'ar'; label: string }[] = [
    { id: 'en', label: 'EN' },
    { id: 'ar', label: 'ع' }
  ];

  return (
    <div className="relative flex border border-vcs-teal/30 bg-white" dir="ltr">
      {opts.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => setLanguage(o.id)}
          aria-pressed={language === o.id}
          className={`relative w-10 py-1.5 text-sm font-bold transition-colors ${language === o.id ? 'text-white' : 'text-vcs-teal hover:text-vcs-deep'}`}
        >
          {language === o.id && (
            <motion.span layoutId={`lang-pill-${pillId}`} className="absolute inset-0 bg-vcs-teal" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />
          )}
          <span className="relative">{o.label}</span>
        </button>
      ))}
    </div>
  );
};

export default LanguageToggle;
