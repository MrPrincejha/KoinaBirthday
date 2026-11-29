import React from 'react';
import { motion } from 'framer-motion';
import { Cake, Sparkles, Star } from 'lucide-react';
import { BirthdayCake } from '../components/BirthdayCake';
import { ChapterFooterNav } from '../components/ChapterNavigation';

interface BirthdayCelebrationProps {
  onNavigateChapter: (chapterNumber: number) => void;
}

export const BirthdayCelebration: React.FC<BirthdayCelebrationProps> = ({
  onNavigateChapter,
}) => {
  return (
    <section
      id="chapter-7"
      className="relative overflow-hidden bg-gradient-to-b from-blush-100/60 via-blush-50 to-cream-50 px-4 py-20 sm:px-6 sm:py-24"
    >
      {/* Decorative soft sparkles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-8 top-16 hidden text-blush-300 sm:block"
      >
        <Star className="h-10 w-10 fill-blush-200" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-24 hidden text-lavender-300 sm:block"
      >
        <Sparkles className="h-10 w-10" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blush-100 px-4 py-1 text-xs font-bold uppercase tracking-widest text-blush-700">
            <Cake className="h-3.5 w-3.5 text-blush-500" />
            Chapter 7 &middot; Make a Wish
          </span>

          <h2 className="mt-4 font-script text-4xl font-bold tracking-wide text-blush-700 sm:text-6xl">
            HAPPY BIRTHDAY, KOIINA! ❤️
          </h2>

          <p className="mt-3 font-hand text-2xl font-semibold text-blush-800 sm:text-3xl">
            Happy Birthday to my favourite person, my cutie, my Baby!
          </p>
        </motion.div>

        <BirthdayCake onContinue={() => onNavigateChapter(8)} />

        <ChapterFooterNav currentChapter={7} onNavigateChapter={onNavigateChapter} />
      </div>
    </section>
  );
};
