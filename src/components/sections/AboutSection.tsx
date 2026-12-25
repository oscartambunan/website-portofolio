'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Server, PieChart, ArrowUpRight } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import {
  INFRA_SHEETS,
  ASSET_ALLOCATIONS,
  assetPieGradient,
  type CardId,
} from '@/data/infrastructure';

const AboutSpecSheet = dynamic(() => import('@/components/sections/AboutSpecSheet'), {
  loading: () => (
    <div
      className="min-h-[380px] w-full rounded-2xl bg-[#111114] border border-blue-200/[0.1]"
      aria-hidden="true"
    />
  ),
});

interface PillarItem {
  id: CardId;
  index: string;
  title: string;
  wallpaper: string;
  icon: typeof Server;
}

const PILLARS: PillarItem[] = [
  {
    id: 'asset',
    index: '01',
    title: 'Asset Management',
    wallpaper: '/images/wallpapers/asset-management.webp',
    icon: PieChart,
  },
  {
    id: 'hardware-systems',
    index: '02',
    title: 'Hardware & Systems Infrastructure',
    wallpaper: '/images/wallpapers/odc-hardware.webp',
    icon: Server,
  },
];

export default function AboutSection() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<CardId>('asset');
  const [expandedId, setExpandedId] = useState<CardId | null>(null);
  const [mobileSelectedId, setMobileSelectedId] = useState<CardId | null>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const blockRefs = useRef<Record<CardId, HTMLDivElement | null>>({
    'hardware-systems': null,
    asset: null,
  });

  // Automatically swap the sticky left image as the desktop user scrolls through right text
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-pillar-id') as CardId | null;
            if (id) setActiveId(id);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 }
    );

    PILLARS.forEach((p) => {
      const el = blockRefs.current[p.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileSelectedId) return;
    const section = document.getElementById('infrastructure');
    if (section) {
      const top = section.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileSelectedId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileSelectedId]);

  const activePillar = PILLARS.find((p) => p.id === activeId) || PILLARS[0];
  const mobileSelectedPillar = PILLARS.find((p) => p.id === mobileSelectedId) || null;

  const renderMobileCard = (pillar: PillarItem, isSingleView = false) => {
    const Icon = pillar.icon;

    return (
      <button
        type="button"
        key={pillar.id}
        onClick={() => setMobileSelectedId(pillar.id)}
        className={`w-full text-left rounded-2xl border bg-[#0d0d0d] overflow-hidden flex flex-col justify-between relative group transition-[transform,border-color] duration-300 p-4 cursor-pointer ${isSingleView
          ? 'border-[#c5a059]/60 ring-1 ring-blue-400/25 min-h-[180px]'
          : 'border-white/25 hover:border-[#c5a059]/70 min-h-[190px] active:scale-[0.99]'
          }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pillar.wallpaper}
          alt={pillar.title}
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 pointer-events-none"
        />
        <div className="absolute inset-0 bg-[#08080a]/72 pointer-events-none" />

        <div className="relative z-10 flex items-center justify-end w-full">
          <div className="w-8 h-8 rounded-full bg-white/15 border border-white/30 flex items-center justify-center text-white">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        <div className="relative z-10 my-auto py-3 flex flex-col items-center justify-center text-center w-full">
          <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/30 backdrop-blur-sm flex items-center justify-center text-white mb-2.5">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-base font-bold text-white tracking-tight text-center px-2 leading-snug">
            {pillar.title}
          </h3>
        </div>

        <div className="relative z-10 pt-2.5 border-t border-white/25 flex items-center justify-between text-[11px] font-sans text-slate-200 w-full">
          <span>{isSingleView ? t('Aktif', 'Active') : t('Spesifikasi', 'Specifications')}</span>
          <span>↗</span>
        </div>
      </button>
    );
  };

  return (
    <AnimatedSection
      id="infrastructure"
      className="py-16 sm:py-20 lg:py-28 bg-[#0a0a0c]/75 relative overflow-x-clip border-b border-blue-200/[0.08]"
    >
      <span id="about" className="sr-only" aria-hidden="true" />

      <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        <SectionHeading
          title={t('Infrastruktur & Manajemen Aset', 'Infrastructure & Asset Management')}
          subtitle={t(
            'Fondasi sistem komputasi on-premise dan transparansi alokasi portofolio multi-aset.',
            'Foundations of on-premise computing systems and transparent multi-asset portfolio allocation.'
          )}
        />

        {/* MOBILE VIEW (< lg): Clean Stacked Wallpaper Cards (original layout) */}
        <div className="lg:hidden">
          {!mobileSelectedPillar && (
            <div className="grid grid-cols-1 gap-4">
              {PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  data-anim="fade-up"
                  style={{ '--anim-delay': `${idx * 120}ms` } as React.CSSProperties}
                >
                  {renderMobileCard(pillar, false)}
                </div>
              ))}
            </div>
          )}

          {mobileSelectedPillar && (
            <AboutSpecSheet
              selectedId={mobileSelectedPillar.id}
              onClose={() => setMobileSelectedId(null)}
              cardPreview={renderMobileCard(mobileSelectedPillar, true)}
            />
          )}
        </div>

        {/* DESKTOP VIEW (>= lg): Sticky Left Image + Scrolling Right Editorial Content */}
        <div
          ref={desktopStageRef}
          className="hidden lg:grid lg:grid-cols-12 gap-16 items-start will-change-transform"
        >
          {/* LEFT: Stationary Sticky Image Showcase */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div
              data-anim="clip-img"
              style={{ '--anim-delay': '120ms' } as React.CSSProperties}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0d0d0d] shadow-[0_24px_60px_rgba(2,6,18,0.6)]"
            >
              {PILLARS.map((pillar) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={pillar.id}
                  src={pillar.wallpaper}
                  alt={pillar.title}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeId === pillar.id
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-105 pointer-events-none'
                    }`}
                />
              ))}
              <div className="absolute inset-0 bg-[#0d0d0d]/35 pointer-events-none" />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15 pointer-events-none" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <span className="text-xs font-bold tracking-[0.2em] text-[#c5a059] tabular-nums">
                    {activePillar.index} / 02
                  </span>
                  <p className="text-lg font-bold text-white tracking-tight mt-0.5">
                    {activePillar.title}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6 mt-5 pt-4 border-t border-blue-200/[0.1]">
              {PILLARS.map((p) => {
                const isActive = activeId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setActiveId(p.id);
                      blockRefs.current[p.id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className={`text-xs font-semibold pb-1.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${isActive
                      ? 'text-white border-[#c5a059]'
                      : 'text-slate-400 border-transparent hover:text-slate-200'
                      }`}
                  >
                    {p.index}. {p.id === 'hardware-systems' ? 'Hardware & Systems' : 'Asset Management'}
                  </button>
                );
              })}
            </div>

            {activeId === 'asset' && (
              <div className="mt-7 pt-6 border-t border-blue-200/[0.1] animate-blurIn flex items-center gap-6">
                <div
                  className="w-28 h-28 rounded-full shrink-0 border border-white/15 shadow-lg"
                  style={{ background: assetPieGradient }}
                />
                <div className="w-full space-y-2">
                  {ASSET_ALLOCATIONS.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-3 text-xs">
                      <span className="flex items-center gap-2 text-slate-300 min-w-0">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="font-bold text-white tabular-nums">{item.percent}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Scrolling Editorial Spec Blocks */}
          <div className="lg:col-span-7 space-y-24">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const sheet = INFRA_SHEETS[pillar.id];
              const isExpanded = expandedId === pillar.id;
              const visibleSections = isExpanded ? sheet.sections : sheet.sections.slice(0, 2);

              return (
                <div
                  key={pillar.id}
                  data-pillar-id={pillar.id}
                  ref={(el) => {
                    blockRefs.current[pillar.id] = el;
                  }}
                  data-anim="slide-right"
                  style={{ '--anim-delay': '180ms' } as React.CSSProperties}
                  className="scroll-mt-28 pb-12 border-b border-blue-200/[0.1] last:border-b-0 last:pb-0"
                >
                  <div className="flex items-center gap-3 text-[#c5a059] mb-3">
                    <Icon className="w-5 h-5" />
                    <span className="text-xs font-bold tracking-[0.2em] uppercase tabular-nums">
                      {pillar.index}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white tracking-tight mb-6">
                    {sheet.sheetTitle}
                  </h3>
                  {sheet.sheetSubtitle && (
                    <p className="text-sm text-slate-300 leading-relaxed mb-8 max-w-2xl -mt-4">
                      {sheet.sheetSubtitle}
                    </p>
                  )}

                  <div className="space-y-8">
                    {visibleSections.map((section, sIdx) => (
                      <div key={sIdx}>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-[#c5a059] mb-3">
                          {section.title}
                        </h4>
                        <dl className="divide-y divide-blue-200/[0.08] border-t border-b border-blue-200/[0.08]">
                          {section.rows.map((row, rIdx) => (
                            <div
                              key={rIdx}
                              className="py-3 grid grid-cols-12 gap-4 hover:bg-blue-400/[0.04] transition-colors px-1"
                            >
                              <dt className="col-span-5 text-sm font-medium text-slate-400">
                                {row.label}
                              </dt>
                              <dd className="col-span-7 text-sm font-semibold text-white">
                                {row.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ))}
                  </div>

                  {sheet.sections.length > 2 && (
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : pillar.id)}
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#c5a059] hover:text-white border-b border-[#c5a059]/60 hover:border-white pb-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>
                        {isExpanded
                          ? t('Ringkas Spesifikasi', 'Show Less')
                          : t(
                            `Lihat Semua Spesifikasi (${sheet.sections.length} Bagian)`,
                            `View Full Specifications (${sheet.sections.length} Sections)`
                          )}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
