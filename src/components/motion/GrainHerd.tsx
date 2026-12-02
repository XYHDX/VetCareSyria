'use client';

import { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import herd from '@/data/grainHerd.json';

type Cell = [number, number, number, number]; // col, row, kind (0 rooster · 1 horse & cow), size 0..1

/**
 * Signature motion of the brand: the herd from the logo assembles itself from square grains
 * (feed pellets / doses), sweeping from the rooster to the cow. The herd is always shown whole.
 */
const GrainHerd = ({
  className,
  herdColor = '#E9F2F3',
  roosterColor = '#9FC3C8',
  accentColor = '#E3A23B',
  delay = 0.3
}: { className?: string; herdColor?: string; roosterColor?: string; accentColor?: string; delay?: number }) => {
  const reduce = useReducedMotion();
  const cells = herd.cells as Cell[];
  const { w, h } = herd;

  // a handful of grains keep "breathing" in amber after the herd is built
  const accents = useMemo(() => new Set(cells.map((_, i) => i).filter((i) => (i * 37) % 53 === 0)), [cells]);

  return (
    <svg viewBox={`-1 -1 ${w + 2} ${h + 2}`} className={className} role="img" aria-label="VETCARESYRIA herd: rooster, horse and cow made of grains">
      {cells.map(([x, y, kind, size], i) => {
        const s = size * 0.92;
        const d = delay + (x / w) * 1.1 + (y / h) * 0.35 + ((i * 13) % 7) * 0.02;
        const fill = kind === 1 ? herdColor : roosterColor;
        const accent = accents.has(i);
        return (
          <motion.rect
            key={i}
            x={x + (1 - s) / 2}
            y={y + (1 - s) / 2}
            width={s}
            height={s}
            fill={fill}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            initial={reduce ? false : { opacity: 0, scale: 0, y: -2 }}
            animate={
              accent && !reduce
                ? { opacity: 1, scale: [0, 1.15, 1], y: 0, fill: [fill, accentColor, fill] }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={
              accent && !reduce
                ? { delay: d, duration: 0.5, fill: { delay: d + 2.4, duration: 3.2, repeat: Infinity, repeatDelay: (i % 5) * 1.3 + 2 } }
                : { delay: d, duration: 0.5, ease: [0.22, 1, 0.36, 1] }
            }
          />
        );
      })}
    </svg>
  );
};

export default GrainHerd;
