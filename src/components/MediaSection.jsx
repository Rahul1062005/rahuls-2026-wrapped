import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PosterCard } from './PosterCard';

export function MediaSection({
  title,
  subtitle,
  items,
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
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.38,
        delay: sectionIndex * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mb-5"
    >
      <motion.button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        whileHover={{ y: -5, scale: 1.015 }}
        whileTap={{ scale: 0.995 }}
        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
        className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-6 text-left transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--bg-surface-hover)] hover:shadow-[var(--shadow-pop)] sm:px-8 sm:py-8 focus:outline-none"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold tabular-nums tracking-[0.2em] text-[var(--accent)]">
              0{sectionIndex + 1}
            </span>
            <span className="border border-[var(--border-subtle)] px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] tabular-nums rounded-sm">
              {items.length} {items.length === 1 ? 'Title' : 'Titles'}
            </span>
          </div>

          <h2 className="mt-2 font-title text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)] transition-transform duration-200 group-hover:translate-x-1 sm:text-4xl md:text-[44px]">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {subtitle}
            </p>
          )}
        </div>

        {/* Architectural Arrow Sign */}
        <motion.span
          animate={{ rotate: isExpanded ? 90 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md border transition-colors duration-200 sm:h-12 sm:w-12 ${
            isExpanded
              ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
              : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]'
          }`}
        >
          <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </motion.span>
      </motion.button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="section-grid"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 pt-7 pb-6 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 sm:pt-8 sm:pb-8 md:grid-cols-4 lg:grid-cols-5">
              {items.map((item, idx) => (
                <PosterCard key={item.id} item={item} index={idx} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
