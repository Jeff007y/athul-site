import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, X } from 'lucide-react';
import {
  BTS_ARTICLES,
  type ArticleCategory,
  type BtsArticle,
} from '../data/portfolioData';
import { filterArticles } from '../utils/portfolioLogic';
import { MediaImage } from './MediaImage';

interface BtsJournalSectionProps {
  bookmarkedIds: string[];
  onToggleBookmark: (articleId: string) => void;
}

const ARTICLE_TABS: Array<{ id: ArticleCategory | 'All'; label: string }> = [
  { id: 'All', label: 'All Stories' },
  { id: 'On Set', label: 'On Set' },
  { id: 'Color & Edit', label: 'Color & Edit' },
  { id: 'Gear Notes', label: 'Gear Notes' },
];

export function BtsJournalSection({
  bookmarkedIds,
  onToggleBookmark,
}: BtsJournalSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ArticleCategory | 'All'>('All');
  const [savedOnly, setSavedOnly] = useState(false);
  const [activeArticle, setActiveArticle] = useState<BtsArticle | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const readerScrollRef = useRef<HTMLDivElement | null>(null);

  const visibleArticles = filterArticles(
    BTS_ARTICLES,
    activeCategory,
    bookmarkedIds,
    savedOnly
  );

  useEffect(() => {
    if (!activeArticle) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setReadProgress(0);
    if (readerScrollRef.current) {
      readerScrollRef.current.scrollTop = 0;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setActiveArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeArticle?.id]);

  const handleReaderScroll = () => {
    const el = readerScrollRef.current;
    if (!el) return;
    const scrollable = el.scrollHeight - el.clientHeight;
    if (scrollable <= 0) {
      setReadProgress(100);
      return;
    }
    setReadProgress(Math.min(100, Math.round((el.scrollTop / scrollable) * 100)));
  };

  const navigateArticle = (direction: 'prev' | 'next') => {
    if (!activeArticle) return;
    const idx = BTS_ARTICLES.findIndex((a) => a.id === activeArticle.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % BTS_ARTICLES.length
        : (idx - 1 + BTS_ARTICLES.length) % BTS_ARTICLES.length;
    setActiveArticle(BTS_ARTICLES[nextIdx]);
  };

  return (
    <section id="journal" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Header & Liquid Glass Segmented Tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-[#64D2FF]">Behind the Scenes</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight tracking-[-0.03em] text-white">
              Field Notes & Post-Production Journal
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-white/65">
              Breakdowns from real shoots—lighting choices, hybrid camera kits, and
              DaVinci Resolve node workflows behind the finished frames.
            </p>
          </div>

          <div className="liquid-glass-subtle flex flex-wrap items-center gap-1.5 rounded-2xl p-1.5">
            <div
              role="tablist"
              aria-label="Filter journal stories by topic"
              className="flex flex-wrap items-center gap-1"
            >
              {ARTICLE_TABS.map((tab) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`rounded-xl px-3 py-2 text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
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

            <button
              type="button"
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                savedOnly
                  ? 'bg-[#0A84FF]/20 text-[#64D2FF] border border-[#64D2FF]/45'
                  : 'text-white/75 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Saved</span>
              <span className="font-mono tabular-nums">({bookmarkedIds.length})</span>
            </button>
          </div>
        </div>

        {/* Articles Grid */}
        {visibleArticles.length === 0 ? (
          <div className="liquid-glass mt-10 rounded-3xl px-6 py-14 text-center">
            <p className="font-display text-2xl font-semibold text-white">
              No saved stories in this topic yet.
            </p>
            <p className="mt-2 text-sm text-white/65">
              Bookmark any behind-the-scenes breakdown to keep it handy for reference.
            </p>
            <button
              type="button"
              onClick={() => {
                setSavedOnly(false);
                setActiveCategory('All');
              }}
              className="liquid-glass-button mt-5 rounded-xl px-4 py-2 text-xs font-medium text-white cursor-pointer"
            >
              Show All Stories
            </button>
          </div>
        ) : (
          <div
            data-testid="bts-articles-grid"
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {visibleArticles.map((article) => {
              const isBookmarked = bookmarkedIds.includes(article.id);
              return (
                <article
                  key={article.id}
                  className="liquid-glass group flex flex-col overflow-hidden rounded-[26px] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="p-2.5 pb-0">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-black/40">
                      <MediaImage
                        src={article.coverImage}
                        alt={article.title}
                        fallbackTitle={article.title}
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/60">
                        <span className="text-[#64D2FF] font-medium">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug tracking-tight text-white">
                        {article.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-white/65">{article.excerpt}</p>
                    </div>

                    <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-colors hover:text-[#64D2FF] cursor-pointer"
                      >
                        <span>Read Behind-the-Scenes</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleBookmark(article.id)}
                        aria-label={
                          isBookmarked
                            ? `Remove bookmark for ${article.title}`
                            : `Bookmark ${article.title}`
                        }
                        aria-pressed={isBookmarked}
                        className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-medium transition-colors cursor-pointer ${
                          isBookmarked
                            ? 'bg-[#0A84FF]/20 text-[#64D2FF]'
                            : 'text-white/65 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                        <span>{isBookmarked ? 'Saved' : 'Save'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Liquid Glass Distraction-Free BTS Article Reader Sheet */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-2xl"
        >
          <div className="liquid-glass-bar relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[28px]">
            <div aria-hidden="true" className="h-0.5 w-full bg-white/10">
              <div
                className="h-full bg-[#64D2FF] transition-all duration-150"
                style={{ width: `${readProgress}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-b border-white/12 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2 text-xs text-white/65 min-w-0">
                <span className="text-[#64D2FF] font-medium shrink-0">
                  {activeArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{activeArticle.location}</span>
                <span aria-hidden="true">·</span>
                <span className="shrink-0">{activeArticle.readTime}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleBookmark(activeArticle.id)}
                  aria-pressed={bookmarkedIds.includes(activeArticle.id)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-medium transition-colors cursor-pointer ${
                    bookmarkedIds.includes(activeArticle.id)
                      ? 'apple-cta text-white'
                      : 'liquid-glass-button text-white'
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${
                      bookmarkedIds.includes(activeArticle.id) ? 'fill-current' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {bookmarkedIds.includes(activeArticle.id) ? 'Bookmarked' : 'Bookmark Story'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close behind-the-scenes article"
                  className="liquid-glass-button inline-flex h-9 w-9 items-center justify-center rounded-xl text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={readerScrollRef}
              onScroll={handleReaderScroll}
              className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8 space-y-7"
            >
              <header className="space-y-3">
                <h3 className="font-display text-2xl sm:text-4xl font-semibold leading-tight tracking-tight text-white">
                  {activeArticle.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-white/75">
                  {activeArticle.excerpt}
                </p>
              </header>

              <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-white/15 bg-black/40">
                <MediaImage
                  src={activeArticle.coverImage}
                  alt={activeArticle.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="liquid-glass-subtle rounded-2xl p-5">
                <h4 className="text-xs font-medium text-white/60 mb-3">
                  Production Setup & Technical Notes
                </h4>
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                  {activeArticle.setupSpecs.map((spec) => (
                    <div key={spec.label} className="space-y-0.5">
                      <dt className="text-white/55">{spec.label}</dt>
                      <dd className="font-mono text-white">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="space-y-6">
                {activeArticle.sections.map((sec) => (
                  <div key={sec.heading} className="space-y-2">
                    <h4 className="font-display text-xl sm:text-2xl font-semibold text-white">
                      {sec.heading}
                    </h4>
                    <p className="text-[15px] leading-[1.75] text-white/80">{sec.body}</p>
                  </div>
                ))}
              </div>

              <div className="liquid-glass-subtle rounded-2xl p-5 space-y-1.5">
                <p className="text-xs font-mono text-[#64D2FF]">Key Field Takeaway</p>
                <p className="text-sm leading-relaxed text-white/90">{activeArticle.takeaway}</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/12 px-5 py-3.5 sm:px-7">
              <button
                type="button"
                onClick={() => navigateArticle('prev')}
                className="inline-flex items-center gap-2 text-xs font-medium text-white/75 hover:text-[#64D2FF] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous Story</span>
              </button>
              <button
                type="button"
                onClick={() => navigateArticle('next')}
                className="inline-flex items-center gap-2 text-xs font-medium text-white/75 hover:text-[#64D2FF] cursor-pointer"
              >
                <span>Next Story</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
