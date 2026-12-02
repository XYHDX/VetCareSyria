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
    <div className="relative flex border border-vcs-teal/30 bg-white transition-colors duration-300 hover:border-vcs-teal" dir="ltr">
      {opts.map((o) => (
        <motion.button
          key={o.id}
          whileTap={{ scale: 0.9 }}
          type="button"
          onClick={() => setLanguage(o.id)}
          aria-pressed={language === o.id}
          className={`relative w-10 py-1.5 text-sm font-bold transition-colors ${language === o.id ? 'text-white' : 'text-vcs-teal hover:bg-vcs-teal/10 hover:text-vcs-deep'}`}
        >
          {language === o.id && (
            <motion.span layoutId={`lang-pill-${pillId}`} className="absolute inset-0 bg-vcs-teal" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />
          )}
          <motion.span className="relative inline-block" whileHover={language === o.id ? undefined : { y: -2 }} transition={{ type: 'spring', stiffness: 500, damping: 20 }}>
            {o.label}
          </motion.span>
        </motion.button>
      ))}
    </div>
  );
};

export default LanguageToggle;
