import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings } from 'lucide-react';
import { InfoModal } from './InfoModal';

export function HeroHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="w-full px-6 pt-7 pb-10 sm:px-12 sm:pt-9 sm:pb-12 lg:px-16">
        {/* Top Masthead Bar */}
        <div className="mb-9 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Rahul · 2026 Archive
          </span>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open settings, theme mode, and rules"
            title="Settings & Rules"
            className="group inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus:outline-none"
          >
            <Settings className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90" />
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <h1 className="font-serif text-4xl leading-[1.06] tracking-[-0.015em] text-[var(--text-primary)] sm:text-5xl md:text-6xl">
            Hi, I&apos;m Rahul — Welcome to My{' '}
            <span className="italic text-[var(--accent)]">2026 Wrapped</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
            A personal year in review across Movies, Series, Anime, and Games—built to
            capture standout 2026 releases, older discoveries, and the biggest misses of the
            year.
          </p>
        </motion.div>
      </header>

      <InfoModal isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
