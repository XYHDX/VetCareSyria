'use client';

import { motion } from 'motion/react';
import type { Contact } from '@/lib/contact';

const ICONS = {
  facebook: (
    <path fill="currentColor" d="M9.1 23.7v-8H6.6V12h2.5v-1.6c0-4.1 1.8-6 5.9-6 .8 0 2.1.2 2.6.3v3.3h-1.4c-1.4 0-2.1.6-2.1 2.1V12h3.9l-.7 3.7h-3.2V24C19.4 23.2 24 18.2 24 12 24 5.4 18.6 0 12 0S0 5.4 0 12c0 5.6 3.9 10.4 9.1 11.7Z" />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" />
    </g>
  ),
  x: <path fill="currentColor" d="M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9Zm-1.3 19.4h2L6.5 3.2H4.3l13.3 17.4Z" />,
  whatsapp: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M3.2 20.8l1.3-4.4a9.2 9.2 0 1 1 3.3 3.2l-4.6 1.2Z" />
      <path d="M9 8.2c-.4.9-.2 2.4 1.2 4.1s3 2.6 4.1 2.7c.7 0 1.3-.5 1.5-1.2l-1.8-1-.9.8c-.9-.4-2-1.4-2.4-2.3l.8-.9-.9-1.9c-.7 0-1.3.3-1.6.7Z" fill="currentColor" stroke="none" />
    </g>
  )
} as const;

/** Square social buttons; each fills with the brand teal from the bottom on hover. */
const SocialLinks = ({ contact, isArabic, className = '' }: { contact: Contact; isArabic: boolean; className?: string }) => {
  const items = [
    { key: 'facebook', label: 'Facebook', url: contact.facebookUrl },
    { key: 'instagram', label: 'Instagram', url: contact.instagramUrl },
    { key: 'x', label: 'X', url: contact.twitterUrl },
    { key: 'whatsapp', label: 'WhatsApp', url: contact.whatsappUrl }
  ] as const;

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <div>
        <p className="eyebrow text-vcs-stone transition-colors group-hover:text-vcs-mist">{isArabic ? 'تابعنا' : 'Follow us'}</p>
        {contact.socialHandle && (
          <p className="mt-1 font-display text-xl font-bold text-vcs-deep transition-colors group-hover:text-white" dir="ltr">
            {contact.socialHandle}
          </p>
        )}
      </div>
      <ul className="flex flex-wrap gap-3">
        {items.map((it, i) => (
          <motion.li
            key={it.key}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 * i, type: 'spring', stiffness: 320, damping: 22 }}
          >
            <motion.a
              href={it.url || undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={it.label}
              title={it.label}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.92 }}
              className="group/s relative flex h-12 w-12 items-center justify-center overflow-hidden border border-vcs-teal/30 bg-white text-vcs-teal"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-vcs-teal transition-transform duration-300 ease-out group-hover/s:scale-y-100" aria-hidden />
              <svg viewBox="0 0 24 24" className="relative h-5 w-5 transition-colors duration-300 group-hover/s:text-white" aria-hidden>
                {ICONS[it.key]}
              </svg>
            </motion.a>
          </motion.li>
        ))}
      </ul>
      </div>
    </div>
  );
};

export default SocialLinks;
