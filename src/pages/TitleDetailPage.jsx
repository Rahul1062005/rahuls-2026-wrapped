import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  Film,
  Play,
  User,
  Users,
} from 'lucide-react';
import { findItemById, wrappedData } from '../data/wrappedData';
import { getYouTubeThumbnailUrl, getYouTubeWatchUrl } from '../utils/youtube';
import { ThemeToggle } from '../components/ThemeToggle';
import { TrailerModal } from '../components/TrailerModal';
import { PosterCard } from '../components/PosterCard';

function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function TitleDetailPage({ onSelectCategory }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [posterError, setPosterError] = useState(false);
  const [thumbError, setThumbError] = useState(false);

  const match = findItemById(id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setTrailerOpen(false);
    setPosterError(false);
    setThumbError(false);
    if (match?.categoryMeta?.id && onSelectCategory) {
      onSelectCategory(match.categoryMeta.id);
    }
  }, [id, match?.categoryMeta?.id, onSelectCategory]);

  if (!match) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-5 text-center text-[var(--text-primary)]">
        <h1 className="font-serif text-4xl">Title Not Found</h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          We couldn&apos;t find that entry in your 2026 Wrapped archive.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium transition-colors hover:border-[var(--border-strong)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to 2026 Wrapped</span>
        </Link>
      </div>
    );
  }

  const { item, categoryMeta, sectionMeta } = match;
  const hasPoster = Boolean(item.posterUrl && item.posterUrl.trim() && !posterError);
  const ytThumb = getYouTubeThumbnailUrl(item.trailerUrl);
  const watchUrl = getYouTubeWatchUrl(item.trailerUrl);
  const hasThumb = Boolean(ytThumb && !thumbError);

  const siblingItems = (wrappedData[categoryMeta.id]?.[sectionMeta.key] || []).filter(
    (entry) => entry.id !== item.id
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      {/* Ambient Category Color Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${categoryMeta.glow} 0%, transparent 70%)`,
        }}
      />

      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:text-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {categoryMeta.label}</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-medium text-[var(--text-muted)] sm:inline">
              Rahul&apos;s 2026 Wrapped
            </span>
            <ThemeToggle compact />
          </div>
        </div>
      </header>

      {/* Main Detail Content */}
      <main className="relative mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-[300px_1fr] lg:gap-12"
        >
          {/* Left Column: Poster */}
          <div className="mx-auto w-60 sm:w-72 lg:w-full">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl">
              <div className="aspect-[2/3] w-full">
                {hasPoster ? (
                  <img
                    src={item.posterUrl}
                    alt={`${item.title} poster`}
                    onError={() => setPosterError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="flex h-full w-full flex-col justify-between p-6"
                    style={{
                      background: `radial-gradient(circle at top right, ${categoryMeta.badgeBg}, transparent 70%)`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: categoryMeta.badgeBg,
                          color: categoryMeta.accent,
                        }}
                      >
                        <Film className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-medium tabular-nums text-[var(--text-muted)]">
                        {item.releaseYear}
                      </span>
                    </div>

                    <div className="my-auto border-y border-[var(--border-subtle)] py-5">
                      <p
                        className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                        style={{ color: categoryMeta.accent }}
                      >
                        {item.category}
                      </p>
                      <p className="mt-2 font-title text-2xl font-bold leading-tight text-[var(--text-primary)]">
                        {item.title}
                      </p>
                    </div>

                    <p className="text-xs text-[var(--text-muted)]">
                      Add posterUrl in wrappedData.js
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Info, Synopsis, Cast, Trailer Window */}
          <div className="space-y-10">
            {/* Title & Metadata */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]"
                  style={{
                    backgroundColor: categoryMeta.badgeBg,
                    color: categoryMeta.accent,
                  }}
                >
                  {item.category}
                </span>
                <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                  {sectionMeta.title}
                </span>
              </div>

              <h1 className="mt-4 font-title text-3xl font-extrabold leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl md:text-[54px]">
                {item.title}
              </h1>

              {/* Meta Row */}
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Calendar className="h-4 w-4 text-[var(--text-muted)]" />
                  <span>{item.releaseYear}</span>
                </span>

                {item.runtimeOrFormat && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[var(--text-muted)]" />
                    <span>{item.runtimeOrFormat}</span>
                  </span>
                )}

                {item.directorOrCreator && (
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-4 w-4 text-[var(--text-muted)]" />
                    <span>{item.directorOrCreator}</span>
                  </span>
                )}
              </div>

              {Array.isArray(item.tags) && item.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Synopsis */}
              <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Synopsis &amp; Overview
                </h2>
                <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                  {item.synopsis || 'No synopsis added yet.'}
                </p>
              </div>
            </div>

            {/* Cast & Crew Section */}
            {Array.isArray(item.cast) && item.cast.length > 0 && (
              <section className="border-t border-[var(--border-subtle)] pt-8">
                <div className="mb-4 flex items-center gap-2">
                  <Users className="h-4 w-4" style={{ color: categoryMeta.accent }} />
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Cast &amp; Credits
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {item.cast.map((member, index) => (
                    <div
                      key={`${member.name}-${index}`}
                      className="flex items-center gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 transition-colors hover:border-[var(--border-strong)]"
                    >
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: categoryMeta.badgeBg,
                          color: categoryMeta.accent,
                        }}
                      >
                        {getInitials(member.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                          {member.name}
                        </p>
                        <p className="truncate text-xs text-[var(--text-muted)]">
                          {member.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Trailer Preview Window with YouTube Play Button */}
            <section className="border-t border-[var(--border-subtle)] pt-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Trailer Window
                  </h2>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {watchUrl
                      ? 'Click play to launch the theater player.'
                      : 'Add a YouTube link in wrappedData.js to enable trailer playback.'}
                  </p>
                </div>

                {watchUrl && (
                  <a
                    href={watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setTrailerOpen(true)}
                aria-label={`Play ${item.title} trailer`}
                className="group relative aspect-video w-full cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#171c31] text-left shadow-lg transition-all duration-300 hover:border-[var(--border-strong)] focus:outline-none focus-visible:ring-2"
              >
                {hasThumb ? (
                  <img
                    src={ytThumb}
                    alt={`${item.title} trailer thumbnail`}
                    onError={() => setThumbError(true)}
                    className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-[1.03] group-hover:opacity-95"
                  />
                ) : (
                  <div
                    className="h-full w-full"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, ${categoryMeta.glow}, #171c31 72%)`,
                    }}
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20" />

                {/* YouTube Play Button */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="relative flex h-16 w-20 items-center justify-center rounded-2xl bg-[#ff0000] text-white shadow-xl transition-transform duration-300 group-hover:scale-110 sm:h-18 sm:w-24">
                    <Play className="ml-1 h-7 w-7 fill-white sm:h-8 sm:w-8" />
                  </div>
                  <span className="rounded-full bg-black/60 px-3.5 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
                    {watchUrl ? 'Watch Trailer' : 'Trailer Preview'}
                  </span>
                </div>

                {/* Bottom info strip */}
                <div className="absolute right-4 bottom-3.5 left-4 flex items-center justify-between text-xs text-white/75">
                  <span className="truncate font-medium">{item.title} · Trailer</span>
                  <span className="hidden sm:inline">YouTube</span>
                </div>
              </button>
            </section>
          </div>
        </motion.div>

        {/* More from this section */}
        {siblingItems.length > 0 && (
          <section className="mt-16 border-t border-[var(--border-subtle)] pt-12">
            <div className="mb-7 flex items-baseline justify-between">
              <h2 className="font-serif text-2xl text-[var(--text-primary)] sm:text-3xl">
                More in {sectionMeta.title}
              </h2>
              <Link
                to="/"
                className="text-xs font-medium uppercase tracking-[0.15em] transition-colors hover:underline"
                style={{ color: categoryMeta.accent }}
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 md:grid-cols-4">
              {siblingItems.slice(0, 4).map((sibling, idx) => (
                <PosterCard
                  key={sibling.id}
                  item={sibling}
                  accent={categoryMeta.accent}
                  badgeBg={categoryMeta.badgeBg}
                  index={idx}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Trailer Dialog Box */}
      <TrailerModal
        isOpen={trailerOpen}
        onClose={() => setTrailerOpen(false)}
        title={item.title}
        trailerUrl={item.trailerUrl}
        accent={categoryMeta.accent}
      />
    </div>
  );
}
