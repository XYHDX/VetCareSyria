'use client';

import { motion, useReducedMotion } from 'motion/react';

/** One chicken print (3 toes forward, back toe, square heel), pointing up, heel at 0,0. Brand Guidelines 5.2. */
export const PRINT_D = 'M3.25,-4.00 L0.00,-44.00 L-3.25,-4.00 Z M0.25,-4.99 L-20.13,-29.85 L-4.72,-1.64 Z M4.72,-1.64 L20.13,-29.85 L-0.25,-4.99 Z M-2.50,4.00 L0.00,15.00 L2.50,4.00 Z M-3,-3 L3,-3 L3,3 L-3,3 Z';

// deterministic jitter so server and client render the same trail
const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export type TrailMode = 'loop' | 'inView' | 'hover';

/**
 * A real-looking chicken walk: prints alternate left/right foot, toe out a little, and vary slightly
 * in stride and angle. Walks along `heading` (degrees, 0 = up, clockwise) — always diagonal, never in
 * straight rows. Render inside an <svg>; coordinates are in that svg's viewBox units.
 *
 * - loop: prints are stamped one by one, then fade in the same order, forever (hero)
 * - inView: stamped once when scrolled into view (cards)
 * - hover: stamped when a parent with whileHover="hover" is hovered
 */
export const Trail = ({
  from,
  heading,
  steps,
  stride = 70,
  gait = 13,
  scale = 0.6,
  color = '#FFFFFF',
  accent = '#E3A23B',
  opacity = 0.2,
  stepTime = 0.32,
  delay = 0,
  seed = 1,
  mode = 'loop'
}: {
  from: [number, number];
  heading: number;
  steps: number;
  stride?: number;
  gait?: number;
  scale?: number;
  color?: string;
  accent?: string | null;
  opacity?: number;
  stepTime?: number;
  delay?: number;
  seed?: number;
  mode?: TrailMode;
}) => {
  const reduce = useReducedMotion();
  const a = (heading * Math.PI) / 180;
  const dx = Math.sin(a), dy = -Math.cos(a), nx = -dy, ny = dx;
  const cycle = steps * stepTime + 2.6;

  let t = 0;
  const prints = Array.from({ length: steps }).map((_, k) => {
    const side = k % 2 ? 1 : -1;
    const j = rand(seed * 97 + k);
    t += stride * (0.92 + j * 0.16);
    const x = from[0] + dx * t + nx * side * gait;
    const y = from[1] + dy * t + ny * side * gait;
    const rot = heading + side * (7 + j * 5);
    const isAccent = !!accent && k === steps - 1;
    const op = isAccent ? 0.95 : opacity * (0.8 + j * 0.4);
    return { k, x, y, rot, isAccent, op };
  });

  return (
    <g aria-hidden>
      {prints.map(({ k, x, y, rot, isAccent, op }) => {
        const common = {
          d: PRINT_D,
          fill: isAccent ? (accent as string) : color,
          transform: `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${scale})`
        };
        if (reduce) return <path key={k} {...common} opacity={op} />;
        if (mode === 'loop')
          return (
            <motion.path
              key={k}
              {...common}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, op, op, 0] }}
              transition={{ duration: cycle, times: [0, 0.05, 0.8, 1], delay: delay + k * stepTime, repeat: Infinity, repeatDelay: 0.8, ease: 'easeOut' }}
            />
          );
        if (mode === 'inView')
          return (
            <motion.path
              key={k}
              {...common}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: op }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.25, delay: delay + k * stepTime }}
            />
          );
        return (
          <motion.path
            key={k}
            {...common}
            initial={{ opacity: 0 }}
            variants={{ hover: { opacity: op, transition: { duration: 0.2, delay: k * stepTime } } }}
          />
        );
      })}
    </g>
  );
};
