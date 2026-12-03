'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PRINT_D } from '@/components/motion/Footprints';

type Stamp = { id: number; x: number; y: number; rot: number };

/**
 * Pointer motion (mouse / trackpad only): the pointer leaves small chicken prints as it moves.
 * The native cursor stays visible, so nothing about clicking changes.
 */
const PointerFX = () => {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [stamps, setStamps] = useState<Stamp[]>([]);
  const last = useRef<{ x: number; y: number } | null>(null);
  const side = useRef(1);
  const nextId = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setEnabled(mq.matches && !reduce);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return;
    const STRIDE = 64;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;

      const p = last.current;
      if (!p) { last.current = { x: e.clientX, y: e.clientY }; return; }
      const ddx = e.clientX - p.x, ddy = e.clientY - p.y;
      const dist = Math.hypot(ddx, ddy);
      if (dist < STRIDE) return;
      last.current = { x: e.clientX, y: e.clientY };
      const heading = (Math.atan2(ddx, -ddy) * 180) / Math.PI;
      const s = (side.current *= -1);
      const nx = -ddy / dist, ny = ddx / dist;
      const id = nextId.current++;
      setStamps((cur) => [...cur.slice(-10), { id, x: e.clientX - ddx * 0.5 + nx * s * 7, y: e.clientY - ddy * 0.5 + ny * s * 7, rot: heading + s * 9 }]);
      window.setTimeout(() => setStamps((cur) => cur.filter((st) => st.id !== id)), 1100);
    };
    const onLeave = () => { last.current = null; };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden>
      <AnimatePresence>
        {stamps.map((st) => (
          <motion.svg
            key={st.id}
            viewBox="-24 -48 48 68"
            className="absolute h-5 w-5"
            style={{ left: st.x - 10, top: st.y - 10, rotate: st.rot }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 0.6, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6 } }}
            transition={{ duration: 0.15 }}
          >
            <path d={PRINT_D} fill="#E3A23B" />
          </motion.svg>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default PointerFX;
