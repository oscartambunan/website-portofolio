'use client';

import { useState, useEffect, useRef } from 'react';
import { LazyMotion, domAnimation, m, AnimatePresence } from 'framer-motion';
import {
  Maximize2,
  X,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';

interface GallerySectionProps {
  initialImages?: string[];
}

const DEFAULT_IMAGES = [
  'kota-tua-gambir.webp',
  'smoking-man.webp',
  'ui-x-ug.webp',
  'capung.webp',
  'komodo.webp',
];

function getPhotoTitle(filename: string): string {
  const lower = filename.toLowerCase();
  if (lower.includes('kota') || lower.includes('gambir')) return 'Kota Tua Gambir';
  if (lower.includes('smoking') || lower.includes('man')) return 'Smoking Man in Shadow';
  if (lower.includes('ui') && lower.includes('ug')) return 'UI x UG Campus Perspective';
  if (lower.includes('capung')) return 'Capung (Dragonfly Macro)';
  if (lower.includes('komodo')) return 'Komodo Dragon Wildlife Study';
  return filename.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
}

export default function GallerySection({ initialImages }: GallerySectionProps) {
  const { t } = useLanguage();
  const [images, setImages] = useState<string[]>(
    initialImages && initialImages.length > 0 ? initialImages : DEFAULT_IMAGES
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    if (initialImages && initialImages.length > 0) return;
    fetch('/api/gallery')
      .then((res) => res.json())
      .then((data) => {
        if (data.images && data.images.length > 0) {
          setImages(data.images);
        }
      })
      .catch(console.error);
  }, [initialImages]);

  const total = images.length || 1;

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  // Keyboard navigation (Left / Right Arrow, Escape for lightbox)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxImage) {
        if (e.key === 'Escape') setLightboxImage(null);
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
  }, [lightboxImage, total]);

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

  if (images.length === 0) {
    return null;
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatedSection
        id="gallery"
        className="cv-auto py-16 sm:py-20 lg:py-0 bg-[#0d0d0d] relative overflow-hidden font-sans border-b border-white/[0.12] lg:border-b-0"
      >
        <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
          <SectionHeading
            title={t('Fotografi & Sudut Pandang Visual', 'Photography & Creative Eye')}
            subtitle={t(
              'Koleksi bidikan fotografi jalanan, arsitektur, dan komposisi visual melalui lensa kamera.',
              'Everyday moments, architecture, and textures captured through physical glass.'
            )}
            className="lg:pb-3 lg:mb-5"
          />
        </div>

        {/* Full-Width 3D Slider Container (Sama Persis dengan Certifications) */}
        <div
          data-anim="clip-img"
          style={{ '--anim-delay': '180ms' } as React.CSSProperties}
          className="w-full relative overflow-hidden py-2 lg:py-1 select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative w-full max-w-[620px] mx-auto h-[380px] sm:h-[440px] lg:h-[clamp(300px,54vh,500px)] flex items-center justify-center">
            {images.map((image, index) => {
              // Calculate shortest relative circular distance
              let diff = index - currentIndex;
              if (diff > total / 2) diff -= total;
              if (diff < -total / 2) diff += total;

              const isCenter = diff === 0;
              const isLeft = diff === -1;
              const isRight = diff === 1;
              const isVisible = Math.abs(diff) <= 1;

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

              const title = getPhotoTitle(image);

              return (
                <m.div
                  key={image}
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
                    if (isCenter) setLightboxImage(image);
                  }}
                  className={`absolute top-0 w-[90vw] max-w-[360px] sm:max-w-[540px] md:max-w-[600px] h-full ${isCenter
                    ? 'cursor-pointer'
                    : isVisible
                      ? 'cursor-pointer hover:opacity-75 transition-opacity'
                      : 'pointer-events-none'
                    }`}
                >
                  {/* Frameless Photo Showcase */}
                  <div
                    className={`w-full h-full rounded-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden relative ${isCenter
                      ? 'shadow-[0_24px_60px_rgba(2,6,18,0.65)]'
                      : 'opacity-80'
                      }`}
                  >
                    {/* Photo Frame */}
                    <div className="w-full flex-1 rounded-2xl overflow-hidden bg-[#0d0d0d] relative flex items-center justify-center group/img ring-1 ring-inset ring-white/10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/images/photography/${image}`}
                        alt={title}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-[1.04]"
                      />

                      {isCenter && (
                        <div className="absolute inset-0 bg-[#0d0d0d]/65 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-xs font-sans text-white">
                          <Maximize2 className="w-4 h-4 text-blue-300" />
                          <span>{t('Perbesar Tampilan', 'Zoom View')}</span>
                        </div>
                      )}
                    </div>

                    {/* Title directly beneath photo */}
                    <div className="pt-3 px-1">
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug line-clamp-1">
                        {title}
                      </h3>
                    </div>
                  </div>
                </m.div>
              );
            })}
          </div>

          {/* Minimalist Bottom Navigation Bar: [ ← ] 01 / 05 [ → ] */}
          <div className="flex flex-col items-center gap-3 lg:gap-2.5 mt-6 sm:mt-8 lg:mt-4">
            <div className="flex items-center justify-center gap-6 sm:gap-8">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous Photo"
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
                aria-label="Next Photo"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-blue-200/[0.18] hover:bg-[#c5a059] hover:border-[#c5a059] text-white hover:text-[#0d0d0d] transition-colors duration-200 flex items-center justify-center cursor-pointer active:scale-95 group whitespace-nowrap shrink-0"
              >
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-1.5" role="tablist" aria-label="Pilih foto">
              {images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={t(
                    `Lihat foto ${idx + 1}: ${getPhotoTitle(img)}`,
                    `View photo ${idx + 1}: ${getPhotoTitle(img)}`
                  )}
                  aria-selected={idx === currentIndex}
                  role="tab"
                  className={`h-1.5 rounded-full transition-[width,background-color] duration-300 cursor-pointer ${idx === currentIndex ? 'w-6 bg-[#c5a059]' : 'w-1.5 bg-blue-200/25 hover:bg-blue-200/45'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Lightbox Modal: Tampilan Layar Penuh Bebas Distraksi */}
        <AnimatePresence>
          {lightboxImage && (
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-[#040405]/88 backdrop-blur-md"
              onClick={() => setLightboxImage(null)}
            >
              <m.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[#111114] border border-blue-200/[0.18] p-4 sm:p-6 shadow-2xl relative overflow-hidden"
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between gap-4 pb-3 mb-3 border-b border-blue-200/[0.12] shrink-0">
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug truncate">
                    {getPhotoTitle(lightboxImage)}
                  </h3>

                  <button
                    type="button"
                    onClick={() => setLightboxImage(null)}
                    aria-label="Tutup"
                    className="p-1.5 rounded-lg bg-[#0a0a0c] hover:bg-blue-500 border border-blue-200/[0.15] text-slate-200 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="flex-1 min-h-[260px] sm:min-h-[460px] bg-[#0d0d0d] rounded-xl overflow-hidden flex items-center justify-center p-2 sm:p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/photography/${lightboxImage}`}
                    alt={getPhotoTitle(lightboxImage)}
                    className="w-full h-full object-contain max-h-[70vh]"
                  />
                </div>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </AnimatedSection>
    </LazyMotion>
  );
}
