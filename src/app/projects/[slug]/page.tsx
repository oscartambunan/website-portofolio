import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Code2,
  Download,
  ExternalLink,
} from 'lucide-react';
import { projects } from '@/data/projects';
import TechBadge from '@/components/ui/TechBadge';
import Button from '@/components/ui/Button';
import CodeSnippetCard from '@/components/ui/CodeSnippetCard';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: `${project.name} | Oscar Tambunan`,
    description: project.purpose,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Editorial full-width layout (RULES.md: w-full max-w-[1700px])
  if (project.articleSections && project.articleSections.length > 0) {
    const galleryImages =
      project.galleryImages && project.galleryImages.length > 0
        ? project.galleryImages.map((img) => ({
            url: img.url,
            alt: img.alt,
            tag: img.tag,
            id: img.sectionId || 'telemetry',
          }))
        : project.articleSections
            .filter((s) => Boolean(s.imageUrl))
            .map((s) => ({
              url: s.imageUrl as string,
              alt: s.imageAlt || s.title,
              tag: s.tag,
              id: s.id,
            }));

    return (
      <main className="min-h-screen bg-[#0c0c0f] text-slate-100">
        {/* Full-Width Article Hero Header */}
        <header className="border-b border-[rgba(255,255,255,0.12)] bg-[#050506]">
          <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-8 sm:py-12">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 hover:text-sky-300 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Karya &amp; Proyek
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                {(project.readingTime || project.publishedAt) && (
                  <div className="flex flex-wrap items-center gap-2.5 mb-3 text-xs text-slate-300">
                    {project.readingTime && (
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        {project.readingTime}
                      </span>
                    )}
                    {project.publishedAt && (
                      <span className="text-slate-400">· {project.publishedAt}</span>
                    )}
                  </div>
                )}

                <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
                  {project.name}
                </h1>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl mb-6">
                  {project.purpose}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <TechBadge key={tech} name={tech} variant="accent" />
                  ))}
                </div>

                {project.links.filter((link) => link.url).length > 0 && (
                  <div className="flex flex-wrap gap-3 pt-5">
                    {project.links
                      .filter((link) => link.url)
                      .map((link) => (
                        <Button
                          key={link.url}
                          href={link.url}
                          variant={link.type === 'live' ? 'primary' : 'outline'}
                          size="sm"
                          external={link.url.startsWith('http')}
                          icon={link.type === 'live' ? ExternalLink : Code2}
                        >
                          {link.label}
                        </Button>
                      ))}
                  </div>
                )}
              </div>

              {project.imageUrl && (
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[#111114] overflow-hidden shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.imageUrl}
                      alt={project.name}
                      decoding="async"
                      className="w-full h-auto aspect-[16/10] object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Full-Width Article Body */}
        <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-10 sm:py-14">
          {/* Quick Jump Table of Contents */}
          <nav
            aria-label="Daftar isi artikel"
            className="mb-10 pb-6 border-b border-[rgba(255,255,255,0.12)]"
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-3">
              Ringkasan Topik
            </div>
            <div className="flex flex-wrap gap-2">
              {project.articleSections.map((sec, idx) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.12)] bg-[#1f3750] hover:bg-[#111114] hover:border-sky-400/60 text-xs text-slate-200 hover:text-white transition-colors"
                >
                  <span className="tabular-nums text-slate-400">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{sec.tag}</span>
                </a>
              ))}
              {project.resources && project.resources.length > 0 && (
                <a
                  href="#downloads"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#3f6286] bg-[#111114] hover:bg-[#2c4b6b] text-xs text-sky-300 font-medium transition-colors"
                >
                  <Download className="w-3 h-3" />
                  <span>Semua Link Unduhan</span>
                </a>
              )}
            </div>
          </nav>

          {/* Overview & Architecture Flow */}
          {project.caseStudy.overview && (
            <section className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className="lg:col-span-7 space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Gambaran Umum &amp; Tujuan
                </h2>
                {project.caseStudy.overview.split('\n\n').map((para, i) => (
                  <p key={i} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
              {project.caseStudy.architecture && (
                <div className="lg:col-span-5 glass-panel rounded-xl p-5 space-y-3">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-300 mb-1.5">
                      Alur Arsitektur
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {project.caseStudy.architecture}
                    </p>
                  </div>
                  {project.caseStudy.problem && (
                    <div className="pt-3 border-t border-[rgba(255,255,255,0.12)]">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-300 mb-1.5">
                        Masalah yang Diselesaikan
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {project.caseStudy.problem}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Full-Width Alternating 2-Column Editorial Chapters (Kanan-Kiri) */}
          <div className="space-y-12 sm:space-y-16">
            {project.articleSections.map((section, idx) => {
              const imageOnLeft = idx % 2 === 1;
              return (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 pb-10 sm:pb-12 border-b border-[rgba(255,255,255,0.12)] last:border-b-0"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    <div
                      className={
                        section.imageUrl
                          ? `lg:col-span-7 ${imageOnLeft ? 'lg:order-2' : 'lg:order-1'}`
                          : 'lg:col-span-12'
                      }
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="tabular-nums text-xs font-bold text-sky-300 bg-[#111114] border border-[#3f6286] px-2 py-0.5 rounded">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                          {section.tag}
                        </span>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                        {section.title}
                      </h2>

                      <div className="space-y-3 mb-4">
                        {section.summary.split('\n\n').map((para, i) => (
                          <p
                            key={i}
                            className="text-sm sm:text-base text-slate-300 leading-relaxed"
                          >
                            {para}
                          </p>
                        ))}
                      </div>

                      <ul className="space-y-2 mb-2">
                        {section.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {section.codeSnippet && (
                        <CodeSnippetCard
                          title={section.codeSnippet.title}
                          language={section.codeSnippet.language}
                          code={section.codeSnippet.code}
                        />
                      )}
                    </div>

                    <div
                      className={
                        section.imageUrl
                          ? `lg:col-span-5 space-y-4 ${imageOnLeft ? 'lg:order-1' : 'lg:order-2'}`
                          : 'lg:col-span-12'
                      }
                    >
                      {section.imageUrl && (
                        <figure className="rounded-xl border border-[rgba(255,255,255,0.12)] bg-[#111114] overflow-hidden shadow-sm">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={section.imageUrl}
                            alt={section.imageAlt || section.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto aspect-[16/10] object-cover object-top"
                          />
                        </figure>
                      )}

                      {section.downloads && section.downloads.length > 0 && (
                        <div className="grid grid-cols-1 gap-3">
                          {section.downloads.map((dl) => (
                            <a
                              key={dl.url}
                              href={dl.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-start justify-between gap-3 rounded-xl border border-[rgba(255,255,255,0.12)] bg-[#1f3750] hover:bg-[#111114] hover:border-sky-400/60 p-3.5 transition-all"
                            >
                              <div className="min-w-0">
                                <div className="text-xs sm:text-sm font-semibold text-white group-hover:text-sky-300 transition-colors">
                                  {dl.label}
                                </div>
                                <div className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                                  {dl.description}
                                </div>
                              </div>
                              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-sky-300 shrink-0 mt-0.5 transition-colors" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* All Official Downloads & Resources Hub (4-Col Wide Grid) */}
          {project.resources && project.resources.length > 0 && (
            <section
              id="downloads"
              className="scroll-mt-24 mt-12 pt-10 border-t border-[rgba(255,255,255,0.12)]"
            >
              <div className="flex items-center gap-2 mb-2">
                <Download className="w-4 h-4 text-sky-300" />
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Pusat Unduhan &amp; Source Code Resmi
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mb-6">
                Kumpulan tautan resmi sistem operasi, hypervisor, cloud storage, dan alat DevOps yang digunakan pada arsitektur homelab ini.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {project.resources.map((res) => (
                  <a
                    key={res.name}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group glass-panel rounded-xl p-4 hover:border-sky-400/60 transition-all flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <span className="inline-block text-[10px] font-medium uppercase tracking-wider text-sky-300 mb-1">
                        {res.category}
                      </span>
                      <div className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                        {res.name}
                      </div>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                        {res.description}
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-sky-300 shrink-0 mt-1 transition-colors" />
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Dokumentasi Infrastruktur (Bottom 3x2 Full-Width Gallery) */}
          {galleryImages.length > 0 && (
            <section
              id="gallery-docs"
              className="scroll-mt-24 mt-12 pt-10 border-t border-[rgba(255,255,255,0.12)]"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                Dokumentasi Infrastruktur
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mb-6">
                Tangkapan layar asli seluruh layanan homelab yang berjalan di jaringan privat.
              </p>
              <div
                className={`grid grid-cols-1 gap-4 ${
                  galleryImages.length === 2
                    ? 'sm:grid-cols-2'
                    : 'sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {galleryImages.map((img) => (
                  <a
                    key={img.url}
                    href={`#${img.id}`}
                    className="group rounded-xl border border-[rgba(255,255,255,0.12)] bg-[#111114] overflow-hidden hover:border-sky-400/60 transition-all shadow-sm"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.url}
                        alt={img.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="px-3.5 py-2.5 border-t border-[rgba(255,255,255,0.12)] flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-white truncate">
                        {img.tag}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-300 shrink-0" />
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Back */}
          <div className="mt-14 pt-8 border-t border-[rgba(255,255,255,0.12)]">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-sky-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke semua karya &amp; proyek
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Full-Width Storytelling Layout for every standard project (Tentang Apa, Tujuan, Foto, Penjelasan & Detail Teknis)
  const cs = project.caseStudy;

  const techSections = [
    { title: 'Peran & Tanggung Jawab', content: cs.role },
    { title: 'Arsitektur & Alur Sistem', content: cs.architecture },
    { title: 'Implementasi Teknis', content: cs.implementation },
    { title: 'Pertimbangan Teknis', content: cs.technicalConsiderations },
    { title: 'Keamanan & Isolasi', content: cs.securityConsiderations },
    { title: 'Tantangan yang Dihadapi', content: cs.challenges },
    { title: 'Pelajaran yang Didapat', content: cs.lessonsLearned },
    { title: 'Hasil Akhir', content: cs.result },
  ].filter((section) => section.content !== null);

  return (
    <main className="min-h-screen bg-[#0c0c0f] text-slate-100">
      {/* Full-Width Hero */}
      <header className="border-b border-[rgba(255,255,255,0.12)] bg-[#050506]">
        <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-8 sm:py-12">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 hover:text-sky-300 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Karya &amp; Proyek
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {project.name}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {project.purpose}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <TechBadge key={tech} name={tech} variant="accent" />
                ))}
              </div>

              {project.links.filter((link) => link.url).length > 0 && (
                <div className="flex flex-wrap gap-3 pt-1">
                  {project.links
                    .filter((link) => link.url)
                    .map((link) => (
                      <Button
                        key={link.url}
                        href={link.url}
                        variant={link.type === 'live' ? 'primary' : 'outline'}
                        size="sm"
                        external={link.url.startsWith('http')}
                        icon={link.type === 'live' ? ExternalLink : Code2}
                      >
                        {link.label}
                      </Button>
                    ))}
                </div>
              )}
            </div>

            {project.imageUrl && (
              <div className="lg:col-span-6 rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[#111114] overflow-hidden shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.imageUrl}
                  alt={project.name}
                  decoding="async"
                  className="w-full h-auto aspect-[16/10] object-cover object-top"
                />
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Full-Width Story & Technical Breakdown */}
      <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-10 sm:py-16 space-y-12 sm:space-y-16">
        {/* Story: Tentang Apa & Tujuannya Apa */}
        {(cs.overview || cs.problem) && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pb-10 border-b border-[rgba(255,255,255,0.12)]">
            {cs.overview && (
              <article className="lg:col-span-6 glass-panel rounded-2xl p-6 sm:p-7">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-sky-300 mb-2">
                  01 · Tentang Proyek Ini
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                  Ini Proyek Tentang Apa?
                </h2>
                <div className="space-y-3">
                  {cs.overview.split('\n\n').map((para, i) => (
                    <p key={i} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </article>
            )}
            {cs.problem && (
              <article className="lg:col-span-6 glass-panel rounded-2xl p-6 sm:p-7">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-sky-300 mb-2">
                  02 · Tujuan &amp; Latar Belakang
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                  Tujuan &amp; Masalah yang Diselesaikan
                </h2>
                <div className="space-y-3">
                  {cs.problem.split('\n\n').map((para, i) => (
                    <p key={i} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </article>
            )}
          </section>
        )}

        {/* Foto & Penjelasan (Alternating / Side-by-Side) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-10 border-b border-[rgba(255,255,255,0.12)]">
          {project.imageUrl && (
            <figure className="lg:col-span-5 rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[#111114] overflow-hidden shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.imageUrl}
                alt={project.name}
                loading="lazy"
                decoding="async"
                className="w-full h-auto aspect-[16/10] object-cover object-top"
              />
            </figure>
          )}
          <div className={project.imageUrl ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-sky-300 mb-2">
              03 · Kontribusi &amp; Fitur Utama
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-4">
              Apa Saja yang Dibangun
            </h2>
            <ul className="space-y-2.5">
              {project.contributions.map((contribution) => (
                <li
                  key={contribution}
                  className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                  <span>{contribution}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Technical Breakdown Cards */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-6">
            Penjelasan Teknis &amp; Hasil
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {techSections.map((section, index) => (
              <article
                key={section.title}
                className="rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[#1f3750] p-6"
              >
                <div className="flex items-baseline gap-3 mb-2.5">
                  <span className="text-xs font-bold tabular-nums text-sky-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    {section.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {section.content}
                </p>
              </article>
            ))}
          </div>
        </section>

        <div className="pt-8 border-t border-[rgba(255,255,255,0.12)]">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-sky-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke semua karya &amp; proyek
          </Link>
        </div>
      </div>
    </main>
  );
}
