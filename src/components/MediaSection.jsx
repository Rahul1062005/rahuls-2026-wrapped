import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PosterCard } from './PosterCard';

export function MediaSection({
  title,
  subtitle,
  items,
  accent,
  badgeBg,
  isExpanded,
  onToggle,
  sectionIndex = 0,
}) {
  // Auto-hide empty sub-sections
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.42,
        delay: sectionIndex * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="border-t border-[var(--border-subtle)] first:border-t-0"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="group flex w-full cursor-pointer items-center justify-between gap-4 py-7 text-left transition-colors sm:py-9 focus:outline-none"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="text-xs font-semibold tabular-nums tracking-[0.18em]"
              style={{ color: accent }}
            >
              0{sectionIndex + 1}
            </span>
            <span
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] tabular-nums"
              style={{ backgroundColor: badgeBg, color: accent }}
            >
              {items.length} {items.length === 1 ? 'Title' : 'Titles'}
            </span>
          </div>

          <motion.h2
            whileHover={{ x: 6 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="mt-2 font-title text-3xl font-bold tracking-[-0.02em] text-[var(--text-primary)] transition-colors sm:text-5xl md:text-[52px]"
          >
            {title}
          </motion.h2>

          {subtitle && (
            <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
              {subtitle}
            </p>
          )}
        </div>

        {/* Animated Arrow Sign */}
        <motion.span
          animate={{ rotate: isExpanded ? 90 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-[var(--border-strong)] sm:h-14 sm:w-14"
          style={
            isExpanded
              ? { backgroundColor: accent, borderColor: accent, color: '#ffffff' }
              : undefined
          }
        >
          <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="section-grid"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 pt-2 pb-10 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 sm:pb-12 md:grid-cols-4 lg:grid-cols-5">
              {items.map((item, idx) => (
                <PosterCard
                  key={item.id}
                  item={item}
                  accent={accent}
                  badgeBg={badgeBg}
                  index={idx}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
