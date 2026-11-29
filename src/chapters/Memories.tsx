import React from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { KOINA_SOLO_PHOTOS, SPECIAL_PHOTOS } from '../data/birthdayConfig';
import { PhotoGallery } from '../components/PhotoGallery';
import { ChapterFooterNav } from '../components/ChapterNavigation';

interface MemoriesProps {
  onPhotoClick: (photoId: string) => void;
  onNavigateChapter: (chapterNumber: number) => void;
}

export const Memories: React.FC<MemoriesProps> = ({ onPhotoClick, onNavigateChapter }) => {
  return (
    <section
      id="chapter-4"
      className="relative bg-gradient-to-b from-cream-50 via-peach-50/50 to-blush-50/80 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blush-100 px-4 py-1 text-xs font-bold uppercase tracking-widest text-blush-700">
            <Camera className="h-3.5 w-3.5 text-blush-500" />
            Chapter 4 &middot; Scrapbook Gallery
          </span>
          <h2 className="mt-3 font-script text-4xl font-bold text-blush-800 sm:text-5xl md:text-6xl">
            A Little Gallery of My Favourite Girl
          </h2>
          <p className="mt-3 text-base leading-relaxed text-blush-900/80 sm:text-lg">
            Every single frame of you makes my heart smile. Tap any photograph to open it full
            screen.
          </p>
        </motion.div>

        <PhotoGallery
          soloPhotos={KOINA_SOLO_PHOTOS}
          specialPhotos={SPECIAL_PHOTOS}
          onPhotoClick={onPhotoClick}
        />

        <ChapterFooterNav currentChapter={4} onNavigateChapter={onNavigateChapter} />
      </div>
    </section>
  );
};
