import React from 'react';
import { motion } from 'framer-motion';
import { Shuffle } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export function HeroHeader({ activeCategory, onSurprisePick, totalTitles }) {
  return (
    <header className="relative overflow-hidden">
      {/* Ambient category-tinted glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full blur-3xl transition-all duration-700"
        style={{
          background: `radial-gradient(circle, ${activeCategory.glow} 0%, transparent 70%)`,
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-8 pb-10 sm:px-8 sm:pt-12 sm:pb-14">
        {/* Top bar */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3.5 py-1.5 backdrop-blur-sm">
            <span
              className="h-2 w-2 rounded-full transition-colors duration-500"
              style={{ backgroundColor: activeCategory.accent }}
            />
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              2026 Year in Review · {totalTitles} Picks
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onSurprisePick}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-all duration-200 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Shuffle className="h-3.5 w-3.5" style={{ color: activeCategory.accent }} />
              <span className="hidden sm:inline">Surprise Pick</span>
            </button>
            <ThemeToggle />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <h1 className="font-serif text-4xl leading-[1.05] tracking-[-0.015em] text-[var(--text-primary)] sm:text-5xl md:text-6xl">
            Hi, I&apos;m Rahul — Welcome to My{' '}
            <span
              className="italic transition-colors duration-500"
              style={{ color: activeCategory.accent }}
            >
              2026 Wrapped
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
            A personal year in review across the movies, series, K-dramas, anime, and games
            that defined my 2026—featuring standout new releases, older gems I finally caught
            up on, and a few disappointments along the way.
          </p>
        </motion.div>
      </div>
    </header>
  );
}
