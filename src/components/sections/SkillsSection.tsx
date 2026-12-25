'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

// Base CDN for Dashboard Icons (via MCP: dashboard-icons)
const CDN = 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons';

interface SkillItem {
  name: string;
  role: string;
  desc: string;
  icon: string;
  invertOnDark?: boolean;
}

interface CapabilityGroup {
  category: string;
  skills: SkillItem[];
}

const CAPABILITIES_LEFT: CapabilityGroup[] = [
  {
    category: 'FRONTEND',
    skills: [
      {
        name: 'HTML5',
        role: 'Markup & Struktur Semantik',
        desc: 'Membangun arsitektur dokumen web modern yang semantik, aksesibel, dan teroptimasi SEO.',
        icon: `${CDN}/svg/html.svg`,
      },
      {
        name: 'CSS3',
        role: 'Styling & Desain Responsif',
        desc: 'Mengatur tata letak antarmuka responsif Flexbox/Grid, efek visual modern, dan transisi.',
        icon: `${CDN}/svg/css.svg`,
      },
      {
        name: 'JavaScript',
        role: 'Logika & Interaktivitas Web',
        desc: 'Menangani logika interaktif sisi klien, manipulasi DOM dinamis, dan asynchronous API.',
        icon: `${CDN}/svg/javascript.svg`,
      },
      {
        name: 'TypeScript',
        role: 'Static Typing Enterprise',
        desc: 'Mencegah bug saat runtime dan mempermudah skalabilitas kode dengan sistem pengetikan ketat.',
        icon: `${CDN}/svg/typescript.svg`,
      },
      {
        name: 'React 19',
        role: 'Komponen Antarmuka Reaktif',
        desc: 'Membangun UI modular dengan rendering performa tinggi, hooks, dan state management efisien.',
        icon: `${CDN}/svg/reactjs.svg`,
      },
      {
        name: 'Next.js 16',
        role: 'Full-Stack React Framework',
        desc: 'Framework produksi dengan App Router, Server Components, SSR/SSG, dan routing terintegrasi.',
        icon: `${CDN}/svg/nextjs-light.svg`,
      },
      {
        name: 'Tailwind CSS',
        role: 'Utility-First Styling',
        desc: 'Mempercepat perancangan desain antarmuka bersih dan konsisten berbasis design token.',
        icon: `${CDN}/svg/tailwind.svg`,
      },
      {
        name: 'Framer Motion',
        role: 'Animation Engine',
        desc: 'Menciptakan animasi interaktif deklaratif, transisi halaman, dan micro-interaction yang mulus.',
        icon: `${CDN}/svg/framer.svg`,
        invertOnDark: true,
      },
    ],
  },
  {
    category: 'DATABASE',
    skills: [
      {
        name: 'PostgreSQL',
        role: 'Relational Database (ACID)',
        desc: 'Database relasional enterprise open-source untuk kueri kompleks dan integritas data tinggi.',
        icon: `${CDN}/svg/postgresql.svg`,
      },
      {
        name: 'Supabase',
        role: 'Backend-as-a-Service',
        desc: 'Platform BaaS berbasis PostgreSQL dengan autentikasi instan, API real-time, dan storage aman.',
        icon: `${CDN}/svg/supabase.svg`,
      },
      {
        name: 'MySQL',
        role: 'Relational Database Management',
        desc: 'Database relasional terpercaya untuk pengelolaan data terstruktur pada aplikasi produksi.',
        icon: `${CDN}/svg/mysql.svg`,
      },
      {
        name: 'MariaDB',
        role: 'High-Performance RDBMS',
        desc: 'Sistem manajemen basis data relasional cepat dan tangguh, kompatibel penuh dengan MySQL.',
        icon: `${CDN}/svg/mariadb.svg`,
      },
    ],
  },
  {
    category: 'TOOLS & PLATFORM',
    skills: [
      {
        name: 'Git',
        role: 'Version Control System',
        desc: 'Melacak riwayat perubahan kode, branching aman, dan kolaborasi tim terdistribusi.',
        icon: `${CDN}/svg/git.svg`,
      },
      {
        name: 'GitHub',
        role: 'DevOps & Repositori Terpusat',
        desc: 'Platform hosting repositori Git, kolaborasi kode tim, issue tracking, dan automasi CI/CD.',
        icon: `${CDN}/svg/github-light.svg`,
      },
      {
        name: 'Nginx',
        role: 'Web Server & Reverse Proxy',
        desc: 'Menangani reverse proxy, load balancing, kompresi aset statis, dan terminasi SSL/TLS.',
        icon: `${CDN}/svg/nginx.svg`,
      },
      {
        name: 'aaPanel LEMP',
        role: 'Server Management Panel',
        desc: 'Panel kontrol Linux untuk mengelola stack Nginx, PHP, MySQL, database, dan servis PM2.',
        icon: `${CDN}/png/aapanel.png`,
      },
    ],
  },
];

