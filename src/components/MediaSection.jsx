import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PosterCard } from './PosterCard';

export function MediaSection({
  section,
  items,
  isExpanded,
  onToggle,
  sectionIndex = 0,
}) {
  const { theme } = useTheme();
  const [hovered, setHovered] = useState(false);

  // Auto-hide empty sub-sections
  if (!items || items.length === 0) {
    return null;
  }

  const isDark = theme === 'dark';
  const tileColor = isDark ? section.colorDark : section.colorLight;
  const tileTint = isDark ? section.tintDark : section.tintLight;
  const tileTintHover = isDark ? section.tintHoverDark : section.tintHoverLight;
  const activeBg = hovered || isExpanded ? tileTintHover : tileTint;

  return (
    <motion.section
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.42,
        delay: sectionIndex * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mb-7"
    >
      {/* One-side-closed (left), open-on-right tile */}
      <button
        type="button"
        onClick={onToggle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-expanded={isExpanded}
        className="group relative flex w-full cursor-pointer items-center justify-between gap-4 overflow-hidden py-6 pr-4 pl-6 text-left transition-all duration-300 sm:py-8 sm:pr-8 sm:pl-9 focus:outline-none"
        style={{
          background: `linear-gradient(90deg, ${activeBg} 0%, transparent 88%)`,
        }}
      >
        {/* Solid colored left spine that thickens/extends slightly on hover */}
        <motion.span
          aria-hidden="true"
          animate={{ width: hovered || isExpanded ? 6 : 4 }}
          transition={{ duration: 0.22 }}
          className="absolute top-0 bottom-0 left-0"
          style={{ backgroundColor: tileColor }}
        />

        {/* Top rule fading out toward open right side */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 h-[1px]"
          style={{
            background: `linear-gradient(90deg, ${tileColor} 0%, transparent 92%)`,
            opacity: hovered || isExpanded ? 0.95 : 0.45,
            transition: 'opacity 0.25s ease',
          }}
        />

        {/* Bottom rule fading out toward open right side */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1px]"
          style={{
            background: `linear-gradient(90deg, ${tileColor} 0%, transparent 92%)`,
            opacity: hovered || isExpanded ? 0.95 : 0.45,
            transition: 'opacity 0.25s ease',
          }}
        />

        {/* Animated sweeping highlight when hovered */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            x: hovered ? '0%' : '-100%',
            opacity: hovered ? 1 : 0,
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(90deg, ${tileTintHover} 0%, transparent 72%)`,
          }}
        />

        <div className="relative z-10 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="text-xs font-bold tabular-nums tracking-[0.2em]"
              style={{ color: tileColor }}
            >
              0{sectionIndex + 1}
            </span>
            <span
              className="rounded-sm border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] tabular-nums"
              style={{
                borderColor: tileColor,
                color: tileColor,
              }}
            >
              {items.length} {items.length === 1 ? 'Title' : 'Titles'}
            </span>
          </div>

          {/* Big Title that physically scales up & emerges outward on hover */}
          <motion.h2
            animate={{
              scale: hovered ? 1.065 : 1,
              x: hovered ? 16 : 0,
            }}
            transition={{ type: 'spring', stiffness: 340, damping: 24 }}
            style={{ transformOrigin: 'left center' }}
            className="mt-2.5 font-title text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl md:text-[46px]"
          >
            {section.title}
          </motion.h2>

          {section.subtitle && (
            <motion.p
              animate={{ x: hovered ? 10 : 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="mt-1.5 text-sm text-[var(--text-secondary)]"
            >
              {section.subtitle}
            </motion.p>
          )}

          {/* Mini Title Preview Strip inside the tile */}
          <motion.div
            animate={{ x: hovered ? 10 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            className="mt-3.5 flex flex-wrap items-center gap-1.5"
          >
            {items.slice(0, 3).map((item) => (
              <span
                key={item.id}
                className="rounded-sm bg-[var(--bg-canvas)]/70 px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] backdrop-blur-xs"
              >
                {item.title}
              </span>
            ))}
            {items.length > 3 && (
              <span
                className="px-1 text-[11px] font-semibold"
                style={{ color: tileColor }}
              >
                +{items.length - 3} more
              </span>
            )}
          </motion.div>
        </div>

        {/* Arrow Sign emerging outward */}
        <motion.div
          animate={{
            x: hovered && !isExpanded ? 10 : 0,
            scale: hovered ? 1.12 : 1,
          }}
          transition={{ type: 'spring', stiffness: 340, damping: 22 }}
          className="relative z-10 shrink-0"
        >
          <motion.span
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="flex h-11 w-11 items-center justify-center rounded-sm border transition-colors duration-200 sm:h-13 sm:w-13"
            style={
              isExpanded || hovered
                ? {
                    backgroundColor: tileColor,
                    borderColor: tileColor,
                    color: '#0f172a',
                  }
                : {
                    borderColor: tileColor,
                    color: tileColor,
                  }
            }
          >
            <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </motion.span>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="section-grid"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 pt-7 pb-4 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 sm:pt-8 sm:pb-6 md:grid-cols-4 lg:grid-cols-5">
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
