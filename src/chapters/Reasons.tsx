import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { LOVE_REASONS, TEDDY_GIFS } from '../data/birthdayConfig';
import { FlipCard } from '../components/FlipCard';
import { TenorGif } from '../components/TenorGif';
import { ChapterFooterNav } from '../components/ChapterNavigation';

interface ReasonsProps {
  onNavigateChapter: (chapterNumber: number) => void;
}

export const Reasons: React.FC<ReasonsProps> = ({ onNavigateChapter }) => {
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  const toggleCard = (num: number) => {
    setFlippedCards((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const allFlipped = LOVE_REASONS.every((r) => flippedCards[r.number]);

  const toggleAll = () => {
    if (allFlipped) {
      setFlippedCards({});
    } else {
      const next: Record<number, boolean> = {};
      for (const r of LOVE_REASONS) next[r.number] = true;
      setFlippedCards(next);
    }
  };

  return (
    <section
      id="chapter-5"
      className="relative bg-gradient-to-b from-blush-50/80 via-lavender-50/60 to-blush-50 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blush-100 px-4 py-1 text-xs font-bold uppercase tracking-widest text-blush-700">
            <Heart className="h-3.5 w-3.5 fill-blush-500 text-blush-500" />
            Chapter 5 &middot; From My Heart
          </span>
          <h2 className="mt-3 font-script text-4xl font-bold text-blush-800 sm:text-5xl md:text-6xl">
            Five Reasons Why I Love You
          </h2>
          <p className="mt-3 text-base leading-relaxed text-blush-900/80 sm:text-lg">
            Tap each card to flip it open, Baby. Every single word is 100% true.
          </p>

          <button
            type="button"
            onClick={toggleAll}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-blush-300 bg-white/90 px-4 py-1.5 text-xs font-bold text-blush-700 shadow-sm transition hover:bg-blush-100"
          >
            <Sparkles className="h-3.5 w-3.5 text-blush-500" />
            {allFlipped ? 'Close All Cards' : 'Reveal All 5 Reasons'}
          </button>
        </motion.div>

        {/* Five Personalized Flip Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LOVE_REASONS.map((reason) => (
            <FlipCard
              key={reason.number}
              reason={reason}
              isFlipped={!!flippedCards[reason.number]}
              onToggle={() => toggleCard(reason.number)}
            />
          ))}

          {/* GIF 2: Teddy bear kiss naturally paired in the 6th slot on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.35 }}
            className="flex items-center justify-center"
          >
            <TenorGif gif={TEDDY_GIFS.reasons} compact className="w-full" />
          </motion.div>
        </div>

        <ChapterFooterNav currentChapter={5} onNavigateChapter={onNavigateChapter} />
      </div>
    </section>
  );
};
