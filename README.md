# 🌐 Oscar Tambunan — Official Portfolio & Technical Showcase

[![Next.js](https://img.shields.io/badge/Next.js-16.2.10-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Self Hosted](https://img.shields.io/badge/Host-ODC_Bare--Metal-E95420?style=for-the-badge&logo=ubuntu)](https://oscartambunan.dev)
[![Cloudflare Tunnel](https://img.shields.io/badge/Security-Zero_Trust_Tunnel-F38020?style=for-the-badge&logo=cloudflare)](https://cloudflare.com)

> Repositori resmi website portofolio interaktif dan *technical showcase* milik **Oscar Victorious Putra Tambunan**. Dibangun menggunakan arsitektur modern Jamstack / Static Site Generation (SSG) dengan Next.js App Router, berbasis TypeScript murni, Tailwind CSS v4, dan disajikan langsung dari infrastruktur server fisik mandiri (*self-hosted bare-metal ODC Server*).

---

## 📌 1. Ikhtisar Profil (Executive Summary)

* **Nama Lengkap**: Oscar Victorious Putra Tambunan
* **Peran Utama**: Junior Full-Stack Developer · Linux & Cloud Infrastructure Enthusiast · Asset Management & Treasury Specialist
* **Institusi Pendidikan**: Universitas Gunadarma (S1 Teknik Informatika)
* **Pengalaman & Peran Aktif**:
  * **Lab. Akuntansi Menengah, Universitas Gunadarma**: IT Staff & Support (Part-time)
  * **Kelompok Studi Pasar Modal (KSPM), Universitas Gunadarma**: Head of Asset Management & Treasury
* **Domain Akses Resmi**:
  * [https://oscartambunan.dev](https://oscartambunan.dev) *(Domain Utama)*
  * [https://oscartambunan.my.id](https://oscartambunan.my.id) *(Domain Alternatif)*
* **Kanal Kontak & Media Sosial**:
  * LinkedIn: [linkedin.com/in/haioscartambunan](https://www.linkedin.com/in/haioscartambunan)
  * Instagram: [@oss_tam](https://instagram.com/oss_tam)
  * Email Resmi: `oss.tam1137@gmail.com`

---

## 🛠️ 2. Matriks Detail Teknologi (Full Technology Stack Matrix)

| Layer Sistem | Teknologi | Versi | Mekanisme & Peran Teknis |
| :--- | :--- | :--- | :--- |
| **Core Meta-Framework** | **Next.js (App Router)** | `16.2.10` | Menggunakan bundler generasi baru **Turbopack**, mendukung *Static Site Generation (SSG)*, *Serverless Route Handlers*, dan *Streaming SSR*. |
| **View Engine** | **React** | `19.2.4` | Arsitektur *React Server Components (RSC)* yang memisahkan beban komputasi server dan interaktivitas klien secara ketat. |
| **Bahasa Pemrograman** | **TypeScript** | `5.x` | Menjamin *type-safety* penuh pada seluruh model data (`src/types/index.ts`), props komponen, dan validasi request API. |
| **Styling Engine** | **Tailwind CSS** | `4.x` | Menggunakan engine CSS v4 murni berbasis `@theme inline` di CSS langsung (tanpa file konfigurasi lama `tailwind.config.js`). |
| **PostCSS Processor** | **@tailwindcss/postcss** | `4.x` | Kompiler CSS terintegrasi untuk pemrosesan utilitas Tailwind v4 modern. |
| **Tipografi Utama** | **Plus Jakarta Sans** | Variable | Diinjeksi via `next/font/google` dengan rentang bobot font 300–800 untuk performa *Zero Layout Shift*. |
| **Motion & Physics** | **Framer Motion** | `12.42.2` | Menangani animasi berbasis fisika pegas (*spring physics*), slider melingkar 3D, drag/swipe gestur, dan *AnimatePresence* pada modal. |
| **Ikon UI Lokal** | **Lucide React** | `1.25.0` | Pustaka ikon berbasis vektor SVG pohon-terpangkas (*tree-shaken*) untuk navigasi, tombol, dan indikator status. |
| **Ikon Teknologi CDN** | **Homarr Dashboard Icons** | jsDelivr CDN | 30+ vektor SVG resmi teknologi (Linux, Docker, Proxmox, Cloudflare, dll.) dimuat secara *on-demand* tanpa membebani ukuran bundle JS lokal. |
| **Layanan Email API** | **Resend API** | v2 REST API | Pengiriman email transaksi formulir kontak secara asinkron dengan enkripsi TLS dan domain pengirim terverifikasi. |
| **Web Server Reverse Proxy**| **Nginx** (via aaPanel) | Stable | Menangani kompresi Gzip level 6, terminasi SSL, HTTP/2, dan cache aset statis `/_next/static/`. |
| **Process Manager** | **PM2** | Latest | Menjalankan Next.js mode *Standalone* dalam mode `cluster` (2 *instances*) dengan batas memori `768M` per proses. |
| **Jaringan & Zero Trust** | **Cloudflare Tunnel (`cloudflared`)** | Latest | Mengamankan jalur akses dari edge Cloudflare ke server fisik lokal tanpa membuka port publik router (*Zero Inbound Ports*). |
| **Hypervisor Server Fisik**| **Proxmox VE** | 8.x | *Type-1 Bare-Metal Hypervisor* yang mengisolasi lingkungan Debian Enterprise pada server ODC fisik mandiri. |

---

## 🏛️ 3. Arsitektur Komputasi & Rendering Pipeline

Website ini mengimplementasikan pola arsitektur **Jamstack Modern Berperforma Tinggi**:

```mermaid
graph TD
    User[Pengunjung / Web Browser] -->|HTTPS Port 443 / SSL Edge| Cloudflare[Cloudflare Global Edge CDN]
    Cloudflare -->|Encrypted Zero Trust Tunnel| Cloudflared[Cloudflared Daemon di Server Fisik]
    Cloudflared -->|Local Reverse Proxy| Nginx[Nginx Web Server / aaPanel Stack]
    Nginx -->|Port 3000 / Cluster Node.js| NextApp[Next.js 16 Standalone Server]
    
    subgraph ODC Server [ODC Bare-Metal Server Fisik]
        Proxmox[Proxmox VE Type-1 Hypervisor]
        HostNode[Debian Enterprise Host Node]
        Hardware[CPU 8 Cores · 16 GB DDR4 RAM · 35W TDP]
        Storage[3 TB Hybrid Multi-Tier Storage Array]
        Cloudflared
        Nginx
        NextApp
        Nextcloud[Private Nextcloud Storage]
        AdGuard[AdGuard Home DNS Filter]
    end
```

### Strategi Rendering:
1. **Static Site Generation (SSG)**:
   - Seluruh halaman beranda (`/`) dan subhalaman proyek (`/projects/[slug]`) di-render menjadi berkas HTML statis saat proses build (`npm run build`).
   - Halaman detail studi kasus proyek menggunakan fungsi `generateStaticParams()` di `src/app/projects/[slug]/page.tsx` yang secara statis mengompilasi 9 slug proyek menjadi file HTML siap saji (menghasilkan *Time to First Byte / TTFB* di bawah 50ms).
2. **Pemisahan Server vs Client Component**:
   - Komponen statis/struktural (`layout.tsx`, `page.tsx`) berjalan sebagai **Server Components** murni tanpa overhead eksekusi JavaScript di browser.
   - Komponen interaktif (`Navbar.tsx`, `SkillsSection.tsx`, `CertificationsSection.tsx`, `ContactSection.tsx`) menggunakan direktif `'use client'` untuk isolasi hidrasi React.

---

## 🎨 4. Bedah Sistem Styling & Desain (Tailwind CSS v4 Engine)

### A. Konfigurasi `@theme inline` di `src/app/globals.css`
Berbeda dengan Tailwind v3 lama yang menggunakan konfigurasi JavaScript (`tailwind.config.js`), proyek ini mengadopsi standar **Tailwind CSS v4** yang berbasis CSS murni:

```css
@theme inline {
  --color-bg-primary: #080a10;
  --color-bg-secondary: #0d111a;
  --color-bg-tertiary: #131826;
  --color-surface: rgba(255, 255, 255, 0.035);
  --color-surface-hover: rgba(255, 255, 255, 0.07);
  --color-border-subtle: rgba(255, 255, 255, 0.08);
  --color-border-hover: rgba(255, 255, 255, 0.16);
  --color-accent: #3b82f6;
  --color-accent-hover: #60a5fa;

  --font-sans: var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif;
}
```

### B. Implementasi Glassmorphism (GPU-Accelerated Compositing)
Utilitas `.glass-panel` dirancang dengan memanfaatkan compositing lapisan GPU:
* `backdrop-filter: blur(16px)` untuk memburamkan elemen di balik kartu tanpa menurunkan keterbacaan teks.
* `box-shadow: ..., inset 0 1px 0 0 rgba(255,255,255,0.05)` untuk menghasilkan garis bias cahaya (*rim light*) di tepi atas kartu kaca.
* *Media Query Fallback* untuk perangkat mobile: mengompresi blur menjadi `blur(8px)` di layar `<= 768px` guna menghemat daya pemrosesan GPU smartphone.

### C. Tipografi & Hierarki Konten Baku (`AGENTS.md`)
Mengikuti aturan hierarki visual baku 5 level secara konsisten:
1. **Level 1 (`<h2>`)**: Judul bab universal (`text-xl sm:text-2xl font-bold text-white tracking-tight mb-2`).
2. **Level 2 (`<h3>`)**: Nama institusi/entitas seragam (`text-base sm:text-lg font-bold text-white tracking-tight`).
3. **Level 3 (`<h4>`)**: Peran/Gelar program (`text-xs sm:text-sm font-semibold text-slate-200 mt-0.5`).
4. **Level 4**: Metadata tanggal dan lokasi (`text-xs text-slate-400 font-mono mt-1`).
5. **Level 5**: Deskripsi poin capaian (`text-xs sm:text-sm text-slate-300/90 leading-relaxed`).

---

## ⚡ 5. Logika Komponen & Rekayasa JavaScript (Hooks & State)

### A. Slider Melingkar 3D (*Circular Physics Carousel*)
* **File:** `src/components/sections/CertificationsSection.tsx`
* **Logika Perhitungan Modulo Jarak Terpendek**:
  ```typescript
  let diff = index - currentIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  ```
  Menghasilkan ilusi perputaran kartu 3D melingkar (*infinite carousel loop*) di mana kartu aktif berada di tengah (`scale: 1, zIndex: 10`), kartu tetangga mengintip di kiri/kanan (`scale: 0.92, opacity: 0.45`), dan kartu di luar jangkauan disembunyikan (`scale: 0.82, opacity: 0`).
* **Multi-Input Controller**:
  1. Tombol klik antarmuka (`prevSlide`, `nextSlide`).
  2. Tombol keyboard fisik panah kiri/kanan via `window.addEventListener('keydown')`.
  3. Gestur sentuh usap (*touch swipe*) smartphone via `onTouchStart` dan `onTouchEnd` menghitung selisih koordinat `deltaX`.

### B. Hook Aksesibilitas: `useReducedMotion`
* **File:** `src/lib/hooks/useReducedMotion.ts`
* Menggunakan fitur React 19 **`useSyncExternalStore`** untuk berlangganan langsung ke media query sistem operasi `(prefers-reduced-motion: reduce)`. Jika pengguna mengaktifkan mode hemat gerak di Windows/macOS/Android, animasi berat secara otomatis dinonaktifkan demi kenyamanan mata dan aksesibilitas.

### C. Hook Pelacak Posisi: `useActiveSection`
* **File:** `src/lib/hooks/useActiveSection.ts`
* Memanfaatkan API browser **`IntersectionObserver`** dengan margin pantau `rootMargin: '-20% 0px -70% 0px'`. Menghilangkan komputasi berat `window.onscroll`, sehingga navbar aktif berpendar tanpa memicu *frame drop* (*jank-free 60 FPS*).

### D. Penanganan Pengiriman Pesan Kontak & Multi-Directory Fallback
* **File:** `src/app/api/contact/route.ts`
* Karena Next.js mode standalone tidak otomatis menyuntikkan `.env.local` saat dijalankan oleh PM2 di server Linux, fungsi khusus `getEnv()` memindai direktori berantai (*fallback search*):
  1. `process.env[key]` (Variabel lingkungan sistem).
  2. `process.cwd()/.env.local`.
  3. `/www/wwwroot/oscartambunan_portofolio_web/.env.local` (Path absolut server aaPanel).
  4. Format pengirim menggunakan domain terverifikasi `contact@oscartambunan.my.id` untuk memastikan rasio keterkiriman email (*deliverability*) 100% tanpa masuk kotak spam.

---

## 🖼️ 6. Audit Format Media & Distribusi Aset Visual

Website mengalokasikan format media berdasarkan karakteristik kompresi dan kebutuhan transparansi:

1. **AVIF (`.avif`)**:
   - Digunakan untuk logo institusi (`gunadarma.avif`, `labamen.avif`, `kspm.avif`, `odc.avif`, `kerjain.avif`).
   - Ukuran 50–70% lebih kecil dibanding PNG transparan konvensional dengan ketajaman tepi piksel sempurna.
2. **WebP (`.webp`)**:
   - Digunakan untuk wallpaper latar belakang berskala besar (`wallpaper-bendera-indonesia.webp`, `wallpaper-section2.webp`) dan thumbnail pratinjau sertifikat.
   - Kompresi tinggi menjaga ukuran aset tetap di kisaran ~60–130 KB.
3. **JPEG (`.jpg`)**:
   - Khusus karya pameran fotografi jalanan dan potret pribadi kontinu di mana degradasi kompresi fotografis natural tidak mengganggu pandangan mata.
4. **SVG (`.svg`)**:
   - Digunakan untuk `favicon.svg`, lambang bendera Merah Putih, serta 30+ ikon teknologi Homarr CDN yang tajam di layar Retina apa pun tanpa resolusi batas.
5. **PDF (`.pdf`)**:
   - Dokumen kredensial asli tersimpan di direktori publik untuk kebutuhan verifikasi langsung oleh evaluator / rekruter.

---

## 📂 7. Struktur Direktori Proyek (Repository Architecture)

```text
oscartambunan.dev/
├── public/                      # Berkas statis publik yang disajikan langsung oleh Next.js
│   ├── favicon.svg              # Vektor favicon resolusi tak terbatas
│   ├── images/
│   │   ├── icons/               # Ikon vektor (indonesia.svg)
│   │   ├── logos/               # Logo institusi (gunadarma, labamen, kspm, odc, kerjain)
│   │   ├── photography/         # Karya pameran fotografi resolusi tinggi
│   │   ├── profile/             # Potret foto personal & kontak
│   │   ├── projects/            # Tangkapan layar proyek & mockup portal sistem
│   │   └── wallpapers/          # Latar belakang high-resolution (WebP)
│   └── sertifikat/
│       ├── *.pdf, *.png, *.jpg  # Dokumen kredensial asli untuk verifikasi
│       └── thumbnails/*.webp    # Pratinjau ringan untuk korsel 3D
├── src/
│   ├── app/                     # Next.js App Router (Halaman, Routing, Layout)
│   │   ├── api/
│   │   │   ├── contact/route.ts # API Route pengiriman pesan via Resend API
│   │   │   └── gallery/route.ts # API Route rotasi dinamis foto galeri
│   │   ├── martha/page.tsx      # Showcase halaman produk Martha Merchant
│   │   ├── projects/[slug]/     # Halaman dinamis studi kasus proyek (SSG via generateStaticParams)
│   │   │   └── page.tsx
│   │   ├── favicon.ico          # Fallback favicon browser
│   │   ├── globals.css          # Design tokens Tailwind CSS v4, Glassmorphism, & Marquee
│   │   ├── layout.tsx           # Root layout: font injection, JSON-LD Schema.org, SEO meta
│   │   ├── manifest.ts          # Web App Manifest PWA metadata
│   │   ├── page.tsx             # Halaman beranda tunggal (Single Page Application flow)
│   │   ├── robots.ts            # Konfigurasi robots.txt untuk crawler mesin pencari
│   │   └── sitemap.ts           # Dynamic XML sitemap generator
│   ├── components/              # Komponen modular antarmuka
│   │   ├── Footer.tsx           # Footer simetris: Server ODC, copyright, & kebanggaan nasional
│   │   ├── MobileMenu.tsx       # Drawer navigasi mobile responsif
│   │   ├── Navbar.tsx           # Bilah menu navigasi mengambang + language toggle
│   │   ├── sections/            # Modul bab halaman utama
│   │   │   ├── HeroSection.tsx           # Hero banner, status Proxmox VE, profile card
│   │   │   ├── AboutSection.tsx          # Drawer spesifikasi ODC Server & Alokasi Portofolio Aset
│   │   │   ├── SkillsSection.tsx         # Kapabilitas teknis & tab kategori interaktif
│   │   │   ├── ExperienceSection.tsx     # Riwayat pendidikan, lab assistant, organisasi KSPM
│   │   │   ├── ProjectsSection.tsx       # Karya terpilih, live link, pagination 4 item/halaman
│   │   │   ├── CertificationsSection.tsx # Carousel 3D sertifikat + zoom lightbox
│   │   │   ├── GallerySection.tsx        # Galeri fotografi + modal detail metadata EXIF
│   │   │   ├── TrendingNewsSection.tsx   # Isu terkini Karhutla & donasi BOS Foundation
│   │   │   └── ContactSection.tsx        # Formulir kontak asinkron & kartu profil sosial
│   │   └── ui/                  # Komponen atomik antarmuka (Button, SectionHeading, etc.)
│   ├── context/
│   │   └── LanguageContext.tsx  # State global multi-bahasa (Bilingual ID / EN)
│   ├── data/                    # Sumber data statis terpusat (Single Source of Truth)
│   │   ├── capabilities.ts      # Kategori kapabilitas teknis
│   │   ├── certifications.ts    # Data kredensial & sertifikat penghargaan
│   │   ├── education.ts         # Riwayat pendidikan formal
│   │   ├── experience.ts        # Riwayat pekerjaan & kepengurusan organisasi
│   │   ├── profile.ts           # Informasi biografi & tautan sosial
│   │   └── projects.ts          # 9+ proyek unggulan lengkap dengan arsitektur & metrik
│   ├── lib/hooks/               # Custom React Hooks (useActiveSection, useReducedMotion)
│   └── types/                   # Definisi interface TypeScript
├── ecosystem.config.js          # Konfigurasi cluster PM2 di server produksi aaPanel
├── next.config.ts               # Konfigurasi Next.js (output: standalone, optimasi gambar)
├── nginx.conf                   # Konfigurasi reverse proxy Nginx untuk server produksi
├── package.json                 # Manajemen paket dependensi npm
└── AGENTS.md                    # Pedoman hierarki tipografi & arsitektur proyek universal
```

---

## 🎯 8. Kajian Analisis & Peta Jalan Optimalisasi (Optimization Roadmap)

```
┌────────────────────────────────────────────────────────────────────────┐
│                   PETA JALAN OPTIMALISASI WEBSITE                      │
├─────────────────────────┬──────────────────────────────────────────────┤
│ 1. Eliminasi Render-    │ Ganti @import CSS Google Fonts dengan        │
│    Blocking Fonts       │ next/font/google (Zero layout shift)         │
├─────────────────────────┼──────────────────────────────────────────────┤
│ 2. Otomasi Kompresi     │ Buat build script Sharp untuk konversi       │
│    Gambar Fotografi     │ otomatis seluruh .jpg menjadi .webp/.avif    │
├─────────────────────────┼──────────────────────────────────────────────┤
│ 3. Dynamic Import       │ Terapkan next/dynamic pada komponen berat    │
│    Komponen Berat       │ (GallerySection & TrendingNewsSection)       │
├─────────────────────────┼──────────────────────────────────────────────┤
│ 4. Penguatan Keamanan   │ Pasang Content Security Policy (CSP) ketat   │
│    Header HTTP          │ dan Rate Limiting IP pada /api/contact       │
├─────────────────────────┼──────────────────────────────────────────────┤
│ 5. Telemetri & Pantauan │ Pasang Prometheus Node Exporter pada Proxmox │
│    Infrastruktur Realtime│ untuk memantau load server ODC secara live  │
└─────────────────────────┴──────────────────────────────────────────────┘
```

### Rincian Rekomendasi Teknis:
1. **Optimalisasi Tipografi (Menghapus Render-Blocking `@import`)**:
   * *Temuan*: Di baris pertama `src/app/globals.css`, terdapat `@import url('https://fonts.googleapis.com/...');`.
   * *Rekomendasi*: Pindahkan font dekoratif tersebut ke `src/app/layout.tsx` menggunakan `next/font/google`. Next.js akan men-download font saat build time dan menyajikannya secara lokal (*zero external font latency*).
2. **Pipeline Kompresi Gambar Otomatis (*Batch Image Transcoding*)**:
   * *Temuan*: Foto fotografi pada `/public/images/photography/` masih berformat `.jpg`.
   * *Rekomendasi*: Gunakan skrip otomatis berbasis pustaka `sharp` untuk mengonversi seluruh foto menjadi `.avif` dan `.webp` dengan kompresi 85%, menghemat ukuran payload hingga 50–65%.
3. **Pemisahan Kode Dinamis (*Code Splitting via `next/dynamic`*)**:
   * *Temuan*: Seluruh bab dimuat dalam bundel utama di `src/app/page.tsx`.
   * *Rekomendasi*: Terapkan `dynamic(() => import(...))` pada bab paruh bawah layar (*below the fold*) seperti `GallerySection` dan `TrendingNewsSection` untuk memperkecil *Initial JS Bundle*.
4. **Penguatan Keamanan Header HTTP & Rate Limiting API**:
   * *Rekomendasi*: Tambahkan *rate limiting* berbasis IP pada endpoint `/api/contact` (misal 3 request per 10 menit) untuk mencegah bot spam, serta terapkan *Content Security Policy (CSP)* ketat di `next.config.ts`.
5. **Telemetri Real-Time Node Proxmox**:
   * *Rekomendasi*: Hubungkan indikator status server di bab Hero dengan webhook *Prometheus Node Exporter* pada Proxmox VE untuk menampilkan metrik nyata (*CPU load*, *RAM utilization*, *Uptime*) secara live.

---

## 🚀 9. Panduan Menjalankan Proyek Secara Lokal

### Prasyarat:
* Node.js versi 20+
* npm versi 9+

### Langkah Menjalankan:
```bash
# 1. Clone repositori
git clone https://github.com/KyonKyon0/oscartambunan_portofolio_web.git
cd oscartambunan_portofolio_web

# 2. Pasang dependensi
npm install

# 3. Siapkan environment variables
cp .env.example .env.local

# 4. Jalankan server pengembangan
npm run dev
```
Buka peramban di [http://localhost:3000](http://localhost:3000).

---

## ⚙️ 10. Variabel Lingkungan (Environment Variables)

File `.env.local` ditaruh di folder utama (*root*) proyek:

```env
# URL Domain Website
NEXT_PUBLIC_SITE_URL=https://oscartambunan.dev

# Konfigurasi Pengiriman Email Kontak (Resend)
RESEND_API_KEY=re_asCQTnvt_...
CONTACT_RECEIVER_EMAIL=oss.tam1137@gmail.com
RESEND_FROM_EMAIL=Portfolio Contact <contact@oscartambunan.my.id>
```

---

## 🚢 11. Alur Deployment Server Produksi (aaPanel & PM2)

Proyek ini dikompilasi menggunakan mode **Next.js Standalone** untuk efisiensi memori maksimal di lingkungan server Linux:

```bash
# Masuk ke direktori web di server
cd /www/wwwroot/oscartambunan_portofolio_web

# Ambil pembaruan kode terbaru
git pull origin main

# Jalankan build standalone
npm run build

# Sinkronkan aset statis ke folder standalone
rm -rf .next/standalone/public .next/standalone/.next/static
cp -a public .next/standalone/public
mkdir -p .next/standalone/.next
cp -a .next/static .next/standalone/.next/static
cp -a .env* .next/standalone/

# Atur kepemilikan berkas untuk web server
chown -R www:www .

# Reload PM2 dengan zero-downtime
pm2 reload ecosystem.config.js --update-env
```

---

## 📄 12. Lisensi & Hak Cipta

© 2026 **Oscar Victorious Putra Tambunan**. Seluruh hak cipta dilindungi undang-undang.  
Didesain dan dibangun dengan standar rekayasa perangkat lunak modern untuk menampilkan karya, kredensial, dan infrastruktur mandiri.
