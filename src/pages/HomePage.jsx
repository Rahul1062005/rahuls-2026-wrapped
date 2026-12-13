import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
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
  const navigate = useNavigate();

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

  const totalTitles = useMemo(
    () => Object.values(countsByCategory).reduce((sum, n) => sum + n, 0),
    [countsByCategory]
  );

  const activeCategory = CATEGORIES.find((c) => c.id === activeCategoryId) || CATEGORIES[0];
  const categoryData = wrappedData[activeCategory.id] || {};

  const visibleSections = SECTIONS.filter(
    (section) => (categoryData[section.key]?.length || 0) > 0
  );

  const allExpanded =
    visibleSections.length > 0 &&
    visibleSections.every(
      (section) => Boolean(expandedSections[`${activeCategory.id}:${section.key}`])
    );

  const handleSurprisePick = () => {
    const pool = SECTIONS.flatMap((section) => categoryData[section.key] || []);
    if (pool.length === 0) return;
    const randomItem = pool[Math.floor(Math.random() * pool.length)];
    navigate(`/title/${randomItem.id}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      <HeroHeader
        activeCategory={activeCategory}
        onSurprisePick={handleSurprisePick}
        totalTitles={totalTitles}
      />

      <CategoryNav
        categories={CATEGORIES}
        activeCategoryId={activeCategoryId}
        onSelectCategory={onSelectCategory}
        countsByCategory={countsByCategory}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8 sm:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-2 flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                  style={{ color: activeCategory.accent }}
                >
                  Category
                </p>
                <h2 className="mt-1 font-serif text-3xl text-[var(--text-primary)] sm:text-4xl">
                  {activeCategory.label}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {activeCategory.tagline}
                </p>
              </div>

              {visibleSections.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onSetCategorySectionsExpanded(
                      activeCategory.id,
                      visibleSections.map((s) => s.key),
                      !allExpanded
                    )
                  }
                  className="w-fit cursor-pointer rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  {allExpanded ? 'Collapse All' : 'Expand All'}
                </button>
              )}
            </div>

            {visibleSections.length > 0 ? (
              <div>
                {visibleSections.map((section, idx) => {
                  const key = `${activeCategory.id}:${section.key}`;
                  return (
                    <MediaSection
                      key={section.key}
                      title={section.title}
                      subtitle={section.subtitle}
                      items={categoryData[section.key] || []}
                      accent={activeCategory.accent}
                      badgeBg={activeCategory.badgeBg}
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
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8">
          <span>Rahul&apos;s 2026 Wrapped</span>
          <span>Movies · Series · K-Dramas · Anime · Games</span>
        </div>
      </footer>
    </div>
  );
}
