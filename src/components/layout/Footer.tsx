'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Globe, Printer } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { getNavLinks } from '@/config/navigation';
import { href } from '@/lib/i18n';

const defaultContact = {
  address: 'Syria, Damascus suburb, Adra industrial city, chemical zone, building No 710',
  poBox: 'P.O. Box 8446, Damascus, Syria',
  phone: '+963115852338',
  phoneDisplay: '00963-11-5852338 / 5852339',
  fax: '+963115852340',
  emailPrimary: 'vetcaresyria@scs-net.org',
  emailSecondary: 'vetcaresyria@gmail.com',
  website: 'www.vetcaresyria.com'
};

const Footer = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const contactDetails = defaultContact;

  return (
    <footer className="bg-prints-deep text-white" dir={isArabic ? 'rtl' : 'ltr'}>
      {/* evenly spaced walking prints along the top edge */}
      <div className="overflow-hidden border-b border-white/10 bg-vcs-deep">
        <div className="band-prints-deep h-12 w-full" aria-hidden />
      </div>
      <div className="container mx-auto px-4 py-10 md:py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_1fr_0.7fr] md:gap-12">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo/logo_vertical_reversed-on-deepteal.svg" alt="VETCARESYRIA — السورية للرعاية البيطرية" className="h-24 w-auto md:h-28" />
            <p className="mt-5 font-display text-base font-bold tracking-[0.18em] text-vcs-amber rtl:text-lg rtl:tracking-normal">
              {isArabic ? 'صحة الحيوان هي اهتمامنا' : 'ANIMAL HEALTH IS OUR CONCERN'}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
              {isArabic
                ? 'منذ 2005 نوفر أدوية ولقاحات وإضافات علفية موثوقة مدعومة بخبرة فنية والتزام باللوائح السورية.'
                : 'Since 2005, VETCARESYRIA has supplied veterinarians and livestock producers with trusted medicines, vaccines and feed additives — backed by technical expertise and full compliance.'}
            </p>
          </div>

          <div>
            <h3 className="eyebrow mb-5 text-vcs-mist">{isArabic ? 'التواصل' : 'Contact'}</h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-vcs-amber" />
                <span>{isArabic ? 'سوريا، ريف دمشق، المدينة الصناعية بعدرا، المنطقة الكيماوية، مبنى 710' : contactDetails.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Printer className="mt-1 h-5 w-5 shrink-0 text-vcs-amber" />
                <span>{contactDetails.poBox}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-vcs-amber" />
                <div dir="ltr">
                  <a href={`tel:${contactDetails.phone}`} className="transition-colors hover:text-vcs-amber">{contactDetails.phoneDisplay}</a>
                  <div className="text-sm text-white/60">{isArabic ? 'فاكس' : 'Fax'} {contactDetails.fax.replace('+', '')}</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-vcs-amber" />
                <div className="flex flex-col">
                  <a href={`mailto:${contactDetails.emailPrimary}`} className="transition-colors hover:text-vcs-amber">{contactDetails.emailPrimary}</a>
                  <a href={`mailto:${contactDetails.emailSecondary}`} className="transition-colors hover:text-vcs-amber">{contactDetails.emailSecondary}</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="mt-1 h-5 w-5 shrink-0 text-vcs-amber" />
                <a href={`https://${contactDetails.website}`} className="transition-colors hover:text-vcs-amber" target="_blank" rel="noreferrer">{contactDetails.website}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-5 text-vcs-mist">{isArabic ? 'روابط' : 'Navigate'}</h3>
            <ul className="space-y-2.5 text-sm">
              {getNavLinks(isArabic).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group inline-flex items-center gap-2 text-white/85 transition-colors hover:text-white">
                    <span className="h-[2px] w-0 bg-vcs-amber transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={href(language, '/partners')} className="group inline-flex items-center gap-2 text-white/85 transition-colors hover:text-white">
                  <span className="h-[2px] w-0 bg-vcs-amber transition-all duration-300 group-hover:w-4" />
                  {isArabic ? 'كل الشركاء' : 'All partners'}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/60 md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} VETCARESYRIA. {isArabic ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}</p>
          <a href={href(language, '#home')} className="font-semibold text-white/80 transition-colors hover:text-vcs-amber">{isArabic ? 'العودة للأعلى ↑' : 'Back to top ↑'}</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
