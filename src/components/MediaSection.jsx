import React from 'react';
import { PosterCard } from './PosterCard';

export function MediaSection({ title, subtitle, items, accent, badgeBg }) {
  // Auto-hide empty sub-sections
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-[var(--border-subtle)] py-10 sm:py-12 first:border-t-0 first:pt-4">
      <div className="mb-7 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-sm text-[var(--text-secondary)]">{subtitle}</p>
          )}
        </div>
        <span
          className="inline-flex w-fit items-center rounded-full px-3 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] tabular-nums"
          style={{ backgroundColor: badgeBg, color: accent }}
        >
          {items.length} {items.length === 1 ? 'Title' : 'Titles'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 md:grid-cols-4 lg:grid-cols-5">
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
    </section>
  );
}
