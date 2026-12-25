# Design & Layout Rules (`oscartambunan.dev`)

Aturan desain wajib untuk semua halaman, section, dan laman detail proyek di repository ini. Melengkapi hierarki tipografi 5 level pada [AGENTS.md](./AGENTS.md).

---

## 1. Full-Width Edge-to-Edge Layout (Anti-Sempit ke Tengah)
- **Wajib** gunakan container lebar penuh yang konsisten di seluruh section maupun halaman detail proyek:
  ```tsx
  className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16"
  ```
- **Dilarang** membungkus halaman utama, artikel, atau case study dengan container sempit seperti `max-w-2xl`, `max-w-3xl`, `max-w-4xl`, atau `max-w-5xl` yang menyisakan ruang kosong besar di kiri dan kanan pada layar desktop/ultrawide.
- Manfaatkan ruang horizontal secara proporsional dengan grid responsif:
  - Bab artikel / penjelasan teknis: `grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start` dengan pola **selang-seling kanan–kiri** (`idx % 2 === 1` → gambar di kiri via `lg:order-1`, teks di kanan via `lg:order-2`) agar tampilan dinamis dan tidak monoton.
  - Galeri **Dokumentasi Infrastruktur** ditempatkan di **bagian paling bawah** halaman (setelah pusat unduhan) dengan grid `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4`.
  - Pusat unduhan & kartu resource: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4`.

## 2. Wajib Pakai Foto & Aset yang Sudah Ada
- **Dilarang** membuat thumbnail/visual placeholder dari nol (seperti teks buatan dalam kotak gradasi atau ikon SVG pengganti) apabila foto/screenshot asli sudah tersedia di `public/images/`.
- Selalu gunakan aset gambar proyek yang sudah ada di `public/images/projects/` (contoh untuk homelab: `homelab-board.webp`, `beszel-telemetry.webp`, `beszel-monitor.webp`, `cloudflare-tunnel.jpg`, `nextcloud-vault.webp`, `adguard-dns.webp`).
- Setiap gambar non-hero wajib memakai `loading="lazy"` dan `decoding="async"` dengan rasio yang jelas agar tidak memicu *layout shift* (CLS = 0).

## 3. UI Bersih Tanpa Badge / Banner Berlebihan
- **Jangan** menambahkan badge pengulangan atau disclaimer yang mengganggu estetika seperti:
  - `Private Lab · Tanpa Tautan Langsung`
  - `Artikel · Privat`
  - Box peringatan panjang berisi alasan tidak ada link.
- Untuk proyek privat, cukup **hilangkan tombol link eksternal** dan arahkan klik kartu langsung ke halaman dokumentasi internal (`/projects/[slug]`). Biarkan tampilan bersih, editorial, dan langsung ke inti informasi.

## 4. Konsistensi Visual & Performa
- Pertahankan palet gelap (`#080a10`), permukaan `.glass-panel` / `bg-white/[0.025]`, dan border tipis `border-white/10`.
- Tidak boleh ada elemen `<iframe>` yang tidak perlu.
- Gunakan `next/link` untuk navigasi internal dan pastikan seluruh link eksternal (download resmi / source code) menggunakan `target="_blank" rel="noopener noreferrer"`.
