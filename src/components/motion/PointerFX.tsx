'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { PRINT_D } from '@/components/motion/Footprints';

type Stamp = { id: number; x: number; y: number; rot: number };

/**
 * Pointer motion (mouse / trackpad only): a square brand ring trails the cursor with a spring,
 * grows over links and buttons, and the pointer leaves small chicken prints as it moves.
 * The native cursor stays visible, so nothing about clicking changes.
 */
const PointerFX = () => {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [stamps, setStamps] = useState<Stamp[]>([]);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 });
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
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const el = e.target as Element | null;
      setActive(!!el?.closest('a, button, [role="button"], input, textarea, select, label'));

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
    const onLeave = () => { setVisible(false); last.current = null; };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, x, y]);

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
      <motion.div
        className="absolute left-0 top-0"
        style={{ x: rx, y: ry }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="border-2 border-vcs-amber"
          style={{ x: '-50%', y: '-50%' }}
          animate={{ width: active ? 52 : 30, height: active ? 52 : 30, rotate: active ? 45 : 0, backgroundColor: active ? 'rgba(227,162,59,0.14)' : 'rgba(227,162,59,0)' }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        />
      </motion.div>
    </div>
  );
};

export default PointerFX;
