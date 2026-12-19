import { useEffect, useRef, useState, type ReactNode } from 'react';

export type RevealVariant = 'blur-up' | 'curtain' | 'slide-left' | 'slide-right';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
}

const VARIANT_CLASS: Record<RevealVariant, string> = {
  'blur-up': '',
  curtain: 'reveal-curtain',
  'slide-left': 'reveal-slide-left',
  'slide-right': 'reveal-slide-right',
};

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'blur-up',
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) {
      return;
    }

    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -28px 0px',
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-item ${VARIANT_CLASS[variant]} ${isRevealed ? 'is-revealed' : ''} ${className}`.trim()}
    >
      {variant === 'curtain' ? (
        <div
          className="reveal-curtain-inner"
          style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
