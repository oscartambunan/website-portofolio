'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile } from '@/data/profile';
import { useLanguage } from '@/context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const DASHBOARD_ICONS_CDN = 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons';

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: profile.linkedIn,
    icon: `${DASHBOARD_ICONS_CDN}/svg/linkedin.svg`,
  },
  {
    name: 'GitHub',
    href: profile.github || 'https://github.com/oscartambunan',
    icon: `${DASHBOARD_ICONS_CDN}/svg/github-light.svg`,
  },
  {
    name: 'Email',
    href: `mailto:${profile.email}`,
    icon: `${DASHBOARD_ICONS_CDN}/svg/gmail.svg`,
  },
  {
    name: 'Instagram',
    href: profile.instagram || 'https://instagram.com/oss_tam',
    icon: `${DASHBOARD_ICONS_CDN}/svg/instagram.svg`,
  },
];

export default function HeroSection() {
  const { t } = useLanguage();
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % 2);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const container = heroRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let played = false;

    const ctx = gsap.context(() => {
      gsap.set('.hero-portrait', {
        opacity: 0,
        clipPath: 'inset(100% 0% 0% 0%)',
        scale: 1.06,
      });
      gsap.set('.hero-line', {
        opacity: 0,
        y: 34,
        filter: 'blur(8px)',
      });
      gsap.set('.hero-role', {
        opacity: 0,
        y: 18,
        filter: 'blur(8px)',
      });
      gsap.set('.hero-bio', {
        opacity: 0,
        y: 20,
      });
      gsap.set('.hero-social', {
        opacity: 0,
        y: 14,
      });

      const playEntrance = () => {
        if (played) return;
        played = true;

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.to('.hero-portrait', {
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 0.9,
          ease: 'power4.out',
        })
          .to(
            '.hero-line',
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.72,
              stagger: 0.14,
            },
            '-=0.55'
          )
          .to(
            '.hero-role',
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.65,
            },
            '-=0.4'
          )
          .to(
            '.hero-bio',
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
            },
            '-=0.35'
          )
          .to(
            '.hero-social',
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.09,
            },
            '-=0.3'
          );
      };

      playEntrance();

      // Scroll-linked parallax handoff from Hero -> Infrastructure (desktop only)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        scrollTl
          .to('.hero-bg-parallax', { scale: 0.92, opacity: 0, ease: 'none' }, 0)
          .to(
            '.hero-text-parallax',
            { scale: 0.82, y: -24, opacity: 0, filter: 'blur(6px)', ease: 'none' },
            0
          )
          .to(
            '.hero-portrait-parallax',
            { scale: 0.78, y: -18, opacity: 0, filter: 'blur(4px)', ease: 'none' },
            0
          );
      });

      return () => mm.revert();
    }, container);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-x-clip bg-[#0d0d0d] border-b border-white/[0.1]"
    >
      {/* Subtle atmospheric skyline behind deep-blue scrim */}
      <div className="hero-bg-parallax absolute inset-0 z-0 overflow-hidden pointer-events-none select-none will-change-transform">
        <Image
          src="/images/wallpapers/wallpaper-section2.webp"
          alt="City Skyline Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-28 grayscale"
          unoptimized
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/78" />
      </div>

      {/* Hero Container */}
      <div className="relative z-10 w-full max-w-[1700px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center w-full py-4 sm:py-6">
          {/* Left Column */}
          <div className="hero-text-parallax order-2 lg:order-1 lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left will-change-transform">
            <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight text-white mb-3 leading-[1.08]">
              <span className="hero-line inline-block">
                {t('Halo, Saya', "Hi, I'm")}
              </span>{' '}
              <span className="hero-line text-[#c5a059] block sm:inline-block">
                Oscar Tambunan
              </span>
            </h1>

            <div className="hero-role min-h-[3rem] sm:min-h-[2.25rem] flex items-center justify-center lg:justify-start mb-4">
              <p
                key={roleIndex}
                className="text-base sm:text-xl font-medium text-white max-w-xl leading-snug animate-blurIn"
              >
                {roleIndex === 0 ? (
                  <>
                    Junior Full-Stack Developer{' '}
                    <span className="font-normal text-slate-300">
                      &amp; DevOps Engineer
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-medium text-white">Hamoraon</span>{' '}
                    <span className="text-[#c5a059] font-normal">-</span>{' '}
                    <span className="font-medium text-white">Hagabeon</span>{' '}
                    <span className="text-[#c5a059] font-normal">-</span>{' '}
                    <span className="font-medium text-white">Hasangapon</span>
                  </>
                )}
              </p>
            </div>

            <p className="hero-bio text-xs sm:text-sm md:text-[15px] text-slate-300 max-w-xl mb-8 leading-relaxed text-pretty">
              {t(
                'Mahasiswa Teknik Informatika di ',
                'Informatics Engineering student at '
              )}
              <span className="text-white font-semibold">Universitas Gunadarma</span>
              {t(
                ' yang bercita-cita menjadi DevOps Engineer. Terbiasa merancang, men-deploy, dan mengoperasikan aplikasi web produksi seperti Saring Opini, UGFields, RS Jiwa, Kerjain, Mertha, hingga Arumpuspa beserta API gateway dan ODC Server mandiri di atas Linux, Proxmox VE, Docker, Nginx, dan Cloudflare Zero-Trust.',
                ' aspiring to become a DevOps Engineer. Experienced in building, deploying, and operating production web apps such as Saring Opini, UGFields, RS Jiwa, Kerjain, Mertha, and Arumpuspa alongside custom API gateways and a self-hosted ODC Server on Linux, Proxmox VE, Docker, Nginx, and Cloudflare Zero-Trust.'
              )}
            </p>

            {/* Open hairline social links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 sm:gap-7 text-xs">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="hero-social inline-flex items-center gap-2 pb-1.5 border-b border-white/25 hover:border-[#c5a059] text-slate-200 hover:text-[#d8b774] transition-[color,border-color,transform] duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
                  aria-label={item.name}
                  title={item.name}
                >
                  <div className="w-4 h-4 flex items-center justify-center shrink-0 relative">
                    <Image
                      src={item.icon}
                      alt={item.name}
                      width={16}
                      height={16}
                      className="w-full h-full object-contain"
                      unoptimized
                    />
                  </div>
                  <span className="font-medium tracking-wide">{item.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Pure Borderless Portrait */}
          <div className="hero-portrait-parallax order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end will-change-transform">
            <div className="hero-portrait relative group w-full max-w-[230px] sm:max-w-[300px] lg:max-w-[360px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-[0_28px_70px_rgba(2,6,18,0.65)]">
                <Image
                  src="/images/profile/oscar-portrait.jpg"
                  alt="Oscar Victorious Putra Tambunan"
                  width={360}
                  height={450}
                  priority
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
