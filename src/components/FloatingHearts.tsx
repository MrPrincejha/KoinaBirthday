import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface FloatingParticle {
  id: number;
  kind: 'heart' | 'star' | 'petal' | 'butterfly';
  left: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  opacity: number;
}

const PARTICLE_KINDS: FloatingParticle['kind'][] = ['heart', 'star', 'petal', 'heart', 'butterfly', 'petal', 'star'];

export const FloatingHearts: React.FC<{ count?: number }> = ({ count = 18 }) => {
  const prefersReducedMotion = useReducedMotion();

  const particles = useMemo<FloatingParticle[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      kind: PARTICLE_KINDS[i % PARTICLE_KINDS.length],
      left: (i * 37 + 7) % 96 + 2,
      size: 12 + ((i * 5) % 12),
      duration: 14 + ((i * 3) % 10),
      delay: (i * 1.4) % 10,
      sway: (i % 2 === 0 ? 1 : -1) * (14 + ((i * 7) % 18)),
      opacity: 0.28 + ((i % 4) * 0.1),
    }));
  }, [count]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '108vh', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: '-12vh',
            x: [0, p.sway, -p.sway * 0.6, p.sway * 0.4, 0],
            opacity: [0, p.opacity, p.opacity, 0],
            rotate: p.kind === 'petal' ? [0, 90, 180, 270] : [0, 12, -12, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: `${p.left}%` }}
          className="absolute will-change-transform"
        >
          {p.kind === 'heart' && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="#ff8fb8"
              />
            </svg>
          )}
          {p.kind === 'star' && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L14.2 9.2L21.5 11.5L14.2 13.8L12 21L9.8 13.8L2.5 11.5L9.8 9.2L12 2Z"
                fill="#f8b4d9"
              />
            </svg>
          )}
          {p.kind === 'petal' && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3C16.5 3 20 7.5 20 12.5C20 17.5 15.5 21 12 21C8.5 21 5 17 5 12C5 7 8 3 12 3Z"
                fill="#ffc2d9"
              />
            </svg>
          )}
          {p.kind === 'butterfly' && (
            <svg width={p.size + 4} height={p.size + 4} viewBox="0 0 28 28" fill="none">
              <path
                d="M14 13C11 7 4 6 4 11C4 15 9 16 12 15C9 17 7 21 10 22C13 23 14 18 14 16C14 18 15 23 18 22C21 21 19 17 16 15C19 16 24 15 24 11C24 6 17 7 14 13Z"
                fill="#e2b6ff"
              />
              <rect x="13.2" y="10" width="1.6" height="8" rx="0.8" fill="#c084fc" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
};
