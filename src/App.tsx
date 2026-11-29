import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  CHAPTERS,
  COUPLE_PHOTOS,
  KOINA_SOLO_PHOTOS,
  SPECIAL_PHOTOS,
} from './data/birthdayConfig';
import { FloatingHearts } from './components/FloatingHearts';
import { Lightbox } from './components/Lightbox';
import { BackToTopButton, StoryProgressBar } from './components/ChapterNavigation';
import { Invitation } from './chapters/Invitation';
import { MainCharacter } from './chapters/MainCharacter';
import { OurStory } from './chapters/OurStory';
import { Memories } from './chapters/Memories';
import { Reasons } from './chapters/Reasons';
import { SurpriseGift } from './chapters/SurpriseGift';
import { BirthdayCelebration } from './chapters/BirthdayCelebration';
import { FinalLetter } from './chapters/FinalLetter';

export const App: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState<number>(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allPhotos = useMemo(
    () => [...KOINA_SOLO_PHOTOS, ...COUPLE_PHOTOS, ...SPECIAL_PHOTOS],
    [],
  );

  const scrollToChapter = useCallback((chapterNumber: number) => {
    const target = document.getElementById(`chapter-${chapterNumber}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handlePhotoClick = useCallback(
    (photoId: string) => {
      const idx = allPhotos.findIndex((p) => p.id === photoId);
      if (idx !== -1) {
        setLightboxIndex(idx);
      }
    },
    [allPhotos],
  );

  useEffect(() => {
    const sections = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const match = visible[0].target.id.match(/chapter-(\d+)/);
          if (match) {
            setActiveChapter(Number(match[1]));
          }
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-blush-50 text-blush-900">
        <FloatingHearts count={16} />

        <StoryProgressBar
          activeChapter={activeChapter}
          onSelectChapter={scrollToChapter}
        />

        <main className="relative z-10">
          <Invitation onContinue={() => scrollToChapter(2)} />
          <MainCharacter
            onPhotoClick={handlePhotoClick}
            onNavigateChapter={scrollToChapter}
          />
          <OurStory
            onPhotoClick={handlePhotoClick}
            onNavigateChapter={scrollToChapter}
          />
          <Memories
            onPhotoClick={handlePhotoClick}
            onNavigateChapter={scrollToChapter}
          />
          <Reasons onNavigateChapter={scrollToChapter} />
          <SurpriseGift onNavigateChapter={scrollToChapter} />
          <BirthdayCelebration onNavigateChapter={scrollToChapter} />
          <FinalLetter onNavigateChapter={scrollToChapter} />
        </main>

        <BackToTopButton />

        <Lightbox
          photos={allPhotos}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
