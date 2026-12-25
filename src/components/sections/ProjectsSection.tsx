'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Eye } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ProjectSummary } from '@/types';
import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection({ projects }: { projects: ProjectSummary[] }) {
  const { language, t } = useLanguage();
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Unique 3D perspective unfold + tactile eye-badge pop cascade
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: grid,
          start: 'top 84%',
          once: true,
        },
      });

      tl.fromTo(
        '.project-card-item',
        {
          opacity: 0,
          y: 52,
          rotateX: 22,
          scale: 0.9,
          transformPerspective: 1100,
          transformOrigin: 'center bottom',
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.78,
          stagger: { amount: 0.52, from: 'start' },
          ease: 'power3.out',
        }
      ).fromTo(
        '.project-eye-badge',
        { scale: 0, rotate: -65 },
        {
          scale: 1,
          rotate: 0,
          duration: 0.5,
          stagger: { amount: 0.45, from: 'start' },
          ease: 'back.out(2.2)',
        },
        '-=0.55'
      );
    }, grid);

    return () => ctx.revert();
  }, [projects.length]);

  return (
    <AnimatedSection
      id="projects"
      className="cv-auto py-20 sm:py-28 bg-[#0d0d0d] relative overflow-x-clip border-b border-white/[0.12]"
    >
      <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionHeading
          title={t('Karya & Proyek Terpilih', 'Selected Works')}
          subtitle={t(
            'Aplikasi full-stack, arsitektur DevOps, dan sistem self-hosted bare-metal.',
            'Full-stack applications, DevOps architecture, and bare-metal self-hosted systems.'
          )}
        />

        {/* 2 Columns on Mobile, 3 Columns on Desktop */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-7 items-stretch"
        >
          {projects.map((project) => {
            const title = (language === 'en' && project.nameEn ? project.nameEn : project.name)
              .split('(')[0]
              .trim();
            const purpose =
              language === 'en' && project.purposeEn ? project.purposeEn : project.purpose;
            const targetUrl = `/projects/${project.slug}`;

            return (
              <div key={project.slug} className="project-card-item h-full will-change-transform">
                <Link
                  href={targetUrl}
                  className="group relative flex flex-col h-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#0a0a0a] border-2 border-[#254b8c] hover:border-[#c5a059] shadow-[0_4px_0_#171717] sm:shadow-[0_6px_0_#171717] hover:shadow-[0_8px_0_#c5a059] hover:-translate-y-1.5 active:translate-y-0 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  {/* Top Visual Area + Floating Eye Button */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d0d0d] border-b-2 border-[#254b8c] group-hover:border-[#c5a059] transition-colors">
                    {project.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.imageUrl}
                        alt={title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-2 text-slate-400 text-[10px] sm:text-xs font-semibold text-center">
                        {title}
                      </div>
                    )}

                    {/* Floating Circular View Button */}
                    <span
                      aria-hidden="true"
                      className="project-eye-badge absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-[#c5a059] group-hover:bg-[#d8b774] border-2 border-[#0d0d0d] shadow-[2px_2px_0_#0d0d0d] text-[#0d0d0d] flex items-center justify-center transition-[transform,background-color] duration-300 group-hover:scale-110 group-hover:-rotate-6"
                    >
                      <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                    </span>
                  </div>

                  {/* Bottom Content Area */}
                  <div className="flex-1 flex flex-col justify-between p-3 sm:p-5 lg:p-6">
                    <div>
                      <h3 className="text-xs sm:text-base lg:text-lg font-extrabold uppercase tracking-tight text-[#c5a059] group-hover:text-[#d8b774] transition-colors mb-1.5 sm:mb-2 leading-snug line-clamp-2">
                        {title}
                      </h3>

                      <p className="text-[11px] sm:text-xs lg:text-sm text-slate-300 leading-relaxed line-clamp-2 sm:line-clamp-3">
                        {purpose}
                      </p>
                    </div>

                    {/* Subtle Tech Footer Line */}
                    <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-3.5 border-t border-blue-200/[0.12] flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-0.5 text-[9.5px] sm:text-[11px] font-mono text-slate-400">
                      {project.technologies.slice(0, 2).map((tech) => (
                        <span key={tech} className="text-blue-200/85 truncate max-w-full">
                          {tech}
                        </span>
                      ))}
                      {project.totalTechCount > 2 && (
                        <span className="text-slate-500">
                          +{project.totalTechCount - 2}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
