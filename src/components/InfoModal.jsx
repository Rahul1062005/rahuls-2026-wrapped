import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export function InfoModal({ isOpen, onClose }) {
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
          aria-labelledby="info-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl rounded-md"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-4">
              <h2
                id="info-modal-title"
                className="font-title text-lg font-bold tracking-tight"
              >
                About &amp; Listing Rules
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close info dialog"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 px-6 py-5 text-sm leading-relaxed text-[var(--text-secondary)]">
              <p>
                This is a personal archive of everything I watched and played for the{' '}
                <strong className="font-semibold text-[var(--text-primary)]">
                  first time in 2026
                </strong>{' '}
                across Movies, Series, K-Dramas, Anime, and Games.
              </p>

              <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  How Titles Are Listed
                </h3>
                <ul className="space-y-2.5">
                  <li>
                    <strong className="text-[var(--text-primary)]">Best of 2026:</strong>{' '}
                    Standout titles released during 2026.
                  </li>
                  <li>
                    <strong className="text-[var(--text-primary)]">
                      Best Watched in 2026:
                    </strong>{' '}
                    Older titles from earlier years that I experienced for the first time in
                    2026.
                  </li>
                  <li>
                    <strong className="text-[var(--text-primary)]">Worst of 2026:</strong>{' '}
                    The biggest misses or disappointments released in 2026.
                  </li>
                </ul>
              </div>

              <div className="border-l-2 border-[var(--accent)] bg-[var(--bg-surface-muted)] px-4 py-3 text-[13px] text-[var(--text-primary)]">
                <strong>No Rewatches or Replays:</strong> Any movie, series, anime, or game
                that was rewatched or replayed in 2026 does not appear in these lists—every
                entry here is a fresh 2026 first-time experience.
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
