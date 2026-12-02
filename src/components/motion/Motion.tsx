'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'motion/react';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Wrap the page so every animation respects the OS "reduce motion" setting. */
export const MotionRoot = ({ children }: { children: ReactNode }) => (
  <MotionConfig reducedMotion="user" transition={{ ease: EASE }}>
    {children}
  </MotionConfig>
);

type Dir = 'up' | 'down' | 'left' | 'right' | 'none';
const offset = (dir: Dir, d = 36) =>
  dir === 'up' ? { y: d } : dir === 'down' ? { y: -d } : dir === 'left' ? { x: d } : dir === 'right' ? { x: -d } : {};

/** Fade + slide in when scrolled into view. */
export const Reveal = ({
  children,
  dir = 'up',
  delay = 0,
  duration = 0.8,
  className
}: { children: ReactNode; dir?: Dir; delay?: number; duration?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, ...offset(dir) }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration, delay, ease: EASE }}
  >
    {children}
  </motion.div>
);

/** Children appear one after another (use StaggerItem inside). */
export const Stagger = ({ children, className, gap = 0.09, delay = 0 }: { children: ReactNode; className?: string; gap?: number; delay?: number }) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '-60px' }}
    variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className, dir = 'up' }: { children: ReactNode; className?: string; dir?: Dir }) => (
  <motion.div
    className={className}
    variants={{
      hidden: { opacity: 0, ...offset(dir, 28) },
      show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.7, ease: EASE } }
    }}
  >
    {children}
  </motion.div>
);

/** Headline that rises in word by word. */
export const WordRise = ({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) => {
  const words = text.split(' ');
  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="-my-[0.12em] inline-block overflow-hidden py-[0.12em] align-bottom rtl:-my-[0.25em] rtl:py-[0.25em]" aria-hidden>
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 0.9, ease: EASE } } }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

/** Number that counts up when it scrolls into view. */
export const CountUp = ({ to, prefix = '', suffix = '', duration = 1.8, format = true, className }: { to: number; prefix?: string; suffix?: string; duration?: number; format?: boolean; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setVal(to); return; }
    const c = animate(0, to, { duration, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, duration, reduce]);
  return (
    <span ref={ref} className={className}>
      {prefix}
      {format ? val.toLocaleString('en-US') : val}
      {suffix}
    </span>
  );
};

/** Image that drifts slower than the page (parallax) inside a square-cornered frame. */
export const ParallaxImage = ({ src, alt, className, strength = 60 }: { src: string; alt: string; className?: string; strength?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.1, 1.18]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ''}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img src={src} alt={alt} style={{ y, scale }} className="absolute inset-0 h-full w-full object-cover" loading="eager" decoding="async" />
    </div>
  );
};

/** Infinite logo / content ticker. */
export const Marquee = ({ children, rtl = false, className }: { children: ReactNode; rtl?: boolean; className?: string }) => (
  <div className={`relative overflow-hidden ${className ?? ''}`}>
    <div className={`flex w-max ${rtl ? 'animate-marquee-rtl' : 'animate-marquee'} hover:[animation-play-state:paused]`}>
      <div className="flex shrink-0 items-center">{children}</div>
      <div className="flex shrink-0 items-center" aria-hidden>
        {children}
      </div>
    </div>
  </div>
);

/** The V-Check from the original business card, drawn in. */
export const VCheck = ({ className, color = '#126F7C', delay = 0 }: { className?: string; color?: string; delay?: number }) => (
  <svg viewBox="0 0 31.43 28.29" className={className} aria-hidden>
    <motion.polygon
      points="0,8.81 6.31,8.81 13.93,18.69 21.55,0 31.43,0 19.9,28.29 7.93,28.29"
      fill={color}
      initial={{ clipPath: 'inset(0 100% 0 0)' }}
      whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    />
  </svg>
);

/** Thin amber bar showing how far the page is scrolled. */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-vcs-amber" />;
};

/** Magnetic hover: the child leans toward the pointer and springs back when it leaves. */
export const Magnetic = ({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 260, damping: 18, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - (r.left + r.width / 2)) * strength);
        my.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      {children}
    </motion.div>
  );
};
