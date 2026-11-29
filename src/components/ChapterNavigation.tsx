import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { CHAPTERS } from '../data/birthdayConfig';

interface StoryProgressBarProps {
  activeChapter: number;
  onSelectChapter: (chapterNumber: number) => void;
}

export const StoryProgressBar: React.FC<StoryProgressBarProps> = ({
  activeChapter,
  onSelectChapter,
}) => {
  const progressPercent = (activeChapter / CHAPTERS.length) * 100;
  const currentMeta = CHAPTERS[activeChapter - 1] ?? CHAPTERS[0];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-blush-200/70 bg-white/80 backdrop-blur-md">
      {/* Thin animated progress line */}
      <div className="h-1 w-full bg-blush-100">
        <div
          className="h-full bg-gradient-to-r from-blush-400 via-blush-500 to-lavender-300 transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <button
          type="button"
          onClick={() => onSelectChapter(1)}
          className="inline-flex items-center gap-1.5 font-script text-xl font-bold text-blush-700 transition hover:text-blush-500 sm:text-2xl"
        >
          <Heart className="h-4 w-4 fill-blush-500 text-blush-500" />
          Koina&apos;s Story
        </button>

        {/* Chapter Dots (Desktop & Tablet) */}
        <nav aria-label="Story chapters" className="hidden items-center gap-1.5 md:flex">
          {CHAPTERS.map((ch) => {
            const isActive = ch.number === activeChapter;
            const isPast = ch.number < activeChapter;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectChapter(ch.number)}
                title={ch.label}
                aria-current={isActive ? 'step' : undefined}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-blush-500 text-white shadow-sm'
                    : isPast
                    ? 'bg-blush-100 text-blush-700 hover:bg-blush-200'
                    : 'text-blush-600/70 hover:bg-blush-50 hover:text-blush-700'
                }`}
              >
                {ch.number}. {ch.shortTitle}
              </button>
            );
          })}
        </nav>

        {/* Compact Indicator on Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <span className="rounded-full bg-blush-100 px-3 py-1 text-xs font-bold text-blush-700">
            {currentMeta.number}/{CHAPTERS.length} &middot; {currentMeta.shortTitle}
          </span>
        </div>
      </div>
    </header>
  );
};

interface ChapterFooterNavProps {
  currentChapter: number;
  onNavigateChapter: (chapterNumber: number) => void;
  nextLabel?: string;
}

export const ChapterFooterNav: React.FC<ChapterFooterNavProps> = ({
  currentChapter,
  onNavigateChapter,
  nextLabel,
}) => {
  const hasPrev = currentChapter > 1;
  const hasNext = currentChapter < CHAPTERS.length;
  const nextMeta = hasNext ? CHAPTERS[currentChapter] : null;

  return (
    <div className="mt-14 flex flex-wrap items-center justify-center gap-3 pt-4">
      {hasPrev && (
        <button
          type="button"
          onClick={() => onNavigateChapter(currentChapter - 1)}
          className="inline-flex items-center gap-1.5 rounded-full border border-blush-300 bg-white/90 px-5 py-2.5 text-sm font-bold text-blush-700 shadow-sm transition hover:bg-blush-50"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous Chapter
        </button>
      )}

      {hasNext && nextMeta && (
        <button
          type="button"
          onClick={() => onNavigateChapter(currentChapter + 1)}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blush-500 to-blush-600 px-6 py-2.5 text-sm font-bold text-white shadow-dreamy transition hover:scale-[1.03] hover:from-blush-600 hover:to-blush-700"
        >
          <span>{nextLabel ?? `Next: ${nextMeta.shortTitle}`}</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export const BackToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-blush-200 bg-white/95 text-blush-600 shadow-dreamy transition hover:scale-110 hover:bg-blush-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-blush-400"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
};

export const ScrollHint: React.FC<{ onClick: () => void; label?: string }> = ({
  onClick,
  label = 'Continue Our Story',
}) => (
  <button
    type="button"
    onClick={onClick}
    className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/90 px-5 py-2.5 text-sm font-bold text-blush-700 shadow-card transition hover:scale-105 hover:bg-blush-50"
  >
    <span>{label}</span>
    <ArrowDown className="h-4 w-4 animate-bounce text-blush-500" />
  </button>
);
