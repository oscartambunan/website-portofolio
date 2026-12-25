# Forensic Audit & Master Optimization Prompt — `oscartambunan.dev`

> **Target Executor:** Antigravity — **Gemini Helium (Medium)**  
> **Workspace:** `f:\Portofolio website\oscartambunan.dev`  
> **Stack:** Next.js `16.2.10` (App Router, `output: 'standalone'`), React `19.2.4`, TypeScript `5`, Tailwind CSS `v4`, Framer Motion `12.42.2`, Lucide React `1.25.0`, aaPanel Nginx + PM2 Cluster + Cloudflare Zero Trust Tunnel.  
> **Baseline Audit Date:** 2026-12-21  
> **Execution Mode:** **LOCAL ONLY** (DILARANG deploy ke aaPanel / `git commit` / `git push` tanpa perintah eksplisit user).

---

## BAGIAN 1 — HASIL ANALISA FORENSIK KODEBASE SAAT INI

### 1.1 Metrik Baseline Repositori
- **Total file `'use client'`:** 18 file di `src/`.
- **Total ukuran `public/`:** `7.84 MB` (didominasi PNG/JPG sertifikat & foto belum terkompresi ke WebP).
- **File data terbesar di client bundle:** `src/data/projects.ts` (`62.61 KB`, 972 baris) & `src/components/sections/AboutSection.tsx` (`24.44 KB`, 623 baris).
- **Dependensi runtime:** Hanya 5 paket (`next`, `react`, `react-dom`, `framer-motion`, `lucide-react`) — sudah ramping, **jangan tambah dependensi baru**.

### 1.2 Peta Bottleneck & Peluang Optimalisasi (Diurutkan dari Impact Tertinggi)

