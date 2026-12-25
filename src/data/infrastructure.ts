export type CardId = 'hardware-systems' | 'asset';

export interface SpecRow {
  label: string;
  value: string;
}

export interface SpecSection {
  title: string;
  rows: SpecRow[];
}

export interface InfraSheetData {
  id: CardId;
  sheetTitle: string;
  sheetSubtitle: string;
  sections: SpecSection[];
}

export const INFRA_SHEETS: Record<CardId, InfraSheetData> = {
  'hardware-systems': {
    id: 'hardware-systems',
    sheetTitle: 'Hardware & Systems Infrastructure',
    sheetSubtitle: '',
    sections: [
      {
        title: 'Spesifikasi Prosesor & Performa',
        rows: [
          { label: 'Jumlah Inti Komputasi (Cores / Threads)', value: '8 Cores / 8 Threads Dedicated' },
          { label: 'Kecepatan Bus', value: '8 GT/s' },
          { label: 'TDP (Thermal Design Power)', value: '35 W' },
          { label: 'Arsitektur Instruksi', value: 'x86_64 (64-bit Architecture)' },
          { label: 'Sistem Operasi Host', value: 'Ubuntu 22.04 LTS Server (Linux 5.15+ Headless)' },
        ],
      },
      {
        title: 'Spesifikasi Memori & Penyimpanan',
        rows: [
          { label: 'Kapasitas Memori Utama (RAM)', value: '16 GB' },
          { label: 'Tipe & Kecepatan Memori', value: 'DDR4 2400 MHz (1.2V / 1.5V)' },
          { label: 'Konfigurasi Saluran Memori', value: 'Dual-Channel (2x 8 GB DIMM)' },
          { label: 'Total Kapasitas Penyimpanan', value: '3 TB (Hybrid Multi-Tier Storage)' },
          { label: 'Penyimpanan Primer (OS Boot Drive)', value: '128 GB SSD High-Speed NVMe/SATA' },
          { label: 'Penyimpanan Sekunder (Data Mass Storage)', value: '2 TB HDD 7200 RPM' },
          { label: 'Penyimpanan Tambahan (Expansion)', value: '1 TB High-Density Storage' },
        ],
      },
      {
        title: 'Grafis Prosesor & Antarmuka Layar',
        rows: [
          { label: 'Dukungan DirectX*', value: '12' },
          { label: 'Dukungan OpenGL*', value: '4.5' },
          { label: 'Dukungan Vulkan*', value: 'Ya' },
          { label: 'Antarmuka Output Tampilan', value: 'HDMI & DisplayPort Dual 4K @ 60Hz' },
        ],
      },
      {
        title: 'Teknologi Canggih & Virtualisasi Hardware',
        rows: [
          { label: 'Memori Intel® Optane™ Didukung', value: 'Tidak' },
          { label: 'Intel® Turbo Boost Technology', value: 'Tidak' },
          { label: 'Intel® Hyper-Threading Technology', value: 'Ya' },
          { label: 'Intel® TSX-NI', value: 'Tidak' },
          { label: 'Intel® 64', value: 'Ya' },
          { label: 'Set Instruksi', value: '64-bit' },
          { label: 'Ekstensi Set Instruksi', value: 'Intel® SSE4.1, Intel® SSE4.2, Intel® AVX2' },
          { label: 'Keadaan Diam (Idle States)', value: 'Ya' },
          { label: 'Enhanced Intel SpeedStep® Technology', value: 'Ya' },
          { label: 'Intel® Virtualization Technology (VT-x)', value: 'Ya' },
          { label: 'Intel® Virtualization Technology for Directed I/O (VT-d)', value: 'Ya' },
          { label: 'Intel® VT-x dengan Extended Page Tables (EPT)', value: 'Ya' },
        ],
      },
      {
        title: 'Platform Virtualisasi (Hypervisor Base)',
        rows: [
          { label: 'Platform Hypervisor', value: 'Proxmox VE (Type-1 Bare-Metal Hypervisor)' },
          { label: 'Mesin Virtualisasi', value: 'KVM Virtual Machines & Isolated LXC Containers' },
          { label: 'Sistem Operasi Dasar Host', value: 'Debian Linux 64-bit Enterprise Kernel' },
          {
            label: 'Alokasi Sumber Daya Fisik',
            value: '8 Cores Dedicated CPU, 16 GB DDR4 RAM, 3 TB Storage Array',
          },
          {
            label: 'Konsumsi Daya Operasional',
            value: '35W TDP (Efisiensi Tinggi Operasional 24/7)',
          },
        ],
      },
      {
        title: 'Layanan & Aplikasi Mandiri (Self-Hosted Stack)',
        rows: [
          {
            label: 'Server & Web Manager',
            value: 'aaPanel (LEMP Stack, Nginx Web Server, PHP, MySQL, Reverse Proxy)',
          },
          {
            label: 'Konektivitas Masuk Eksternal',
            value: 'Cloudflare Tunnel (cloudflared daemon - Bypass CGNAT tanpa port publik)',
          },
          {
            label: 'Private Cloud Storage',
            value: 'Nextcloud (Sinkronisasi berkas & penyimpanan privat mandiri di atas storage 3TB)',
          },
          {
            label: 'Penyaring DNS Lokal',
            value: 'AdGuard Home DNS (Pemblokiran iklan & pelacak jaringan lokal)',
          },
          {
            label: 'Upstream DNS Fallback',
            value: 'Cloudflare 1.1.1.1 & Google 8.8.8.8 (Resolusi Tercepat Otomatis)',
          },
        ],
      },
      {
        title: 'Spesifikasi Sambungan & Bandwidth FTTH',
        rows: [
          { label: 'Penyedia Layanan Internet (ISP)', value: 'PT Ekamas Mora Republik Tbk' },
          {
            label: 'Tipe Infrastruktur Jaringan',
            value: 'FTTH GPON (Fiber To The Home Direct Optical Link)',
          },
          { label: 'Kecepatan Bandwidth', value: '150 Mbps Simetris (Download & Upload)' },
          { label: 'Latensi Rata-Rata Gateway', value: '~1 ms (Local Fiber Gateway Depok)' },
          { label: 'Packet Loss', value: '0.00% (High Integrity Carrier Optical Link)' },
        ],
      },
      {
        title: 'Routing, DNS & Keamanan Jaringan',
        rows: [
          {
            label: 'DNS Primer Jaringan',
            value: 'AdGuard Home DNS (Pemblokir iklan & tracker jaringan lokal)',
          },
          {
            label: 'Upstream DNS Resolver',
            value: 'Cloudflare 1.1.1.1 / Google 8.8.8.8 (Auto-Switching Tercepat)',
          },
          {
            label: 'Antarmuka Jaringan Fisik LAN',
            value: 'Full Gigabit Ethernet (1000BASE-T Cat6e RJ45)',
          },
          { label: 'Tipe Pengalamatan IP Publik', value: 'IPv4 Carrier-Grade NAT (CGNAT) Protected' },
          { label: 'Port Terbuka Masuk (Inbound)', value: '0 Ports Open (Keamanan tanpa port forwarding)' },
          {
            label: 'Akses Masuk Jarak Jauh',
            value: 'Cloudflare Encrypted Tunnel (Mem-bypass CGNAT secara aman)',
          },
        ],
      },
    ],
  },
  asset: {
    id: 'asset',
    sheetTitle: 'Asset Management & Treasury Specifications',
    sheetSubtitle: '',
    sections: [
      {
        title: 'Distribusi Alokasi Portofolio',
        rows: [
          {
            label: 'Reksa Dana Pendapatan Tetap',
            value: 'PT Sinarmas Asset Management - Danamas Stabil',
          },
          { label: 'Deposito Perbankan Berjangka', value: 'PT Krom Bank Indonesia Tbk 7.5% p.a.' },
          {
            label: 'Obligasi Korporasi',
            value: 'PT Indah Kiat Pulp & Paper Tbk - INKP Kupon 6.5%',
          },
          { label: 'Obligasi Negara Ritel', value: 'Pemerintah Republik Indonesia - ORI-29T6' },
          { label: 'Saham Domestik IDX', value: 'Portofolio Saham Fundamental Terpilih IDX' },
          { label: 'Indeks Saham Global AS', value: 'BlackRock iShares Core S&P 500 ETF - IVV' },
          { label: 'Cadangan Kas Valuta Asing', value: 'Likuiditas Kas Multi-Currency SGD & MYR' },
        ],
      },
      {
        title: 'Metodologi & Tata Kelola Modal',
        rows: [
          {
            label: 'Tujuan Alokasi Modal',
            value: 'Capital Preservation & Sustainable Growth',
          },
          {
            label: 'Profil Risiko Portofolio',
            value: 'Konservatif - Moderat Berimbang - 70.4% Pendapatan Tetap & Kas',
          },
          {
            label: 'Frekuensi Peninjauan & Rebalancing',
            value: 'Kuartalan - Evaluasi Makro Berkala',
          },
          { label: 'Kerangka Analisis Ekuitas', value: 'Valuasi Fundamental Terarah' },
        ],
      },
    ],
  },
};

export const ASSET_ALLOCATIONS = [
  { label: 'PT Sinarmas Asset Management - Danamas Stabil', percent: 46.6, color: '#38bdf8' },
  { label: 'Deposito Krom Bank 7.5%', percent: 20.3, color: '#6366f1' },
  { label: 'Saham Domestik IDX', percent: 12.7, color: '#f59e0b' },
  { label: 'Cadangan Kas Valas SGD & MYR', percent: 11.0, color: '#10b981' },
  { label: 'BlackRock S&P 500 ETF IVV', percent: 5.9, color: '#a855f7' },
  { label: 'Obligasi INKP Kupon 6.5%', percent: 2.9, color: '#f43f5e' },
  { label: 'Obligasi Negara ORI-29T6', percent: 0.6, color: '#ec4899' },
];

export const assetPieGradient = (() => {
  let currentAngle = 0;
  const gradientStops = ASSET_ALLOCATIONS.map((item) => {
    const startAngle = currentAngle;
    const endAngle = currentAngle + (item.percent / 100) * 360;
    currentAngle = endAngle;
    return `${item.color} ${startAngle.toFixed(2)}deg ${endAngle.toFixed(2)}deg`;
  });
  return `conic-gradient(${gradientStops.join(', ')})`;
})();
