import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { Envelope } from '../components/Envelope';
import { TeddyIllustration } from '../components/TeddyIllustration';

interface InvitationProps {
  onContinue: () => void;
}

export const Invitation: React.FC<InvitationProps> = ({ onContinue }) => {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  return (
    <section
      id="chapter-1"
      className="relative flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blush-100/80 via-blush-50 to-cream-50 px-4 pb-16 pt-24 sm:px-6"
    >
      {/* Soft radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush-200/50 blur-3xl sm:h-[28rem] sm:w-[28rem]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* Top Tag */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-blush-200 bg-white/85 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-blush-600 shadow-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-blush-500" />
          Chapter 1 &middot; The Birthday Invitation
          <Sparkles className="h-3.5 w-3.5 text-blush-500" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-hand text-2xl font-semibold text-blush-600 sm:text-3xl"
        >
          A Little Surprise For Someone Special...
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-2 font-script text-5xl font-bold text-blush-800 sm:text-6xl md:text-7xl"
        >
          For My Koina ❤️
        </motion.h1>

        {/* Cute peeking teddy */}
        <div className="my-2">
          <TeddyIllustration scene="cute" className="h-24 w-24 sm:h-28 sm:w-28" />
        </div>

        {/* Interactive Animated Envelope */}
        <Envelope
          isOpen={isEnvelopeOpen}
          onToggle={() => setIsEnvelopeOpen((prev) => !prev)}
          frontLabel="For My Baby, Sona Babu"
          subLabel="Click to open your surprise"
          buttonLabelClosed="Open Your Surprise"
          buttonLabelOpen="Close Envelope"
        >
          <div className="paper-texture rounded-3xl border-2 border-blush-200 p-6 text-center shadow-dreamy sm:p-8">
            <div className="mb-2 inline-flex items-center gap-1.5 text-blush-500">
              <Heart className="h-4 w-4 fill-blush-500" />
              <span className="font-hand text-lg font-bold">Welcome to your pink universe</span>
              <Heart className="h-4 w-4 fill-blush-500" />
            </div>
            <p className="font-script text-3xl font-bold text-blush-700 sm:text-4xl">
              Happy Birthday, Cutie! 🎀
            </p>
            <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-blush-900">
              I made this little storybook just for you — filled with your brightest smiles, our
              sweetest moments, and all the love I carry for my favourite person in the world.
            </p>
            <button
              type="button"
              onClick={onContinue}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blush-500 to-blush-600 px-7 py-3 text-sm font-bold text-white shadow-dreamy transition hover:scale-105"
            >
              <span>Begin Our Story</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </Envelope>

        {/* Subtle scroll helper if she wants to scroll right away */}
        {!isEnvelopeOpen && (
          <button
            type="button"
            onClick={onContinue}
            className="mt-8 text-xs font-semibold text-blush-500 underline-offset-4 transition hover:text-blush-700 hover:underline"
          >
            Or scroll down to start reading &darr;
          </button>
        )}
      </div>
    </section>
  );
};
