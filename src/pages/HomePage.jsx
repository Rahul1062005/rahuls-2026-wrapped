import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MoveRight } from 'lucide-react';
import { CATEGORIES, SECTIONS, wrappedData } from '../data/wrappedData';
import { HeroHeader } from '../components/HeroHeader';
import { CategoryNav } from '../components/CategoryNav';
import { MediaSection } from '../components/MediaSection';

export function HomePage({
  activeCategoryId,
  onSelectCategory,
  expandedSections,
  onToggleSection,
  onSetCategorySectionsExpanded,
}) {
  const [headingHovered, setHeadingHovered] = useState(false);

  const countsByCategory = useMemo(() => {
    const counts = {};
    for (const category of CATEGORIES) {
      const group = wrappedData[category.id] || {};
      counts[category.id] = SECTIONS.reduce(
        (sum, section) => sum + (group[section.key]?.length || 0),
        0
      );
    }
    return counts;
  }, []);

  const activeIndex = CATEGORIES.findIndex((c) => c.id === activeCategoryId);
  const safeIndex = activeIndex >= 0 ? activeIndex : 0;
  const activeCategory = CATEGORIES[safeIndex];
  const nextCategory = CATEGORIES[(safeIndex + 1) % CATEGORIES.length];
  const categoryData = wrappedData[activeCategory.id] || {};

  const visibleSections = SECTIONS.filter(
    (section) => (categoryData[section.key]?.length || 0) > 0
  );

  const allExpanded =
    visibleSections.length > 0 &&
    visibleSections.every(
      (section) => Boolean(expandedSections[`${activeCategory.id}:${section.key}`])
    );

  return (
    <div className="relative z-10 flex min-h-screen flex-col text-[var(--text-primary)] transition-colors duration-300">
      <HeroHeader />

      <CategoryNav
        categories={CATEGORIES}
        activeCategoryId={activeCategoryId}
        onSelectCategory={onSelectCategory}
        countsByCategory={countsByCategory}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10 sm:px-10 sm:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Centered Category Heading ("Movies" etc. in the middle) with Unboxed Pop-out Arrow */}
            <div className="mb-10 border-b border-[var(--border-subtle)] pb-7">
              <div className="text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                  Category
                </p>

                <div className="mt-2 flex justify-center">
                  <motion.button
                    type="button"
                    onClick={() => onSelectCategory(nextCategory.id)}
                    onMouseEnter={() => setHeadingHovered(true)}
                    onMouseLeave={() => setHeadingHovered(false)}
                    aria-label={`Switch to next category: ${nextCategory.label}`}
                    title={`Next: ${nextCategory.label}`}
                    animate={{
                      scale: headingHovered ? 1.07 : 1,
                      y: headingHovered ? -2 : 0,
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    className="group relative inline-flex cursor-pointer items-center gap-3.5 py-1 focus:outline-none"
                  >
                    <h2 className="font-serif text-4xl tracking-tight text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent)] sm:text-5xl">
                      {activeCategory.label}
                    </h2>

                    <motion.span
                      animate={{
                        x: headingHovered ? 8 : 0,
                        scaleX: headingHovered ? 1.18 : 1,
                      }}
                      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                      style={{ transformOrigin: 'left center' }}
                      className="inline-flex items-center text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--accent)]"
                    >
                      <MoveRight className="h-7 w-7 stroke-[1.6] sm:h-8 sm:w-8" />
                    </motion.span>

                    {/* Bare editorial underline that draws cleanly on hover */}
                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={{
                        scaleX: headingHovered ? 1 : 0,
                        opacity: headingHovered ? 1 : 0,
                      }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'left center' }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[var(--accent)]"
                    />
                  </motion.button>
                </div>

                <p className="mx-auto mt-2.5 max-w-xl text-sm text-[var(--text-secondary)]">
                  {activeCategory.tagline}
                </p>
              </div>

              {visibleSections.length > 0 && (
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      onSetCategorySectionsExpanded(
                        activeCategory.id,
                        visibleSections.map((s) => s.key),
                        !allExpanded
                      )
                    }
                    className="cursor-pointer rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    {allExpanded ? 'Collapse All' : 'Expand All'}
                  </button>
                </div>
              )}
            </div>

            {visibleSections.length > 0 ? (
              <div>
                {visibleSections.map((section, idx) => {
                  const key = `${activeCategory.id}:${section.key}`;
                  return (
                    <MediaSection
                      key={section.key}
                      section={section}
                      categoryId={activeCategory.id}
                      items={categoryData[section.key] || []}
                      isExpanded={Boolean(expandedSections[key])}
                      onToggle={() => onToggleSection(activeCategory.id, section.key)}
                      sectionIndex={idx}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="py-20 text-center">
                <p className="font-serif text-2xl text-[var(--text-secondary)]">
                  No titles added in {activeCategory.label} yet.
                </p>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  Add entries in{' '}
                  <code className="text-[var(--text-primary)]">src/data/wrappedData.js</code> to
                  populate this category.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-[var(--border-subtle)] py-8">
        <div className="flex w-full flex-col items-start justify-between gap-2 px-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-12 lg:px-16">
          <span>Rahul&apos;s 2026 Wrapped</span>
          <span>Movies · Series · Anime · Games</span>
        </div>
      </footer>
    </div>
  );
}
