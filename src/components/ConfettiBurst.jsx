import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const COLORS = ['#10B981', '#3B82F6', '#34D399', '#60A5FA', '#F59E0B', '#A78BFA'];

/**
 * Animación de confeti al completar una sesión, respetando prefers-reduced-motion.
 */
export default function ConfettiBurst({ active = false }) {
  const prefersReducedMotion = useReducedMotion();

  const pieces = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        left: `${(i * 2.8 + (i % 5) * 3) % 98}%`,
        color: COLORS[i % COLORS.length],
        delay: (i % 8) * 0.06,
        duration: 1.6 + (i % 5) * 0.25,
        rotate: (i % 2 === 0 ? 1 : -1) * (180 + (i % 4) * 90),
        size: 7 + (i % 4) * 2
      })),
    []
  );

  if (!active || prefersReducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -24, opacity: 1, rotate: 0, scale: 1 }}
          animate={{ y: '105vh', opacity: [1, 1, 0], rotate: p.rotate, scale: 0.9 }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
          style={{
            position: 'absolute',
            left: p.left,
            top: 0,
            width: p.size,
            height: p.size * 0.65,
            backgroundColor: p.color,
            borderRadius: 2
          }}
        />
      ))}
    </div>
  );
}
