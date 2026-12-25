---
name: gemini-rules
description: >-
  Project rules for Portfolio Web (Next.js + Tailwind + shadcn/ui):
  Caveman-lite output style, Ponytail YAGNI coding discipline, on-demand
  shadcn/ui components, lazy-loaded scroll-craft and anti-slop audits, and
  token guardrails.
---

# Project Rules — Portfolio Web (Next.js + Tailwind + shadcn/ui)

## 1. Output Style (Caveman-lite)
- Ref: https://github.com/JuliusBrussee/caveman
- Jawaban langsung ke inti: tanpa basa-basi pembuka/penutup.
- Gunakan bullet pendek atau blok kode langsung. Penjelasan panjang hanya jika diminta.

## 2. Coding Discipline (Ponytail)
- Ref: https://github.com/DietrichGebert/ponytail
- YAGNI: tulis kode sesedikit mungkin untuk memenuhi permintaan.
- Jangan buat wrapper, abstraksi, helper, atau file baru jika cukup di satu tempat.
- Batas ukuran: maksimal ~500 baris per file; pecah hanya jika memang perlu.
- Ubah hanya bagian yang diminta; jangan refactor kode lain tanpa instruksi.

## 3. UI & Components (shadcn/ui)
- Ref: https://github.com/shadcn-ui/ui
- Pasang komponen on-demand via CLI (`npx shadcn@latest add <komponen>`), jangan clone/baca seluruh repo.
- Prioritaskan komponen bawaan (Button, Card, Badge, Dialog, Sheet) sebelum membuat UI kustom.

## 4. Scroll & Animation (GSAP + ScrollTrigger)
- Ref: https://github.com/greensock/GSAP.git
- Ref: https://github.com/nateherkai/scroll-craft
- Gunakan GSAP (`gsap` + `ScrollTrigger`) untuk choreografi hero staggered (dipicu setelah SplashScreen selesai), reveal card/baris satu per satu, dan transisi scroll yang halus.
- Selalu gunakan `gsap.context()` di dalam `useEffect` (dan `ctx.revert()` saat unmount) serta hormati `prefers-reduced-motion`.
- Jaga performa: animasikan properti GPU (`transform`, `opacity`, `clip-path`, `filter`) dan hindari animasi berat di elemen kecil agar tetap mulus di mobile.

## 5. Quality & Copywriting (Lazy-Loaded — Fase Audit)
- Ref: https://github.com/miqdadbadjuber/anti-slop
- Lakukan audit HANYA saat diminta eksplisit (trigger: `"audit anti-slop"`).
- Saat audit: hapus kalimat klise AI, perbaiki hierarki visual, dan gunakan fakta/metrik proyek yang spesifik.

## 6. Token Guardrails
- Jangan fetch URL repo di atas kecuali diminta eksplisit oleh user.
- Abaikan `node_modules/`, `.next/`, dan lockfile (pastikan terdaftar di `.geminiignore`).
