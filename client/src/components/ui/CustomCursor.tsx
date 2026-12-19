import { useEffect, useRef, useState } from 'react';

function clampHue(value: number): number {
  return Math.max(118, Math.min(198, value));
}

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const conicRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      return;
    }

    setEnabled(true);

    let targetX = -200;
    let targetY = -200;
    let lastX = -200;
    let lastY = -200;
    let ringX = -200;
    let ringY = -200;
    let auraX = -200;
    let auraY = -200;

    // Cohesive green-to-teal spectrum (lime 118 -> emerald 156 -> aqua 198)
    let hue = 156;
    let targetHue = 156;
    let spinAngle = 0;
    let motionEnergy = 0;
    let lastMoveTime = 0;

    let isInteractive = false;
    let isPressed = false;
    let isVisible = false;
    let rafId = 0;

    const interactiveSelector =
      'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]';

    const updateInteractive = (target: EventTarget | null) => {
      if (target instanceof Element) {
        isInteractive = Boolean(target.closest(interactiveSelector));
      } else {
        isInteractive = false;
      }
    };

    const onMouseMove = (event: MouseEvent) => {
      const nextX = event.clientX;
      const nextY = event.clientY;

      if (lastX !== -200 && lastY !== -200) {
        const dx = nextX - lastX;
        const dy = nextY - lastY;
        const speed = Math.hypot(dx, dy);

        motionEnergy = Math.min(1, motionEnergy + speed / 24);
        // Smooth wave inside lime -> emerald -> teal -> aqua while moving
        const wave = 158 + Math.sin((nextX + nextY) * 0.008) * 34;
        targetHue = clampHue(wave);
      }

      lastX = nextX;
      lastY = nextY;
      targetX = nextX;
      targetY = nextY;
      lastMoveTime = performance.now();
      isVisible = true;
      updateInteractive(event.target);

      if (dotRef.current) {
        dotRef.current.style.opacity = '1';
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${
          isPressed ? 0.72 : isInteractive ? 1.15 : 1
        })`;
      }
    };

    const onMouseDown = () => {
      isPressed = true;
      motionEnergy = 1;
    };

    const onMouseUp = () => {
      isPressed = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
      motionEnergy = 0;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
      if (auraRef.current) auraRef.current.style.opacity = '0';
    };

    const animate = (now: number) => {
      const idleMs = now - lastMoveTime;
      const isMoving = idleMs < 240;

      motionEnergy = isMoving
        ? Math.max(motionEnergy * 0.93, 0.22)
        : Math.max(0, motionEnergy * 0.9 - 0.012);

      // Tight spring follow so dot, ring, and color radius move together cleanly
      ringX += (targetX - ringX) * 0.28;
      ringY += (targetY - ringY) * 0.28;
      auraX += (targetX - auraX) * 0.24;
      auraY += (targetY - auraY) * 0.24;

      spinAngle = (spinAngle + (isMoving ? 4.2 : 0.7) + motionEnergy * 4.5) % 360;
      const effectiveTargetHue = isInteractive
        ? clampHue(targetHue > 158 ? 124 : 188)
        : isMoving
          ? targetHue
          : 156;
      hue += (effectiveTargetHue - hue) * 0.11;

      const h1 = Math.round(clampHue(hue));
      const h2 = Math.round(clampHue(hue + 26));
      const h3 = Math.round(clampHue(hue - 26));

      const scale = isPressed ? 0.84 : isInteractive ? 1.55 : 1 + motionEnergy * 0.12;
      // Keep aura restrained over buttons/links so text contrast stays crisp
      const auraAlpha = isVisible
        ? Math.min(isInteractive ? 0.2 : 0.36, 0.06 + motionEnergy * 0.28)
        : 0;

      if (auraRef.current) {
        auraRef.current.style.opacity = String(auraAlpha);
        auraRef.current.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%) scale(${
          isPressed ? 0.8 : isInteractive ? 1.15 : 0.9 + motionEnergy * 0.2
        })`;
        auraRef.current.style.background = `radial-gradient(circle, hsla(${h1}, 90%, 54%, 0.45) 0%, hsla(${h2}, 84%, 48%, 0.2) 42%, hsla(${h3}, 82%, 44%, 0.06) 66%, transparent 76%)`;
      }

      if (ringRef.current) {
        ringRef.current.style.opacity = isVisible ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        ringRef.current.style.boxShadow =
          motionEnergy > 0.06 || isInteractive
            ? `0 0 14px hsla(${h1}, 88%, 52%, ${(0.14 + motionEnergy * 0.2).toFixed(2)})`
            : 'none';
      }

      if (conicRef.current) {
        conicRef.current.style.background = `conic-gradient(from ${spinAngle.toFixed(1)}deg, hsla(${h1}, 95%, 56%, 0.95), hsla(${h2}, 90%, 52%, 0.88), hsla(${h3}, 86%, 54%, 0.22), hsla(${h1}, 95%, 56%, 0.95))`;
      }

      if (dotRef.current) {
        dotRef.current.style.backgroundColor = `hsl(${h1}, 95%, 58%)`;
        dotRef.current.style.boxShadow = `0 0 8px hsla(${h1}, 92%, 56%, 0.65)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
      {/* Localized radial color halo strictly within cursor radius */}
      <div
        ref={auraRef}
        className="fixed left-0 top-0 h-24 w-24 rounded-full mix-blend-screen"
        style={{ opacity: 0, willChange: 'transform, opacity' }}
      />

      {/* Cursor surround ring with moving conic color arc */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-9 w-9 rounded-full p-[2px]"
        style={{ opacity: 0, willChange: 'transform, opacity' }}
      >
        <div
          ref={conicRef}
          className="cursor-conic-ring h-full w-full rounded-full"
        />
      </div>

      {/* Crisp center dot matching live hue */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-emerald-400"
        style={{ opacity: 0, willChange: 'transform, opacity' }}
      />
    </div>
  );
}
