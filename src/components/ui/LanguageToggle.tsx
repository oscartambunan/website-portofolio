'use client';

import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function LanguageToggle({ className = '' }: { className?: string }) {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={`Ganti bahasa / Switch language. Mode saat ini: ${
        language === 'id' ? 'Bahasa Indonesia' : 'English'
      }`}
      title={language === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
      className={`${
        className.includes('hidden') ? '' : 'inline-flex '
      }items-center justify-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full border border-blue-200/[0.15] bg-[#111114]/80 hover:bg-[#1c1c22] text-white transition-colors cursor-pointer select-none min-h-[36px] whitespace-nowrap shrink-0 ${className}`}
    >
      <Globe className="w-3.5 h-3.5 shrink-0 opacity-80" />
      <span className="flex items-center gap-1 text-xs font-sans tracking-wide">
        <span className={language === 'id' ? 'font-bold text-blue-300' : 'opacity-50'}>
          ID
        </span>
        <span className="opacity-35">/</span>
        <span className={language === 'en' ? 'font-bold text-blue-300' : 'opacity-50'}>
          EN
        </span>
      </span>
    </button>
  );
}
