import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { InfoModal } from './InfoModal';

export function HeroHeader() {
  const [infoOpen, setInfoOpen] = useState(false);

  return (
    <>
      <header className="mx-auto max-w-6xl px-5 pt-7 pb-10 sm:px-8 sm:pt-10 sm:pb-12">
        {/* Top Masthead Bar */}
        <div className="mb-10 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Rahul · 2026 Archive
          </span>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setInfoOpen(true)}
              aria-label="About and rules"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus:outline-none"
            >
              <Info className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Rules &amp; Info</span>
            </button>

            <ThemeToggle />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <h1 className="font-serif text-4xl leading-[1.06] tracking-[-0.015em] text-[var(--text-primary)] sm:text-5xl md:text-6xl">
            Hi, I&apos;m Rahul — Welcome to My{' '}
            <span className="italic text-[var(--accent)]">2026 Wrapped</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
            A personal year in review across Movies, Series, K-Dramas, Anime, and Games—built
            to capture standout 2026 releases, older discoveries, and the biggest misses of
            the year.
          </p>
        </motion.div>
      </header>

      <InfoModal isOpen={infoOpen} onClose={() => setInfoOpen(false)} />
    </>
  );
}
