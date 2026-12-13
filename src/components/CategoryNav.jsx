import React from 'react';
import { motion } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';

export function CategoryNav({ categories, activeCategoryId, onSelectCategory, countsByCategory }) {
  return (
    <nav
      aria-label="Media Categories"
      className="sticky top-0 z-30 border-y border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-md transition-colors duration-300"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <div
          role="tablist"
          aria-label="Categories"
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto py-0.5"
        >
          {categories.map((category) => {
            const isActive = category.id === activeCategoryId;
            const count = countsByCategory[category.id] ?? 0;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category.id)}
                className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none ${
                  isActive
                    ? 'text-[var(--pill-active-text)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: category.accent }}
                  />
                )}
                <span className="relative z-10 text-inherit" style={isActive ? { color: '#ffffff' } : undefined}>
                  {category.label}
                </span>
                <span
                  className="relative z-10 text-[11px] tabular-nums"
                  style={
                    isActive
                      ? { color: 'rgba(255, 255, 255, 0.8)' }
                      : { color: 'var(--text-muted)' }
                  }
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="hidden shrink-0 sm:block">
          <ThemeToggle compact />
        </div>
      </div>
    </nav>
  );
}
