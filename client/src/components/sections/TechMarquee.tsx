import { useEffect, useRef } from 'react';

const MARQUEE_ITEMS = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'REST APIs',
  'Tailwind CSS',
  'Mongoose',
  'JavaScript ES6+',
  'Java',
  'Git & GitHub',
];

export function TechMarquee() {
  const driftRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      return;
    }

    let rafId = 0;

    const updateDrift = () => {
      rafId = 0;
      if (driftRef.current) {
        const shift = -Math.min(window.scrollY * 0.08, 120);
        driftRef.current.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateDrift);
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

  return (
    <div
      aria-label="Core technologies"
      className="relative overflow-hidden border-b border-white/10 bg-[#090D0B] py-4"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#090D0B] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#090D0B] to-transparent" />

      <div ref={driftRef} className="will-change-transform">
        <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-emerald-400">
                {item}
              </span>
              <span aria-hidden="true" className="text-emerald-500/70">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
