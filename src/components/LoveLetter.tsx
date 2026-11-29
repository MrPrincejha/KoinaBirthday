import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

interface LoveLetterProps {
  paragraphs: string[];
  closingNote: string;
}

export const LoveLetter: React.FC<LoveLetterProps> = ({ paragraphs, closingNote }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="ruled-letter relative mx-auto w-full max-w-2xl rounded-3xl border-2 border-blush-300 px-6 py-8 shadow-dreamy sm:px-12 sm:py-10"
    >
      {/* Decorative pink ribbon seal top-right */}
      <div className="absolute -right-3 -top-3 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-blush-400 to-blush-600 text-white shadow-md">
        <Heart className="h-5 w-5 fill-white" />
      </div>

      {/* Salutation */}
      <div className="mb-6 flex items-center gap-2 pl-4 sm:pl-6">
        <Sparkles className="h-4 w-4 text-blush-500" />
        <span className="font-hand text-xl font-bold text-blush-600">
          From my heart to yours
        </span>
      </div>

      {/* Letter Paragraphs */}
      <div className="space-y-4 pl-4 sm:pl-6">
        {paragraphs.map((paragraph, idx) => {
          const isGreeting = idx === 0;
          const isSignOff = idx === paragraphs.length - 1;
          const isHinglishCute = paragraph.includes('Ab meri') || paragraph.includes('Ab ek kissi');

          return (
            <p
              key={idx}
              className={
                isGreeting
                  ? 'font-script text-3xl font-bold text-blush-700 sm:text-4xl'
                  : isSignOff
                  ? 'pt-3 font-script text-3xl font-bold text-blush-700'
                  : isHinglishCute
                  ? 'font-hand text-2xl font-bold leading-snug text-blush-700'
                  : 'text-base leading-[32px] text-blush-900 sm:text-[17px]'
              }
            >
              {paragraph}
            </p>
          );
        })}
      </div>

      {/* Cute Closing Footer */}
      <div className="mt-8 border-t border-blush-200 pt-5 text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-blush-100/90 px-5 py-2 font-hand text-xl font-semibold text-blush-700">
          <Heart className="h-4 w-4 fill-blush-500 text-blush-500" />
          {closingNote}
        </p>
      </div>
    </motion.div>
  );
};
