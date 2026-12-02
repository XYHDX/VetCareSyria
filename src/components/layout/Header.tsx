'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getNavLinks } from '@/config/navigation';
import LanguageToggle from '@/components/LanguageToggle';
import { useLanguage } from '@/context/LanguageContext';
import { ScrollProgress } from '@/components/motion/Motion';
import { href } from '@/lib/i18n';

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const links = getNavLinks(isArabic);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <ScrollProgress />
      <header
        dir={isArabic ? 'rtl' : 'ltr'}
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-white/95 shadow-[0_8px_30px_-12px_rgba(12,74,83,0.25)] backdrop-blur-md' : 'bg-vcs-cream'
        }`}
      >
        <div className={`container mx-auto flex items-center justify-between gap-6 px-4 transition-all duration-500 ${scrolled ? 'py-2.5' : 'py-4'}`}>
          <Link href={href(language, '#home')} onClick={() => setOpen(false)} className="shrink-0" aria-label="VETCARESYRIA home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo/logo_vertical_fullcolor.svg"
              alt="VETCARESYRIA — السورية للرعاية البيطرية"
              className={`w-auto transition-all duration-500 ${scrolled ? 'h-12' : 'h-16 md:h-[4.5rem]'}`}
            />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="group relative py-2 text-[15px] font-semibold text-vcs-deep">
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-[3px] origin-left scale-x-0 bg-vcs-amber transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right" />
              </Link>
            ))}
            <LanguageToggle />
            <Link
              href={href(language, '#contact')}
              className="bg-vcs-teal px-5 py-2.5 text-sm font-bold text-white transition-colors duration-300 hover:bg-vcs-deep"
            >
              {isArabic ? 'تواصل معنا' : 'Contact us'}
            </Link>
          </nav>

          <div className="flex items-center gap-3 md:hidden">
            <LanguageToggle />
            <button
              className="p-1 text-vcs-deep"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden bg-vcs-deep md:hidden"
            >
              <div className="container mx-auto flex flex-col px-4 py-4">
                {links.map((link, i) => (
                  <motion.div key={link.href} initial={{ x: isArabic ? 24 : -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 * i }}>
                    <Link href={link.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-3 text-lg font-semibold text-white">
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
