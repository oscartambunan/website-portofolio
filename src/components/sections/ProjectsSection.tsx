'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Eye, ArrowUpRight, ExternalLink } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ProjectSummary } from '@/types';
import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const TOP_SLUGS = [
  'ovpt-private-homelab-infrastructure',
  'saring-opini',
  'labamen-accounting-portal',
] as const;

interface RelatedLink {
  label: string;
  href: string;
  external?: boolean;
}

interface TopStoryContent {
  titleId: string;
  titleEn: string;
  paragraphsId: string[];
  paragraphsEn: string[];
  extraLinks?: RelatedLink[];
}

const TOP_STORIES: Partial<Record<(typeof TOP_SLUGS)[number], TopStoryContent>> = {
  'ovpt-private-homelab-infrastructure': {
    titleId: 'Homelab',
    titleEn: 'Homelab',
    paragraphsId: [
      'Saya merancang, membangun, dan mengoperasikan sendiri ekosistem server bare-metal sekaligus pusat kendali pribadi bernama ODC Server (odc.oscartambunan.my.id) dari nol tanpa menyewa VPS cloud komersial. Fondasinya berdiri di atas cluster virtualisasi dual-node Proxmox VE (PVE-01 & PVE-02) yang mengisolasi VM KVM dan container LXC untuk beban kerja 24/7. Hingga saat ini, sistem tersebut memantau 6 dari 6 node aktif (aaPanel, AdGuard, Beszel, Nextcloud, PVE-01, dan PVE-02) dengan total 332 service sistem berjalan dan rekor uptime mencapai 164 hari tanpa henti pada node Beszel serta PVE-02, 155 hari di AdGuard, dan 80 hari di aaPanel.',
      'Di dalam dashboard odc.oscartambunan.my.id, fitur Overview menyajikan pemantauan real-time berbasis Beszel (cache 10 detik) lengkap dengan metrik CPU, load average, RAM/disk pressure Top 5, trafik jaringan, suhu perangkat keras, peringatan otomatis (Top Firing Alerts), pendeteksi layanan turun (Services Down), tombol Global Maintenance Mode, dan command palette cepat (Ctrl+K). Selain itu, modul Service Launcher mengelola 17 layanan sekaligus dalam satu layar lengkap dengan pemantauan latensi HTTP (standar p95 < 500 ms), salin perintah SSH sekali klik, serta kontrol Log Reader per aplikasi.',
      'Untuk otomasi rilis produksi, fitur Deployments pada odc.oscartambunan.my.id menyediakan pipeline auto-deploy berbasis symlink lengkap dengan tombol Deploy Now, jeda sementara (Pause Auto), riwayat commit SHA, pembaca log build, serta fitur instant rollback lintas aplikasi. Dari 2 aplikasi yang sudah terhubung penuh ke pipeline auto-deploy (Portfolio Web dan Arumpuspa), sistem menyimpan 6 versi rilis siap pulih seketika tanpa downtime. Sementara itu, fitur Logs & Pengecualian IP menampilkan aliran Nginx access log dan event aplikasi secara langsung lengkap dengan geolokasi IP (GeoIP), filter sumber dan status HTTP, daftar whitelist/pengecualian IP, serta tombol Ignore untuk menyaring noise maupun mendeteksi percobaan pemindaian otomatis seperti probe /wp dari berbagai negara tanpa mengubah raw log asli Nginx.',
      'Pencapaian terbesar dari infrastruktur mandiri ini adalah mengoperasikan banyak website dan layanan produksi nyata dalam satu atap dengan efisiensi penuh: mulai dari portofolio oscartambunan.my.id, Saring Opini (platform AI anti-hoax), RS Jiwa Digital Clinic, UGFields SportArena, Arumpuspa, Pesona Tari, Realfoodku, hingga penyimpanan awan pribadi Nextcloud dan penyaring DNS jaringan lokal AdGuard Home. Di sisi keamanan, seluruh trafik publik (lebih dari 50 IP publik unik terpantau) dialirkan melalui Cloudflare Zero-Trust Tunnel terenkripsi tanpa membuka satu pun port masuk pada router rumah, sehingga membuktikan kemampuan end-to-end mulai dari perangkat keras fisik, virtualisasi, CI/CD, observabilitas, hingga keamanan produksi.',
    ],
    paragraphsEn: [
      'I designed, built, and self-operated a bare-metal server ecosystem alongside a custom command center called ODC Server (odc.oscartambunan.my.id) from the ground up without relying on paid cloud VPS providers. Its foundation runs on a dual-node Proxmox VE virtualization cluster (PVE-01 & PVE-02) isolating KVM virtual machines and LXC containers for 24/7 operation. Today it monitors 6 of 6 active nodes (aaPanel, AdGuard, Beszel, Nextcloud, PVE-01, and PVE-02), tracking 332 system services with continuous uptimes reaching 164 days on Beszel and PVE-02, 155 days on AdGuard, and 80 days on aaPanel.',
      'Inside odc.oscartambunan.my.id, the Overview console delivers real-time Beszel telemetry (10-second cache) covering CPU usage, load averages, Top 5 RAM/disk pressure, network throughput, hardware thermals, Top Firing Alerts, automatic Services Down detection, a Global Maintenance Mode toggle, and a quick Ctrl+K command palette. Alongside it, the built-in Service Launcher tracks 17 services in one view with live HTTP latency benchmarks (p95 < 500 ms), one-click SSH copy, and per-service Log Reader switches.',
      'For production delivery, the Deployments module powers an automated symlink deployment pipeline with Deploy Now, Pause Auto timers, commit SHA release history, live deploy logs, and instant cross-app rollback. Across 2 managed auto-deploy applications (Portfolio Web and Arumpuspa), 6 saved releases remain ready for zero-downtime recovery. Meanwhile, the Logs & IP Exclusion module streams live Nginx access logs and app events with GeoIP tracking, source and status filtering, 4 IP whitelist rules, and one-click Ignore controls to filter automated bots and probes such as /wp scans from multiple countries without altering Nginx raw logs.',
      'The core achievement of owning this self-hosted infrastructure is running multiple live production web applications under one roof at minimal cost: oscartambunan.my.id, Saring Opini (AI anti-hoax platform), RS Jiwa Digital Clinic, UGFields SportArena, Arumpuspa, Pesona Tari, Realfoodku, plus private Nextcloud storage and AdGuard Home DNS filtering. Every external request (50+ unique public IPs monitored) enters strictly through encrypted Cloudflare Zero-Trust Tunnels with zero open inbound router ports, proving end-to-end ownership from bare-metal hardware and virtualization to CI/CD, observability, and production security.',
    ],
    extraLinks: [
      { label: 'odc.oscartambunan.my.id', href: 'https://odc.oscartambunan.my.id', external: true },
      { label: 'oscartambunan.my.id', href: 'https://oscartambunan.my.id', external: true },
      { label: 'rs-jiwa.oscartambunan.my.id', href: 'https://rs-jiwa.oscartambunan.my.id', external: true },
      { label: 'ugfields.oscartambunan.my.id', href: 'https://ugfields.oscartambunan.my.id', external: true },
    ],
  },
  'saring-opini': {
    titleId: 'Saring Opini',
    titleEn: 'Saring Opini',
    paragraphsId: [
      'Saring Opini adalah platform verifikasi berita dan pesan berantai anti-hoax berbasis AI yang berhasil meraih Juara 2 Software Development pada kompetisi KOMPRES 16 Prodi Teknik Informatika Universitas Gunadarma. Aplikasi ini dirancang untuk membantu masyarakat memvalidasi klaim viral secara cepat, objektif, dan transparan.',
      'Di sisi teknis, sistem memadukan analisis multi-sumber AI dengan arsitektur stateless tanpa database sehingga setiap permintaan verifikasi diproses secara real-time melalui Server-Sent Events (SSE) streaming tanpa menyimpan riwayat sensitif pengguna. Setiap klaim dipecah, dicocokkan terhadap sumber kredibel, lalu disajikan dalam ringkasan terstruktur lengkap dengan tingkat kepercayaan dan rujukan bukti.',
      'Seluruh aplikasi dibangun menggunakan Next.js 16 dan TypeScript Strict dengan fokus pada kecepatan respons, keamanan input sisi server, serta antarmuka yang bersih dan mudah dipahami di perangkat mobile maupun desktop. Kini Saring Opini berjalan stabil sebagai layanan produksi aktif di atas infrastruktur server mandiri.',
    ],
    paragraphsEn: [
      'Saring Opini is an AI-powered news verification and anti-hoax platform that won 2nd Place in Software Development at KOMPRES 16, Universitas Gunadarma. It is built to help everyday users validate viral claims quickly, objectively, and transparently.',
      'Technically, the platform combines multi-source AI analysis with a stateless zero-database architecture. Every verification request streams in real time via Server-Sent Events (SSE) without retaining sensitive user history, breaking down each claim against credible sources with structured confidence scores and cited evidence.',
      'Engineered with Next.js 16 and strict TypeScript, the app prioritizes low-latency streaming, server-side input protection, and a clear reading experience across mobile and desktop. Saring Opini runs continuously in production on self-hosted infrastructure.',
    ],
  },
  'labamen-accounting-portal': {
    titleId: 'Lab. Akuntansi Menengah',
    titleEn: 'Intermediate Accounting Lab',
    paragraphsId: [
      'Merancang dan memelihara ekosistem web terpadu untuk Laboratorium Akuntansi Menengah Universitas Gunadarma yang digunakan secara aktif oleh mahasiswa, asisten, dan staf pengajar. Ekosistem ini menyatukan portal publik mahasiswa (ak-menengah.com), dashboard admin internal berbasis PHP dan MySQL, serta layanan API Media Gateway terpisah.',
      'Portal publik menyediakan akses cepat terhadap jadwal praktikum, modul pembelajaran, pengumuman resmi, dan informasi kegiatan laboratorium. Sementara itu, dashboard admin internal mempermudah pengelolaan konten, data praktikum, dan alur administrasi operasional secara terpusat dengan kontrol hak akses yang rapi.',
      'Di luar pengembangan perangkat lunak, saya juga bertanggung jawab langsung atas operasional teknis laboratorium sehari-hari, termasuk pemeliharaan rutin PC praktikum, instalasi serta pembaruan software akademik (Office & Zahir Accounting), dan menjaga kestabilan database produksi agar seluruh sesi praktikum berjalan lancar tanpa hambatan.',
    ],
    paragraphsEn: [
      'Designed and maintained an integrated web ecosystem for the Intermediate Accounting Laboratory at Universitas Gunadarma, serving students, teaching assistants, and staff. The platform unifies the public student portal (ak-menengah.com), an internal PHP and MySQL admin dashboard, and a dedicated Media Gateway API service.',
      'The public portal streamlines access to practicum schedules, learning modules, official announcements, and lab updates, while the internal dashboard centralizes content publishing, practicum records, and day-to-day operational workflows with role-based access control.',
      'Beyond software engineering, I also oversee daily lab IT operations including routine PC maintenance, academic software deployments (Office & Zahir Accounting), and production database reliability to keep every practicum session running smoothly.',
    ],
    extraLinks: [
      { label: 'ak-menengah.com', href: 'https://www.ak-menengah.com/', external: true },
    ],
  },
};

