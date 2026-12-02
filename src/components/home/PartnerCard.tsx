'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import type { Partner } from '@/data/partners';
import { CountUp } from '@/components/motion/Motion';
import { PRINT_D } from '@/components/motion/Footprints';

/**
 * Partner card with motion: rises into place, tilts toward the cursor, counts its products,
 * drops product chips in one by one, and a chicken trail walks along the bottom on hover.
 */
const PartnerCard = ({
  partner,
  index,
  isArabic,
  moreHref,
  maxChips = 5
}: { partner: Partner; index: number; isArabic: boolean; moreHref: string; maxChips?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });
  const glowX = useTransform(mx, (v) => `${v * 100}%`);
  const glowY = useTransform(my, (v) => `${v * 100}%`);

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => { mx.set(0.5); my.set(0.5); };

  const preview = partner.products.slice(0, maxChips);
  const extra = partner.products.length - preview.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 14 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.article
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        whileHover="hover"
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="group relative flex h-full flex-col overflow-hidden bg-white p-7 shadow-[0_1px_0_rgba(12,74,83,0.08)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-25px_rgba(12,74,83,0.45)]"
      >
        {/* cursor-following light */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: useTransform([glowX, glowY], ([x, y]) => `radial-gradient(360px circle at ${x} ${y}, rgba(18,111,124,0.08), transparent 60%)`) }}
        />

        <div className="relative flex h-16 items-center justify-between gap-4" style={{ transform: 'translateZ(30px)' }}>
          {partner.logo ? (
            <motion.img
              src={partner.logo}
              alt={partner.name}
              variants={{ hover: { scale: 1.06 } }}
              transition={{ duration: 0.4 }}
              className="h-14 w-36 object-contain object-left rtl:object-right"
              loading="eager"
            />
          ) : (
            <h3 className="font-display text-xl font-bold text-vcs-deep">{partner.name}</h3>
          )}
          <div className="text-end">
            <div className="font-display text-3xl font-bold leading-none text-vcs-teal">
              <CountUp to={partner.products.length} format={false} duration={1.4} />
            </div>
            <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.15em] text-vcs-stone rtl:tracking-normal">
              {isArabic ? 'منتجات' : 'products'}
            </div>
          </div>
        </div>

        <h3 className="relative mt-5 font-display text-lg font-bold text-vcs-deep" style={{ transform: 'translateZ(20px)' }}>
          {partner.name}
        </h3>

        <motion.ul
          className="relative mt-4 flex flex-wrap gap-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.35 + (index % 3) * 0.12 } } }}
        >
          {preview.map((product) => (
            <motion.li
              key={product}
              variants={{ hidden: { opacity: 0, y: -12, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 380, damping: 22 } } }}
              className="border border-vcs-sand bg-vcs-cream px-3 py-1.5 text-sm font-medium text-vcs-charcoal transition-colors duration-300 group-hover:border-vcs-teal/30"
            >
              {product}
            </motion.li>
          ))}
        </motion.ul>

        <div className="relative mt-auto flex items-center justify-between pt-6 text-sm font-bold">
          {extra > 0 ? (
            <Link href={moreHref} className="text-vcs-teal transition-colors hover:text-vcs-deep">
              {isArabic ? `+${extra} منتجات أخرى` : `+${extra} more products`}
            </Link>
          ) : <span />}
          {partner.website && (
            <a href={partner.website} target="_blank" rel="noreferrer" className="text-vcs-stone transition-colors hover:text-vcs-teal">
              {isArabic ? 'الموقع ↗' : 'Website ↗'}
            </a>
          )}
        </div>

        {/* hover: a chicken trail walks along the bottom edge */}
        <svg viewBox="0 0 400 24" className="pointer-events-none absolute inset-x-0 bottom-0 h-5 w-full rtl:-scale-x-100" aria-hidden>
          {Array.from({ length: 9 }).map((_, k) => (
            <motion.path
              key={k}
              d={PRINT_D}
              fill={k === 8 ? '#E3A23B' : '#126F7C'}
              transform={`translate(${24 + k * 44},${12 + (k % 2 ? 4 : -4)}) rotate(${90 + (k % 2 ? 8 : -8)}) scale(0.22)`}
              variants={{ hover: { opacity: k === 8 ? 1 : 0.5, transition: { delay: k * 0.06 } } }}
              initial={{ opacity: 0 }}
            />
          ))}
        </svg>
      </motion.article>
    </motion.div>
  );
};

export default PartnerCard;
