import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Columns2,
  Instagram,
  Pause,
  Play,
  SlidersHorizontal,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { BookingProjectType, PortfolioWork } from '../data/portfolioData';
import { clampSplitPercent, formatTimecode } from '../utils/portfolioLogic';
import { MediaImage } from './MediaImage';

interface FullscreenMediaViewerProps {
  work: PortfolioWork | null;
  worksCount: number;
  currentIndex: number;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onBookSimilar: (projectType: BookingProjectType) => void;
}

export function FullscreenMediaViewer({
  work,
  worksCount,
  currentIndex,
  onClose,
  onNavigate,
  onBookSimilar,
}: FullscreenMediaViewerProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [splitPercent, setSplitPercent] = useState(50);

  useEffect(() => {
    if (!work) return;
    setCurrentTime(0);
    setIsPlaying(work.mediaType === 'video');
    setIsZoomed(false);
    setCompareMode(false);
    setSplitPercent(50);
  }, [work?.id]);

  useEffect(() => {
    if (!work) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate('next');
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate('prev');
      } else if (event.key === ' ' && work.mediaType === 'video' && !work.videoSrc) {
        const target = event.target as HTMLElement | null;
        if (target?.tagName !== 'BUTTON' && target?.tagName !== 'INPUT') {
          event.preventDefault();
          setIsPlaying((prev) => !prev);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [work, onClose, onNavigate]);

  useEffect(() => {
    if (!work || work.mediaType !== 'video' || work.videoSrc || work.instagramEmbedUrl || !isPlaying) {
      return;
    }
    const duration = work.durationSec ?? 36;
    const timer = window.setInterval(() => {
      setCurrentTime((prev) => (prev + 1 >= duration ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [work, isPlaying]);

  if (!work) return null;

  const duration = work.durationSec ?? 36;
  const isNativeVideo = Boolean(work.videoSrc);
  const isIgEmbed = Boolean(work.instagramEmbedUrl && !work.videoSrc);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${work.title} full-screen media viewer`}
      className="fixed inset-0 z-50 flex flex-col bg-[#05070E]/90 backdrop-blur-2xl backdrop-saturate-150"
    >
      {/* Floating Liquid Glass Top Control Bar */}
      <div className="px-4 pt-3 sm:px-8">
        <div className="liquid-glass-bar mx-auto flex max-w-[1380px] items-center justify-between gap-4 rounded-2xl px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-xs text-[#64D2FF] tabular-nums shrink-0">
              {String(currentIndex + 1).padStart(2, '0')} / {String(worksCount).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <h2 className="truncate font-display text-lg sm:text-xl font-semibold text-white">
              {work.title}
            </h2>
            <span className="hidden md:inline text-xs text-white/55 whitespace-nowrap">
              · {work.category} · {work.year}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous work"
              className="liquid-glass-button inline-flex h-9 w-9 items-center justify-center rounded-xl text-white cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next work"
              className="liquid-glass-button inline-flex h-9 w-9 items-center justify-center rounded-xl text-white cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close full-screen media viewer"
              className="liquid-glass-button inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-medium text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>
        </div>
      </div>

      {/* Viewer Split: Media Canvas + Liquid Glass Credits & EXIF */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-6 px-4 py-6 sm:px-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="liquid-glass rounded-[28px] p-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-black">
                {isNativeVideo ? (
                  <video
                    src={work.videoSrc}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-contain bg-black"
                  />
                ) : isIgEmbed ? (
                  <iframe
                    src={work.instagramEmbedUrl}
                    title={`${work.title} Instagram embed`}
                    className="h-full w-full border-0 bg-white"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                ) : compareMode ? (
                  <div className="relative h-full w-full select-none">
                    <MediaImage
                      src={work.image}
                      alt={`${work.title} graded final output`}
                      style={{ filter: work.gradedFilterCss }}
                      className="h-full w-full object-cover"
                    />

                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                    >
                      <MediaImage
                        src={work.image}
                        alt={`${work.title} ungraded RAW capture`}
                        style={{ filter: work.rawFilterCss }}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#64D2FF]"
                      style={{ left: `${splitPercent}%` }}
                    />

                    <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-white/15 bg-black/55 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                      RAW / S-Log3
                    </div>
                    <div className="pointer-events-none absolute right-4 top-4 rounded-xl border border-[#64D2FF]/40 bg-black/55 px-3 py-1 font-mono text-[11px] text-[#64D2FF] backdrop-blur-md">
                      Final Grade
                    </div>
                  </div>
                ) : (
                  <div className="relative h-full w-full overflow-hidden">
                    <MediaImage
                      src={work.image}
                      alt={work.title}
                      style={{ filter: work.gradedFilterCss }}
                      className={`h-full w-full object-cover transition-transform duration-300 ease-out ${
                        work.mediaType === 'video' && isPlaying
                          ? 'cinema-playing'
                          : isZoomed
                            ? 'scale-[1.65]'
                            : 'scale-100'
                      }`}
                    />
                    {work.mediaType === 'video' && (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-black/70"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-black/70"
                        />
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Playback / Zoom / Comparison Glass Bar */}
            {!isNativeVideo && !isIgEmbed && (
              <div className="liquid-glass-subtle rounded-2xl p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {work.mediaType === 'video' ? (
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setIsPlaying((prev) => !prev)}
                        className="apple-cta inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                            <span>Pause Reel</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                            <span>Play Reel</span>
                          </>
                        )}
                      </button>
                      <span className="font-mono text-xs text-white/80 tabular-nums">
                        {formatTimecode(currentTime)} / {formatTimecode(duration)}
                      </span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setCompareMode(false);
                        setIsZoomed((prev) => !prev);
                      }}
                      className="liquid-glass-button inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-white cursor-pointer"
                    >
                      {isZoomed ? (
                        <>
                          <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Reset Zoom (1x)</span>
                        </>
                      ) : (
                        <>
                          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Inspect Detail (1.65x)</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setIsZoomed(false);
                      setCompareMode((prev) => !prev);
                    }}
                    aria-pressed={compareMode}
                    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                      compareMode
                        ? 'apple-cta text-white font-semibold'
                        : 'liquid-glass-button text-white/90'
                    }`}
                  >
                    <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{compareMode ? 'Exit RAW Comparison' : 'Compare RAW vs Grade'}</span>
                  </button>
                </div>

                {compareMode && (
                  <div className="space-y-1.5 border-t border-white/10 pt-3">
                    <div className="flex items-center justify-between text-xs text-white/65">
                      <label
                        htmlFor="viewer-compare-slider"
                        className="inline-flex items-center gap-1.5"
                      >
                        <SlidersHorizontal
                          className="h-3.5 w-3.5 text-[#64D2FF]"
                          aria-hidden="true"
                        />
                        <span>RAW / Final Grade Split</span>
                      </label>
                      <span className="font-mono tabular-nums text-white">{splitPercent}%</span>
                    </div>
                    <input
                      id="viewer-compare-slider"
                      type="range"
                      min={5}
                      max={95}
                      value={splitPercent}
                      onChange={(e) => setSplitPercent(clampSplitPercent(Number(e.target.value)))}
                      className="studio-range w-full"
                    />
                  </div>
                )}

                {work.mediaType === 'video' && (
                  <div className="space-y-3 border-t border-white/10 pt-3">
                    <div>
                      <label htmlFor="reel-scrubber" className="sr-only">
                        Scrub reel timeline
                      </label>
                      <input
                        id="reel-scrubber"
                        type="range"
                        min={0}
                        max={duration}
                        value={currentTime}
                        onChange={(e) => setCurrentTime(Number(e.target.value))}
                        className="studio-range w-full"
                      />
                    </div>
                    {work.chapters && work.chapters.length > 0 && (
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {work.chapters.map((chapter) => {
                          const isActiveChapter = currentTime >= chapter.timeSec;
                          return (
                            <button
                              key={chapter.label}
                              type="button"
                              onClick={() => {
                                setCurrentTime(chapter.timeSec);
                                setIsPlaying(true);
                              }}
                              className={`rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                                isActiveChapter
                                  ? 'border-white/25 bg-white/10 text-white'
                                  : 'border-white/10 bg-white/[0.03] text-white/65 hover:border-white/20 hover:text-white'
                              }`}
                            >
                              <div className="flex items-center justify-between text-xs font-medium">
                                <span>{chapter.label}</span>
                                <span className="font-mono text-[11px] text-[#64D2FF] tabular-nums">
                                  {formatTimecode(chapter.timeSec)}
                                </span>
                              </div>
                              <p className="mt-1 text-[11px] text-white/55 line-clamp-1">
                                {chapter.note}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Liquid Glass Credits & EXIF Card */}
          <aside className="liquid-glass lg:col-span-4 space-y-6 rounded-[28px] p-6">
            <div className="space-y-2">
              <p className="text-xs font-mono text-[#64D2FF]">{work.subtitle}</p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-tight">
                {work.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/75 pt-1">{work.description}</p>
            </div>

            <dl className="divide-y divide-white/10 border-y border-white/10 text-xs">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-white/55">Client</dt>
                <dd className="text-right font-medium text-white">{work.client}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-white/55">Location</dt>
                <dd className="text-right text-white/85">{work.location}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-white/55">Role</dt>
                <dd className="text-right text-white/85">{work.role}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-white/55">Camera</dt>
                <dd className="text-right font-mono text-white/90">{work.exif.camera}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-white/55">Optics</dt>
                <dd className="text-right font-mono text-white/90">{work.exif.lens}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-white/55">Exposure</dt>
                <dd className="text-right font-mono text-white/90 tabular-nums">
                  {work.exif.settings}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-white/55">Post Pipeline</dt>
                <dd className="text-right font-mono text-white/90">{work.exif.pipeline}</dd>
              </div>
            </dl>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onBookSimilar(work.bookingType)}
                className="apple-cta w-full rounded-xl px-4 py-3 text-xs font-semibold text-white cursor-pointer"
              >
                Book a Similar {work.bookingType} Project
              </button>
              <a
                href={work.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-button inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-white/90"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View on @mr_malickan</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
