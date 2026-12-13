import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clapperboard, Film, Gamepad2, Sparkles, Tv } from 'lucide-react';

const CATEGORY_ICONS = {
  Movies: Film,
  Series: Tv,
  'K-Dramas': Sparkles,
  Anime: Clapperboard,
  Games: Gamepad2,
};

export function PosterCard({ item, index = 0 }) {
  const [imgError, setImgError] = useState(false);
  const hasPoster = Boolean(item.posterUrl && item.posterUrl.trim() && !imgError);
  const Icon = CATEGORY_ICONS[item.category] || Film;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -7, scale: 1.028 }}
      whileTap={{ scale: 0.99 }}
    >
      <Link
        to={`/title/${item.id}`}
        className="group flex flex-col text-left focus:outline-none"
      >
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-200 group-hover:border-[var(--accent)] group-hover:shadow-[var(--shadow-pop)]">
          {hasPoster ? (
            <>
              <img
                src={item.posterUrl}
                alt={`${item.title} poster`}
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <div className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-sm bg-[var(--bg-surface)] text-[var(--text-primary)] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </>
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-4">
              <div className="flex items-center justify-between text-[var(--text-muted)]">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-3.5 w-3.5 stroke-[1.75]" />
                </span>
                <span className="text-[11px] font-medium tabular-nums tracking-wider">
                  {item.releaseYear}
                </span>
              </div>

              <div className="my-auto border-y border-[var(--border-subtle)] py-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                  Poster Slot
                </p>
                <p className="mt-1 line-clamp-3 font-title text-base font-bold leading-snug text-[var(--text-primary)]">
                  {item.title}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span>{item.category}</span>
                <span className="inline-flex items-center gap-0.5 font-medium text-[var(--accent)] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100">
                  Open <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="mt-3 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="line-clamp-2 font-title text-[14px] font-bold leading-snug tracking-[-0.01em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
              {item.title}
            </h3>
            <div className="mt-1 flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <span className="tabular-nums">{item.releaseYear}</span>
              {item.tags?.[0] && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{item.tags[0]}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
