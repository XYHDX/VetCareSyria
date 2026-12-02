'use client';

import React from 'react';
import { Mail, Phone, MapPin, Globe, Printer } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { defaultContactData, type Contact } from '@/lib/contact';
import { motion } from 'motion/react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Motion';

const Contact = () => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';

  const contact: Contact = defaultContactData;

  const contactLines = [
    contact.location && {
      icon: <MapPin className="h-5 w-5 text-vcs-teal" />,
      label: isArabic ? 'المكتب الرئيسي' : 'Head Office',
      value: contact.location
    },
    contact.poBox && {
      icon: <Printer className="h-5 w-5 text-vcs-teal" />,
      label: isArabic ? 'ص.ب' : 'P.O. Box',
      value: contact.poBox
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
    contact.facebookUrl && {
      icon: <Globe className="h-5 w-5 text-vcs-teal" />,
      label: 'Facebook',
      value: contact.facebookUrl,
      href: contact.facebookUrl
    },
    contact.instagramUrl && {
      icon: <Globe className="h-5 w-5 text-vcs-teal" />,
      label: 'Instagram',
      value: contact.instagramUrl,
      href: contact.instagramUrl
    }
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
          {contact.phone && (
            <motion.a
              href={`tel:${contact.phone.replace(/\s+|-/g, '')}`}
              whileHover={{ x: isArabic ? -6 : 6 }}
              className="mt-8 inline-flex items-center gap-4 bg-vcs-amber px-7 py-5 font-display text-2xl font-bold text-vcs-deep"
              dir="ltr"
            >
              <Phone className="h-6 w-6" />
              {contact.phone}
            </motion.a>
          )}
          <div className="relative mt-10 hidden aspect-[3/2] overflow-hidden lg:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/photo/poultry-flock-closeup.webp" alt="" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-px self-start bg-vcs-sand sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" gap={0.06}>
          {contactLines.map((line) => (
            <StaggerItem key={`${line.label}-${line.value}`} className="h-full">
              <div className="group flex h-full items-start gap-4 bg-white p-6 transition-colors duration-300 hover:bg-vcs-deep">
                <div className="mt-0.5 transition-colors [&_svg]:transition-colors group-hover:[&_svg]:text-vcs-amber">{line.icon}</div>
                <div className="min-w-0">
                  <div className="eyebrow text-vcs-stone transition-colors group-hover:text-vcs-mist">{line.label}</div>
                  {line.href ? (
                    <a href={line.href} className="mt-1 block text-[15px] font-semibold text-vcs-deep transition-colors [overflow-wrap:anywhere] group-hover:text-white" dir="auto">
                      {line.value}
                    </a>
                  ) : (
                    <div className="mt-1 break-words font-semibold text-vcs-deep transition-colors group-hover:text-white" dir="auto">{line.value}</div>
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default Contact;
