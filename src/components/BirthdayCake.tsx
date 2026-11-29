import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Flame, Heart, RotateCcw, Sparkles, Wind } from 'lucide-react';

interface BirthdayCakeProps {
  onContinue?: () => void;
}

const CANDLE_COUNT = 5;

const ConfettiCanvas: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!active || prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#f5659a', '#ffc2d9', '#e2b6ff', '#ffb86c', '#ff7aa8', '#fff0f5'];
    const pieces = Array.from({ length: 110 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.5,
      w: 6 + (i % 6),
      h: 8 + (i % 7),
      vx: (Math.random() - 0.5) * 3.2,
      vy: 2.2 + Math.random() * 3.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.14,
      color: colors[i % colors.length],
    }));

    let rafId = 0;
    let frame = 0;

    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = frame > 260 ? Math.max(0, 1 - (frame - 260) / 80) : 0.92;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (frame < 340) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active, prefersReducedMotion]);

  if (!active || prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
};

export const BirthdayCake: React.FC<BirthdayCakeProps> = ({ onContinue }) => {
  const [litCandles, setLitCandles] = useState<boolean[]>(() => Array(CANDLE_COUNT).fill(true));
  const [celebrateKey, setCelebrateKey] = useState(0);

  const remainingLit = litCandles.filter(Boolean).length;
  const allBlownOut = remainingLit === 0;

  const blowCandle = (index: number) => {
    setLitCandles((prev) => {
      if (!prev[index]) return prev;
      const next = [...prev];
      next[index] = false;
      if (next.every((c) => !c)) {
        setCelebrateKey((k) => k + 1);
      }
      return next;
    });
  };

  const blowAllCandles = () => {
    setLitCandles(Array(CANDLE_COUNT).fill(false));
    setCelebrateKey((k) => k + 1);
  };

  const relightCandles = () => {
    setLitCandles(Array(CANDLE_COUNT).fill(true));
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center">
      <ConfettiCanvas key={celebrateKey} active={allBlownOut} />

      {/* Instruction Pill */}
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blush-200 bg-white/90 px-4 py-1.5 text-sm font-semibold text-blush-700 shadow-sm">
        {allBlownOut ? (
          <>
            <Sparkles className="h-4 w-4 text-blush-500" />
            All wishes sent to the stars! ✨
          </>
        ) : (
          <>
            <Flame className="h-4 w-4 text-amber-500" />
            Tap each candle to blow it out ({remainingLit} left)
          </>
        )}
      </div>

      {/* Interactive Cake Container */}
      <div className="relative flex flex-col items-center pt-6">
        {/* 5 Interactive Candles */}
        <div className="relative z-20 -mb-2 flex items-end justify-center gap-4 sm:gap-6">
          {litCandles.map((isLit, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => blowCandle(idx)}
              aria-label={`Birthday candle ${idx + 1}: ${isLit ? 'lit, click to blow out' : 'blown out'}`}
              className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
            >
              {/* Flame or gentle smoke */}
              <div className="relative flex h-9 w-7 items-end justify-center">
                <AnimatePresence mode="wait">
                  {isLit ? (
                    <motion.div
                      key="flame"
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{
                        scale: [1, 1.08, 0.96, 1],
                        y: [0, -2, 0],
                        opacity: 1,
                      }}
                      exit={{ scale: 0, opacity: 0, y: -10 }}
                      transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex flex-col items-center"
                    >
                      <div className="h-6 w-4 rounded-full bg-gradient-to-t from-orange-500 via-amber-300 to-yellow-100 shadow-[0_0_16px_rgba(251,191,36,0.9)]" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="smoke"
                      initial={{ opacity: 0.8, y: 0, scale: 0.6 }}
                      animate={{ opacity: 0, y: -18, scale: 1.4 }}
                      transition={{ duration: 0.8 }}
                      className="h-3 w-3 rounded-full bg-blush-200/70 blur-[2px]"
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Candle stick */}
              <div className="h-12 w-3.5 rounded-t-md border border-blush-300 bg-gradient-to-b from-white via-blush-100 to-blush-200 shadow-sm transition-transform group-hover:-translate-y-0.5 sm:h-14 sm:w-4">
                <div className="mt-2 h-1.5 w-full bg-blush-400/50" />
                <div className="mt-2 h-1.5 w-full bg-blush-400/50" />
              </div>
            </button>
          ))}
        </div>

        {/* Top Tier */}
        <div className="relative z-10 h-16 w-48 rounded-t-3xl border-2 border-blush-300 bg-gradient-to-b from-blush-100 to-blush-200 shadow-sm sm:w-56">
          {/* Frosting drips */}
          <div className="flex justify-around px-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-5 w-6 rounded-b-full bg-white/95 shadow-sm"
                style={{ height: i % 2 === 0 ? '22px' : '15px' }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-center gap-3">
            <Heart className="h-3.5 w-3.5 fill-blush-500 text-blush-500" />
            <Heart className="h-3.5 w-3.5 fill-blush-400 text-blush-400" />
            <Heart className="h-3.5 w-3.5 fill-blush-500 text-blush-500" />
          </div>
        </div>

        {/* Bottom Tier */}
        <div className="relative -mt-1 flex h-24 w-64 flex-col items-center justify-center rounded-3xl border-2 border-blush-300 bg-gradient-to-b from-blush-200 to-blush-300 shadow-dreamy sm:w-[19rem]">
          {/* Cream Scallop Trim */}
          <div className="absolute -top-1 inset-x-2 flex justify-around">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-4 w-6 rounded-b-full bg-cream-50 shadow-sm" />
            ))}
          </div>

          <p className="mt-3 font-script text-2xl font-bold text-white drop-shadow-sm sm:text-3xl">
            Happy Birthday Koina
          </p>
        </div>

        {/* Cake Stand */}
        <div className="h-4 w-72 rounded-full bg-gradient-to-r from-blush-200 via-white to-blush-200 shadow-md sm:w-80" />
        <div className="h-6 w-20 rounded-b-xl bg-blush-200/80 shadow-sm" />
        <div className="h-3 w-36 rounded-full bg-blush-300/70" />
      </div>

      {/* Action Buttons */}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        {!allBlownOut ? (
          <button
            type="button"
            onClick={blowAllCandles}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blush-500 to-blush-600 px-6 py-2.5 text-sm font-bold text-white shadow-dreamy transition hover:scale-105"
          >
            <Wind className="h-4 w-4" />
            Make a Wish &amp; Blow Out All Candles
          </button>
        ) : (
          <button
            type="button"
            onClick={relightCandles}
            className="inline-flex items-center gap-2 rounded-full border border-blush-300 bg-white px-5 py-2 text-sm font-bold text-blush-700 shadow-sm transition hover:bg-blush-50"
          >
            <RotateCcw className="h-4 w-4" />
            Relight Candles
          </button>
        )}
      </div>

      {/* Celebratory Wish Message when all candles are extinguished */}
      <AnimatePresence>
        {allBlownOut && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="paper-texture mt-7 w-full rounded-3xl border-2 border-blush-300 p-6 text-center shadow-dreamy sm:p-8"
          >
            <h3 className="font-script text-3xl font-bold text-blush-700 sm:text-4xl">
              Yayyy! Happy Birthday, Meri Sona Babu! 🎉❤️
            </h3>
            <p className="mt-3 text-base leading-relaxed text-blush-900 sm:text-lg">
              May every wish you just made come true, Baby. Today and every day, you deserve all
              the love, laughter, and magic in the universe.
            </p>
            {onContinue && (
              <button
                type="button"
                onClick={onContinue}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-blush-500 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blush-600"
              >
                Read My Final Letter For You 💌
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
