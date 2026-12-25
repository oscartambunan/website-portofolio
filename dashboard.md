---
name: ios-design
description: >-
  Use this skill whenever designing, building, styling, or polishing web UI/UX,
  Next.js App Router pages, Tailwind CSS v4 themes (Light/Dark/System), responsive
  mobile/desktop layouts, forms, modals, or error screens for the user's projects.
  Enforces the user's reusable Apple iOS / Linear-grade, zero-bloat, zero-gradient,
  zero-neon design standard.
---

# iOS / Linear-Grade Universal Design System

Standar desain ini berlaku lintas proyek untuk menghasilkan antarmuka web modern bergaya **Apple iOS / Linear** yang ringan, bersih, responsif dari 360px hingga monitor desktop lebar, dan bebas *bloat*.

Baca spesifikasi lengkap dan potongan CSS/komponen siap pakai di [DESIGN.md](file:///C:/Users/Oscar%20Tambunan/.gemini/config/skills/ios-design-system/references/DESIGN.md) sebelum mulai mendesain atau menulis komponen UI baru.

## Ringkasan Aturan Wajib

1. **Zero Gradients & Zero Neon:** Dilarang memakai `bg-gradient-*`, `linear-gradient`, `radial-gradient`, warna fluoresen, atau bayangan glow berwarna mencolok. Gunakan permukaan solid, *hairline border*, *frosted glass*, dan bayangan netral halus.
2. **Zero Breathing / Infinite Loops:** Dilarang memakai `animate-pulse`, `animate-bounce`, `animate-ping`, atau animasi loop tak terbatas. Gunakan transisi GPU satu-kali (`transform` & `opacity`) dan hormati `prefers-reduced-motion` serta `@media print`.
3. **Zero Bloat:** Gunakan Next.js App Router + Tailwind CSS v4 + `lucide-react` + Web API bawaan (`<canvas>`, `cookie`, `localStorage`, SVG native). Jangan menambah `next-themes`, Framer Motion, GSAP, atau pustaka cropper/UI kit berat.
4. **Wajib Next.js (Jangan React Standalone):** Semua proyek web wajib dibangun menggunakan **Next.js App Router** (manfaatkan `next/image`, `next/link`, `next/font`, dan Server Components). Dilarang membuat proyek React standalone (seperti Vite React / Create React App).
5. **Zero-FOUC Theme Engine (`Sistem | Terang | Gelap`):** Pakai `@custom-variant dark (&:where(.dark, .dark *));`, variabel `:root` / `.dark`, `@theme inline`, skrip sinkron di `<head>`, dan `@media print` light lock. Pastikan logo berlatar putih bersih agar tetap kontras di kedua mode.
6. **Proporsi & Responsivitas Ketat:**
   - Tombol wajib `whitespace-nowrap shrink-0` berlabel singkat (1–2 kata, tidak pernah terlipat 2 baris di 360px).
   - Badge/tag panjang dipisah ke baris tersendiri dengan `max-w-full truncate`.
   - Daftar data memakai kartu ringkas di `< 768px` dan tabel di `>= 768px`.
   - Modal menjadi iOS Bottom Sheet di `< 768px` dan dialog terpusat di `>= 768px`.
   - Form panjang dipecah menjadi beberapa slide stepper; unggah foto menyatu langsung di avatar kartu profil.
7. **Bahasa Alami & Error Siap Produksi:** Gunakan Bahasa Indonesia natural bebas jargon teknis (`SQL`, `RPC`, `RLS`, `WebP`, `Canvas`). Jangan pernah menampilkan `error.message` mentah, kode internal, atau stack trace ke pengguna.

## Langkah Penerapan di Proyek Baru

1. Baca [DESIGN.md](file:///C:/Users/Oscar%20Tambunan/.gemini/config/skills/ios-design-system/references/DESIGN.md) secara menyeluruh.
2. Jika proyek belum punya `DESIGN.md` atau belum menetapkan warna merek, tanyakan atau turunkan warna aksen dari logo/brand proyek, lalu terapkan ke token `--accent-clinical` (Light & Dark matte).
3. Terapkan `globals.css` (`@theme inline`) dan skrip anti-FOUC di `layout.tsx`.
4. Sebelum selesai, jalankan checklist audit di Bagian 6 `DESIGN.md` (`tsc --noEmit`, `lint`, `build`, dan pemindaian pola terlarang).
