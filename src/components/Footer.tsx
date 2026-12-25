'use client';

import { profile } from '@/data/profile';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.1] bg-[#0a0a0a] relative z-20 font-sans" role="contentinfo">
      {/* Compact Content: ODC Server di kiri, Porsea & Copyright tepat di tengah */}
      <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-3.5 sm:py-4 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-2.5 sm:gap-4">
          {/* Kolom 1 (Kiri): Logo ODC + Teks Server */}
          <div className="flex items-center justify-center sm:justify-start gap-2.5 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logos/odc.avif"
              alt="ODC Server Logo"
              className="w-5 h-5 sm:w-6 sm:h-6 object-contain shrink-0"
            />
            <span className="text-xs sm:text-sm font-semibold text-white tracking-tight">
              Server
            </span>
          </div>

          {/* Kolom 2 (Tengah): Tulisan Porsea & Di Bawahnya Copyright Oscar */}
          <div className="flex flex-col items-center justify-center gap-0.5 text-center select-none">
            {/* Logo Rumah Batak + Porsea (Optical Center Aligned) */}
            <div className="flex items-center justify-center gap-2">
              <div className="w-5.5 h-5.5 sm:w-6 sm:h-6 relative shrink-0 flex items-center justify-center -translate-y-1 sm:-translate-y-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logos/rumah-batak.avif"
                  alt="Rumah Batak"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-signature text-2xl sm:text-3xl font-medium text-white select-none leading-none tracking-wide">
                Porsea
              </span>
            </div>

            {/* Tepat Di Bawah Tulisan Porsea: Copyright Oscar */}
            <div className="text-[11px] sm:text-xs text-slate-400 font-sans tracking-tight">
              © {currentYear} {profile.name}
            </div>
          </div>

          {/* Kolom 3 (Kanan): Spacer penyeimbang di desktop agar tengah benar-benar presisi */}
          <div className="hidden sm:block" aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}
