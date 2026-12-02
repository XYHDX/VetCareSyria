'use client';

import { motion, useReducedMotion } from 'motion/react';

/** One chicken print (3 toes forward, back toe, square heel), pointing up, heel at 0,0. Brand Guidelines 5.2. */
export const PRINT_D = 'M3.25,-4.00 L0.00,-44.00 L-3.25,-4.00 Z M0.25,-4.99 L-20.13,-29.85 L-4.72,-1.64 Z M4.72,-1.64 L20.13,-29.85 L-0.25,-4.99 Z M-2.50,4.00 L0.00,15.00 L2.50,4.00 Z M-3,-3 L3,-3 L3,3 L-3,3 Z';

/**
 * Animated walking trail: prints appear one after another, alternating left/right foot,
 * then the whole trail fades and walks again. Purely decorative.
 */
export const WalkingTrail = ({
  steps = 16,
  rtl = false,
  color = '#FFFFFF',
  accent = '#E3A23B',
  opacity = 0.22,
  className
}: { steps?: number; rtl?: boolean; color?: string; accent?: string; opacity?: number; className?: string }) => {
  const reduce = useReducedMotion();
  const stepX = 70;
  const w = steps * stepX + 40;
  const cycle = steps * 0.28 + 3;
  return (
    <svg viewBox={`0 0 ${w} 80`} className={className} preserveAspectRatio="xMidYMid meet" aria-hidden style={rtl ? { transform: 'scaleX(-1)' } : undefined}>
      {Array.from({ length: steps }).map((_, k) => {
        const side = k % 2 ? 1 : -1;
        const x = 30 + k * stepX, y = 40 + side * 13;
        const isAccent = k === steps - 1;
        return (
          <motion.path
            key={k}
            d={PRINT_D}
            fill={isAccent ? accent : color}
            transform={`translate(${x},${y}) rotate(${90 + side * 8}) scale(0.62)`}
            initial={{ opacity: reduce ? (isAccent ? 1 : opacity) : 0 }}
            animate={reduce ? undefined : { opacity: [0, isAccent ? 1 : opacity, isAccent ? 1 : opacity, 0] }}
            transition={reduce ? undefined : { duration: cycle, times: [0, 0.06, 0.85, 1], delay: k * 0.28, repeat: Infinity, repeatDelay: 0.6 }}
          />
        );
      })}
    </svg>
  );
};