| Prioritas | Kategori | Lokasi File | Temuan Nyata (Evidence) | Dampak & Solusi |
| :---: | :--- | :--- | :--- | :--- |
| **P0** | **Client JS & RSC Bloat** | `src/components/sections/ProjectsSection.tsx`, `src/data/projects.ts`, `src/app/page.tsx` | `ProjectsSection.tsx` (`'use client'`) mengimpor seluruh `projects` (`62.61 KB` / 972 baris berisi seluruh artikel, case study multi-paragraf, code snippet, dan gallery homelab) padahal hanya menampilkan 5 baris ringkasan (`slug`, `name`, `nameEn`, `purpose`, `purposeEn`, `imageUrl`, `technologies.slice(0, 4)`). | Proyeksikan ke `ProjectSummary[]` di Server Component `src/app/page.tsx` lalu kirim via props. Memangkas ~55 KB teks/data mati dari client JS bundle homepage. |
| **P0** | **Hydration Mismatch & Re-render Fan-out** | `src/context/LanguageContext.tsx` | `useState(() => localStorage.getItem(...))` menyebabkan mismatch SSR (`'id'`) vs Client (`'en'`) saat user sebelumnya memilih English. Selain itu, object `value={{ language, setLanguage, toggleLanguage, t }}` tidak di-memoize (`useMemo`/`useCallback`). | Mulai state deterministik `'id'` untuk SSR/initial hydration, sinkronkan `localStorage` di `useEffect` (atau `useSyncExternalStore`), dan bungkus callback/value dengan `useCallback` & `useMemo`. |
| **P0** | **Security & Disk I/O Bug** | `src/app/api/contact/route.ts` | 1) Input `cleanName`, `cleanEmail`, `cleanSubject`, `cleanMessage` dimasukkan mentah ke template HTML email (risiko HTML/XSS injection). 2) Tidak ada batas panjang karakter maksimal pada field. 3) `x-forwarded-for` diprioritaskan di atas `cf-connecting-ip` (rawan spoof IP untuk bypass rate-limit di balik Cloudflare). 4) `envCache` terus membaca disk di setiap POST jika `RESEND_API_KEY` belum ada. | Tambahkan helper `escapeHtml()`, batas panjang (`name <= 100`, `subject <= 150`, `message <= 5000`), prioritaskan `cf-connecting-ip` di atas `x-forwarded-for`, dan tambahkan flag `let envLoaded = false` agar disk hanya dibaca **1x seumur hidup proses**. |
| **P1** | **Eager JS Payload Above-the-Fold** | `src/components/sections/AboutSection.tsx` | Ukuran `24.44 KB` (623 baris) dimuat eager di halaman utama padahal 80% isinya adalah tabel spesifikasi hardware & chart aset yang hanya muncul ketika user mengklik kartu. | Pisahkan data spesifikasi & panel detail (`AboutSpecSheet.tsx`) lalu muat secara lazy via `next/dynamic` hanya ketika `selectedId !== null`. |
| **P1** | **Dead Code Elimination** | `src/components/ui/GlassCard.tsx`, `src/components/ui/ScrollIndicator.tsx`, `src/data/skills.ts`, `src/data/experience.ts` | Keempat file ini memiliki **0 import** di seluruh repositori (`skills.ts` `2.72 KB`, `experience.ts` `3.65 KB`, `GlassCard.tsx`, `ScrollIndicator.tsx`). | Verifikasi ulang 0 referensi, lalu hapus file mati agar codebase bersih dan tree-shaking lebih cepat. |
| **P1** | **Redundant Client Fetch & Biased Shuffle** | `src/components/sections/GallerySection.tsx`, `src/app/api/gallery/route.ts` | `page.tsx` sudah mengirim `initialImages` dari server, namun `GallerySection.tsx` tetap melakukan `fetch('/api/gallery')` saat mount (membuang 1 HTTP round-trip + extra re-render). Selain itu, `/api/gallery` memakai `.sort(() => Math.random() - 0.5)` (biased) dan `fs.readdirSync` (blocking event loop). | Hindari redundant fetch jika `initialImages` sudah ada (atau jadikan opsional/manual refresh), ganti shuffle ke Fisher-Yates $O(n)$, dan gunakan `fs.promises.readdir`. |
| **P1** | **Media Asset Bloat (`public/`)** | `public/sertifikat/*.png`, `public/images/projects/*.jpg`, `public/images/photography/*.jpg` | Aset mentah masih besar: `PK_PKKMB.png` (`1.22 MB`), `IESE_Corporate Finance Essential.png` (`450.6 KB`), `komodo.jpg` (`243.6 KB`), `pesonatari.jpg` (`211.2 KB`), `labamen-portal.jpg` (`184.4 KB`), `ui-x-ug.jpg` (`163.4 KB`), `cloudflare-tunnel.jpg` (`114.7 KB`), `labamen-admin.jpg` (`113.5 KB`), `smoking-man.jpg` (`110.4 KB`). | Konversi/kompresi gambar `.png`/`.jpg` berat ke `.webp` (kualitas ~82, max width 1600px) dan perbarui referensi di `src/data/certifications.ts` & `src/data/projects.ts` tanpa merusak path/tampilan. (Jangan hapus file CV PDF di `public/pdf/`!). |
| **P2** | **GPU Compositing, CLS & Paint Cost** | `src/components/ui/AnimatedSection.tsx`, `src/app/globals.css`, `src/lib/hooks/useActiveSection.ts` | 1) `AnimatedSection.tsx` memakai `transition-all` (memicu kalkulasi paint/layout non-GPU). 2) `useActiveSection.ts` tidak menjaga `prev === next` saat `setActiveSection` dan meng-observe ulang jika referensi array `sectionIds` berubah. 3) Section below-the-fold belum memakai `content-visibility: auto`. | Ganti `transition-all` → `transition-[opacity,transform]`; stabilkan dependency `useActiveSection` & guard state update; tambahkan class `.cv-auto` (`content-visibility: auto; contain-intrinsic-size: auto 720px;`) di `globals.css` untuk section bawah. |
| **P2** | **Framer Motion Hygiene** | `src/app/martha/page.tsx` | Masih mengimpor `framer-motion` penuh (di luar `LazyMotion`). | Evaluasi mengganti transisi sederhana di `/martha` dengan CSS atau membungkusnya dengan `<LazyMotion features={domAnimation} strict>` + `m.*`. |
| **P2** | **Server Config Tuning** | `ecosystem.config.js`, `nginx.conf` | 1) Di `ecosystem.config.js`, `max_memory_restart: '512M'` sama persis dengan `--max-old-space-size=512` (0 headroom untuk RSS native V8/Buffer → rawan restart prematur). 2) Di `nginx.conf`, header `X-XSS-Protection` sudah deprecated dan belum ada blok `upstream` dengan `keepalive 32`. | Naikkan `max_memory_restart` ke `'768M'` (tetap `--max-old-space-size=512`), hapus `X-XSS-Protection`, dan tambahkan `upstream nextjs_upstream { server 127.0.0.1:3000; keepalive 32; }` dengan `proxy_set_header Connection "";` pada rute non-WebSocket. |

