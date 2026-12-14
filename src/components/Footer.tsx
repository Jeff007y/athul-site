import { ArrowUp, Instagram } from 'lucide-react';
import { ATHUL_PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="pb-12 pt-4">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="liquid-glass-subtle rounded-[26px] px-6 py-8 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="font-display text-xl font-semibold text-white">
                {ATHUL_PROFILE.name}
              </p>
              <p className="text-xs text-white/60">
                {ATHUL_PROFILE.role} · {ATHUL_PROFILE.location}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-white/65">
              <a
                href={ATHUL_PROFILE.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-[#64D2FF]"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ATHUL_PROFILE.handle}</span>
              </a>
              <a href="#works" className="transition-colors hover:text-white">
                Works
              </a>
              <a href="#journal" className="transition-colors hover:text-white">
                Journal
              </a>
              <a href="#book" className="transition-colors hover:text-white">
                Book
              </a>
              <a
                href="#top"
                className="inline-flex items-center gap-1 text-white/85 transition-colors hover:text-[#64D2FF]"
              >
                <span>Top</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-5 text-xs text-white/45">
            © {new Date().getFullYear()} Athul Krishna. All photography, films, and color grades
            reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