function TopProjectRow({
  project,
  index,
}: {
  project: ProjectSummary;
  index: number;
}) {
  const { language, t } = useLanguage();
  const story = TOP_STORIES[project.slug as (typeof TOP_SLUGS)[number]];

  const defaultTitle = (language === 'en' && project.nameEn ? project.nameEn : project.name)
    .split('(')[0]
    .trim();
  const title = story ? (language === 'en' ? story.titleEn : story.titleId) : defaultTitle;

  const paragraphs = story
    ? language === 'en'
      ? story.paragraphsEn
      : story.paragraphsId
    : (language === 'en'
      ? project.overviewEn || project.purposeEn || project.purpose
      : project.overview || project.purpose
    )
      .split('\n\n')
      .filter(Boolean);

  const targetUrl = `/projects/${project.slug}`;
  const rank = String(index + 1).padStart(2, '0');
  const isImageRight = index % 2 === 1;

  const thumbs =
    project.galleryUrls && project.galleryUrls.length > 0
      ? project.galleryUrls
      : project.imageUrl
        ? [project.imageUrl]
        : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rowRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: '120px 0px', threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (thumbs.length <= 1 || isPaused || !isInView) return;
    const timer = setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => (prev + 1) % thumbs.length);
      }
    }, 3500);
    return () => clearInterval(timer);
  }, [thumbs.length, isPaused, isInView]);

  const activeImg = thumbs[activeIndex] || thumbs[0] || '';

  // Merge internal case-study link + project links + extra ODC links cleanly
  const relatedLinks: RelatedLink[] = [
    ...(project.links?.map((l) => ({
      label: l.label,
      href: l.url,
      external: l.url.startsWith('http'),
    })) ?? []),
    ...(story?.extraLinks ?? []),
  ];
  const seenHref = new Set<string>();
  const uniqueLinks = relatedLinks.filter((l) => {
    if (seenHref.has(l.href)) return false;
    seenHref.add(l.href);
    return true;
  });

  return (
    <div ref={rowRef} className="top-project-item grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start pb-16 sm:pb-24 border-b border-white/[0.12] last:border-b-0 last:pb-0">
      {/* STICKY Photo + Interactive Preview Thumbnails (alternates LEFT / RIGHT / LEFT) */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className={`lg:col-span-6 lg:sticky lg:top-24 space-y-4 ${isImageRight ? 'lg:order-2' : 'lg:order-1'
          }`}
      >
        <Link
          href={targetUrl}
          className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#111114] border-2 border-[#254b8c]/70 hover:border-[#c5a059] shadow-[0_16px_44px_rgba(0,0,0,0.5)] transition-colors duration-300 block"
        >
          {thumbs.length > 0 ? (
            thumbs.map((url, idx) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={url}
                src={url}
                alt={`${title} ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover object-top transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${url === activeImg
                  ? 'opacity-100 scale-100 group-hover:scale-[1.03]'
                  : 'opacity-0 scale-105 pointer-events-none'
                  }`}
              />
            ))
          ) : (
            <div className="w-full h-full flex items-center justify-center p-4 text-slate-400 text-sm font-semibold">
              {title}
            </div>
          )}

          <span
            aria-hidden="true"
            className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#c5a059] group-hover:bg-[#d8b774] border-2 border-[#0d0d0d] shadow-[2px_2px_0_#0d0d0d] text-[#0d0d0d] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
          >
            <Eye className="w-4 h-4 stroke-[2.5]" />
          </span>
        </Link>

        {/* Small Interactive Gallery Previews Under Main Photo (LEFT side) */}
        {thumbs.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {thumbs.map((url, tIdx) => {
              const isSelected = activeImg === url;
              return (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActiveIndex(tIdx)}
                  onMouseEnter={() => setActiveIndex(tIdx)}
                  aria-label={`${title} preview ${tIdx + 1}`}
                  className={`w-16 sm:w-20 aspect-[16/10] rounded-lg overflow-hidden border transition-all duration-200 cursor-pointer bg-[#111114] ${isSelected
                    ? 'border-[#c5a059] ring-1 ring-[#c5a059]/60 scale-[1.04]'
                    : 'border-white/[0.14] opacity-65 hover:opacity-100 hover:border-white/40'
                    }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={`${title} ${tIdx + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Scrolling Story Content (top-aligned flush with image top edge) */}
      <div
        className={`lg:col-span-6 lg:pb-12 space-y-6 ${isImageRight ? 'lg:order-1' : 'lg:order-2'
          }`}
      >
        <div className="top-story-head">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#c5a059] tabular-nums leading-none">
              {rank}
            </span>
            <span className="h-px w-8 bg-[#c5a059]/60" aria-hidden="true" />
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400">
              Top {index + 1}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-white hover:text-[#d8b774] transition-colors leading-tight">
            <Link href={targetUrl} className="hover:underline">
              {title}
            </Link>
          </h3>
        </div>

        {/* Substantial Story Paragraphs */}
        <div className="space-y-4 sm:space-y-5">
          {paragraphs.map((para, pIdx) => (
            <p
              key={pIdx}
              className="top-story-para text-xs sm:text-sm lg:text-[15px] text-slate-300 leading-relaxed text-justify"
            >
              {para}
            </p>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="top-story-para flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-2 text-[11px] font-mono text-slate-400 border-t border-white/[0.1]">
          {project.technologies.map((tech) => (
            <span key={tech} className="text-slate-300">
              {tech}
            </span>
          ))}
        </div>

        {/* Related Links */}
        <div className="top-story-para pt-2 space-y-3">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#c5a059]">
            {t('Tautan Terkait', 'Related Links')}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
            <Link
              href={targetUrl}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-[#d8b774] border-b border-[#c5a059] pb-0.5 transition-colors"
            >
              <span>{t('Baca Dokumentasi Lengkap', 'Read Full Case Study')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {uniqueLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-300 hover:text-[#d8b774] border-b border-white/20 hover:border-[#d8b774] pb-0.5 transition-colors"
              >
                <span>{link.label}</span>
                {link.external && <ExternalLink className="w-3 h-3 opacity-75" />}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection({ projects }: { projects: ProjectSummary[] }) {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);

  const projectMap = new Map(projects.map((p) => [p.slug, p]));
  const topProjects = TOP_SLUGS.map((slug) => projectMap.get(slug)).filter(
    (p): p is ProjectSummary => Boolean(p)
  );
  const topSlugSet = new Set<string>(TOP_SLUGS);
  const otherProjects = projects.filter((p) => !topSlugSet.has(p.slug));

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Smooth individual reveals for each paragraph/block as user scrolls beside sticky photo
      const rows = gsap.utils.toArray<HTMLElement>('.top-project-item');
      rows.forEach((row) => {
        const head = row.querySelector('.top-story-head');
        if (head) {
          gsap.fromTo(
            head,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: head,
                start: 'top 86%',
                once: true,
              },
            }
          );
        }

        const paras = row.querySelectorAll('.top-story-para');
        paras.forEach((p) => {
          gsap.fromTo(
            p,
            { opacity: 0, y: 28, filter: 'blur(5px)' },
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: p,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });
      });

      // Many More: 3D perspective unfold cascade
      const moreGrid = root.querySelector('.more-projects-grid');
      if (moreGrid) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: moreGrid,
            start: 'top 85%',
            once: true,
          },
        });

        tl.fromTo(
          '.project-card-item',
          {
            opacity: 0,
            y: 44,
            rotateX: 18,
            scale: 0.92,
            transformPerspective: 1100,
            transformOrigin: 'center bottom',
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.72,
            stagger: { amount: 0.42, from: 'start' },
            ease: 'power3.out',
          }
        ).fromTo(
          '.project-eye-badge',
          { scale: 0, rotate: -65 },
          {
            scale: 1,
            rotate: 0,
            duration: 0.45,
            stagger: { amount: 0.35, from: 'start' },
            ease: 'back.out(2.2)',
          },
          '-=0.45'
        );
        const moreWrap = root.querySelector('.more-projects-wrap');
        if (moreWrap && window.matchMedia('(min-width: 1024px)').matches) {
          gsap.to(moreWrap, {
            scale: 0.94,
            y: -28,
            opacity: 0.45,
            filter: 'blur(3px)',
            ease: 'none',
            scrollTrigger: {
              trigger: moreWrap,
              start: 'bottom 88%',
              end: 'bottom 18%',
              scrub: 0.6,
            },
          });
        }
      }
    }, root);

    return () => ctx.revert();
  }, [projects.length]);

  return (
    <AnimatedSection
      id="projects"
      className="cv-auto py-20 sm:py-28 bg-[#0d0d0d] relative overflow-x-clip border-b border-white/[0.12]"
    >
      <div ref={sectionRef} className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionHeading
          title={t('Karya & Proyek Terpilih', 'Selected Works')}
          subtitle={t(
            'Aplikasi full-stack, arsitektur DevOps, dan sistem self-hosted bare-metal.',
            'Full-stack applications, DevOps architecture, and bare-metal self-hosted systems.'
          )}
        />

        {/* TOP 3 STICKY-LEFT PHOTO + SCROLLING-RIGHT STORY */}
        <div className="space-y-16 sm:space-y-24 lg:space-y-28 mb-20 sm:mb-28">
          {topProjects.map((project, idx) => (
            <TopProjectRow key={project.slug} project={project} index={idx} />
          ))}
        </div>

        {/* MANY MORE */}
        {otherProjects.length > 0 && (
          <div className="more-projects-wrap will-change-transform origin-top">
            <SectionHeading
              title={t('Many More', 'Many More')}
              subtitle={t(
                `${String(otherProjects.length).padStart(2, '0')} proyek lainnya yang pernah dibangun.`,
                `${String(otherProjects.length).padStart(2, '0')} additional projects built.`
              )}
              className="mb-7 sm:mb-9"
            />

            <div className="more-projects-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 items-stretch">
              {otherProjects.map((project) => {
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
                      className="group relative flex flex-col h-full rounded-xl overflow-hidden bg-[#0a0a0a] border border-[#254b8c] hover:border-[#c5a059] shadow-[0_3px_0_#171717] hover:shadow-[0_6px_0_#c5a059] hover:-translate-y-1 active:translate-y-0 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d0d0d] border-b border-[#254b8c] group-hover:border-[#c5a059] transition-colors">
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
                          <div className="w-full h-full flex items-center justify-center p-2 text-slate-400 text-[10px] font-semibold text-center">
                            {title}
                          </div>
                        )}

                        <span
                          aria-hidden="true"
                          className="project-eye-badge absolute top-2 right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#c5a059] group-hover:bg-[#d8b774] border-2 border-[#0d0d0d] shadow-[1.5px_1.5px_0_#0d0d0d] text-[#0d0d0d] flex items-center justify-center transition-[transform,background-color] duration-300 group-hover:scale-110 group-hover:-rotate-6"
                        >
                          <Eye className="w-3.5 h-3.5 stroke-[2.5]" />
                        </span>
                      </div>

                      <div className="flex-1 flex flex-col justify-between p-3 sm:p-4">
                        <div>
                          <h4 className="text-[11px] sm:text-xs lg:text-sm font-extrabold uppercase tracking-tight text-[#c5a059] group-hover:text-[#d8b774] transition-colors mb-1 leading-snug line-clamp-2">
                            {title}
                          </h4>

                          <p className="text-[10.5px] sm:text-xs text-slate-300 leading-relaxed line-clamp-2">
                            {purpose}
                          </p>
                        </div>

                        <div className="mt-2.5 pt-2 border-t border-white/[0.1] flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[9.5px] sm:text-[10px] font-mono text-slate-400">
                          {project.technologies.slice(0, 2).map((tech) => (
                            <span key={tech} className="text-slate-300 truncate max-w-full">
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
        )}
      </div>
    </AnimatedSection>
  );
}
