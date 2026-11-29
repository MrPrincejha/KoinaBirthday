import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { COUPLE_PHOTOS, TEDDY_GIFS } from '../data/birthdayConfig';
import { Timeline } from '../components/Timeline';
import { TenorGif } from '../components/TenorGif';
import { ChapterFooterNav } from '../components/ChapterNavigation';

interface OurStoryProps {
  onPhotoClick: (photoId: string) => void;
  onNavigateChapter: (chapterNumber: number) => void;
}

export const OurStory: React.FC<OurStoryProps> = ({ onPhotoClick, onNavigateChapter }) => {
  return (
    <section
      id="chapter-3"
      className="relative bg-gradient-to-b from-lavender-50/50 via-blush-50/70 to-cream-50 px-4 py-20 sm:px-6 sm:py-24"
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
            <Heart className="h-3.5 w-3.5 fill-blush-500 text-blush-500" />
            Chapter 3 &middot; Us Together
          </span>
          <h2 className="mt-3 font-script text-4xl font-bold text-blush-800 sm:text-5xl md:text-6xl">
            Little Moments, Big Memories ❤️
          </h2>
          <p className="mt-3 text-base leading-relaxed text-blush-900/80 sm:text-lg">
            Even the tiniest moments with you become my favourite memories. Being right next to
            you is always where I want to stay.
          </p>
        </motion.div>

        {/* GIF 1: Female teddy puts her head on male teddy's shoulder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-10 max-w-sm"
        >
          <TenorGif gif={TEDDY_GIFS.memories} compact />
        </motion.div>

        {/* Scrapbook Timeline of All 4 Couple Photos */}
        <div className="mt-12">
          <Timeline photos={COUPLE_PHOTOS} onPhotoClick={onPhotoClick} />
        </div>

        {/* Little cute closing banner */}
        <div className="mx-auto mt-10 max-w-lg rounded-3xl border border-blush-200 bg-white/85 px-6 py-4 text-center shadow-sm">
          <p className="inline-flex items-center gap-2 font-hand text-2xl font-semibold text-blush-700">
            <Sparkles className="h-4 w-4 text-blush-500" />
            And there are so many more memories waiting for us, Baby.
          </p>
        </div>

        <ChapterFooterNav currentChapter={3} onNavigateChapter={onNavigateChapter} />
      </div>
    </section>
  );
};