---

## BAGIAN 2 — PROMPT LENGKAP UNTUK ANTIGRAVITY GEMINI HELIUM (MEDIUM)

> **Cara Pakai:** Salin seluruh blok prompt di bawah ini (atau instruksikan Gemini Helium Medium: *"Jalankan seluruh instruksi di `optimalisasi.md` Bagian 2 secara bertahap dan terverifikasi"*).

```markdown
# SYSTEM ROLE & EXECUTION PROTOCOL (GEMINI HELIUM MEDIUM)

Bertindaklah sebagai **Staff Web Performance, Security & Systems Engineer**.
Tugas Anda adalah mengeksekusi **optimalisasi bedah (surgical, zero-regression)** pada repositori `f:\Portofolio website\oscartambunan.dev` berdasarkan temuan forensik di `optimalisasi.md`.

## 0. PROTOKOL EFISIENSI TOKEN & KEAMANAN (WAJIB)
1. **Parallel Batching:** Panggil semua tool baca/edit independen dalam 1 turn. Jangan eksplorasi folder satu per satu.
2. **Bounded Reads:** Untuk file > 150 baris, gunakan pencarian baris target dulu lalu baca dengan `StartLine`/`EndLine` maks 120 baris.
3. **Hard Ignore:** DILARANG membaca `node_modules/`, `.next/`, `.git/`, `package-lock.json`, atau aset binary/gambar.
4. **Windows PowerShell 5.1:** Jangan gunakan `&&` langsung di PowerShell; gunakan `;` atau `cmd /c "npx tsc --noEmit && npm run lint && npm run build"`.
5. **STRICT LOCAL ONLY:** DILARANG KERAS menjalankan `ssh`, `scp`, deploy ke aaPanel (`192.168.1.111`), `git commit`, atau `git push`.

## 1. INVARIANT CONTRACT (TIDAK BOLEH RUSAK)
Semua hal berikut WAJIB tetap 100% identik secara visual, fungsional, dan arsitektural:
1. **Tema Steel-Navy Saat Ini:** Latar `#1a3047` / `#1f3750`, kartu `#243f5c`, border `#355577`, aksen `sky-400`/`#60a5fa`, Hero & Contact memakai `/images/wallpapers/wallpaper-section2.webp` dengan fade halus.
2. **SplashScreen:** Tetap menampilkan logo `ODC Server | OSCAR TAMBUNAN`, durasi minimal 1 detik (menunggu `window.load` jika koneksi lambat), baris `ID : ... | IP : ... | LOKASI : ...` dari `/api/client-info`, serta `Have a problem? Contact oss.tam1137@gmail.com`.
3. **Konten & Urutan Proyek:** Semua 8 proyek tetap utuh, urutan `#1` Private Homelab & `#2` Saring Opini, 5 baris per halaman, semua kartu mengarah ke `/projects/[slug]`, layout full-width `max-w-[1700px]` (`RULES.md`), tanpa `<video>`/`<iframe>`.
4. **Semua Rute & Fitur Aktif:** `/`, `/martha`, `/projects/[slug]`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/api/contact`, `/api/gallery`, `/api/client-info`, toggle bahasa ID/EN, carousel 3D Sertifikasi & Galeri + lightbox, drawer Infrastruktur & Asset Management, dan form kontak Resend.
5. **File CV Aman:** DILARANG menghapus file apa pun di `public/pdf/` atau file `.docx` di root proyek.
6. **Zero New Dependencies:** Jangan install paket npm baru di `package.json`.

## 2. FASE EKSEKUSI ATOMIK (WAJIB GATE CHECK SETIAP FASE)
Setiap fase wajib diakhiri dengan gate check: `cmd /c "npx tsc --noEmit && npm run lint"`.

### FASE 1 — Security, Caching & Zero-Leak Backend APIs
1. **`src/app/api/contact/route.ts`:**
   - Tambahkan helper `escapeHtml(str: string)` dan terapkan pada semua field user (`cleanName`, `cleanEmail`, `cleanSubject`, `cleanMessage`) sebelum interpolasi ke HTML email Resend.
   - Tambahkan batas panjang input: `name` (2–100), `email` (max 150), `subject` (max 150), `message` (5–5000).
   - Prioritaskan `cf-connecting-ip` sebelum `x-forwarded-for` untuk IP rate-limiting agar tidak bisa di-spoof di balik Cloudflare Tunnel.
   - Tambahkan flag `let envLoaded = false` pada `getEnv()` agar filesystem fallback hanya dipindai **1x per proses Node.js**, tidak berulang kali jika key kosong.
2. **`src/app/api/gallery/route.ts`:**
   - Ganti `fs.readdirSync` menjadi `await fs.promises.readdir`.
   - Ganti `.sort(() => Math.random() - 0.5)` menjadi algoritma **Fisher-Yates shuffle** $O(n)$ murni.
3. Jalankan Gate Check (`tsc` + `lint`).

### FASE 2 — Client JS Bundle Diet & Hydration Hygiene
1. **`src/context/LanguageContext.tsx`:**
   - Hindari hydration mismatch: inisialisasi state deterministik `'id'` pada render pertama, lalu baca `localStorage` di dalam `useEffect` (atau gunakan `useSyncExternalStore` dengan `getServerSnapshot = () => 'id'`).
   - Memoize `setLanguage`, `toggleLanguage`, `t` dengan `useCallback` dan context `value` dengan `useMemo`.
2. **Strip `62.61 KB` `src/data/projects.ts` dari Homepage Client Bundle:**
   - Definisikan tipe ringan `ProjectSummary` (`slug`, `name`, `nameEn`, `purpose`, `purposeEn`, `imageUrl`, `technologies` maksimal 5 item atau plus `totalTechCount`) di `src/types/index.ts`.
   - Di `src/app/page.tsx` (Server Component), map `projects` → `ProjectSummary[]` dan kirim sebagai prop ke `<ProjectsSection projects={projectSummaries} />`.
   - Hapus import `@/data/projects` dari `src/components/sections/ProjectsSection.tsx`.
3. **Code-Split Spec Sheet di `src/components/sections/AboutSection.tsx`:**
   - Pindahkan array data spesifikasi panjang & komponen panel detail (tabel hardware + pie chart aset) ke `src/components/sections/AboutSpecSheet.tsx` dan `src/data/infrastructure.ts`.
   - Muat `AboutSpecSheet` secara dinamis dengan `next/dynamic` hanya saat `selectedId !== null` (dengan skeleton tinggi setara agar CLS = 0).
4. **Hapus Redundant Fetch di `src/components/sections/GallerySection.tsx`:**
   - Jika `initialImages` dari server sudah terisi (`initialImages && initialImages.length > 0`), JANGAN langsung memanggil `fetch('/api/gallery')` saat mount (cukup gunakan data SSR secara langsung agar menghemat 1 HTTP request & re-render).
5. Jalankan Gate Check (`tsc` + `lint`).

### FASE 3 — Dead Code Removal, Hooks, CSS & Framer Motion Hygiene
1. **Verifikasi & Hapus Dead Files (hanya jika benar-benar 0 import):**
   - `src/components/ui/GlassCard.tsx`
   - `src/components/ui/ScrollIndicator.tsx`
   - `src/data/skills.ts`
   - `src/data/experience.ts`
2. **Optimasi Hook & Animasi:**
   - `src/components/ui/AnimatedSection.tsx`: ubah `transition-all` → `transition-[opacity,transform]` agar 100% GPU-composited.
   - `src/lib/hooks/useActiveSection.ts`: stabilkan dependency effect (pakai `sectionIds.join(',')`) dan cegah re-render redundan (`setActiveSection((prev) => (prev === next ? prev : next))`).
   - `src/app/globals.css`: tambahkan utility `.cv-auto { content-visibility: auto; contain-intrinsic-size: auto 720px; }` dan terapkan pada section below-the-fold (`SkillsSection`, `ExperienceSection`, `ProjectsSection`, `CertificationsSection`, `GallerySection`).
3. **Audit `src/app/martha/page.tsx`:**
   - Jika masih memakai `framer-motion` penuh, bungkus dengan `<LazyMotion features={domAnimation} strict>` + `m.*` atau ganti transisi sederhana dengan CSS murni.
4. Jalankan Gate Check (`tsc` + `lint`).

### FASE 4 — Optimasi Media Asset (`public/`) & Config Server
1. **Kompresi Media Berat (Gunakan Python `Pillow` jika tersedia — tanpa install npm baru):**
   - Kompresi file berat ke `.webp` (quality 82, max width 1600px, preserve aspect ratio) dan perbarui path di `src/data/certifications.ts` & `src/data/projects.ts` bila berubah:
     - `public/sertifikat/PK_PKKMB.png` (`1.22 MB`) → `.webp` (update `certifications.ts`)
     - `public/sertifikat/IESE_Corporate Finance Essential.png` (`450.6 KB`) → `.webp` (update `certifications.ts`)
     - `public/images/projects/pesonatari.jpg`, `labamen-portal.jpg`, `cloudflare-tunnel.jpg`, `labamen-admin.jpg` → `.webp` (update `projects.ts`)
     - `public/images/photography/*.jpg` → kompresi ke `.webp` (pastikan `page.tsx`, `GallerySection.tsx`, dan `/api/gallery/route.ts` tetap mendeteksi & menampilkannya dengan judul yang sama persis, termasuk `kota-tua-gambir` tetap tampil pertama).
   - Pastikan tidak ada gambar broken (verifikasi setiap path di `src/data/*.ts` eksis di `public/`).
2. **Server Config (`ecosystem.config.js` & `nginx.conf`):**
   - `ecosystem.config.js`: ubah `max_memory_restart: '512M'` → `'768M'` (tetap `node_args: '--max-old-space-size=512'`) agar PM2 punya ruang RSS 256MB dan tidak restart prematur.
   - `nginx.conf`: hapus `add_header X-XSS-Protection "1; mode=block" always;` dan tambahkan `upstream nextjs_upstream { server 127.0.0.1:3000; keepalive 32; }` dengan `proxy_set_header Connection "";` pada blok proxy statis.
3. Jalankan Gate Check (`tsc` + `lint`).

### FASE 5 — Production Build & Live Local Standalone Smoke Test (WAJIB)
1. Jalankan `cmd /c "npx tsc --noEmit && npm run lint && npm run build"`.
2. Catat perbandingan ukuran `.next/static/chunks` (total KB & chunk terbesar), `.next/static/css`, jumlah `'use client'`, dan ukuran total `public/` (MB) sebelum vs sesudah.
3. Salin `.next/static` dan `public` ke `.next/standalone/`, nyalakan sementara `PORT=3999 HOSTNAME=127.0.0.1 node .next/standalone/server.js`, uji HTTP 200 untuk:
   - `GET /`, `GET /martha`, `GET /projects/ovpt-private-homelab-infrastructure`, `GET /projects/saring-opini`
   - `GET /robots.txt`, `GET /sitemap.xml`
   - `GET /api/gallery`, `GET /api/client-info`
   - `POST /api/contact` dengan payload kosong → wajib HTTP `400`.
4. Matikan server sementara port `3999` dan pastikan port bersih.

## 3. FORMAT LAPORAN AKHIR
Berikan laporan ringkas (maks 1 tabel Before/After + daftar perubahan per fase + hasil smoke test). Ingatkan user bahwa perubahan masih **LOCAL ONLY** dan siap di-deploy ke aaPanel jika user sudah menyetujuinya.
```
