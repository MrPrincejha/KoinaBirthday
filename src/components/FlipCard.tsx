import React from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCw, Sparkles } from 'lucide-react';
import type { ReasonItem } from '../data/birthdayConfig';

interface FlipCardProps {
  reason: ReasonItem;
  isFlipped: boolean;
  onToggle: () => void;
}

const ReasonIllustration: React.FC<{ number: number }> = ({ number }) => {
  switch (number) {
    case 1:
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#ffe4ef" />
          <path d="M40 58 V38" stroke="#68a378" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M40 48 C32 46, 28 40, 32 36 C36 38, 39 42, 40 48 Z" fill="#82ba91" />
          <path d="M40 38 C28 38, 25 25, 34 20 C37 23, 39 27, 40 31 C41 27, 43 23, 46 20 C55 25, 52 38, 40 38 Z" fill="#f5659a" />
          <path d="M40 38 C34 33, 35 23, 40 17 C45 23, 46 33, 40 38 Z" fill="#ff8fb8" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#f3e8ff" />
          <path
            d="M28 50 V26 L54 20 V44"
            stroke="#c084fc"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="51" r="6" fill="#f5659a" />
          <circle cx="50" cy="45" r="6" fill="#f5659a" />
          <path d="M58 24 L61 29 L66 30 L61 32 L58 37 L56 32 L51 30 L56 29 Z" fill="#f8b4d9" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#ffe8f1" />
          <path d="M36 40 C20 26, 16 48, 34 45 Z" fill="#f5659a" />
          <path d="M44 40 C60 26, 64 48, 46 45 Z" fill="#f5659a" />
          <path d="M36 44 L28 60 L36 55 L40 46 Z" fill="#ff96bd" />
          <path d="M44 44 L52 60 L44 55 L40 46 Z" fill="#ff96bd" />
          <circle cx="40" cy="41" r="6" fill="#de3b78" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#fff0e5" />
          <circle cx="40" cy="40" r="15" fill="#ffb86c" />
          <circle cx="40" cy="40" r="11" fill="#ffd28a" />
          <path
            d="M40 16 V21 M40 59 V64 M16 40 H21 M59 40 H64 M23 23 L27 27 M53 53 L57 57 M57 23 L53 27 M27 53 L23 57"
            stroke="#ff9f59"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#ffe2ec" />
          <path
            d="M40 58 C40 58 20 45 20 31 C20 24 25.5 19 32 19 C35.8 19 38.6 21 40 23.5 C41.4 21 44.2 19 48 19 C54.5 19 60 24 60 31 C60 45 40 58 40 58 Z"
            fill="#f5659a"
          />
          <path d="M56 18 L58 23 L63 25 L58 27 L56 32 L54 27 L49 25 L54 23 Z" fill="#ffbe76" />
        </svg>
      );
  }
};

export const FlipCard: React.FC<FlipCardProps> = ({ reason, isFlipped, onToggle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: reason.number * 0.06 }}
      className="perspective-1000 h-[310px] w-full sm:h-[300px]"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isFlipped}
        aria-label={`Reason ${reason.number}: ${reason.title}. Click to ${isFlipped ? 'hide' : 'reveal'} message.`}
        className="preserve-3d relative h-full w-full cursor-pointer text-left transition-transform duration-700 focus:outline-none"
        style={{
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front Side */}
        <div
          className={`backface-hidden absolute inset-0 flex flex-col items-center justify-between rounded-3xl border-2 ${reason.accentBorder} bg-gradient-to-br ${reason.accentBg} p-6 text-center shadow-card transition-shadow hover:shadow-dreamy`}
        >
          <div className="flex w-full items-center justify-between">
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold tracking-wide text-blush-600 shadow-sm">
              Reason #{reason.number}
            </span>
            <span className="font-hand text-base font-semibold text-blush-600">
              {reason.sticker}
            </span>
          </div>

          <div className="flex flex-col items-center gap-3">
            <ReasonIllustration number={reason.number} />
            <h3 className="font-script text-3xl font-bold text-blush-800">
              {reason.title} {reason.emoji}
            </h3>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-blush-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-blush-500" />
            Tap to reveal my heart
          </span>
        </div>

        {/* Back Side */}
        <div
          className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border-2 border-blush-300 bg-white p-6 shadow-dreamy`}
        >
          <div className="flex items-center justify-between border-b border-blush-100 pb-2.5">
            <span className="font-script text-2xl font-bold text-blush-700">
              {reason.title} {reason.emoji}
            </span>
            <Heart className="h-5 w-5 fill-blush-500 text-blush-500" />
          </div>

          <p className="my-auto text-base leading-relaxed text-blush-900 sm:text-[17px]">
            {reason.description}
          </p>

          <div className="flex items-center justify-between pt-2 text-xs font-semibold text-blush-500">
            <span className="font-hand text-base text-blush-600">#{reason.number} of 5</span>
            <span className="inline-flex items-center gap-1">
              <RotateCw className="h-3.5 w-3.5" />
              Tap to flip back
            </span>
          </div>
        </div>
      </button>
    </motion.div>
  );
};
