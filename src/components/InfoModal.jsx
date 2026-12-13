import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Ban, BookOpen, Clapperboard, Moon, Sparkles, Sun, X } from 'lucide-react';
import { BG_PALETTES, useTheme } from '../context/ThemeContext';

const SECTION_RULES = [
  {
    num: '01',
    title: 'Best of 2026',
    desc: 'Top-tier films, series, anime, and games that premiered in 2026.',
    colorDark: '#38bdf8',
    colorLight: '#0284c7',
    bgDark: 'rgba(56, 189, 248, 0.12)',
    bgLight: 'rgba(2, 132, 199, 0.08)',
  },
  {
    num: '02',
    title: 'Best Watched / Played in 2026',
    desc: 'Older titles from previous years watched or played for the very first time in 2026.',
    colorDark: '#34d399',
    colorLight: '#059669',
    bgDark: 'rgba(52, 211, 153, 0.12)',
    bgLight: 'rgba(5, 150, 105, 0.08)',
  },
  {
    num: '03',
    title: 'In Theatres',
    desc: 'Movies only — every movie I went to see in cinemas in 2026, not just the bangers.',
    colorDark: '#fbbf24',
    colorLight: '#d97706',
    bgDark: 'rgba(251, 191, 36, 0.12)',
    bgLight: 'rgba(217, 119, 6, 0.08)',
  },
  {
    num: '04',
    title: 'Worst of 2026',
    desc: 'The biggest misfires, letdowns, and disappointments released in 2026.',
    colorDark: '#fb7185',
    colorLight: '#e11d48',
    bgDark: 'rgba(251, 113, 133, 0.12)',
    bgLight: 'rgba(225, 29, 72, 0.08)',
  },
];

export function InfoModal({ isOpen, onClose }) {
  const { theme, toggleTheme, palette, setPalette } = useTheme();
  const isDark = theme === 'dark';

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
          aria-labelledby="settings-drawer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(event) => event.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] shadow-2xl"
          >
            {/* Top Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
                  Settings &amp; Archive Dossier
                </p>
                <h2
                  id="settings-drawer-title"
                  className="mt-1 font-title text-xl font-extrabold tracking-tight"
                >
                  Preferences &amp; Rules
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close settings drawer"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              {/* Theme Mode Switcher */}
              <div className="border-b border-[var(--border-subtle)] pb-6">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Appearance Mode
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (!isDark) toggleTheme();
                    }}
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-sm border px-3 py-2.5 text-xs font-semibold transition-all ${
                      isDark
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    <span>Dark Mode</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (isDark) toggleTheme();
                    }}
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-sm border px-3 py-2.5 text-xs font-semibold transition-all ${
                      !isDark
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    <span>Light Mode</span>
                  </button>
                </div>

                {/* Background Color Switcher */}
                <p className="mt-5 mb-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Background Color
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {BG_PALETTES.map((opt) => {
                    const selected = palette === opt.id;
                    const swatch = isDark ? opt.darkSwatch : opt.lightSwatch;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPalette(opt.id)}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-sm border px-3 py-2 text-left text-xs font-medium transition-all ${
                          selected
                            ? 'border-[var(--accent)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <span
                          className="h-4 w-4 shrink-0 rounded-sm border border-white/20"
                          style={{ backgroundColor: swatch }}
                        />
                        <span className="truncate">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Intro */}
              <div className="flex items-start gap-3 border-b border-[var(--border-subtle)] pb-5">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  A personal archive tracking my first-time watches and playthroughs across{' '}
                  <strong className="text-[var(--text-primary)]">
                    Movies, Series, Anime, and Games
                  </strong>{' '}
                  throughout 2026.
                </p>
              </div>

              {/* Golden Rule Callout */}
              <div className="relative overflow-hidden border-l-4 border-[var(--accent)] bg-[var(--bg-surface)] p-4 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                  <Ban className="h-3.5 w-3.5" />
                  <span>Strict Rule · No Rewatches or Replays</span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-primary)]">
                  Rewatched movies, rewatched shows, and replayed games do{' '}
                  <strong>not</strong> appear anywhere on this site. Every entry listed here
                  was experienced for the <strong>first time in 2026</strong>.
                </p>
              </div>

              {/* Color-Coded Section Breakdown */}
              <div>
                <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  <Clapperboard className="h-3.5 w-3.5" />
                  <span>How Sections Are Listed</span>
                </div>

                <div className="space-y-2.5">
                  {SECTION_RULES.map((rule, idx) => {
                    const color = isDark ? rule.colorDark : rule.colorLight;
                    const bg = isDark ? rule.bgDark : rule.bgLight;
                    return (
                      <motion.div
                        key={rule.num}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.06 + idx * 0.05, duration: 0.28 }}
                        className="border-l-4 p-3.5"
                        style={{
                          borderColor: color,
                          background: `linear-gradient(90deg, ${bg} 0%, transparent 95%)`,
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="text-[11px] font-bold tabular-nums tracking-[0.16em]"
                            style={{ color }}
                          >
                            {rule.num}
                          </span>
                          <h3 className="font-title text-sm font-bold text-[var(--text-primary)]">
                            {rule.title}
                          </h3>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {rule.desc}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Navigation Tip */}
              <div className="flex items-start gap-2.5 border-t border-[var(--border-subtle)] pt-5 text-xs leading-relaxed text-[var(--text-muted)]">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                <span>
                  Click any section bar to reveal its titles, and click any poster to open
                  its full page with cast credits and trailer theater.
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-6 py-3.5 text-[11px] text-[var(--text-muted)]">
              <span>Press Esc to close</span>
              <span>Rahul&apos;s 2026 Wrapped</span>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
