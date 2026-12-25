'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '@/context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface GalleryContactCurtainProps {
  gallery: React.ReactNode;
  contact: React.ReactNode;
}

export default function GalleryContactCurtain({
  gallery,
  contact,
}: GalleryContactCurtainProps) {
  const { t } = useLanguage();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.75,
          },
        });

        // 1. Gallery lifts straight UP like a real theater curtain,
        //    directly exposing "Ready to Collaborate?" waiting motionless behind it.
        tl.to(
          '.curtain-gallery-layer',
          {
            yPercent: -100,
            ease: 'none',
            duration: 0.42,
          },
          0
        )
          // 2. "Ready to Collaborate?" smoothly zooms out & fades away.
          .fromTo(
            '.curtain-ready-layer',
            { opacity: 1, scale: 1 },
            {
              opacity: 0,
              scale: 0.76,
              ease: 'power2.inOut',
              duration: 0.3,
            },
            0.46
          )
          // 3. "Hubungi Saya" + form + 4-column nav reveal underneath.
          .fromTo(
            '.curtain-contact-layer',
            { opacity: 0, y: 28, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: 'power2.out',
              duration: 0.3,
            },
            0.66
          );
      });
    }, wrapper);

    const refreshRaf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshRaf);
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full bg-[#0a0a0a]">
      {/* DESKTOP (>= lg): True 2-layer stacked sticky theater curtain */}
      <div className="hidden lg:block relative h-[280vh] w-full">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0a0a0a]">
          {/* BACK LAYER 1: Contact form + 4-column nav (top-anchored below navbar for all screen heights) */}
          <div className="curtain-contact-layer absolute inset-0 z-0 flex flex-col justify-start pt-20 pb-8 overflow-y-auto custom-scrollbar will-change-transform">
            {contact}
          </div>

          {/* BACK LAYER 2: "Ready to Collaborate?" waiting right behind Gallery */}
          <div
            aria-hidden="true"
            className="curtain-ready-layer absolute inset-0 z-10 flex items-center justify-center bg-[#0a0a0a] pointer-events-none will-change-transform"
          >
            <div className="text-center px-8">
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-[#c5a059] mb-4">
                {t('Kolaborasi Berikutnya', 'Next Chapter')}
              </p>
              <h2 className="font-luxury text-6xl xl:text-7xl font-normal tracking-tight text-white">
                Ready to{' '}
                <span className="text-[#c5a059]">Collaborate?</span>
              </h2>
            </div>
          </div>

          {/* FRONT CURTAIN LAYER: Gallery lifts straight UP off Ready to Collaborate */}
          <div className="curtain-gallery-layer absolute inset-0 z-20 flex flex-col justify-center pt-16 pb-4 bg-[#0d0d0d] border-b border-[#c5a059]/40 shadow-[0_24px_60px_rgba(0,0,0,0.85)] will-change-transform overflow-hidden">
            {gallery}
          </div>
        </div>
      </div>

      {/* MOBILE (< lg): Clean normal stacked flow */}
      <div className="lg:hidden">
        {gallery}
        {contact}
      </div>
    </div>
  );
}
