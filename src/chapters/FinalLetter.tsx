import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Mail } from 'lucide-react';
import { BIRTHDAY_LETTER_PARAGRAPHS, TEDDY_GIFS } from '../data/birthdayConfig';
import { Envelope } from '../components/Envelope';
import { LoveLetter } from '../components/LoveLetter';
import { TenorGif } from '../components/TenorGif';
import { ChapterFooterNav } from '../components/ChapterNavigation';

interface FinalLetterProps {
  onNavigateChapter: (chapterNumber: number) => void;
}

export const FinalLetter: React.FC<FinalLetterProps> = ({ onNavigateChapter }) => {
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  return (
    <section
      id="chapter-8"
      className="relative bg-gradient-to-b from-cream-50 via-blush-50 to-blush-100/90 px-4 pb-24 pt-20 sm:px-6 sm:pt-24"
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
            <Mail className="h-3.5 w-3.5 text-blush-500" />
            Chapter 8 &middot; Forever Yours
          </span>
          <h2 className="mt-3 font-script text-4xl font-bold text-blush-800 sm:text-5xl md:text-6xl">
            One Last Thing, Baby...
          </h2>
          <p className="mt-3 text-base leading-relaxed text-blush-900/80 sm:text-lg">
            Before this storybook closes, there&apos;s one heartfelt letter waiting inside this
            envelope just for you.
          </p>
        </motion.div>

        {/* GIF 4 (Soft adorable teddy hug) + Final Interactive Envelope */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mx-auto w-full max-w-sm lg:sticky lg:top-24 lg:col-span-4"
          >
            <TenorGif gif={TEDDY_GIFS.letter} compact />
          </motion.div>

          <div className="lg:col-span-8">
            <Envelope
              isOpen={isLetterOpen}
              onToggle={() => setIsLetterOpen((prev) => !prev)}
              frontLabel="My Birthday Letter For Koina"
              subLabel="Tap to open my heart"
              sealText="Love"
              buttonLabelClosed="Open My Birthday Letter 💌"
              buttonLabelOpen="Fold Letter Back"
            >
              <LoveLetter
                paragraphs={BIRTHDAY_LETTER_PARAGRAPHS}
                closingNote="Made with all my love, just for you. ❤️"
              />
            </Envelope>
          </div>
        </div>

        {/* Footer Signature */}
        <footer className="mt-16 border-t border-blush-200/80 pt-8 text-center">
          <p className="inline-flex items-center gap-2 font-script text-3xl font-bold text-blush-700">
            <Heart className="h-5 w-5 fill-blush-500 text-blush-500" />
            Happy Birthday, Meri Sona Babu
            <Heart className="h-5 w-5 fill-blush-500 text-blush-500" />
          </p>
          <p className="mt-2 text-sm font-medium text-blush-700/75">
            Made with all my love, just for you. ❤️
          </p>

          <ChapterFooterNav currentChapter={8} onNavigateChapter={onNavigateChapter} />
        </footer>
      </div>
    </section>
  );
};
