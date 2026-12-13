import React from 'react';
import { motion } from 'framer-motion';

export function CategoryNav({ categories, activeCategoryId, onSelectCategory, countsByCategory }) {
  return (
    <nav
      aria-label="Media Categories"
      className="sticky top-0 z-30 border-y border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-md transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          role="tablist"
          aria-label="Categories"
          className="no-scrollbar flex items-center justify-start gap-6 overflow-x-auto sm:justify-center sm:gap-9"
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
                className={`relative shrink-0 cursor-pointer py-3.5 text-sm font-medium transition-colors duration-200 focus:outline-none ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="inline-flex items-baseline gap-1.5">
                  <span className={isActive ? 'font-semibold' : ''}>{category.label}</span>
                  <span className="text-[11px] tabular-nums text-[var(--text-muted)]">
                    {count}
                  </span>
                </span>

                {isActive && (
                  <motion.span
                    layoutId="categoryUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-[var(--accent)]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
