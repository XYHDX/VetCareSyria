'use client';

import React from 'react';
import { Mail, Phone, MapPin, Globe, Mailbox, Printer } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { defaultContactData, type Contact } from '@/lib/contact';
import { motion } from 'motion/react';
import { Reveal } from '@/components/motion/Motion';
import SocialLinks from '@/components/home/SocialLinks';

const Contact = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';

  const contact: Contact = defaultContactData;

  const contactLines = [
    contact.location && {
      icon: <MapPin className="h-5 w-5 text-vcs-teal" />,
      label: isArabic ? 'المكتب الرئيسي' : 'Head Office',
      value: isArabic ? 'سوريا، ريف دمشق، المدينة الصناعية بعدرا، مبنى 710' : contact.location
    },
    contact.poBox && {
      icon: <Mailbox className="h-5 w-5 text-vcs-teal" />,
      label: isArabic ? 'ص.ب' : 'P.O. Box',
      value: isArabic ? '8446، دمشق، سوريا' : contact.poBox
    },
    contact.phone && {
      icon: <Phone className="h-5 w-5 text-vcs-teal" />,
      label: isArabic ? 'هاتف' : 'Tel',
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\\s+|-/g, '')}`
    },
    contact.phoneAlt && {
      icon: <Phone className="h-5 w-5 text-vcs-teal" />,
      label: isArabic ? 'هاتف' : 'Tel',
      value: contact.phoneAlt,
      href: `tel:${contact.phoneAlt.replace(/\\s+|-/g, '')}`
    },
    contact.fax && {
      icon: <Printer className="h-5 w-5 text-vcs-teal" />,
      label: isArabic ? 'فاكس' : 'Fax',
      value: contact.fax
    },
    contact.email && {
      icon: <Mail className="h-5 w-5 text-vcs-teal" />,
      label: isArabic ? 'البريد الإلكتروني' : 'E-mail',
      value: contact.email,
      href: `mailto:${contact.email}`
    },
    contact.emailSecondary && {
      icon: <Mail className="h-5 w-5 text-vcs-teal" />,
      label: isArabic ? 'البريد الإلكتروني' : 'E-mail',
      value: contact.emailSecondary,
      href: `mailto:${contact.emailSecondary}`
    },
    contact.website && {
      icon: <Globe className="h-5 w-5 text-vcs-teal" />,
      label: isArabic ? 'الموقع الإلكتروني' : 'Website',
      value: contact.website,
      href: contact.website.startsWith('http') ? contact.website : `https://${contact.website}`
    },
    contact.linkedinUrl && {
      icon: <Globe className="h-5 w-5 text-vcs-teal" />,
      label: 'LinkedIn',
      value: contact.linkedinUrl,
      href: contact.linkedinUrl
    },
  ].filter(Boolean) as {
    icon: React.ReactNode;
    label: string;
    value: string;
    href?: string;
  }[];

  return (
    <section id="contact" className="scroll-mt-28 bg-vcs-cream py-20 md:py-28" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow text-vcs-teal">{isArabic ? 'التواصل' : 'Contact'}</p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-vcs-deep md:text-5xl">
            {isArabic ? 'تحدّث مع فريقنا الفني' : 'Talk to our technical team'}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-vcs-charcoal/80">
            {isArabic
              ? 'تواصل معنا للاستفسار عن توافر المنتجات والوثائق التنظيمية والدعم الفني.'
              : 'Reach us for product availability, registration documents and technical support.'}
          </p>
          {contact.phoneTechnical && (
            <motion.a
              href={`tel:${contact.phoneTechnical.replace(/\s+|-/g, '')}`}
              whileHover={{ x: isArabic ? -6 : 6 }}
              className="mt-8 inline-flex items-center gap-4 bg-vcs-amber px-7 py-5 font-display text-2xl font-bold text-vcs-deep"
              dir="ltr"
            >
              <Phone className="h-6 w-6" />
              {contact.phoneTechnical}
            </motion.a>
          )}
          <div className="relative mt-10 hidden aspect-[3/2] overflow-hidden lg:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/photo/poultry-feeder.webp" alt="" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </Reveal>

        {/* every cell moves like the social buttons: springs in, lifts on hover, fills from the bottom */}
        <div className="grid grid-cols-1 gap-px self-start bg-vcs-sand sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {contactLines.map((line, i) => (
            <motion.div
              key={`${line.label}-${line.value}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06 * i, type: 'spring', stiffness: 320, damping: 22 }}
              whileHover={{ y: -4 }}
              className={`group relative flex h-full items-start gap-4 overflow-hidden bg-white p-6 transition-shadow duration-300 hover:z-10 hover:shadow-[0_18px_40px_-18px_rgba(12,74,83,0.55)] ${contactLines.length % 2 && i === contactLines.length - 1 ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2' : ''}`}
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-vcs-deep transition-transform duration-300 ease-out group-hover:scale-y-100" aria-hidden />
              <div className="relative mt-0.5 transition-colors [&_svg]:transition-colors group-hover:[&_svg]:text-vcs-amber">{line.icon}</div>
              <div className="relative min-w-0">
                <div className="eyebrow text-vcs-stone transition-colors group-hover:text-vcs-mist">{line.label}</div>
                {line.href ? (
                  <a href={line.href} className="mt-1 block text-[15px] font-semibold text-vcs-deep transition-colors [overflow-wrap:anywhere] group-hover:text-white" dir="auto">
                    {line.value}
                  </a>
                ) : (
                  <div className="mt-1 break-words font-semibold text-vcs-deep transition-colors group-hover:text-white" dir="auto">{line.value}</div>
                )}
              </div>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06 * contactLines.length, type: 'spring', stiffness: 320, damping: 22 }}
              whileHover={{ y: -4 }}
            className="group relative overflow-hidden bg-white p-6 transition-shadow duration-300 hover:z-10 hover:shadow-[0_18px_40px_-18px_rgba(12,74,83,0.55)] sm:col-span-2 lg:col-span-1 xl:col-span-2"
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-vcs-deep transition-transform duration-300 ease-out group-hover:scale-y-100" aria-hidden />
            <SocialLinks contact={contact} isArabic={isArabic} className="relative" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
