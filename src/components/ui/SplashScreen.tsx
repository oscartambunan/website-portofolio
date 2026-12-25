'use client';

import { useEffect, useState } from 'react';
import { profile } from '@/data/profile';

const MIN_DISPLAY_MS = 500;
const MAX_WAIT_MS = 6000;
const EXIT_DURATION_MS = 350;

interface ClientInfo {
  id: string;
  ip: string;
  location: string;
}

export default function SplashScreen() {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'hidden'>('visible');
  const [clientInfo, setClientInfo] = useState<ClientInfo>({
    id: '...',
    ip: '...',
    location: '...',
  });

  useEffect(() => {
    const startTime = Date.now();
    let dismissed = false;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    const controller = new AbortController();

    fetch('/api/client-info', {
      signal: controller.signal,
      cache: 'no-store',
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ClientInfo | null) => {
        if (data?.id && data?.ip && data?.location) {
          setClientInfo(data);
        }
      })
      .catch(() => {
        // Ignore abort or transient network error on splash
      });

    const triggerExit = () => {
      if (dismissed) return;
      dismissed = true;
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);

      exitTimer = setTimeout(() => {
        setPhase('exiting');
        if (typeof window !== 'undefined') {
          (window as Window & { __odcSplashDone?: boolean }).__odcSplashDone = true;
          window.dispatchEvent(new CustomEvent('odc:splash-done'));
        }
        hideTimer = setTimeout(() => {
          setPhase('hidden');
        }, EXIT_DURATION_MS);
      }, remaining);
    };

    const maxTimer = setTimeout(triggerExit, MAX_WAIT_MS);

    if (document.readyState === 'complete') {
      triggerExit();
    } else {
      window.addEventListener('load', triggerExit, { once: true });
    }

    return () => {
      controller.abort();
      clearTimeout(maxTimer);
      if (exitTimer) clearTimeout(exitTimer);
      if (hideTimer) clearTimeout(hideTimer);
      window.removeEventListener('load', triggerExit);
    };
  }, []);

  if (phase === 'hidden') {
    return null;
  }

  return (
    <div
      aria-label="Loading ODC Server | Oscar Tambunan"
      aria-busy={phase === 'visible'}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0d0d0d] select-none transition-opacity duration-[350ms] ease-out ${
        phase === 'exiting' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        {/* Brand Row: ODC Server | OSCAR TAMBUNAN */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logos/odc.avif"
              alt="ODC Server"
              width={32}
              height={32}
              fetchPriority="high"
              className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
            />
            <span className="text-base sm:text-lg font-bold tracking-tight text-white">
              ODC Server
            </span>
          </div>

          <span className="h-5 w-px bg-[#c5a059]/45" aria-hidden="true" />

          <span className="text-base sm:text-lg font-semibold tracking-wider text-[#c5a059] uppercase">
            Oscar Tambunan
          </span>
        </div>

        {/* Minimal Loading Bar */}
        <div className="w-40 sm:w-48 h-[2px] rounded-full bg-white/15 overflow-hidden">
          <div className="h-full w-1/2 rounded-full bg-[#c5a059] animate-[splashProgress_1.1s_ease-in-out_infinite]" />
        </div>
      </div>

      {/* Bottom Diagnostics & Support Line */}
      <div className="absolute inset-x-0 bottom-6 sm:bottom-8 px-4 flex flex-col items-center gap-1.5 text-center">
        <p className="text-[10px] sm:text-[11px] font-sans tracking-wide text-slate-300 tabular-nums">
          <span className="text-slate-400">ID :</span>{' '}
          <span className="text-slate-200 font-medium">{clientInfo.id}</span>
          <span className="mx-2 text-[#3f6286]">|</span>
          <span className="text-slate-400">IP :</span>{' '}
          <span className="text-slate-200 font-medium">{clientInfo.ip}</span>
          <span className="mx-2 text-[#3f6286]">|</span>
          <span className="text-slate-400">LOKASI :</span>{' '}
          <span className="text-slate-200 font-medium">{clientInfo.location}</span>
        </p>

        <p className="text-[10px] sm:text-[11px] text-slate-400">
          Have a problem? Contact{' '}
          <a
            href={`mailto:${profile.email}`}
            className="text-zinc-200 hover:text-white underline underline-offset-2 transition-colors pointer-events-auto"
          >
            {profile.email}
          </a>
        </p>
      </div>
    </div>
  );
}
