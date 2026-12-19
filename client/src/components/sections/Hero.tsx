import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, Download, Github, Linkedin, MessageCircle } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolio';
import { HeroBackground } from './HeroBackground';

export function Hero() {
  const [imageError, setImageError] = useState(false);
  const portraitStageRef = useRef<HTMLDivElement | null>(null);
  const portraitParallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      return;
    }

    let rafId = 0;

    const updateScrollDepth = () => {
      rafId = 0;
      const wrapper = portraitParallaxRef.current;
      if (!wrapper) {
        return;
      }
      const scrollY = Math.min(window.scrollY, 720);
      const offsetY = scrollY * -0.045;
      wrapper.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollDepth);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handlePortraitMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const stage = portraitStageRef.current;
    if (!stage) {
      return;
    }
    const rect = stage.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    const rotateY = px * 8;
    const rotateX = -py * 8;
    stage.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  }, []);

  const handlePortraitLeave = useCallback(() => {
    const stage = portraitStageRef.current;
    if (stage) {
      stage.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    }
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden border-b border-white/10 bg-[#080B0A] py-10 sm:py-12 lg:py-14"
    >
      <HeroBackground />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Staggered Cinematic Entrance */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="hero-stagger-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              {PORTFOLIO_PROFILE.role}
            </p>

            <h1 className="hero-stagger-2 mt-4 font-display text-5xl font-bold tracking-tight text-white text-balance sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
              {PORTFOLIO_PROFILE.name}
            </h1>

            <p className="hero-stagger-3 mt-6 max-w-[58ch] text-base leading-relaxed text-zinc-300 sm:text-lg">
              {PORTFOLIO_PROFILE.heroIntro}
            </p>

            <div className="hero-stagger-4 mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="btn-accent group inline-flex min-h-[46px] items-center gap-2.5 rounded-xl px-6 py-3 text-sm font-bold whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PORTFOLIO_PROFILE.resumeUrl}
                download={PORTFOLIO_PROFILE.resumeDownloadName}
                className="btn-surface group inline-flex min-h-[46px] items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <Download
                  className="h-4 w-4 text-emerald-400 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="hero-stagger-5 mt-9 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-subtle inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-subtle inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PORTFOLIO_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-subtle inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Compact Frameless Portrait Positioned Higher on Hero Canvas */}
          <div
            ref={portraitParallaxRef}
            className="hero-stagger-portrait flex items-start justify-center lg:col-span-5 lg:-mt-8 lg:justify-end will-change-transform"
          >
            <div
              ref={portraitStageRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              data-cursor="interactive"
              style={{ transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              className="group relative flex w-full max-w-[300px] items-end justify-center sm:max-w-[330px] lg:max-w-[355px]"
            >
              {/* Soft emerald backlight aura directly behind cutout (no box/border) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 -inset-x-8 bottom-0 top-4 rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 68% at 52% 48%, rgba(16, 185, 129, 0.34), rgba(20, 184, 166, 0.12) 48%, transparent 74%)',
                }}
              />

              {!imageError ? (
                <img
                  src={PORTFOLIO_PROFILE.photoUrl}
                  alt="Devarajan M, Full-Stack Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                  }}
                  className="relative bottom-15 z-10 h-auto max-h-[320px] w-auto max-w-full object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] sm:max-h-[360px] lg:max-h-[390px]"
                />
              ) : (
                <div className="relative z-10 flex min-h-[280px] flex-col items-center justify-center p-8 text-center">
                  <span className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-400/10 font-display text-2xl font-bold text-emerald-400">
                    {PORTFOLIO_PROFILE.initials}
                  </span>
                  <p className="mt-4 font-display text-base font-semibold text-white">
                    {PORTFOLIO_PROFILE.name}
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">{PORTFOLIO_PROFILE.role}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Key Highlights Strip */}
        <dl className="hero-stagger-5 mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 lg:grid-cols-4">
          <div className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3.5 transition-colors hover:border-emerald-400/35">
            <dt className="text-xs font-medium text-zinc-400">Primary Stack</dt>
            <dd className="mt-1 font-display text-sm font-semibold text-white">
              React · Node · Express · MongoDB
            </dd>
          </div>

          <div className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3.5 transition-colors hover:border-emerald-400/35">
            <dt className="text-xs font-medium text-zinc-400">Education</dt>
            <dd className="mt-1 font-display text-sm font-semibold text-white">
              B.Tech AI &amp; Data Science
            </dd>
          </div>

          <div className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3.5 transition-colors hover:border-emerald-400/35">
            <dt className="text-xs font-medium text-zinc-400">Academic Standing</dt>
            <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-emerald-400">
              2022 – 2026 · CGPA 7.3
            </dd>
          </div>

          <div className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3.5 transition-colors hover:border-emerald-400/35">
            <dt className="text-xs font-medium text-zinc-400">Based In</dt>
            <dd className="mt-1 font-display text-sm font-semibold text-white">
              Chennai, Tamil Nadu
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
