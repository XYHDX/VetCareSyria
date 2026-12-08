'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight, ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getNavLinks } from '@/config/navigation';
import LanguageToggle from '@/components/LanguageToggle';
import { useLanguage } from '@/context/LanguageContext';
import { Magnetic, ScrollProgress } from '@/components/motion/Motion';
import { href } from '@/lib/i18n';

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const links = getNavLinks(isArabic);
  const [hovered, setHovered] = useState<string | null>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  // highlight the section in view
  useEffect(() => {
    const ids = ['home', 'about', 'products', 'contact'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const hashOf = (h: string) => h.slice(h.indexOf('#'));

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
        <div className={`container mx-auto flex items-center justify-between gap-6 px-4 transition-all duration-500 md:grid md:grid-cols-[1fr_auto_1fr] ${scrolled ? 'py-2.5' : 'py-4'}`}>
          <Link href={href(language, '#home')} onClick={() => setOpen(false)} className="shrink-0 justify-self-start" aria-label="VETCARESYRIA home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo/logo_vertical_fullcolor.svg"
              alt="VETCARESYRIA — السورية للرعاية البيطرية"
              className={`w-auto transition-all duration-500 ${scrolled ? 'h-12' : 'h-16 md:h-[4.5rem]'}`}
            />
          </Link>

          {/* centred links: a teal block slides under the hovered link (or the section in view) */}
          <nav className="hidden items-center justify-self-center md:flex" onMouseLeave={() => setHovered(null)} aria-label={isArabic ? 'القائمة الرئيسية' : 'Main'}>
            {links.map((link) => {
              const hash = hashOf(link.href);
              const on = (hovered ?? current) === hash;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHovered(hash)}
                  onFocus={() => setHovered(hash)}
                  aria-current={current === hash ? 'true' : undefined}
                  className={`group relative px-4 py-2.5 text-[15px] font-semibold transition-colors duration-300 lg:px-5 ${on ? 'text-white' : 'text-vcs-deep'}`}
                >
                  {on && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 bg-vcs-teal"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    >
                      <span className="absolute inset-x-0 bottom-0 h-[3px] bg-vcs-amber" />
                    </motion.span>
                  )}
                  {/* label rolls up on hover */}
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">{link.label}</span>
                    <span className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0" aria-hidden>
                      {link.label}
                    </span>
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 justify-self-end md:flex">
            <Magnetic strength={0.3}>
              <LanguageToggle />
            </Magnetic>
            <Magnetic strength={0.25}>
              <Link
                href={href(language, '#contact')}
                className="group relative hidden items-center overflow-hidden whitespace-nowrap lg:inline-flex bg-vcs-teal px-5 py-2.5 text-sm font-bold text-white"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-vcs-deep transition-transform duration-300 ease-out group-hover:scale-y-100" aria-hidden />
                <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-vcs-amber transition-transform delay-100 duration-300 group-hover:scale-x-100 rtl:origin-right" aria-hidden />
                <span className="relative">{isArabic ? 'تواصل معنا' : 'Contact us'}</span>
                <Arrow className="relative h-4 w-0 opacity-0 transition-all duration-300 group-hover:ms-2 group-hover:w-4 group-hover:opacity-100" />
              </Link>
            </Magnetic>
          </div>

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
