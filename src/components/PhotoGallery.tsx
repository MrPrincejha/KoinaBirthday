import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ZoomIn } from 'lucide-react';
import type { PhotoItem } from '../data/birthdayConfig';

interface PhotoGalleryProps {
  soloPhotos: PhotoItem[];
  specialPhotos: PhotoItem[];
  onPhotoClick: (photoId: string) => void;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  soloPhotos,
  specialPhotos,
  onPhotoClick,
}) => {
  return (
    <div className="space-y-12">
      {/* Special Highlight Cards (The 2 Special Photographs) */}
      <div>
        <div className="mb-6 flex items-center justify-center gap-2 text-center">
          <Sparkles className="h-5 w-5 text-blush-500" />
          <span className="font-hand text-2xl font-semibold text-blush-700">
            Two Frames Extra Close to My Heart
          </span>
          <Sparkles className="h-5 w-5 text-blush-500" />
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
          {specialPhotos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -6, rotate: 0 }}
              onClick={() => onPhotoClick(photo.id)}
              className={`group relative flex flex-col rounded-3xl border-2 border-blush-300 bg-gradient-to-b from-cream-50 to-blush-50/70 p-4 pb-6 text-left shadow-dreamy transition-all ${
                photo.tilt ?? ''
              }`}
            >
              {/* Washi tape accent */}
              <div className="washi-tape absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 -rotate-2 rounded-sm" />

              {/* Special Ribbon Label */}
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blush-500 to-blush-400 px-3.5 py-1 text-xs font-bold tracking-wide text-white shadow-sm">
                  <Heart className="h-3.5 w-3.5 fill-white" />
                  {photo.badge}
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blush-100 text-blush-600 opacity-80 transition group-hover:scale-110 group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>

              <div className={`relative w-full overflow-hidden rounded-2xl bg-blush-100 ${photo.aspectClass}`}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{ objectPosition: photo.objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <p className="mt-4 text-center font-hand text-2xl font-semibold text-blush-800">
                {photo.caption}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Asymmetrical Scrapbook Grid of Koina's 9 Solo Photographs */}
      <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {soloPhotos.map((photo, index) => {
          const isPolaroid = index % 2 === 0;
          return (
            <motion.button
              key={photo.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
              whileHover={{ y: -5 }}
              onClick={() => onPhotoClick(photo.id)}
              className={`group relative mb-6 block w-full break-inside-avoid text-left transition-shadow ${
                isPolaroid
                  ? `rounded-2xl border border-blush-200 bg-cream-50 p-3 pb-5 shadow-polaroid ${photo.tilt ?? ''}`
                  : 'rounded-3xl border-2 border-blush-200/80 bg-white p-2.5 pb-4 shadow-card'
              }`}
            >
              {isPolaroid && (
                <div className="washi-tape absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 rotate-1 rounded-sm" />
              )}

              <div className={`relative w-full overflow-hidden ${isPolaroid ? 'rounded-xl' : 'rounded-2xl'} bg-blush-100 ${photo.aspectClass}`}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{ objectPosition: photo.objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blush-900/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-blush-600 opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 px-1">
                <p className="font-hand text-xl font-semibold text-blush-800">
                  {photo.caption}
                </p>
                <Heart className="h-4 w-4 shrink-0 fill-blush-300 text-blush-400 transition group-hover:fill-blush-500 group-hover:text-blush-500" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
