import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Works', href: '#works' },
  { label: 'Editing Lab', href: '#editing-lab' },
  { label: 'Journal', href: '#journal' },
  { label: 'Services', href: '#services' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div className="liquid-glass-bar mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-8 rounded-2xl px-4 sm:px-6">
        {/* Zone 1: Single-line Apple Display Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-semibold tracking-[-0.025em] text-white transition-opacity duration-150 hover:opacity-85 whitespace-nowrap shrink-0"
        >
          Athul Krishna
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium text-white/70"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:rounded-full after:bg-[#38BDF8] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Luminous Apple CTA (+ Mobile Drawer Toggle) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="apple-cta hidden sm:inline-flex items-center justify-center rounded-xl px-4 py-2 text-xs font-semibold text-white transition-transform duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book a Shoot
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="liquid-glass-button inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="liquid-glass-bar md:hidden mx-auto mt-2 max-w-[1240px] rounded-2xl p-4"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="apple-cta mt-2 w-full rounded-xl px-4 py-3 text-sm font-semibold text-white cursor-pointer"
            >
              Book a Shoot
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
