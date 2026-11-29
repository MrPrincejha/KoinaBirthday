import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ZoomIn } from 'lucide-react';
import type { PhotoItem } from '../data/birthdayConfig';

interface TimelineProps {
  photos: PhotoItem[];
  onPhotoClick: (photoId: string) => void;
}

const SCRAPBOOK_NOTES = [
  'Our smiles say everything.',
  'Always feels like home with you.',
  'Little moments that stay forever.',
  'Your hand in mine = my favourite feeling.',
];

export const Timeline: React.FC<TimelineProps> = ({ photos, onPhotoClick }) => {
  return (
    <div className="relative mx-auto max-w-4xl py-4">
      {/* Vertical dotted connecting thread (visible on md+) */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 top-8 hidden w-0.5 -translate-x-1/2 border-l-2 border-dashed border-blush-300 md:block"
      />

      <div className="space-y-12 md:space-y-16">
        {photos.map((photo, index) => {
          const isLeft = index % 2 === 0;
          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className={`relative flex flex-col items-center gap-6 md:flex-row ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Center Heart Pin */}
              <div className="z-10 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-blush-200 bg-white shadow-sm md:absolute md:left-1/2 md:flex md:-translate-x-1/2">
                <Heart className="h-4 w-4 fill-blush-500 text-blush-500" />
              </div>

              {/* Polaroid Photo Side */}
              <div className={`w-full md:w-1/2 ${isLeft ? 'md:pr-10' : 'md:pl-10'}`}>
                <button
                  type="button"
                  onClick={() => onPhotoClick(photo.id)}
                  className={`group relative block w-full rounded-2xl border border-blush-200 bg-cream-50 p-3.5 pb-6 text-left shadow-polaroid transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 ${
                    photo.tilt ?? ''
                  }`}
                >
                  {/* Decorative Washi Tape */}
                  <div className="washi-tape absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-1 rounded-sm" />

                  <div className={`relative w-full overflow-hidden rounded-xl bg-blush-100 ${photo.aspectClass}`}>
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

                  <p className="mt-4 text-center font-hand text-2xl font-semibold text-blush-800">
                    {photo.caption}
                  </p>
                </button>
              </div>

              {/* Handwritten Scrapbook Note Side */}
              <div className={`w-full md:w-1/2 ${isLeft ? 'md:pl-10' : 'md:pr-10'}`}>
                <div className="paper-texture relative rounded-3xl border border-blush-200 p-6 shadow-card">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blush-100 px-3 py-1 text-xs font-bold text-blush-700">
                    <Sparkles className="h-3.5 w-3.5" />
                    {photo.badge ?? `Moment #${index + 1}`}
                  </span>
                  <p className="mt-3 font-hand text-2xl font-semibold leading-snug text-blush-800">
                    &ldquo;{SCRAPBOOK_NOTES[index % SCRAPBOOK_NOTES.length]}&rdquo;
                  </p>
                  <p className="mt-2 text-sm text-blush-900/75">
                    Tap the Polaroid to see this memory up close.
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
