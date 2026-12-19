import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_PROFILE } from '../../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-white/10 bg-[#080B0A]/90 backdrop-blur-md'
          : 'border-white/6 bg-[#080B0A]/75 backdrop-blur-sm'
      }`}
    >
      <div className="flex h-16 w-full items-center justify-between gap-8 px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Zone 1: Brand mark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/50 bg-emerald-400/10 font-display text-xs font-bold tracking-tight text-emerald-400 transition-colors duration-200 group-hover:bg-emerald-400 group-hover:text-[#04130D]"
          >
            {PORTFOLIO_PROFILE.initials}
          </span>
          <span className="font-display text-base font-bold tracking-tight text-white">
            {PORTFOLIO_PROFILE.name}
          </span>
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 ${
                  isActive ? 'text-emerald-400' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-emerald-400 transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Resume CTA & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PORTFOLIO_PROFILE.resumeUrl}
            download={PORTFOLIO_PROFILE.resumeDownloadName}
            className="btn-accent hidden md:inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-emerald-400/50 hover:text-emerald-400 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-white/10 bg-[#0B0F0D] px-4 pb-5 pt-3 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-emerald-400/15 font-semibold text-emerald-300'
                      : 'font-medium text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              download={PORTFOLIO_PROFILE.resumeDownloadName}
              onClick={handleNavClick}
              className="btn-accent mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold whitespace-nowrap"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
