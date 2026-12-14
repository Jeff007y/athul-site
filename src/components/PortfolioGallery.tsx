import { useState } from 'react';
import { Expand, Grid2x2, List, Pin, Play, Plus, Search, X } from 'lucide-react';
import type { GalleryFilter, PortfolioWork } from '../data/portfolioData';
import { filterWorks } from '../utils/portfolioLogic';
import { MediaImage } from './MediaImage';

interface PortfolioGalleryProps {
  works: PortfolioWork[];
  onSelectWork: (work: PortfolioWork) => void;
  onOpenImportModal: () => void;
}

const FILTERS: Array<{ id: GalleryFilter; label: string }> = [
  { id: 'All', label: 'All Works' },
  { id: 'Pinned', label: 'Pinned' },
  { id: 'Photography', label: 'Photography' },
  { id: 'Videography', label: 'Videography' },
  { id: 'Color & Edit', label: 'Color & Edit' },
];

export function PortfolioGallery({
  works,
  onSelectWork,
  onOpenImportModal,
}: PortfolioGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'bento' | 'list'>('bento');

  const filteredWorks = filterWorks(works, activeFilter, searchQuery);

  const getBentoClasses = (work: PortfolioWork, index: number) => {
    if (activeFilter !== 'All' || searchQuery.trim()) {
      return 'md:col-span-6 lg:col-span-4 aspect-[4/3]';
    }
    if (work.bentoSpan === 'hero' || index === 0) {
      return 'md:col-span-12 lg:col-span-8 lg:row-span-2 min-h-[320px] lg:min-h-[530px]';
    }
    if (work.bentoSpan === 'tall') {
      return 'md:col-span-6 lg:col-span-4 lg:row-span-2 min-h-[340px] lg:min-h-[530px]';
    }
    if (work.bentoSpan === 'wide') {
      return 'md:col-span-12 lg:col-span-8 min-h-[280px] lg:min-h-[310px]';
    }
    return 'md:col-span-6 lg:col-span-4 min-h-[280px] lg:min-h-[310px]';
  };

  return (
    <section id="works" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-[#64D2FF]">
              Curated Archive · @mr_malickan
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight tracking-[-0.03em] text-white">
              Pinned Releases & Selected Works
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-white/65">
              Curated photography, reels, and color studies. Select any frame for the
              full-screen Liquid Glass viewer—or import Athul’s Instagram links and MP4
              files directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <span className="text-xs font-mono text-white/60 tabular-nums">
              Showing <span className="text-white">{filteredWorks.length}</span> of{' '}
              <span>{works.length}</span> works
            </span>
            <button
              type="button"
              onClick={onOpenImportModal}
              className="liquid-glass-button inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5 text-[#64D2FF]" aria-hidden="true" />
              <span>Import IG / Media</span>
            </button>
          </div>
        </div>

        {/* Apple Liquid Glass Segmented Filter Bar, Search & View Mode */}
        <div className="liquid-glass-subtle mt-8 flex flex-col gap-3 rounded-2xl p-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter portfolio works by discipline"
            className="flex flex-wrap items-center gap-1"
          >
            {FILTERS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'apple-cta text-white font-semibold'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-initial">
              <label htmlFor="gallery-search" className="sr-only">
                Search portfolio works
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/45"
                aria-hidden="true"
              />
              <input
                id="gallery-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, camera, or city"
                className="h-9 w-full sm:w-64 rounded-xl border border-white/12 bg-black/30 pl-9 pr-8 text-xs text-white placeholder:text-white/40 focus:border-[#0A84FF] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear portfolio search"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-white/60 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="inline-flex items-center rounded-xl border border-white/12 bg-black/30 p-0.5">
              <button
                type="button"
                aria-label="Bento grid view"
                aria-pressed={viewMode === 'bento'}
                onClick={() => setViewMode('bento')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'bento'
                    ? 'bg-white/15 text-white'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                aria-label="Editorial index view"
                aria-pressed={viewMode === 'list'}
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-white/15 text-white'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Index</span>
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredWorks.length === 0 ? (
          <div className="liquid-glass mt-10 rounded-3xl px-6 py-16 text-center">
            <p className="font-display text-2xl font-semibold text-white">
              No works match that filter.
            </p>
            <p className="mt-2 text-sm text-white/65">
              Clear your search keyword or switch back to all curated releases.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All');
                setSearchQuery('');
              }}
              className="liquid-glass-button mt-6 rounded-xl px-4 py-2 text-xs font-medium text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'bento' ? (
          /* Vibrant Minimal Liquid Glass Bento Grid */
          <div
            data-testid="portfolio-grid"
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12"
          >
            {filteredWorks.map((work, index) => (
              <button
                key={work.id}
                type="button"
                onClick={() => onSelectWork(work)}
                aria-label={`Open ${work.title} (${work.category}) in full-screen viewer`}
                className={`group relative flex flex-col justify-end overflow-hidden rounded-[26px] border border-white/15 bg-[#0C0E16] text-left shadow-[0_18px_40px_-20px_rgba(0,0,0,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 cursor-pointer ${getBentoClasses(
                  work,
                  index
                )}`}
              >
                {work.videoSrc ? (
                  <video
                    src={work.videoSrc}
                    muted
                    loop
                    playsInline
                    autoPlay
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <MediaImage
                    src={work.image}
                    alt={`${work.title} — ${work.subtitle}`}
                    fallbackTitle={work.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                )}

                {/* Measured Top + Bottom Scrim for High Legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/80"
                />

                {/* Top Corner Quiet Metadata + Liquid Glass Media Affordance */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-mono text-white/90 drop-shadow">
                    {work.pinned && (
                      <span className="inline-flex items-center gap-1 text-[#64D2FF]">
                        <Pin className="h-3 w-3" aria-hidden="true" />
                        <span>Pinned</span>
                      </span>
                    )}
                    {work.pinned && (
                      <span aria-hidden="true" className="text-white/45">
                        ·
                      </span>
                    )}
                    <span>{work.category}</span>
                  </div>

                  <span className="liquid-glass-button inline-flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform duration-150 group-hover:scale-105 group-hover:bg-[#0A84FF] group-hover:border-[#64D2FF]">
                    {work.mediaType === 'video' ? (
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    ) : (
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </div>

                {/* Bottom Floating Frosted Liquid Glass Plate */}
                <div className="relative z-10 m-3 rounded-2xl border border-white/15 bg-black/45 px-4 py-3.5 backdrop-blur-xl backdrop-saturate-150">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold leading-tight tracking-tight text-white">
                    {work.title}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/75">
                    <span>{work.location}</span>
                    <span aria-hidden="true" className="text-white/40">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">{work.year}</span>
                    <span aria-hidden="true" className="text-white/40">
                      ·
                    </span>
                    <span className="font-mono text-white/65">{work.exif.camera}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          /* Minimalist Liquid Glass Index View */
          <div
            data-testid="portfolio-list"
            className="liquid-glass mt-8 divide-y divide-white/10 rounded-3xl px-4 sm:px-6"
          >
            {filteredWorks.map((work, idx) => (
              <button
                key={work.id}
                type="button"
                onClick={() => onSelectWork(work)}
                aria-label={`Open ${work.title} in full-screen viewer`}
                className="group grid w-full grid-cols-1 gap-4 py-4 text-left transition-colors hover:bg-white/[0.04] sm:grid-cols-12 sm:items-center sm:px-2 cursor-pointer"
              >
                <div className="flex items-center gap-4 sm:col-span-5">
                  <span className="font-mono text-xs text-white/45 tabular-nums w-6">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-black/40">
                    <MediaImage
                      src={work.image}
                      alt={work.title}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white group-hover:text-[#64D2FF] transition-colors">
                      {work.title}
                    </h3>
                    <p className="text-xs text-white/60">{work.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-white/75 sm:col-span-3">
                  <span>{work.category}</span>
                  {work.pinned && (
                    <>
                      <span aria-hidden="true" className="text-white/35">
                        ·
                      </span>
                      <span className="text-[#64D2FF]">Pinned</span>
                    </>
                  )}
                </div>

                <div className="text-xs font-mono text-white/60 sm:col-span-3">
                  {work.exif.camera} · {work.exif.lens}
                </div>

                <div className="flex justify-end text-xs font-medium text-white/80 group-hover:text-[#64D2FF] sm:col-span-1">
                  {work.mediaType === 'video' ? 'Play' : 'View'}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
