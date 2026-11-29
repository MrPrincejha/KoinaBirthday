import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Heart, Sparkles } from 'lucide-react';

interface GiftBoxProps {
  isOpened: boolean;
  onOpen: () => void;
  messageLines: string[];
  onContinue?: () => void;
}

export const GiftBox: React.FC<GiftBoxProps> = ({
  isOpened,
  onOpen,
  messageLines,
  onContinue,
}) => {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center">
      {/* Interactive Gift Box */}
      <button
        type="button"
        onClick={onOpen}
        aria-expanded={isOpened}
        aria-label={isOpened ? 'Gift box opened' : 'Click to open your surprise gift box'}
        className="group relative mt-6 flex cursor-pointer flex-col items-center focus:outline-none"
      >
        {/* Bursting sparkles when opened */}
        <AnimatePresence>
          {isOpened && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1.15 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none absolute -top-12 inset-x-0 flex justify-center gap-6"
            >
              <Sparkles className="h-7 w-7 text-blush-500" />
              <Heart className="h-7 w-7 fill-blush-500 text-blush-500" />
              <Sparkles className="h-7 w-7 text-lavender-300" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Gift Box Lid + Bow */}
        <motion.div
          animate={
            isOpened
              ? { y: -44, rotate: -14, x: -12, opacity: 0.9 }
              : { y: [0, -5, 0], rotate: 0, x: 0 }
          }
          transition={
            isOpened
              ? { type: 'spring', stiffness: 200, damping: 16 }
              : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative z-20 flex flex-col items-center"
        >
          {/* Satin Bow */}
          <div className="-mb-2 flex items-center justify-center">
            <div className="h-7 w-10 -rotate-12 rounded-full border-4 border-blush-600 bg-blush-300 shadow-sm" />
            <div className="-mx-2 z-10 h-6 w-6 rounded-full border-2 border-white bg-blush-600 shadow" />
            <div className="h-7 w-10 rotate-12 rounded-full border-4 border-blush-600 bg-blush-300 shadow-sm" />
          </div>

          {/* Lid */}
          <div className="relative h-10 w-56 rounded-2xl border-2 border-blush-400 bg-gradient-to-r from-blush-300 via-blush-200 to-blush-300 shadow-md sm:w-64">
            <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-blush-500/90" />
          </div>
        </motion.div>

        {/* Gift Box Base */}
        <motion.div
          whileHover={{ scale: isOpened ? 1 : 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="relative z-10 -mt-1 flex h-44 w-52 items-center justify-center overflow-hidden rounded-b-3xl rounded-t-lg border-2 border-blush-300 bg-gradient-to-br from-blush-200 via-blush-100 to-peach-100 shadow-dreamy sm:h-48 sm:w-60"
        >
          {/* Vertical & horizontal ribbon */}
          <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-blush-500/85" />
          <div className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-blush-400/55" />

          {/* Tag */}
          <div className="relative z-10 rounded-2xl border border-blush-200 bg-white/95 px-4 py-2 text-center shadow-sm">
            <Gift className="mx-auto h-5 w-5 text-blush-500" />
            <span className="mt-1 block font-hand text-lg font-bold text-blush-700">
              {isOpened ? 'Opened!' : 'Click to Open'}
            </span>
          </div>
        </motion.div>
      </button>

      {!isOpened && (
        <button
          type="button"
          onClick={onOpen}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blush-500 to-blush-600 px-7 py-3 text-sm font-bold text-white shadow-dreamy transition hover:scale-105"
        >
          <Gift className="h-4 w-4" />
          Tap to Unwrap Your Surprise
        </button>
      )}

      {/* Revealed Surprise Card */}
      <AnimatePresence>
        {isOpened && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="paper-texture mt-8 w-full rounded-3xl border-2 border-blush-300 p-6 text-center shadow-dreamy sm:p-8"
          >
            <div className="mx-auto mb-3 inline-flex items-center gap-1.5 rounded-full bg-blush-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-blush-700">
              <Sparkles className="h-3.5 w-3.5" />
              Just For My Baby
            </div>

            <div className="space-y-3">
              {messageLines.map((line, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? 'font-script text-3xl font-bold text-blush-700 sm:text-4xl'
                      : 'text-base leading-relaxed text-blush-900 sm:text-lg'
                  }
                >
                  {line}
                </p>
              ))}
            </div>

            {onContinue && (
              <button
                type="button"
                onClick={onContinue}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-blush-500 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blush-600"
              >
                Continue to the Birthday Cake 🎂
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
