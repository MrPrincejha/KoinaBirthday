import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Heart } from 'lucide-react';
import type { TenorGifConfig } from '../data/birthdayConfig';
import { TeddyIllustration } from './TeddyIllustration';

const TENOR_SCRIPT_ID = 'tenor-embed-script';
const TENOR_SCRIPT_SRC = 'https://tenor.com/embed.js';

function ensureTenorScriptLoaded(onError?: () => void) {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById(TENOR_SCRIPT_ID) as HTMLScriptElement | null;
  if (existing) return;

  const script = document.createElement('script');
  script.id = TENOR_SCRIPT_ID;
  script.src = TENOR_SCRIPT_SRC;
  script.async = true;
  script.onerror = () => {
    onError?.();
  };
  document.body.appendChild(script);
}

interface TenorGifProps {
  gif: TenorGifConfig;
  className?: string;
  compact?: boolean;
}

export const TenorGif: React.FC<TenorGifProps> = ({ gif, className = '', compact = false }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [embedReady, setEmbedReady] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    let mounted = true;
    ensureTenorScriptLoaded(() => {
      if (mounted) setShowFallback(true);
    });

    const container = containerRef.current;
    if (!container) return;

    const checkIframe = () => {
      if (!mounted) return false;
      const iframe = container.querySelector('iframe');
      if (iframe) {
        setEmbedReady(true);
        setShowFallback(false);
        return true;
      }
      return false;
    };

    if (checkIframe()) return;

    const observer = new MutationObserver(() => {
      if (checkIframe()) {
        observer.disconnect();
      }
    });

    observer.observe(container, { childList: true, subtree: true });

    const fallbackTimer = window.setTimeout(() => {
      if (mounted && !checkIframe()) {
        setShowFallback(true);
      }
    }, 4500);

    return () => {
      mounted = false;
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [gif.postId]);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border-2 border-blush-200 bg-gradient-to-br from-white via-blush-50 to-lavender-50 p-3 shadow-dreamy ${className}`}
    >
      {/* Cute decorative header pin */}
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blush-100 px-3 py-0.5 font-hand text-sm font-semibold text-blush-700">
          <Heart className="h-3.5 w-3.5 fill-blush-500 text-blush-500" />
          Teddy Moment
        </span>
        <a
          href={gif.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-blush-500 transition-colors hover:text-blush-700"
          title="Open GIF on Tenor"
        >
          <span className="sr-only sm:not-sr-only">Tenor</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* Tenor Embed Container */}
      <div
        className={`relative overflow-hidden rounded-2xl bg-blush-100/60 ${
          compact ? 'min-h-[180px]' : 'min-h-[220px]'
        }`}
      >
        <div
          ref={containerRef}
          className={showFallback && !embedReady ? 'hidden' : 'w-full'}
        >
          <div
            className="tenor-gif-embed"
            data-postid={gif.postId}
            data-share-method="host"
            data-aspect-ratio={gif.aspectRatio}
            data-width="100%"
          >
            <a href={gif.url}>{gif.title}</a>
          </div>
        </div>

        {/* Graceful Fallback if external Tenor GIF is slow/blocked/offline */}
        {(!embedReady || showFallback) && (
          <div
            className={`${
              embedReady ? 'hidden' : 'flex'
            } flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-blush-50 via-white to-peach-50 px-4 py-6 text-center`}
          >
            <TeddyIllustration
              scene={gif.fallbackScene}
              className={compact ? 'h-28 w-40' : 'h-36 w-48'}
            />
            {showFallback ? (
              <a
                href={gif.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-blush-100 px-3.5 py-1 text-xs font-semibold text-blush-700 transition hover:bg-blush-200"
              >
                Watch cute teddy GIF <ExternalLink className="h-3 w-3" />
              </a>
            ) : (
              <span className="text-xs font-medium text-blush-500 animate-pulse">
                Loading cute teddy moment...
              </span>
            )}
          </div>
        )}
      </div>

      <p className="mt-2.5 text-center font-hand text-lg font-semibold text-blush-700">
        {gif.caption}
      </p>
    </div>
  );
};
