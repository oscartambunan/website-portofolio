'use client';

import { useEffect, useRef } from 'react';

export default function CursorAmbient() {
  const glowRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (isReduced || !isFinePointer) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;
    let running = false;

    const applyFrame = () => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 280}px, ${currentY - 280}px, 0)`;
      }
      if (gridRef.current) {
        gridRef.current.style.setProperty('--mx', `${currentX}px`);
        gridRef.current.style.setProperty('--my', `${currentY}px`);
      }
    };

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      running = false;
    };

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.abs(dx) < 0.3 && Math.abs(dy) < 0.3) {
        currentX = targetX;
        currentY = targetY;
        applyFrame();
        stop();
        return;
      }

      currentX += dx * 0.08;
      currentY += dy * 0.08;
      applyFrame();
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || document.hidden) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      start();
    };

    const onVisibility = () => {
      if (document.hidden) stop();
    };

    // Paint initial ambient position once, then sleep until pointer moves
    applyFrame();
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle interactive grid revealed near the cursor */}
      <div
        ref={gridRef}
        className="absolute inset-0 bg-hairline-grid opacity-55"
        style={{
          WebkitMaskImage:
            'radial-gradient(360px circle at var(--mx, 50vw) var(--my, 30vh), black, transparent 78%)',
          maskImage:
            'radial-gradient(360px circle at var(--mx, 50vw) var(--my, 30vh), black, transparent 78%)',
        }}
      />

      {/* Smooth trailing neutral champagne-gold ambient light (zero blue) */}
      <div
        ref={glowRef}
        className="w-[560px] h-[560px] rounded-full will-change-transform opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(37, 75, 140, 0.16) 0%, rgba(197, 160, 89, 0.08) 45%, transparent 72%)',
        }}
      />
    </div>
  );
}
