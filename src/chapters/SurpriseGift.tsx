import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift } from 'lucide-react';
import { SURPRISE_MESSAGE, TEDDY_GIFS } from '../data/birthdayConfig';
import { GiftBox } from '../components/GiftBox';
import { TenorGif } from '../components/TenorGif';
import { TeddyIllustration } from '../components/TeddyIllustration';
import { ChapterFooterNav } from '../components/ChapterNavigation';

interface SurpriseGiftProps {
  onNavigateChapter: (chapterNumber: number) => void;
}

export const SurpriseGift: React.FC<SurpriseGiftProps> = ({ onNavigateChapter }) => {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <section
      id="chapter-6"
      className="relative bg-gradient-to-b from-blush-50 via-peach-50/60 to-blush-100/60 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blush-100 px-4 py-1 text-xs font-bold uppercase tracking-widest text-blush-700">
            <Gift className="h-3.5 w-3.5 text-blush-500" />
            Chapter 6 &middot; Special Delivery
          </span>
          <h2 className="mt-3 font-script text-4xl font-bold text-blush-800 sm:text-5xl md:text-6xl">
            A Little Surprise For You
          </h2>
          <p className="mt-3 text-base leading-relaxed text-blush-900/80 sm:text-lg">
            I wrapped something special with pink ribbons and endless love. Click the gift box to
            open it, Cutie!
          </p>
        </motion.div>

        {/* Gift Box + Jumping Teddy GIF Layout */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Interactive Gift Box */}
          <div className="lg:col-span-7">
            <GiftBox
              isOpened={isOpened}
              onOpen={() => setIsOpened(true)}
              messageLines={SURPRISE_MESSAGE}
              onContinue={() => onNavigateChapter(7)}
            />
          </div>

          {/* GIF 3 + Cute Teddy Accent */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4 lg:col-span-5"
          >
            <div className="flex items-center gap-2">
              <TeddyIllustration scene="cute" className="h-20 w-20" />
              <span className="rounded-2xl border border-blush-200 bg-white/90 px-4 py-2 font-hand text-xl font-semibold text-blush-700 shadow-sm">
                {isOpened ? 'Yayyy!! Big hug incoming!! 🤗' : 'Open it, open it! 🎀'}
              </span>
            </div>
            <TenorGif gif={TEDDY_GIFS.gift} compact className="w-full max-w-sm" />
          </motion.div>
        </div>

        <ChapterFooterNav currentChapter={6} onNavigateChapter={onNavigateChapter} />
      </div>
    </section>
  );
};