const CAPABILITIES_RIGHT: CapabilityGroup[] = [
  {
    category: 'NETWORK',
    skills: [
      {
        name: 'Proxmox VE',
        role: 'Hypervisor Virtualisasi Bare-Metal',
        desc: 'Platform virtualisasi bare-metal untuk orkestrasi mesin virtual KVM dan kontainer LXC terisolasi.',
        icon: `${CDN}/svg/proxmox.svg`,
      },
      {
        name: 'Linux System Admin',
        role: 'Administrasi Server Linux',
        desc: 'Pemeliharaan kernel OS Linux, manajemen izin hak akses, servis daemon, dan automasi sistem.',
        icon: `${CDN}/svg/linux.svg`,
      },
      {
        name: 'Ubuntu Server',
        role: 'Distribusi Linux Produksi',
        desc: 'OS server andalan untuk lingkungan deployment aplikasi produksi yang stabil dan aman.',
        icon: `${CDN}/svg/ubuntu-linux.svg`,
      },
      {
        name: 'Debian Linux',
        role: 'Sistem Operasi Rock-Solid',
        desc: 'Distribusi Linux dengan stabilitas maksimal untuk infrastruktur server krusial mandiri.',
        icon: `${CDN}/svg/debian-linux.svg`,
      },
      {
        name: 'Docker',
        role: 'Kontainerisasi Aplikasi',
        desc: 'Mengemas aplikasi dan dependensinya ke dalam kontainer ringan yang konsisten di mana saja.',
        icon: `${CDN}/svg/docker.svg`,
        invertOnDark: true,
      },
      {
        name: 'KVM / QEMU',
        role: 'Hardware Virtualization',
        desc: 'Teknologi virtualisasi tingkat kernel untuk menjalankan virtual machine mandiri di server.',
        icon: `${CDN}/svg/qemu.svg`,
      },
      {
        name: 'Cloudflare Tunnels',
        role: 'Zero-Trust Secure Networking',
        desc: 'Koneksi tunnel terenkripsi untuk mempublikasikan layanan lokal tanpa membuka port router.',
        icon: `${CDN}/svg/cloudflared.svg`,
      },
      {
        name: 'AdGuard Home',
        role: 'Network-Wide DNS Filter',
        desc: 'DNS server lokal untuk pemblokiran iklan, pelacak malware, dan pengawasan jaringan.',
        icon: `${CDN}/svg/adguard-home.svg`,
      },
      {
        name: 'Nextcloud',
        role: 'Private Cloud Storage',
        desc: 'Solusi cloud pribadi mandiri untuk sinkronisasi file, backup data, dan kolaborasi terproteksi.',
        icon: `${CDN}/svg/nextcloud.svg`,
      },
    ],
  },
  {
    category: 'BACKEND',
    skills: [
      {
        name: 'Python',
        role: 'Scripting & Automasi Backend',
        desc: 'Bahasa pemrograman untuk automasi server, scripting infrastruktur, dan pemrosesan data.',
        icon: `${CDN}/svg/python.svg`,
      },
      {
        name: 'PHP',
        role: 'Server-Side Programming',
        desc: 'Pemrosesan logika bisnis server, autentikasi sesi, dan manajemen database relasional.',
        icon: `${CDN}/svg/php.svg`,
      },
      {
        name: 'Node.js',
        role: 'JavaScript Runtime Engine',
        desc: 'Runtime asynchronous non-blocking untuk API backend cepat dan tooling web modern.',
        icon: `${CDN}/svg/nodejs.svg`,
      },
      {
        name: 'Go (Golang)',
        role: 'High-Concurrency Backend',
        desc: 'Bahasa kompilasi efisien dan cepat untuk microservices dan pemrosesan paralel tinggi.',
        icon: `${CDN}/svg/golang.svg`,
      },
      {
        name: 'Bash / Shell',
        role: 'Shell Automation Script',
        desc: 'Automasi perintah baris perintah Linux untuk jadwal backup rutin dan provisioning server.',
        icon: `${CDN}/svg/shell-light.svg`,
      },
    ],
  },
];

