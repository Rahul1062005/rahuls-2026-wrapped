import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { getYouTubeEmbedUrl, getYouTubeWatchUrl } from '../utils/youtube';

export function TrailerModal({ isOpen, onClose, title, trailerUrl }) {
  const embedUrl = getYouTubeEmbedUrl(trailerUrl);
  const watchUrl = getYouTubeWatchUrl(trailerUrl);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} Trailer`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-md border border-white/15 bg-[#1b232a] text-white shadow-2xl"
          >
            {/* Dialog Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-6">
              <h3 className="truncate font-title text-sm font-bold text-white/95 sm:text-base">
                {title} — Official Trailer
              </h3>

              <div className="flex items-center gap-2.5">
                {watchUrl && (
                  <a
                    href={watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-1 text-xs font-medium text-white/80 transition-colors hover:border-white/35 hover:text-white"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close trailer dialog"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Video Player */}
            <div className="aspect-video w-full bg-black">
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={`${title} trailer player`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                  <p className="font-serif text-2xl text-white/90">
                    No YouTube trailer linked yet
                  </p>
                  <p className="max-w-md text-sm text-white/60">
                    Add a YouTube URL to <code className="text-white/85">trailerUrl</code> for
                    this title in <code className="text-white/85">src/data/wrappedData.js</code>{' '}
                    to play it here.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
