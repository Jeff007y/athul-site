import { ArrowDownRight, ArrowUpRight, Camera, Film, Instagram, Mail } from 'lucide-react';
import { ATHUL_PROFILE } from '../data/portfolioData';
import { MediaImage } from './MediaImage';

interface HeroSectionProps {
  portraitSrc: string;
  onBookClick: () => void;
  onExploreWorksClick: () => void;
}

const MARQUEE_ITEMS = [
  'selected works',
  'pinned on @mr_malickan',
  'editorial photography',
  '4k cinematography',
  'davinci color grading',
  'raw retouching',
];

export function HeroSection({
  portraitSrc,
  onBookClick,
  onExploreWorksClick,
}: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-4 pt-6 pb-10 sm:px-6 sm:pt-8 sm:pb-12 lg:pt-10 lg:pb-12">
        {/* Apple Keynote Balanced Split — Portrait Anchored at Top of Hero */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Portrait Liquid Glass Frame — renders at very top on mobile & matched full-height anchor on desktop */}
          <div className="order-first lg:order-last lg:col-span-6">
            <div className="liquid-glass relative h-full rounded-[28px] p-2.5">
              <figure className="relative h-full min-h-[340px] sm:min-h-[400px] lg:min-h-[460px] overflow-hidden rounded-[20px] bg-[#0B0E17]">
                <MediaImage
                  src={portraitSrc}
                  alt="Portrait of Athul Krishna holding a cinema camera in moody studio light"
                  fallbackTitle="Athul Krishna"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                />
                {/* Frosted Liquid Glass Identity Bar at Portrait Base */}
                <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-black/45 px-4 py-3 backdrop-blur-xl backdrop-saturate-150 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-display text-lg font-semibold tracking-tight text-white leading-tight truncate">
                      {ATHUL_PROFILE.name}
                    </p>
                    <p className="mt-0.5 text-xs text-white/75 truncate">
                      {ATHUL_PROFILE.role}
                    </p>
                  </div>
                  <a
                    href={ATHUL_PROFILE.socials[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#64D2FF] transition-colors hover:text-white whitespace-nowrap shrink-0"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{ATHUL_PROFILE.handle}</span>
                  </a>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Left Column: Clean Apple Display Hierarchy, Biography & Liquid Glass Social Links */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6 lg:py-2">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-white/65">
                <span className="font-medium text-[#64D2FF]">{ATHUL_PROFILE.handle}</span>
                <span aria-hidden="true">·</span>
                <span>{ATHUL_PROFILE.location}</span>
              </div>

              <h1 className="font-display vibrant-gradient-text text-[clamp(2.4rem,4.5vw,3.95rem)] font-semibold leading-[1.03] tracking-[-0.035em] max-w-xl">
                {ATHUL_PROFILE.headline}
              </h1>

              <p className="max-w-xl text-[15px] sm:text-base leading-[1.68] text-white/75">
                {ATHUL_PROFILE.biography}
              </p>

              {/* Single Dominant Apple Blue Primary Action + Frosted Glass Secondary Action */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="apple-cta inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book a Shoot or Edit</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onExploreWorksClick}
                  className="liquid-glass-button inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-white/90 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Pinned Works</span>
                </button>
              </div>
            </div>

            {/* Translucent Liquid Glass Social Links Grid */}
            <div className="space-y-2.5 pt-2">
              <p className="text-xs font-medium text-white/55">
                Connect & Follow Selected Releases
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {ATHUL_PROFILE.socials.map((social) => {
                  const Icon =
                    social.label === 'Instagram'
                      ? Instagram
                      : social.label === 'YouTube'
                        ? Film
                        : social.label === 'Behance'
                          ? Camera
                          : Mail;
                  const isExternal = social.href.startsWith('http');
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="liquid-glass-subtle group flex flex-col gap-1 rounded-2xl px-3.5 py-2.5 transition-transform duration-150 hover:-translate-y-0.5 hover:border-white/25"
                    >
                      <span className="flex items-center justify-between text-xs font-medium text-white group-hover:text-[#64D2FF] transition-colors">
                        <span className="inline-flex items-center gap-1.5">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          {social.label}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-white/45 group-hover:text-[#64D2FF]"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="truncate text-[11px] font-mono text-white/60">
                        {social.handle}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Liquid Glass Metrics Deck Below the Hero Split */}
        <dl className="liquid-glass mt-7 grid grid-cols-2 gap-5 rounded-3xl px-6 py-5 lg:grid-cols-4 lg:gap-8">
          {ATHUL_PROFILE.metrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <dt className="text-xs text-white/60">{metric.label}</dt>
              <dd className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white tabular-nums">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Subtle Translucent Marquee Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-white/10 bg-white/[0.025] py-3 backdrop-blur-md"
      >
        <div className="editorial-marquee flex items-center gap-8 text-xs font-mono tracking-wider text-white/55">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span className="text-[#64D2FF]/60">·</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