function SkillIconButton({
  skill,
  isSelected,
  onClick,
}: {
  skill: SkillItem;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${skill.name} - Klik untuk penjelasan fungsi`}
      aria-expanded={isSelected}
      title={`${skill.name} (Klik untuk info)`}
      className={`skill-icon-item h-12 sm:h-13 min-w-[54px] sm:min-w-[62px] px-3 rounded-xl border flex items-center justify-center transition-[transform,background-color,border-color] duration-200 group cursor-pointer active:scale-95 ${isSelected
        ? 'border-[#c5a059] bg-[#171717] -translate-y-0.5 shadow-[0_6px_18px_rgba(212,175,55,0.16)]'
        : 'border-transparent bg-transparent hover:bg-blue-500/[0.08] hover:border-blue-300/25 hover:-translate-y-0.5'
        }`}
    >
      <div
        className={`w-6 h-6 sm:w-6.5 sm:h-6.5 flex items-center justify-center transition-transform duration-200 relative ${isSelected ? 'scale-110' : 'group-hover:scale-110'
          }`}
      >
        <Image
          src={skill.icon}
          alt={skill.name}
          width={26}
          height={26}
          className={`w-full h-full object-contain ${skill.invertOnDark ? 'brightness-0 invert opacity-90' : ''
            }`}
          unoptimized
        />
      </div>
    </button>
  );
}

function CapabilityRow({
  group,
  selectedSkill,
  onSelectSkill,
}: {
  group: CapabilityGroup;
  delay?: number;
  selectedSkill: SkillItem | null;
  onSelectSkill: (skill: SkillItem | null) => void;
}) {
  const isRowActive = group.skills.some((s) => s.name === selectedSkill?.name);

  return (
    <div
      key={group.category}
      className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6 pb-8 border-b border-blue-200/[0.1] last:border-b-0 last:pb-0"
    >
      {/* Category Title */}
      <div className="w-full sm:w-32 lg:w-36 shrink-0 pt-2">
        <h3 className="text-xs sm:text-sm font-bold text-white tracking-wider uppercase">
          {group.category}
        </h3>
      </div>

      {/* Right Column: Icon Grid + Animated Dropdown Card */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 p-1">
          {group.skills.map((skill) => {
            const isSelected = selectedSkill?.name === skill.name;
            return (
              <SkillIconButton
                key={skill.name}
                skill={skill}
                isSelected={isSelected}
                onClick={() => onSelectSkill(isSelected ? null : skill)}
              />
            );
          })}
        </div>

        {/* Dropdown Description Card */}
        {isRowActive && selectedSkill && (
          <div
            key={selectedSkill.name}
            className="overflow-hidden mt-3 animate-blurIn"
          >
            <div className="rounded-xl bg-[#171717] border-l-2 border-[#c5a059] p-4 relative shadow-[0_10px_28px_rgba(2,6,18,0.45)]">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#0d0d0d] border border-white/[0.1] p-1.5 flex items-center justify-center shrink-0">
                    <Image
                      src={selectedSkill.icon}
                      alt={selectedSkill.name}
                      width={22}
                      height={22}
                      className={`w-full h-full object-contain ${selectedSkill.invertOnDark ? 'brightness-0 invert opacity-95' : ''
                        }`}
                      unoptimized
                    />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white tracking-tight leading-snug">
                      {selectedSkill.name}
                    </h4>
                    <span className="text-[10px] font-mono font-medium text-[#d8b774]">
                      {selectedSkill.role}
                    </span>
                  </div>
                </div>

                {/* Tombol X (Close) */}
                <button
                  type="button"
                  onClick={() => onSelectSkill(null)}
                  aria-label="Tutup penjelasan"
                  className="w-6 h-6 rounded-md bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5 text-white" />
                </button>
              </div>

              {/* Penjelasan Singkat Fungsi */}
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed mt-2.5 pt-2.5 border-t border-white/15">
                {selectedSkill.desc}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const { t } = useLanguage();
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-icon-item',
        { opacity: 0, y: 18, scale: 0.82 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.035,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: grid,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <AnimatedSection
      id="skills"
      className="cv-auto py-20 sm:py-28 bg-transparent relative overflow-x-clip font-sans border-b border-blue-200/[0.08]"
    >
      <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        <SectionHeading
          title={t('Kemampuan & Keahlian', 'Capabilities')}
          subtitle={t(
            'Teknologi modern, framework web, basis data, dan arsitektur sistem komputasi.',
            'Modern technologies, web frameworks, databases, and computing systems architecture.'
          )}
        />

        {/* Open Canvas 2-Column (Zero Wrapper Cards!) Slide in from left & right */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-20 items-start"
        >
          {/* Left column slides in from LEFT */}
          <div
            data-anim="slide-left"
            style={{ '--anim-delay': '160ms' } as React.CSSProperties}
            className="space-y-8 sm:space-y-10"
          >
            {CAPABILITIES_LEFT.map((group, idx) => (
              <CapabilityRow
                key={group.category}
                group={group}
                delay={idx * 0.08}
                selectedSkill={selectedSkill}
                onSelectSkill={setSelectedSkill}
              />
            ))}
          </div>

          {/* Right column slides in from RIGHT */}
          <div
            data-anim="slide-right"
            style={{ '--anim-delay': '260ms' } as React.CSSProperties}
            className="space-y-8 sm:space-y-10"
          >
            {CAPABILITIES_RIGHT.map((group, idx) => (
              <CapabilityRow
                key={group.category}
                group={group}
                delay={idx * 0.08}
                selectedSkill={selectedSkill}
                onSelectSkill={setSelectedSkill}
              />
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
