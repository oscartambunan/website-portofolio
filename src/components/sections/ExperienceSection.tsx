'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { ExternalLink } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { education } from '@/data/education';
import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const subscribeNoop = () => () => {};
const getTenureSnapshot = () => {
  const now = new Date();
  return Math.max(1, (now.getFullYear() - 2026) * 12 + (now.getMonth() - 5) + 1);
};
const getServerTenureSnapshot = () => 7;

export default function ExperienceSection() {
  const { t } = useLanguage();
  const listRef = useRef<HTMLDivElement>(null);
  const tenureMonths = useSyncExternalStore(
    subscribeNoop,
    getTenureSnapshot,
    getServerTenureSnapshot
  );

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Living gold progress rail that draws downward as user scrolls
      gsap.fromTo(
        '.exp-progress-rail',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: list,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.55,
          },
        }
      );

      // 2. Each entry: logo rotates/scales in, text sweeps from right
      const entries = gsap.utils.toArray<HTMLElement>('.exp-entry');
      entries.forEach((entry) => {
        const logo = entry.querySelector('.exp-logo');
        const body = entry.querySelector('.exp-body');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: entry,
            start: 'top 84%',
            once: true,
          },
        });

        if (logo) {
          tl.fromTo(
            logo,
            { scale: 0.6, rotate: -10, opacity: 0 },
            { scale: 1, rotate: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.8)' },
            0
          );
        }
        if (body) {
          tl.fromTo(
            body,
            { x: 48, opacity: 0, filter: 'blur(6px)' },
            { x: 0, opacity: 1, filter: 'blur(0px)', duration: 0.72, ease: 'power3.out' },
            0.08
          );
        }
      });

      // 3. Nested KSPM dots pop sequentially
      gsap.fromTo(
        '.exp-dot',
        { scale: 0 },
        {
          scale: 1,
          duration: 0.45,
          stagger: 0.22,
          ease: 'back.out(2.4)',
          scrollTrigger: {
            trigger: '.exp-timeline-nested',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, list);

    return () => ctx.revert();
  }, []);

  return (
    <AnimatedSection
      id="experience"
      className="cv-auto py-20 sm:py-28 bg-[#171717] relative overflow-x-clip border-b border-white/[0.14]"
    >
      <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        {/* Sticky Left Column + Open Scrolling Right Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT: Stationary Editorial Heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeading
              title={t('Pendidikan & Pengalaman', 'Education & Experience')}
              subtitle={t(
                'Riwayat pendidikan akademik & rekam jejak peran profesional.',
                'Academic education history & track record of professional roles.'
              )}
              className="mb-0"
            />
          </div>

          {/* RIGHT: Open Timeline with Scroll-Scrubbed Gold Progress Rail */}
          <div
            ref={listRef}
            className="lg:col-span-8 relative pl-5 sm:pl-7 divide-y divide-blue-200/[0.12] border-t border-blue-200/[0.12] lg:border-t-0"
          >
            {/* Base subtle rail + animated gold scroll-scrubbed rail */}
            <span
              aria-hidden="true"
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-blue-200/[0.1]"
            />
            <span
              aria-hidden="true"
              className="exp-progress-rail absolute left-0 top-2 bottom-2 w-[2px] bg-[#c5a059] origin-top"
            />

            {/* Entry 1: Universitas Gunadarma */}
            <div className="exp-entry py-8 lg:pt-0 lg:pb-10 flex items-start gap-4 sm:gap-6">
              <div className="exp-logo w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/[0.06] p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logos/gunadarma.avif"
                  alt="Universitas Gunadarma Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="exp-body flex-1 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {education.institution}
                </h3>

                <div className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5">
                  {t('Sarjana Teknik Informatika', education.degree)}{' '}
                  <span className="text-slate-400 font-normal">
                    {t('· Sarjana Strata 1 (S1)', '· Undergraduate Degree (S1 Teknik Informatika)')}
                  </span>
                </div>

                <p className="text-xs text-slate-400 font-mono mt-1">
                  {t('2024 – Sekarang', '2024 – Present')} <span className="text-slate-500">·</span> {t('Depok, Jawa Barat, Indonesia', 'Depok, West Java, Indonesia')} <span className="text-slate-500">·</span> {t('Di Lokasi', 'On-site')}
                </p>

                <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {t(
                    'Fokus pada Rekayasa Perangkat Lunak, Basis Data Relasional, dan Jaringan Komputer dengan implementasi langsung pada aplikasi web produksi dan server bare-metal mandiri.',
                    'Focusing on Software Engineering, Relational Databases, and Computer Networks with hands-on implementation in production web applications and self-hosted bare-metal servers.'
                  )}
                </p>
              </div>
            </div>

            {/* Entry 2: Laboratorium Akuntansi Menengah */}
            <div className="exp-entry py-8 sm:py-10 flex items-start gap-4 sm:gap-6">
              <div className="exp-logo w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/[0.06] p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logos/labamen.avif"
                  alt="Laboratorium Akuntansi Menengah Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="exp-body flex-1 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  <a
                    href="https://www.ak-menengah.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#e5c158] hover:underline inline-flex items-center gap-1.5 transition-colors group/link text-white font-bold"
                  >
                    <span>Lab. Akuntansi Menengah, Universitas Gunadarma</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover/link:text-[#e5c158] transition-colors shrink-0" />
                  </a>
                </h3>

                <div className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5">
                  IT Staff &amp; Support <span className="text-slate-400 font-normal">· {t('Paruh Waktu', 'Part-time')}</span>
                </div>

                <p className="text-xs text-slate-400 font-mono mt-1">
                  {t('Jun 2026 – Sekarang', 'Jun 2026 – Present')} <span className="text-slate-500">·</span> {t(`${tenureMonths} bln`, `${tenureMonths} mos`)} <span className="text-slate-500">·</span> {t('Depok, Jawa Barat, Indonesia', 'Depok, West Java, Indonesia')} <span className="text-slate-500">·</span> {t('Di Lokasi', 'On-site')}
                </p>

                <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {t(
                    'Bertanggung jawab atas pemeliharaan rutin PC laboratorium, instalasi software praktikum (Office & Zahir Accounting), serta pengelolaan portal web dan database operasional.',
                    'Responsible for routine maintenance of laboratory PCs, practical software installations (Office & Zahir Accounting), and managing the web portal and operational databases.'
                  )}
                </p>
              </div>
            </div>

            {/* Entry 3: KSPM Career Progression */}
            <div className="exp-entry py-8 sm:py-10 flex items-start gap-4 sm:gap-6">
              <div className="exp-logo w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/[0.06] p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logos/kspm.avif"
                  alt="KSPM Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="exp-body flex-1 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  Kelompok Studi Pasar Modal (KSPM), Universitas Gunadarma
                </h3>

                <div className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5">
                  {t('Organisasi Mahasiswa', 'Student Organization')} <span className="text-slate-400 font-normal">· {t('Depok, Jawa Barat, Indonesia', 'Depok, West Java, Indonesia')}</span>
                </div>

                <div className="exp-timeline-nested relative pl-6 sm:pl-7 mt-5 space-y-7 before:absolute before:left-2 before:top-2 before:bottom-3 before:w-[2px] before:bg-blue-400/30">
                  <div className="relative">
                    <span className="exp-dot absolute -left-6 sm:-left-7 top-1.5 w-2.5 h-2.5 rounded-full bg-[#c5a059] ring-4 ring-[#171717]" />

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <h4 className="text-xs sm:text-sm font-semibold text-white">
                        Head of Asset Management
                      </h4>
                      <span className="text-[10px] font-mono text-[#0d0d0d] bg-[#c5a059] px-2 py-0.5 rounded-full font-bold">
                        {t('Dipromosikan', 'Promoted')}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 font-mono mt-1">
                      {t('Jun 2026 – Sekarang', 'Jun 2026 – Present')} <span className="text-slate-500">·</span> {t(`${tenureMonths} bln`, `${tenureMonths} mos`)} <span className="text-slate-500">·</span> {t('Depok, Jawa Barat', 'Depok, West Java')} <span className="text-slate-500">·</span> {t('Di Lokasi', 'On-site')}
                    </p>

                    <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed list-disc list-outside pl-4 sm:pl-5">
                      <li>{t('Pengelolaan kas treasury organisasi, pengawasan arus kas (cash flow), dan alokasi anggaran operasional kegiatan.', 'Managing organization treasury funds, monitoring cash flow, and allocating event operational budgets.')}</li>
                      <li>{t('Edukasi analisis portofolio ekuitas, diversifikasi aset, dan manajemen risiko bagi anggota divisi.', 'Educating division members on equity portfolio analysis, asset diversification, and risk management.')}</li>
                    </ul>
                  </div>

                  <div className="relative">
                    <span className="exp-dot absolute -left-6 sm:-left-7 top-1.5 w-2.5 h-2.5 rounded-full bg-slate-300 ring-4 ring-[#171717]" />

                    <h4 className="text-xs sm:text-sm font-semibold text-slate-100">
                      {t('Anggota Divisi', 'Member')}
                    </h4>

                    <p className="text-xs text-slate-400 font-mono mt-1">
                      {t('Mei 2026 – Jun 2026', 'May 2026 – Jun 2026')} <span className="text-slate-500">·</span> {t('2 bln', '2 mos')} <span className="text-slate-500">·</span> {t('Depok, Jawa Barat', 'Depok, West Java')} <span className="text-slate-500">·</span> {t('Di Lokasi', 'On-site')}
                    </p>

                    <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed list-disc list-outside pl-4 sm:pl-5">
                      <li>{t('Mempelajari fondasi analisis fundamental valuasi ekuitas (PBV, PER) serta metodologi evaluasi rasio keuangan.', 'Studied foundations of fundamental equity valuation (PBV, PER) and financial ratio evaluation methodologies.')}</li>
                      <li>{t('Riset berkala kondisi pasar makroekonomi dan analisis tren sebelum meraih promosi ke posisi Kepala Divisi.', 'Conducted periodic research on macroeconomic conditions and trend analysis before being promoted to Head of Asset Management.')}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
