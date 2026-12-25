'use client';

import { useState, useEffect, useRef } from 'react';
import { LazyMotion, domAnimation, m, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  ExternalLink,
  Building2,
  Maximize2,
  X,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { certifications } from '@/data/certifications';
import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { Certification } from '@/types';

gsap.registerPlugin(ScrollTrigger);


export default function CertificationsSection() {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lightboxCert, setLightboxCert] = useState<Certification | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Center-expanding champagne gold seam between Many More & Certifications
      gsap.fromTo(
        '.cert-seam-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 95%',
            end: 'top 42%',
            scrub: 0.5,
          },
        }
      );

      mm.add('(min-width: 1024px)', () => {
        // Scroll-linked iris aperture + gentle 3D lift into full unclipped slider
        gsap.fromTo(
          stage,
          {
            clipPath: 'inset(6% 18% 6% 18% round 28px)',
            scale: 0.9,
            y: 52,
            opacity: 0.25,
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              end: 'top 22%',
              scrub: 0.65,
            },
          }
        );

        gsap.fromTo(
          '.cert-nav-reveal',
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 65%',
              end: 'top 20%',
              scrub: 0.6,
            },
          }
        );
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.fromTo(
          stage,
          { y: 28, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: stage,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const total = certifications.length;

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  // Keyboard navigation (Left / Right Arrow, Escape for lightbox)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxCert) {
        if (e.key === 'Escape') setLightboxCert(null);
        return;
      }
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxCert, total]);

  // Touch Swipe Handlers for Mobile (Zero extra re-renders)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const deltaX = touchStartXRef.current - touchEndX;
    if (deltaX > 45) {
      nextSlide();
    } else if (deltaX < -45) {
      prevSlide();
    }
    touchStartXRef.current = null;
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatedSection id="certifications" className="cv-auto py-20 sm:py-28 bg-[#0a0a0c] relative overflow-hidden font-sans border-b border-blue-200/[0.08] shadow-[0_-24px_60px_rgba(0,0,0,0.75)]">
        <div ref={sectionRef} className="relative z-10">
          {/* Center-expanding gold seam accent on scroll */}
          <span
            aria-hidden="true"
            className="cert-seam-line absolute -top-20 sm:-top-28 inset-x-0 h-[2px] bg-[#c5a059]/70 origin-center pointer-events-none"
          />

          <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
          {/* Editorial Section Header */}
          <SectionHeading
            title={t('Sertifikasi & Penghargaan', 'Certifications & Honors')}
            subtitle={t(
              'Kredensial teknis terakreditasi, kursus rekayasa cloud & DevOps, dan penghargaan universitas.',
              'Accredited technical credentials, cloud & DevOps engineering coursework, and university honors.'
            )}
          />
        </div>

        {/* Full-Width Slider Container with Cinematic Aperture Reveal */}
        <div
          ref={stageRef}
          className="cert-aperture w-full relative overflow-hidden py-4 select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative w-full max-w-[620px] mx-auto h-[530px] sm:h-[580px] flex items-center justify-center">
            {certifications.map((cert, index) => {
              // Calculate shortest relative circular distance
              let diff = index - currentIndex;
              if (diff > total / 2) diff -= total;
              if (diff < -total / 2) diff += total;

              const isCenter = diff === 0;
              const isLeft = diff === -1;
              const isRight = diff === 1;
              const isVisible = Math.abs(diff) <= 1;

              // Compute offset: active in center, neighbors peek seamlessly from left/right edges
              let xOffset = '0%';
              let scale = 1;
              let opacity = 1;
              let zIndex = 30;

              if (isCenter) {
                xOffset = '0%';
                scale = 1;
                opacity = 1;
                zIndex = 10;
              } else if (isRight) {
                xOffset = '82%';
                scale = 0.92;
                opacity = 0.45;
                zIndex = 5;
              } else if (isLeft) {
                xOffset = '-82%';
                scale = 0.92;
                opacity = 0.45;
                zIndex = 5;
              } else if (diff > 1) {
                xOffset = '160%';
                scale = 0.82;
                opacity = 0;
                zIndex = 0;
              } else {
                xOffset = '-160%';
                scale = 0.82;
                opacity = 0;
                zIndex = 0;
              }

              const docUrl = (cert.certificateFile || cert.credentialUrl) ?? undefined;

              return (
                <m.div
                  key={cert.name}
                  animate={{
                    x: xOffset,
                    scale,
                    opacity,
                    zIndex,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 220,
                    damping: 28,
                    mass: 0.9,
                  }}
                  onClick={() => {
                    if (isLeft) prevSlide();
                    if (isRight) nextSlide();
                    if (isCenter) setLightboxCert(cert);
                  }}
                  className={`absolute top-0 w-[90vw] max-w-[360px] sm:max-w-[540px] md:max-w-[600px] h-full ${isCenter
                    ? 'cursor-pointer'
                    : isVisible
                      ? 'cursor-pointer hover:opacity-75 transition-opacity'
                      : 'pointer-events-none'
                    }`}
                >
                  {/* Minimalist Open Frame (Midnight Deep Blue) */}
                  <div
                    className={`w-full h-full rounded-2xl transition-all duration-300 p-4 sm:p-5 flex flex-col justify-between overflow-hidden relative ${isCenter
                      ? 'bg-[#0d0d0d] border border-[#c5a059]/60 shadow-[0_22px_50px_rgba(2,6,18,0.6)] hover:border-blue-400/50'
                      : 'bg-[#254b8c]/55 border border-white/[0.12]'
                      }`}
                  >
                    {/* Certificate Image Frame */}
                    <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#050506] relative flex items-center justify-center p-3 mb-3.5 group/img">
                      {cert.thumbnail ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={cert.thumbnail}
                          alt={cert.name}
                          loading={index === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="w-full h-full object-contain transition-transform duration-500 group-hover/img:scale-[1.03]"
                        />
                      ) : (
                        <Award className="w-12 h-12 text-blue-400" />
                      )}

                      {isCenter && (
                        <div className="absolute inset-0 bg-[#050506]/70 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-xs font-sans text-white">
                          <Maximize2 className="w-4 h-4 text-[#c5a059]" />
                          <span>{t('Perbesar Tampilan', 'Zoom View')}</span>
                        </div>
                      )}
                    </div>

                    {/* Card Information Body */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        {/* Title */}
                        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug line-clamp-2">
                          {cert.name}
                        </h3>

                        {/* Period / Date */}
                        <p className="text-xs font-sans text-slate-300 mt-1">
                          {cert.date}
                        </p>

                        {/* Concise Description */}
                        {cert.description && (
                          <p className="text-xs text-slate-300 leading-relaxed mt-2 line-clamp-2">
                            {cert.description}
                          </p>
                        )}
                      </div>

                      {/* Bottom Action Bar: BUKA DOKUMEN */}
                      <div className="pt-3.5 mt-3 border-t border-blue-200/[0.12] flex items-center justify-between text-xs font-sans">
                        {docUrl ? (
                          <a
                            href={docUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-[#c5a059] hover:text-white font-semibold transition-colors group/link"
                          >
                            <span>{t('BUKA DOKUMEN', 'OPEN DOCUMENT')}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#c5a059] group-hover/link:text-white transition-colors" />
                          </a>
                        ) : (
                          <span className="text-slate-500">{t('RESMI', 'OFFICIAL')}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </m.div>
              );
            })}
          </div>

          {/* Minimalist Bottom Navigation Bar: [ ← ] 01 / 07 [ → ] */}
          <div className="cert-nav-reveal flex flex-col items-center gap-4 mt-8 sm:mt-10">
            <div className="flex items-center justify-center gap-6 sm:gap-8">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous Certificate"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-blue-200/[0.18] hover:bg-[#c5a059] hover:border-[#c5a059] text-white hover:text-[#0d0d0d] transition-colors duration-200 flex items-center justify-center cursor-pointer active:scale-95 group whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
              </button>

              <div className="font-sans tabular-nums text-sm sm:text-base tracking-[0.15em] text-slate-300 flex items-center gap-2 select-none">
                <span className="text-white font-bold">{String(currentIndex + 1).padStart(2, '0')}</span>
                <span className="text-slate-500">/</span>
                <span className="text-slate-300">{String(total).padStart(2, '0')}</span>
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next Certificate"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-blue-200/[0.18] hover:bg-[#c5a059] hover:border-[#c5a059] text-white hover:text-[#0d0d0d] transition-colors duration-200 flex items-center justify-center cursor-pointer active:scale-95 group whitespace-nowrap shrink-0"
              >
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-1.5" role="tablist" aria-label="Pilih sertifikat">
              {certifications.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Lihat sertifikat ${idx + 1}: ${c.name}`}
                  aria-selected={idx === currentIndex}
                  role="tab"
                  className={`h-1.5 rounded-full transition-[width,background-color] duration-300 cursor-pointer ${idx === currentIndex ? 'w-6 bg-[#c5a059]' : 'w-1.5 bg-blue-200/25 hover:bg-blue-200/45'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
        </div>

        {/* Lightbox Modal: Tampilan Layar Penuh Bebas Distraksi */}
        <AnimatePresence>
          {lightboxCert && (
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-[#040405]/88 backdrop-blur-md"
              onClick={() => setLightboxCert(null)}
            >
              <m.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[#111114] border border-blue-200/[0.18] p-4 sm:p-6 shadow-2xl relative overflow-hidden"
              >
                {/* Modal Header */}
                <div className="flex items-start justify-between gap-4 pb-3 mb-3 border-b border-blue-200/[0.12] shrink-0">
                  <div className="min-w-0">
                    <span className="text-[10px] font-sans font-semibold text-[#c5a059] uppercase tracking-wider">
                      {lightboxCert.category} &bull; {lightboxCert.date}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug mt-0.5">
                      {lightboxCert.name}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                      <span>{lightboxCert.issuer}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxCert(null)}
                    aria-label="Tutup"
                    className="p-1.5 rounded-lg bg-[#0a0a0c] hover:bg-blue-500 border border-blue-200/[0.15] text-slate-200 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Modal Body: Certificate Image */}
                <div className="flex-1 min-h-[240px] sm:min-h-[400px] bg-[#050506] rounded-xl overflow-hidden flex items-center justify-center p-2 sm:p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={lightboxCert.thumbnail || lightboxCert.certificateFile || ''}
                    alt={lightboxCert.name}
                    className="w-full h-full object-contain max-h-[60vh]"
                  />
                </div>

                {/* Modal Footer */}
                <div className="pt-3 mt-3 border-t border-blue-200/[0.12] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 max-w-xl">
                    {lightboxCert.description}
                  </p>

                  {((lightboxCert.certificateFile || lightboxCert.credentialUrl) ?? undefined) && (
                    <a
                      href={(lightboxCert.certificateFile || lightboxCert.credentialUrl) ?? '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-blue-500 text-white font-semibold text-xs hover:bg-[#c5a059] transition-colors shrink-0 shadow-sm whitespace-nowrap"
                    >
                      <span>{t('Buka Dokumen Asli', 'Open Original Document')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </AnimatedSection>
    </LazyMotion>
  );
}
