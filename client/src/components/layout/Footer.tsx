import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_PROFILE } from '../../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080B0A] py-10">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/50 bg-emerald-400/10 font-display text-xs font-bold text-emerald-400"
            >
              {PORTFOLIO_PROFILE.initials}
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white">
                {PORTFOLIO_PROFILE.name}
              </p>
              <p className="text-xs text-zinc-400">{PORTFOLIO_PROFILE.role}</p>
            </div>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-zinc-400 transition-colors hover:text-emerald-400 whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Devarajan M on GitHub"
              className="btn-outline-subtle inline-flex h-9 w-9 items-center justify-center rounded-lg"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PORTFOLIO_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Devarajan M on LinkedIn"
              className="btn-outline-subtle inline-flex h-9 w-9 items-center justify-center rounded-lg"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              aria-label="Email Devarajan M"
              className="btn-outline-subtle inline-flex h-9 w-9 items-center justify-center rounded-lg"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            &copy; <span className="tabular-nums">{currentYear}</span> {PORTFOLIO_PROFILE.name}. All rights reserved.
          </p>
          <a
            href={`mailto:${PORTFOLIO_PROFILE.email}`}
            className="text-zinc-400 transition-colors hover:text-emerald-400"
          >
            {PORTFOLIO_PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
