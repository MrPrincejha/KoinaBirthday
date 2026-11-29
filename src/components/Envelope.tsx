import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen, Sparkles } from 'lucide-react';

interface EnvelopeProps {
  isOpen: boolean;
  onToggle: () => void;
  frontLabel: string;
  subLabel?: string;
  sealText?: string;
  buttonLabelClosed?: string;
  buttonLabelOpen?: string;
  children: React.ReactNode;
}

export const Envelope: React.FC<EnvelopeProps> = ({
  isOpen,
  onToggle,
  frontLabel,
  subLabel = 'Tap to open with love',
  sealText = 'K ♥',
  buttonLabelClosed = 'Open Envelope',
  buttonLabelOpen = 'Close Envelope',
  children,
}) => {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center">
      {/* Closed / Animated Envelope Visual */}
      <motion.div
        layout
        className="relative w-full max-w-[340px] sm:max-w-[400px]"
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="group relative block w-full cursor-pointer text-left focus:outline-none"
        >
          {/* Envelope Body */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-blush-300 bg-gradient-to-br from-blush-100 via-blush-200/80 to-peach-100 px-6 pb-8 pt-16 shadow-dreamy transition-transform duration-300 group-hover:-translate-y-1">
            {/* Top Flap */}
            <motion.div
              animate={{
                rotateX: isOpen ? 180 : 0,
                opacity: isOpen ? 0.35 : 1,
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28"
            >
              <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="h-full w-full drop-shadow-sm">
                <path
                  d="M0,0 L400,0 L200,110 Z"
                  fill="#ffc2d9"
                  stroke="#f5659a"
                  strokeOpacity="0.3"
                  strokeWidth="2"
                />
              </svg>
            </motion.div>

            {/* Bottom diagonal envelope pocket lines */}
            <svg
              viewBox="0 0 400 200"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
            >
              <path d="M0,200 L165,95" stroke="#f5659a" strokeWidth="1.5" strokeOpacity="0.35" fill="none" />
              <path d="M400,200 L235,95" stroke="#f5659a" strokeWidth="1.5" strokeOpacity="0.35" fill="none" />
            </svg>

            {/* Wax Seal */}
            <motion.div
              animate={{ scale: isOpen ? 0.85 : [1, 1.06, 1], y: isOpen ? -8 : 0 }}
              transition={{ duration: 2.4, repeat: isOpen ? 0 : Infinity, ease: 'easeInOut' }}
              className="relative z-20 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/80 bg-gradient-to-br from-blush-500 to-blush-600 text-white shadow-lg"
            >
              {isOpen ? (
                <MailOpen className="h-7 w-7" />
              ) : (
                <span className="font-script text-xl font-bold tracking-wide">{sealText}</span>
              )}
            </motion.div>

            {/* Envelope Front Label */}
            <div className="relative z-20 text-center">
              <p className="font-script text-2xl font-bold text-blush-800 sm:text-3xl">
                {frontLabel}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-blush-600">
                <Sparkles className="h-3.5 w-3.5" />
                {isOpen ? 'Opened with love' : subLabel}
                <Heart className="h-3.5 w-3.5 fill-blush-500 text-blush-500" />
              </p>
            </div>
          </div>
        </button>

        {/* Action Button */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blush-500 to-blush-600 px-6 py-2.5 text-sm font-bold text-white shadow-dreamy transition hover:scale-[1.03] hover:from-blush-600 hover:to-blush-700 active:scale-[0.98]"
          >
            <Heart className="h-4 w-4 fill-white/80" />
            {isOpen ? buttonLabelOpen : buttonLabelClosed}
          </button>
        </div>
      </motion.div>

      {/* Revealed Letter / Message Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 w-full"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
