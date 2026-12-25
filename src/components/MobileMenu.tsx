'use client';

import { useEffect, useRef, useCallback } from 'react';
import { X, Download } from 'lucide-react';
import { navigationItems, profile } from '@/data/profile';
import { useLanguage } from '@/context/LanguageContext';
import LanguageToggle from '@/components/ui/LanguageToggle';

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

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

export default function MobileMenu({ isOpen, onClose, activeSection }: MobileMenuProps) {
  const { t } = useLanguage();
  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus trap
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && menuRef.current) {
        const focusableElements = menuRef.current.querySelectorAll(
          'button, a[href], [tabindex]:not([tabindex="-1"])'
        );
        const firstFocusable = focusableElements[0] as HTMLElement;
        const lastFocusable = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === firstFocusable) {
            e.preventDefault();
            lastFocusable.focus();
          }
        } else {
          if (document.activeElement === lastFocusable) {
            e.preventDefault();
            firstFocusable.focus();
          }
        }
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKeyDown]);

  return (
    <div
      className={`fixed inset-0 z-[60] transition-opacity duration-200 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu Panel */}
      <div
        ref={menuRef}
        className={`fixed inset-y-0 right-0 w-full max-w-[300px] sm:max-w-sm bg-[#0d0d0d]/96 backdrop-blur-xl border-l border-white/[0.12] shadow-2xl z-[70] flex flex-col will-change-transform transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/[0.09]">
          <span className="text-sm font-bold text-white tracking-tight">Oscar Tambunan</span>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#131317] hover:bg-[#1f1f26] border border-white/[0.14] text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 px-3 sm:px-4 py-5 overflow-y-auto">
          <ul className="space-y-1">
            {navigationItems.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      if (sectionId === 'contact') {
                        e.preventDefault();
                        onClose();
                        setTimeout(() => {
                          window.scrollTo({
                            top: document.documentElement.scrollHeight,
                            behavior: 'smooth',
                          });
                        }, 120);
                        return;
                      }
                      onClose();
                    }}
                    className={`
                      block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150
                      flex items-center border
                      ${isActive
                        ? 'bg-[#254b8c]/55 backdrop-blur-md border-white/25 text-white font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]'
                        : 'border-transparent text-slate-200 hover:text-[#d8b774] hover:bg-white/[0.06]'
                      }
                    `}
                  >
                    {navTranslations[item.href]
                      ? t(navTranslations[item.href].id, navTranslations[item.href].en)
                      : item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* ID / EN Button */}
          <div className="mt-4 pt-3.5 border-t border-white/[0.09] px-3.5 flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-200">
              {t('Language', 'Bahasa')}
            </span>
            <LanguageToggle className="shrink-0" />
          </div>
        </nav>

        {/* Footer: Unduh CV */}
        <div className="p-4 sm:p-5 border-t border-white/[0.09]">
          <a
            href={profile.cvUrl}
            download="CV_OSCAR_VICTORIOUS_PUTRA_TAMBUNAN_ATS.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-[#c5a059] hover:bg-[#d8b774] text-[#0d0d0d] rounded-full font-bold text-xs transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span>{t('Unduh CV', 'Download CV')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
