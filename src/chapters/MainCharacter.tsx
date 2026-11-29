import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ZoomIn } from 'lucide-react';
import { KOINA_SOLO_PHOTOS, type PhotoItem } from '../data/birthdayConfig';
import { ChapterFooterNav } from '../components/ChapterNavigation';

interface MainCharacterProps {
  onPhotoClick: (photoId: string) => void;
  onNavigateChapter: (chapterNumber: number) => void;
}

const PhotoCard: React.FC<{
  photo: PhotoItem;
  onPhotoClick: (id: string) => void;
  className?: string;
  aspectOverride?: string;
  polaroid?: boolean;
}> = ({ photo, onPhotoClick, className = '', aspectOverride, polaroid = true }) => (
  <motion.button
    type="button"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.45 }}
    whileHover={{ y: -5, rotate: 0 }}
    onClick={() => onPhotoClick(photo.id)}
    className={`group relative flex flex-col text-left transition-all ${
      polaroid
        ? `rounded-2xl border border-blush-200 bg-cream-50 p-3 pb-4 shadow-polaroid ${photo.tilt ?? ''}`
        : 'rounded-3xl border-2 border-blush-200 bg-white p-2.5 pb-4 shadow-card'
    } ${className}`}
  >
    <div
      className={`relative w-full overflow-hidden ${polaroid ? 'rounded-xl' : 'rounded-2xl'} bg-blush-100 ${
        aspectOverride ?? photo.aspectClass
      }`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        style={{ objectPosition: photo.objectPosition }}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-blush-600 opacity-0 shadow transition-opacity group-hover:opacity-100">
        <ZoomIn className="h-4 w-4" />
      </span>
    </div>
    <p className="mt-3 text-center font-hand text-xl font-semibold text-blush-800">
      {photo.caption}
    </p>
  </motion.button>
);

export const MainCharacter: React.FC<MainCharacterProps> = ({
  onPhotoClick,
  onNavigateChapter,
}) => {
  const [heroMain, p2, p3, p4, p5, p6, p7, p8, p9] = KOINA_SOLO_PHOTOS;

  return (
    <section
      id="chapter-2"
      className="relative bg-gradient-to-b from-cream-50 via-blush-50/60 to-lavender-50/50 px-4 py-20 sm:px-6 sm:py-24"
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
            <Sparkles className="h-3.5 w-3.5 text-blush-500" />
            Chapter 2 &middot; All About You
          </span>
          <h2 className="mt-3 font-script text-4xl font-bold text-blush-800 sm:text-5xl md:text-6xl">
            The Most Beautiful Part of My World
          </h2>
          <p className="mt-3 text-base leading-relaxed text-blush-900/80 sm:text-lg">
            Every time I look at you, my heart forgets how to act normal. Here&apos;s to my
            prettiest girl, my little sunshine, and my absolute favourite human.
          </p>
        </motion.div>

        {/* Editorial Hero Collage (varied sizes & orientations) */}
        <div className="mt-12 grid grid-cols-1 items-start gap-6 md:grid-cols-12">
          {/* Left Editorial Highlight */}
          <div className="space-y-6 md:col-span-5">
            <PhotoCard photo={heroMain} onPhotoClick={onPhotoClick} polaroid />
            <div className="paper-texture rounded-3xl border border-blush-200 p-5 text-center shadow-card">
              <Heart className="mx-auto h-5 w-5 fill-blush-500 text-blush-500" />
              <p className="mt-2 font-hand text-2xl font-semibold text-blush-700">
                &ldquo;Pretty enough to make every ordinary day feel magical.&rdquo;
              </p>
            </div>
            <PhotoCard photo={p5} onPhotoClick={onPhotoClick} polaroid={false} />
          </div>

          {/* Center Tall Feature + Pair */}
          <div className="space-y-6 md:col-span-4">
            <PhotoCard photo={p2} onPhotoClick={onPhotoClick} polaroid={false} />
            <div className="grid grid-cols-2 gap-4">
              <PhotoCard photo={p3} onPhotoClick={onPhotoClick} polaroid />
              <PhotoCard photo={p4} onPhotoClick={onPhotoClick} polaroid />
            </div>
            <PhotoCard photo={p8} onPhotoClick={onPhotoClick} polaroid />
          </div>

          {/* Right Complementary Column */}
          <div className="space-y-6 md:col-span-3">
            <PhotoCard photo={p7} onPhotoClick={onPhotoClick} polaroid />
            <PhotoCard photo={p6} onPhotoClick={onPhotoClick} polaroid={false} />
            <PhotoCard photo={p9} onPhotoClick={onPhotoClick} polaroid />
          </div>
        </div>

        <ChapterFooterNav currentChapter={2} onNavigateChapter={onNavigateChapter} />
      </div>
    </section>
  );
};
