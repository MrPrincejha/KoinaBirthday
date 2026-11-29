import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type TeddyScene = 'cute' | 'shoulder' | 'kiss' | 'jump-hug' | 'cuddle-hug';

interface TeddyIllustrationProps {
  scene?: TeddyScene;
  className?: string;
}

export const TeddyIllustration: React.FC<TeddyIllustrationProps> = ({
  scene = 'cute',
  className = 'w-28 h-28',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (scene === 'shoulder' || scene === 'kiss' || scene === 'jump-hug' || scene === 'cuddle-hug') {
    return (
      <motion.svg
        viewBox="0 0 220 160"
        className={className}
        fill="none"
        animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        {/* Soft pink glow backdrop */}
        <ellipse cx="110" cy="136" rx="76" ry="12" fill="#ffe0eb" />

        {/* Male / Cream Teddy (left) */}
        <g transform={scene === 'jump-hug' ? 'translate(8, 4)' : 'translate(0, 0)'}>
          <circle cx="52" cy="48" r="13" fill="#e8c39e" />
          <circle cx="52" cy="48" r="7" fill="#f7dfd0" />
          <circle cx="92" cy="48" r="13" fill="#e8c39e" />
          <circle cx="92" cy="48" r="7" fill="#f7dfd0" />
          <ellipse cx="72" cy="108" rx="30" ry="32" fill="#e8c39e" />
          <ellipse cx="72" cy="112" rx="18" ry="20" fill="#faecd9" />
          <circle cx="72" cy="68" r="28" fill="#e8c39e" />
          <ellipse cx="72" cy="76" rx="12" ry="9" fill="#faecd9" />
          <circle cx="62" cy="64" r="3.2" fill="#4a2c38" />
          <circle cx="82" cy="64" r="3.2" fill="#4a2c38" />
          <ellipse cx="72" cy="73" rx="4" ry="2.8" fill="#8a4f4b" />
          <circle cx="56" cy="72" r="4.5" fill="#ff9ebb" opacity="0.55" />
          <circle cx="88" cy="72" r="4.5" fill="#ff9ebb" opacity="0.55" />
          {/* Hugging arm */}
          <ellipse cx="98" cy="105" rx="16" ry="9" transform="rotate(-14 98 105)" fill="#dfb48b" />
        </g>

        {/* Female / Soft Blush Teddy (right) */}
        <g transform={scene === 'shoulder' ? 'translate(-8, 6) rotate(-8 148 90)' : 'translate(-4, 0)'}>
          <circle cx="128" cy="52" r="12" fill="#ffd1e1" />
          <circle cx="128" cy="52" r="6.5" fill="#fff0f5" />
          <circle cx="166" cy="52" r="12" fill="#ffd1e1" />
          <circle cx="166" cy="52" r="6.5" fill="#fff0f5" />
          {/* Cute bow */}
          <path d="M158 38 C152 33, 148 41, 156 42 Z" fill="#f5659a" />
          <path d="M164 38 C170 33, 174 41, 166 42 Z" fill="#f5659a" />
          <circle cx="161" cy="40" r="2.5" fill="#de3b78" />
          <ellipse cx="147" cy="110" rx="28" ry="30" fill="#ffd1e1" />
          <ellipse cx="147" cy="114" rx="17" ry="18" fill="#fff5f8" />
          <circle cx="147" cy="70" r="26" fill="#ffd1e1" />
          <ellipse cx="147" cy="77" rx="11" ry="8.5" fill="#fff5f8" />
          <circle cx="137" cy="67" r="3" fill="#4a2c38" />
          <circle cx="157" cy="67" r="3" fill="#4a2c38" />
          <ellipse cx="147" cy="74" rx="3.8" ry="2.6" fill="#d96b8f" />
          <circle cx="131" cy="74" r="4.5" fill="#ff7aa8" opacity="0.5" />
          <circle cx="163" cy="74" r="4.5" fill="#ff7aa8" opacity="0.5" />
          <ellipse cx="120" cy="105" rx="15" ry="8.5" transform="rotate(14 120 105)" fill="#ffc0d7" />
        </g>

        {/* Floating hearts between them */}
        <motion.path
          d="M110 38 l-2-1.8 C101 29.8 97 26.2 97 21.8 C97 18.2 99.8 15.4 103.4 15.4 C105.5 15.4 107.6 16.4 108.8 18 C110 16.4 112.1 15.4 114.2 15.4 C117.8 15.4 120.6 18.2 120.6 21.8 C120.6 26.2 116.6 29.8 110 38 Z"
          fill="#f5659a"
          animate={prefersReducedMotion ? undefined : { scale: [1, 1.16, 1], y: [0, -3, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          style={{ transformOrigin: '110px 26px' }}
        />
      </motion.svg>
    );
  }

  // Single cute teddy holding a pink heart
  return (
    <motion.svg
      viewBox="0 0 140 140"
      className={className}
      fill="none"
      animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <ellipse cx="70" cy="126" rx="42" ry="8" fill="#ffe0eb" />
      <circle cx="44" cy="36" r="13" fill="#f2c6a0" />
      <circle cx="44" cy="36" r="7" fill="#fde8d7" />
      <circle cx="96" cy="36" r="13" fill="#f2c6a0" />
      <circle cx="96" cy="36" r="7" fill="#fde8d7" />
      <ellipse cx="70" cy="96" rx="30" ry="29" fill="#f2c6a0" />
      <ellipse cx="70" cy="99" rx="18" ry="18" fill="#fde8d7" />
      <circle cx="70" cy="56" r="28" fill="#f2c6a0" />
      <ellipse cx="70" cy="64" rx="12" ry="9" fill="#fde8d7" />
      <circle cx="59" cy="52" r="3.2" fill="#4a2c38" />
      <circle cx="81" cy="52" r="3.2" fill="#4a2c38" />
      <ellipse cx="70" cy="61" rx="4.2" ry="2.8" fill="#8a4f4b" />
      <circle cx="52" cy="60" r="4.5" fill="#ff9ebb" opacity="0.6" />
      <circle cx="88" cy="60" r="4.5" fill="#ff9ebb" opacity="0.6" />
      {/* Little pink heart held by teddy */}
      <path
        d="M70 109 L67.8 107 C60 100 55 95.5 55 90 C55 85.5 58.5 82 63 82 C65.5 82 68 83.2 70 85.2 C72 83.2 74.5 82 77 82 C81.5 82 85 85.5 85 90 C85 95.5 80 100 72.2 107 L70 109 Z"
        fill="#f5659a"
      />
      <ellipse cx="47" cy="94" rx="10" ry="7" transform="rotate(24 47 94)" fill="#e8b68c" />
      <ellipse cx="93" cy="94" rx="10" ry="7" transform="rotate(-24 93 94)" fill="#e8b68c" />
    </motion.svg>
  );
};
