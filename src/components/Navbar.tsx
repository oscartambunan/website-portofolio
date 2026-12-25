'use client';

import { useState, useEffect, useRef } from 'react';
import { Menu, Download } from 'lucide-react';
import { navigationItems, profile } from '@/data/profile';
import { useActiveSection } from '@/lib/hooks/useActiveSection';
import { useLanguage } from '@/context/LanguageContext';
import LanguageToggle from '@/components/ui/LanguageToggle';
import MobileMenu from './MobileMenu';

const navTranslations: Record<string, { id: string; en: string }> = {
  '#home': { id: 'Beranda', en: 'Home' },
  '#infrastructure': { id: 'Infrastruktur', en: 'Infrastructure' },
  '#skills': { id: 'Kemampuan', en: 'Capabilities' },
  '#experience': { id: 'Pengalaman', en: 'Experience' },
  '#projects': { id: 'Karya', en: 'Works' },
  '#certifications': { id: 'Sertifikasi', en: 'Certifications' },
  '#gallery': { id: 'Galeri', en: 'Gallery' },
  '#contact': { id: 'Kontak', en: 'Contact' },
};

const sectionIds = [
  'home',
  'infrastructure',
  'skills',
  'experience',
  'projects',
  'certifications',
  'gallery',
  'contact',
];

export default function Navbar() {
  const { t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const observedSection = useActiveSection(sectionIds);
  const activeSection = isAtBottom ? 'contact' : observedSection;

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 36);

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setIsAtBottom(maxScroll > 0 && scrollY >= maxScroll - 120);

      if (progressBarRef.current) {
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
          isScrolled
            ? 'bg-[#0d0d0d]/92 backdrop-blur-xl border-b border-white/[0.1] shadow-[0_6px_28px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-b border-transparent'
        }`}
        role="banner"
      >
        <nav
          className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 h-14 sm:h-16 flex items-center justify-between gap-3"
          aria-label="Main navigation"
        >
          {/* Brand */}
          <a
            href="#home"
            className="text-sm sm:text-base font-bold tracking-tight text-white hover:text-zinc-300 transition-colors whitespace-nowrap shrink-0"
            aria-label="Oscar Tambunan homepage"
          >
            Oscar Tambunan
          </a>

          {/* Desktop Pill Nav (Gold Border + Liquid Glass Blue Active Pill) */}
          <ul
            className={`hidden lg:flex items-center gap-0.5 p-1 rounded-full border transition-colors duration-300 ${
              isScrolled
                ? 'bg-[#0d0d0d]/85 border-[#c5a059]/60 backdrop-blur-xl'
                : 'bg-[#0d0d0d]/65 border-[#c5a059]/50 backdrop-blur-md'
            }`}
            role="list"
          >
            {navigationItems.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={
                      sectionId === 'contact'
                        ? (e) => {
                            e.preventDefault();
                            window.scrollTo({
                              top: document.documentElement.scrollHeight,
                              behavior: 'smooth',
                            });
                          }
                        : undefined
                    }
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 inline-flex items-center border ${
                      isActive
                        ? 'bg-[#254b8c]/55 backdrop-blur-md border-white/25 text-white font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(0,0,0,0.3)]'
                        : 'border-transparent text-slate-200 hover:text-[#d8b774] hover:bg-white/[0.06]'
                    }`}
                  >
                    {navTranslations[item.href]
                      ? t(navTranslations[item.href].id, navTranslations[item.href].en)
                      : item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <LanguageToggle className="hidden lg:inline-flex" />

            <a
              href={profile.cvUrl}
              download="CV_OSCAR_VICTORIOUS_PUTRA_TAMBUNAN_ATS.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center justify-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-full transition-colors min-h-[36px] bg-[#c5a059] hover:bg-[#d8b774] text-[#0d0d0d] whitespace-nowrap shrink-0"
              aria-label="Download CV"
              title={t('Unduh CV', 'Download CV')}
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>{t('Unduh CV', 'Download CV')}</span>
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.09] shrink-0"
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>

        {/* Fluid GPU Scroll Progress Hairline */}
        <div
          className={`absolute inset-x-0 bottom-0 h-[2px] pointer-events-none transition-opacity duration-300 ${
            isScrolled ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#c5a059]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
