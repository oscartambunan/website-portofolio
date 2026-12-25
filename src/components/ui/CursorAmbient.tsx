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

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 280}px, ${currentY - 280}px, 0)`;
      }
      if (gridRef.current) {
        gridRef.current.style.setProperty('--mx', `${currentX}px`);
        gridRef.current.style.setProperty('--my', `${currentY}px`);
      }

      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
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
