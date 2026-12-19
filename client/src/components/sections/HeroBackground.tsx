import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const orbARef = useRef<HTMLDivElement | null>(null);
  const orbBRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const context = canvas.getContext('2d');
    if (!context) {
      return;
    }

    let width = 0;
    let height = 0;
    let animationFrameId = 0;
    let scrollRafId = 0;
    let isVisible = true;
    const particles: Particle[] = [];

    const setupSize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect?.width || window.innerWidth;
      height = rect?.height || 680;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.length = 0;
      const count = Math.min(36, Math.max(16, Math.floor(width / 44)));
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.36,
          vy: (Math.random() - 0.5) * 0.36,
          radius: 1.2 + Math.random() * 1.4,
          alpha: 0.18 + Math.random() * 0.34,
        });
      }
    };

    const drawFrame = () => {
      context.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Subtle pointer repulsion for interactive depth
          if (pointerRef.current.active) {
            const dx = pointerRef.current.x - p.x;
            const dy = pointerRef.current.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 175) {
              p.x -= (dx / dist) * 0.38;
              p.y -= (dy / dist) * 0.38;
            }
          }
        }

        context.beginPath();
        context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(16, 185, 129, ${p.alpha})`;
        context.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dist = Math.hypot(p.x - other.x, p.y - other.y);
          if (dist < 140) {
            const lineAlpha = (1 - dist / 140) * 0.16;
            context.beginPath();
            context.moveTo(p.x, p.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(52, 211, 153, ${lineAlpha})`;
            context.lineWidth = 1;
            context.stroke();
          }
        }
      }

      if (!reducedMotion && isVisible) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    const updateParallax = () => {
      scrollRafId = 0;
      if (reducedMotion) {
        return;
      }
      const scrollY = Math.min(window.scrollY, 900);
      if (gridRef.current) {
        gridRef.current.style.transform = `translate3d(0, ${(scrollY * 0.18).toFixed(1)}px, 0)`;
      }
      if (orbARef.current) {
        orbARef.current.style.transform = `translate3d(${(scrollY * 0.06).toFixed(1)}px, ${(scrollY * 0.25).toFixed(1)}px, 0)`;
      }
      if (orbBRef.current) {
        orbBRef.current.style.transform = `translate3d(${(-scrollY * 0.05).toFixed(1)}px, ${(scrollY * 0.14).toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!scrollRafId && isVisible) {
        scrollRafId = window.requestAnimationFrame(updateParallax);
      }
    };

    const handlePointerMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      pointerRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        active: inside,
      };
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !reducedMotion && !animationFrameId) {
          animationFrameId = window.requestAnimationFrame(drawFrame);
        } else if (!isVisible && animationFrameId) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        }
      },
      { threshold: 0.05 }
    );

    setupSize();
    updateParallax();
    observer.observe(canvas);
    window.addEventListener('resize', setupSize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    drawFrame();

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
      if (scrollRafId) {
        window.cancelAnimationFrame(scrollRafId);
      }
      observer.disconnect();
      window.removeEventListener('resize', setupSize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Parallax architectural coordinate grid */}
      <div
        ref={gridRef}
        className="absolute inset-0 opacity-[0.2]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 45%, black 40%, transparent 100%)',
          willChange: 'transform',
        }}
      />

      {/* Scroll-parallax ambient emerald and deep teal light fields */}
      <div ref={orbARef} className="absolute -left-24 -top-24 will-change-transform">
        <div
          className="hero-orb-a h-[440px] w-[440px] rounded-full opacity-25 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.36), transparent 70%)',
          }}
        />
      </div>
      <div ref={orbBRef} className="absolute -bottom-24 right-0 will-change-transform">
        <div
          className="hero-orb-b h-[460px] w-[460px] rounded-full opacity-20 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(20, 184, 166, 0.28), transparent 70%)',
          }}
        />
      </div>

      {/* Interactive emerald constellation canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
