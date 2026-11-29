import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import type { PhotoItem } from '../data/birthdayConfig';

interface LightboxProps {
  photos: PhotoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const currentPhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && currentPhoto && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-blush-900/80 p-4 backdrop-blur-md sm:p-8"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-blush-700 shadow-lg transition hover:scale-105 hover:bg-white focus:outline-none focus:ring-2 focus:ring-blush-400 sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Previous button */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((activeIndex - 1 + photos.length) % photos.length);
              }}
              aria-label="Previous photograph"
              className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-blush-700 shadow-lg transition hover:scale-105 hover:bg-white focus:outline-none focus:ring-2 focus:ring-blush-400 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Next button */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((activeIndex + 1) % photos.length);
              }}
              aria-label="Next photograph"
              className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-blush-700 shadow-lg transition hover:scale-105 hover:bg-white focus:outline-none focus:ring-2 focus:ring-blush-400 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}

          {/* Polaroid Lightbox Frame */}
          <motion.div
            key={currentPhoto.id}
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-3xl flex-col items-center rounded-3xl bg-cream-50 p-3 pb-5 shadow-2xl sm:p-5 sm:pb-6"
          >
            {currentPhoto.badge && (
              <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-blush-100 px-3.5 py-1 text-xs font-semibold text-blush-700">
                <Heart className="h-3.5 w-3.5 fill-blush-500 text-blush-500" />
                {currentPhoto.badge}
              </span>
            )}

            <div className="flex max-h-[68vh] w-full items-center justify-center overflow-hidden rounded-2xl bg-blush-50">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>

            <div className="mt-3 flex w-full items-center justify-between gap-4 px-2">
              <p className="font-hand text-2xl font-semibold text-blush-800 sm:text-3xl">
                {currentPhoto.caption}
              </p>
              <span className="shrink-0 rounded-full bg-blush-100 px-3 py-1 text-xs font-semibold text-blush-600">
                {activeIndex + 1} / {photos.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
