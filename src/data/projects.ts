import { Project } from '@/types';

const ICONS = 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg';

export const projects: Project[] = [
  {
    slug: 'ovpt-private-homelab-infrastructure',
    category: 'devops',
    iconUrl: `${ICONS}/homarr.svg`,
    name: 'OVPT Private Homelab & Self-Hosted Infrastructure',
    nameEn: 'OVPT Private Homelab & Self-Hosted Infrastructure',
    purpose:
      'Dokumentasi terpadu seluruh ekosistem private homelab: 6-node telemetry Homarr & Beszel, cluster bare-metal Proxmox VE, Cloudflare Zero-Trust Tunnel, Nextcloud Vault, dan AdGuard Home DNS.',
    purposeEn:
      'Unified private homelab architecture combining 6-node Homarr & Beszel telemetry, dual-node Proxmox VE virtualization, Cloudflare Zero-Trust Tunnel, Nextcloud Vault, and AdGuard Home DNS.',
    imageUrl: '/images/projects/homelab-board.webp',
    galleryImages: [
      {
        url: '/images/projects/homelab-board.webp',
        alt: 'OVPT Homelab Dashboard & Homarr',
        tag: 'Homarr Command Center',
        sectionId: 'telemetry',
      },
      {
        url: '/images/projects/beszel-telemetry.webp',
        alt: 'Beszel Telemetry Multi-Node',
        tag: 'Proxmox VE Telemetry',
        sectionId: 'virtualization',
      },
      {
        url: '/images/projects/beszel-monitor.webp',
        alt: 'Beszel Live Resource Monitor',
        tag: 'Beszel Node Monitor',
        sectionId: 'telemetry',
      },
      {
        url: '/images/projects/cloudflare-tunnel.webp',
        alt: 'Cloudflare Zero-Trust Tunnel Analytics',
        tag: 'Cloudflare Tunnel',
        sectionId: 'networking',
      },
      {
        url: '/images/projects/nextcloud-vault.webp',
        alt: 'Nextcloud Private Cloud Vault',
        tag: 'Nextcloud Vault',
        sectionId: 'nextcloud',
      },
      {
        url: '/images/projects/adguard-dns.webp',
        alt: 'AdGuard Home Private DNS Dashboard',
        tag: 'AdGuard Home DNS',
        sectionId: 'dns',
      },
    ],
    technologies: [
      'Proxmox VE',
      'Ubuntu Server',
      'Homarr & Beszel',
      'Cloudflare Tunnel',
      'Nextcloud',
      'AdGuard Home',
      'Docker',
      'Nginx Reverse Proxy',
    ],
    contributions: [
      'Menyatukan pusat kendali Homarr & telemetry Beszel Hub untuk memantau 6 node server secara real-time (CPU, RAM, disk, suhu, bandwidth)',
      'Mengoperasikan cluster virtualisasi bare-metal 2-node Proxmox VE dengan isolasi KVM VM dan LXC container berbasis Ubuntu/Debian',
      'Mengalirkan seluruh trafik web via Cloudflare Zero-Trust Tunnel (outbound-only) tanpa membuka port forwarding di router rumah',
      'Menjalankan Nextcloud private cloud storage serta AdGuard Home private DNS dengan enkripsi DoH dan tuning performa ringan',
    ],
    technicalChallenge:
      'Menjaga seluruh layanan private homelab tetap aman, terisolasi, dan stabil 24/7 di balik CGNAT ISP tanpa mengekspos alamat IP publik maupun dashboard internal.',
    status: 'Private Lab',
    isPrivate: true,
    publishedAt: '2026',
    readingTime: '6 menit baca',
    links: [],
    caseStudy: {
      overview:
        'OVPT Private Homelab adalah laboratorium DevOps dan infrastruktur mandiri yang saya bangun untuk menjalankan seluruh kebutuhan web hosting, penyimpanan arsip pribadi, pemantauan server, dan penyaringan DNS jaringan rumah tanpa bergantung penuh pada VPS komersial.\n\nProyek ini menyatukan lima komponen inti yang saling terhubung: pusat kendali Homarr & Beszel untuk telemetry 6 node, cluster virtualisasi bare-metal dual-node Proxmox VE, jaringan edge zero-trust berbasis Cloudflare Tunnel dan Nginx, penyimpanan cloud pribadi Nextcloud, serta server DNS privat AdGuard Home.',
      problem:
        'Mengelola banyak aplikasi web dan layanan mandiri di dua perangkat fisik membutuhkan isolasi resource yang rapi, pemantauan kondisi hardware 24/7, serta metode akses jarak jauh yang aman tanpa membuka port forwarding di router rumah yang berada di balik CGNAT ISP.',
      role: 'DevOps & Infrastructure Engineer',
      architecture:
        'Cloudflare Anycast Edge (WAF/SSL/CDN) -> Encrypted Outbound Tunnel (cloudflared) -> Nginx Reverse Proxy -> Dual-Node Proxmox VE (Ubuntu/Debian KVM VMs & LXC Containers: Homarr, Beszel Hub, Nextcloud, AdGuard Home).',
      implementation:
        'Setiap beban kerja dipisahkan per VM dan LXC container dengan reverse proxy Nginx untuk routing, kompresi gzip, header keamanan, dan caching statis jangka panjang.',
      technicalConsiderations:
        'Right-sizing RAM LXC, tuning batas upload Nextcloud hingga 16 GB, pemantauan suhu hardware real-time, dan snapshot rutin sebelum pembaruan sistem.',
      securityConsiderations:
        'Outbound-only tunnel tanpa port masuk terbuka, MFA pada layanan penyimpanan, DNS DoH terenkripsi, dan tidak mempublikasikan URL dashboard privat.',
      challenges:
        'Menyeimbangkan efisiensi RAM dan disk I/O pada perangkat bare-metal sekaligus mempertahankan uptime tinggi bagi layanan web produksi.',
      lessonsLearned:
        'Menyatukan konfigurasi berbasis Docker Compose, skrip shell, dan dokumentasi terstruktur mempercepat pemeliharaan dan pemulihan sistem.',
      result:
        'Seluruh 6 node homelab terpantau 24/7 secara efisien dan aman sebagai fondasi hosting mandiri untuk berbagai proyek portofolio.',
    },
    articleSections: [
      {
        id: 'telemetry',
        tag: 'TELEMETRY & COMMAND CENTER',
        title: 'Homarr & Beszel Hub: Pusat Kendali 6 Node',
        summary:
          'Sebelum memiliki dashboard terpusat, memeriksa kondisi tiap VM, container, dan suhu perangkat mengharuskan login SSH satu per satu. Untuk menyelesaikannya, saya membangun portal satu-pintu berbasis Homarr yang dipadukan dengan Beszel Hub melalui Nginx reverse proxy agar seluruh status layanan dan metrik performa dapat dipantau dari satu layar.\n\nDi balik layar, agen ringan beszel-agent dipasang melalui systemd pada 6 node sekaligus, terdiri dari 2 host Proxmox VE, 2 KVM Virtual Machine, dan 2 LXC Container. Setiap node melaporkan utilisasi CPU, konsumsi RAM, pemakaian disk, sensor suhu, load average, serta kecepatan upload/download secara real-time dengan jejak memori yang tetap hemat.',
        imageUrl: '/images/projects/homelab-board.webp',
        imageAlt: 'OVPT Homelab Dashboard & Telemetry',
        highlights: [
          'Agen ringan (beszel-agent) berjalan pada 2 host Proxmox VE, 2 KVM VM, dan 2 LXC container.',
          'Satu pintu masuk Nginx reverse proxy (/ untuk Homarr dan /monitor/ untuk Beszel Hub).',
          'Seluruh panel monitoring dikunci di jaringan privat tanpa tautan publik.',
        ],
        codeSnippet: {
          title: 'docker-compose.yml (Beszel Hub & Homarr)',
          language: 'yaml',
          code: `services:
  beszel:
    image: henrygd/beszel:latest
    container_name: beszel-hub
    restart: unless-stopped
    ports:
      - "127.0.0.1:8090:8090"
    volumes:
      - ./beszel_data:/beszel_data

  homarr:
    image: ghcr.io/ajnart/homarr:latest
    container_name: homarr-dashboard
    restart: unless-stopped
    ports:
      - "127.0.0.1:7575:7575"
    volumes:
      - ./homarr/configs:/app/data/configs
      - ./homarr/icons:/app/public/icons`,
        },
        downloads: [
          {
            label: 'Homarr Official Docs',
            description: 'Panduan instalasi dan kustomisasi dashboard homelab.',
            url: 'https://homarr.dev/docs/getting-started/',
          },
          {
            label: 'Beszel GitHub',
            description: 'Source code dan panduan agen monitoring server ringan.',
            url: 'https://github.com/henrygd/beszel',
          },
        ],
      },
      {
        id: 'virtualization',
        tag: 'DUAL-NODE CLUSTER',
        title: 'Proxmox VE & Ubuntu Server LTS: Fondasi Bare-Metal',
        summary:
          'Lapisan dasar homelab berjalan di atas cluster bare-metal 2-node Proxmox VE yang memungkinkan pemisahan workload secara bersih menggunakan KVM Virtual Machine (untuk aplikasi produksi & isolasi kernel penuh) serta LXC Container (untuk layanan ringan seperti DNS dan monitoring).\n\nHost aplikasi utama menggunakan Ubuntu Server LTS karena stabil, ringan, dan didukung luas di ekosistem DevOps. Setiap pembaruan kernel atau perubahan konfigurasi besar selalu didahului snapshot Proxmox sehingga rollback bisa dilakukan dalam hitungan detik bila terjadi kendala.',
        imageUrl: '/images/projects/beszel-telemetry.webp',
        imageAlt: 'Proxmox VE Dual-Node Resource Telemetry',
        highlights: [
          'Isolasi jelas antara aplikasi produksi web, storage cloud, DNS internal, dan layanan monitoring.',
          'Optimasi alokasi RAM/CPU per container agar tidak terjadi swap thrashing.',
          'Snapshot rutin sebelum pembaruan kernel atau konfigurasi besar.',
        ],
        codeSnippet: {
          title: 'ubuntu-bootstrap.sh (Setup Awal VM)',
          language: 'bash',
          code: `# Update sistem & pasang paket inti DevOps
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git ufw fail2ban htop

# Firewall dasar: hanya izinkan SSH dari jaringan LAN
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow from 192.168.1.0/24 to any port 22
sudo ufw enable`,
        },
        downloads: [
          {
            label: 'Download Proxmox VE ISO',
            description: 'Installer resmi hypervisor bare-metal open-source.',
            url: 'https://www.proxmox.com/en/downloads/proxmox-virtual-environment/iso',
          },
          {
            label: 'Download Ubuntu Server LTS',
            description: 'ISO resmi Ubuntu Server untuk VM & host Linux.',
            url: 'https://ubuntu.com/download/server',
          },
        ],
      },
      {
        id: 'networking',
        tag: 'ZERO-TRUST EDGE',
        title: 'Cloudflare Tunnel & Nginx Reverse Proxy Gateway',
        summary:
          'Menghubungkan server lokal ke internet tanpa IP publik statis adalah tantangan klasik bagi homelab rumahan. Saya mengatasinya dengan memasang daemon cloudflared yang membuka outbound-only encrypted tunnel menuju jaringan Anycast Cloudflare, sehingga nol port masuk dibuka pada router.\n\nDi sisi server internal, Nginx bertugas sebagai reverse proxy sekaligus pengatur kompresi gzip, security headers (nosniff, SAMEORIGIN, Referrer-Policy), dan caching statis immutable selama 1 tahun untuk file hasil build aplikasi web modern.',
        imageUrl: '/images/projects/cloudflare-tunnel.webp',
        imageAlt: 'Cloudflare Zero-Trust Tunnel Analytics',
        highlights: [
          'Bypass ISP CGNAT dan eliminasi penuh risiko port forwarding terbuka.',
          'Proteksi DDoS, WAF, SSL/TLS otomatis, serta CDN edge caching global.',
          'Dilengkapi mode halaman maintenance terpadu untuk pemeliharaan cluster.',
        ],
        codeSnippet: {
          title: 'cloudflared/config.yml (Contoh Sanitasi)',
          language: 'yaml',
          code: `tunnel: <TUNNEL_UUID>
credentials-file: /etc/cloudflared/<TUNNEL_UUID>.json

ingress:
  - hostname: app.example.com
    service: http://127.0.0.1:3000
  - hostname: cloud.example.com
    service: http://127.0.0.1:8080
  - service: http_status:404`,
        },
        downloads: [
          {
            label: 'Download cloudflared',
            description: 'Binary resmi Cloudflare Tunnel untuk Linux/Windows/macOS.',
            url: 'https://github.com/cloudflare/cloudflared/releases',
          },
          {
            label: 'Nginx Official Docs',
            description: 'Dokumentasi resmi reverse proxy, gzip & caching.',
            url: 'https://nginx.org/en/docs/',
          },
        ],
      },
      {
        id: 'nextcloud',
        tag: 'PRIVATE CLOUD STORAGE',
        title: 'Nextcloud Vault: Penyimpanan Mandiri Berkecepatan Tinggi',
        summary:
          'Nextcloud dioperasikan sebagai pengganti layanan cloud komersial untuk menyimpan dokumen kuliah, backup proyek, dan arsip pribadi dengan kendali penuh atas data. Tumpukan layanannya terdiri dari Apache2, PHP 8.2, basis data MariaDB, dan Redis untuk memory cache serta file locking.\n\nKonfigurasi PHP disesuaikan agar mendukung unggahan file besar hingga 16 GB tanpa timeout, sementara akses dari luar rumah tetap dilindungi autentikasi dua faktor (MFA) dan routing terenkripsi.',
        imageUrl: '/images/projects/nextcloud-vault.webp',
        imageAlt: 'Nextcloud Private Cloud Vault',
        highlights: [
          'Tuning PHP & Apache2 untuk upload berkas besar yang stabil tanpa timeout.',
          'Redis memory cache mempercepat navigasi web UI dan file locking.',
          'Diamankan dengan autentikasi multi-faktor (MFA) dan akses terenkripsi.',
        ],
        codeSnippet: {
          title: 'php-upload-tuning.ini (Upload 16 GB)',
          language: 'ini',
          code: `upload_max_filesize = 16G
post_max_size = 16G
memory_limit = 1024M
max_execution_time = 3600
max_input_time = 3600`,
        },
        downloads: [
          {
            label: 'Download Nextcloud Server',
            description: 'Paket instalasi & image Docker resmi Nextcloud.',
            url: 'https://nextcloud.com/install/',
          },
          {
            label: 'Nextcloud Desktop & Mobile',
            description: 'Aplikasi sinkronisasi untuk semua perangkat.',
            url: 'https://nextcloud.com/install/#desktop-files',
          },
        ],
      },
      {
        id: 'dns',
        tag: 'PRIVATE DNS & FILTERING',
        title: 'AdGuard Home: Private DNS & Proteksi Jaringan',
        summary:
          'Seluruh perangkat di jaringan lokal diarahkan ke container LXC Debian yang menjalankan AdGuard Home sebagai private DNS resolver. Layanan ini memblokir domain iklan, tracker analitik, dan situs berbahaya langsung di tingkat DNS sebelum sempat memuat aset di perangkat.\n\nUpstream query diteruskan melalui DNS-over-HTTPS (DoH) terenkripsi agar riwayat permintaan domain lebih terjaga privasinya, sementara beban container tetap ringan dengan alokasi RAM sekitar 512 MB.',
        imageUrl: '/images/projects/adguard-dns.webp',
        imageAlt: 'AdGuard Home Private DNS Dashboard',
        highlights: [
          'Footprint memori sangat efisien (~512 MB limit container).',
          'Upstream DNS-over-HTTPS (DoH) terenkripsi untuk privasi kueri.',
          'Admin UI hanya diakses lewat jaringan privat terautentikasi.',
        ],
        codeSnippet: {
          title: 'nginx-security-headers.conf',
          language: 'nginx',
          code: `add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "SAMEORIGIN" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;

location /_next/static/ {
    proxy_pass http://127.0.0.1:3000;
    add_header Cache-Control "public, max-age=31536000, immutable";
    access_log off;
}`,
        },
        downloads: [
          {
            label: 'Download AdGuard Home',
            description: 'Source code & binary resmi AdGuard Home.',
            url: 'https://github.com/AdguardTeam/AdGuardHome',
          },
          {
            label: 'Docker Engine (Ubuntu)',
            description: 'Panduan instalasi resmi Docker Engine di Ubuntu Server.',
            url: 'https://docs.docker.com/engine/install/ubuntu/',
          },
        ],
      },
    ],
    resources: [
      {
        name: 'Ubuntu Server LTS',
        category: 'Operating System',
        description: 'Sistem operasi Linux stabil untuk VM & host produksi.',
        url: 'https://ubuntu.com/download/server',
      },
      {
        name: 'Proxmox VE',
        category: 'Hypervisor',
        description: 'Platform virtualisasi bare-metal untuk KVM VM & LXC container.',
        url: 'https://www.proxmox.com/en/downloads/proxmox-virtual-environment/iso',
      },
      {
        name: 'Nextcloud',
        category: 'Private Cloud',
        description: 'Cloud storage mandiri untuk arsip dan sinkronisasi lintas perangkat.',
        url: 'https://nextcloud.com/install/',
      },
      {
        name: 'Docker Engine',
        category: 'Containerization',
        description: 'Runtime container ringan untuk deployment yang konsisten.',
        url: 'https://docs.docker.com/engine/install/ubuntu/',
      },
      {
        name: 'Cloudflare cloudflared',
        category: 'Zero-Trust Tunnel',
        description: 'Daemon tunnel outbound-only tanpa eksposur IP publik.',
        url: 'https://github.com/cloudflare/cloudflared/releases',
      },
      {
        name: 'Homarr',
        category: 'Dashboard',
        description: 'Portal dashboard satu-pintu untuk layanan self-hosted.',
        url: 'https://homarr.dev/docs/getting-started/',
      },
      {
        name: 'Beszel',
        category: 'Monitoring',
        description: 'Telemetry server ringan untuk CPU, RAM, disk, suhu & jaringan.',
        url: 'https://github.com/henrygd/beszel',
      },
      {
        name: 'AdGuard Home',
        category: 'Private DNS',
        description: 'Server DNS lokal untuk ad-blocking, anti-tracker & DoH.',
        url: 'https://github.com/AdguardTeam/AdGuardHome',
      },
    ],
  },
  {
    slug: 'saring-opini',
    category: 'fullstack',
    name: 'Saring Opini (AI Fact-Checking & Anti-Hoax Platform)',
    nameEn: 'Saring Opini (AI Fact-Checking & Anti-Hoax Platform)',
    purpose:
      'Juara 2 Software Development KOMPRES 16: platform verifikasi berita & pesan berantai anti-hoax berbasis analisis multi-sumber AI, SSE real-time streaming, dan arsitektur stateless tanpa database.',
    purposeEn:
      '2nd Place KOMPRES 16 Software Development: independent AI fact-checking & anti-hoax platform with multi-source verification, real-time SSE streaming, and stateless zero-database architecture.',
    imageUrl: '/images/projects/saringopini.webp',
    technologies: [
      'Next.js 16',
      'TypeScript Strict',
      'Tailwind CSS 4',
      'SSE Streaming',
      'OpenRouter AI',
      'Tavily Search API',
      'Jina Reader API',
      'Zod 4',
      'GSAP 3',
    ],
    contributions: [
      'Meraih Juara 2 Kategori Software Development pada Kompetisi Kreativitas Pembuatan Software (KOMPRES 16) Universitas Gunadarma',
      'Merancang pipeline verifikasi 5 tahap real-time via Server-Sent Events (SSE ReadableStream) di /api/verify/stream tanpa timer simulasi palsu',
      'Mengintegrasikan OpenRouter AI (Gemini 2.5 Flash / Llama 3.3 70B), Tavily Search API (portal resmi Dewan Pers), dan Jina Reader API (ekstraksi teks Markdown bersih)',
      'Membangun Same-Event Corroboration Algorithm (skor relevansi >= 60) dan skor keyakinan 0–100% dengan arsitektur stateless ramah privasi (Zero Database)',
    ],
    technicalChallenge:
      'Menghindari halusinasi AI dan salah tafsir antara peristiwa serupa di lokasi atau waktu berbeda sambil menjaga latensi streaming responsif tanpa menyimpan pesan pribadi pengguna.',
    status: 'Juara 2 KOMPRES 16 · Sistem Aktif',
    publishedAt: '2026',
    readingTime: '5 menit baca',
    links: [
      {
        type: 'live',
        url: 'https://saringopini.simgun.my.id',
        label: 'Kunjungi saringopini.simgun.my.id',
      },
    ],
    caseStudy: {
      overview:
        'Saring Opini (saringopini.simgun.my.id) adalah platform verifikasi berita dan anti-hoax independen yang membawa saya meraih Juara 2 Kategori Software Development pada ajang KOMPRES 16 Program Studi Teknik Informatika Universitas Gunadarma.\n\nAplikasi web publik ini dirancang untuk membantu masyarakat menyaring kebenaran tautan berita maupun pesan broadcast WhatsApp sebelum menyebarkannya. Sistem bekerja secara objektif, cepat, dan transparan dengan membandingkan klaim pengguna terhadap portal berita resmi terdaftar di Dewan Pers (Kompas, Detik, Tempo, Antara, CNN Indonesia, TurnBackHoax, dan lainnya).',
      problem:
        'Pesan berantai WhatsApp dan judul berita sensasional kerap menyebar jauh lebih cepat daripada klarifikasi resmi. Pengecekan fakta secara manual membutuhkan waktu, sementara banyak klaim keliru justru memelintir peristiwa nyata dari lokasi atau waktu berbeda agar tampak meyakinkan.',
      role: 'Full-Stack Developer & AI Pipeline Architect',
      architecture:
        'User Input (URL / Broadcast) -> /api/verify/stream (SSE) -> 1. Query & Entity Extraction (OpenRouter AI) -> 2. News Retrieval (Tavily Search API) -> 3. Clean Scraping (Jina Reader API) -> 4. Same-Event Scoring (skor >= 60) -> 5. Fact Decision Synthesis (OpenRouter AI) -> Verdict & Evidence Card.',
      implementation:
        'Dibangun dengan Next.js 16.3 (App Router, Turbopack), React 19, TypeScript Strict, Tailwind CSS v4 (Neo-Brutalism Dark Palette: #0D0D0D, #141414, #FFD12F), validasi Zod 4, serta animasi mikro GSAP 3. Seluruh progres 6 tahapan analisis dikirim secara nyata ke browser melalui Server-Sent Events (SSE).',
      technicalConsiderations:
        'Arsitektur stateless tanpa database membuat footprint server sangat ringan sekaligus menjamin pesan pengguna hanya hidup sementara di memori selama proses verifikasi.',
      securityConsiderations:
        'Privasi terjaga penuh (zero database storage), validasi skema input ketat dengan Zod 4, aksesibilitas WCAG 2.1 AA (kontras >= 4.5:1, touch target >= 44px, :focus-visible, prefers-reduced-motion).',
      challenges:
        'Merancang algoritma penyaringan peristiwa yang sama (Same-Event Corroboration) agar berita dengan kata kunci mirip namun beda daerah tidak dicampuradukkan sebagai bukti.',
      lessonsLearned:
        'Menggabungkan LLM dengan retrieval sumber resmi (RAG terverifikasi), penyaringan geografis/entitas, dan streaming SSE menghasilkan keputusan cek fakta yang jauh lebih transparan dan dapat dipercaya.',
      result:
        'Meraih Juara 2 Software Development KOMPRES 16 Universitas Gunadarma dan beroperasi live secara publik di saringopini.simgun.my.id.',
    },
    articleSections: [
      {
        id: 'pipeline-verifikasi',
        tag: 'STATELESS AI PIPELINE',
        title: 'Verifikasi Multi-Sumber 5 Tahap & Streaming Real-Time (SSE)',
        summary:
          'Berbeda dari chatbot AI biasa yang menjawab dari memori model, Saring Opini menjalankan pipeline verifikasi independen melalui satu endpoint Server-Sent Events (/api/verify/stream). Setiap klaim URL maupun teks broadcast diekstrak entitasnya (subjek, lokasi, tanggal) dengan OpenRouter AI, lalu dicari silang ke portal berita resmi Dewan Pers lewat Tavily Search API.\n\nIsi artikel pembanding diambil bersih dalam format Markdown menggunakan Jina Reader API, disaring dengan Same-Event Algorithm (skor relevansi geografis & entitas >= 60), lalu disintesis kembali untuk mengeluarkan vonis FAKTA, HOAX, atau PERLU VERIFIKASI lengkap dengan persentase keyakinan (0–100%) dan tautan bukti asli.',
        imageUrl: '/images/projects/saringopini.webp',
        imageAlt: 'Antarmuka Publik Saring Opini',
        highlights: [
          'Dukungan input ganda: tautan berita (URL) maupun teks panjang pesan berantai WhatsApp.',
          '6 tahapan progres riil lewat SSE ReadableStream tanpa timer simulasi palsu.',
          'Zero Database: data pesan diproses di memori server dan langsung dibuang setelah selesai.',
        ],
        downloads: [
          {
            label: 'Kunjungi saringopini.simgun.my.id',
            description: 'Coba verifikasi tautan berita atau pesan berantai secara langsung.',
            url: 'https://saringopini.simgun.my.id',
          },
        ],
      },
      {
        id: 'aksesibilitas-stack',
        tag: 'AWARD & ARCHITECTURE',
        title: 'Juara 2 KOMPRES 16, Neo-Brutalism UI & WCAG 2.1 AA',
        summary:
          'Selain ketajaman logika cek fakta, antarmuka Saring Opini dirancang dengan palet gelap Neo-Brutalism yang tegas agar nyaman dibaca dan mudah digunakan siapa saja. Seluruh tombol dan kontrol memenuhi standar sentuh mobile (>= 44px), rasio kontras tinggi (>= 4.5:1), navigasi keyboard lengkap (:focus-visible), serta dukungan prefers-reduced-motion.\n\nKombinasi Next.js 16, TypeScript Strict, Zod 4, dan GSAP 3 menghadirkan pengalaman verifikasi cepat, halus, dan layak memenangkan Juara 2 Kategori Software Development pada KOMPRES 16 Universitas Gunadarma.',
        highlights: [
          'Juara 2 Software Development, KOMPRES 16, Prodi Teknik Informatika Universitas Gunadarma (2026).',
          'OpenRouter LLM Gateway (Gemini 2.5 Flash / Llama 3.3 70B) + Tavily + Jina Reader.',
          'Transparansi penuh: setiap kesimpulan selalu menyertakan tautan artikel pembanding asli.',
        ],
      },
    ],
  },
  {
    slug: 'kerjain-local-service-marketplace',
    category: 'fullstack',
    iconUrl: '/images/logos/kerjain.avif',
    name: 'Kerjain (Hyperlocal Service Marketplace)',
    nameEn: 'Kerjain (Hyperlocal Service Marketplace)',
    purpose:
      'Marketplace jasa dan bantuan mikro lokal berbasis Next.js 16, Prisma 7, dan PostgreSQL yang mempertemukan Konsumen dengan Mitra kerja terdekat secara cepat, aman, dan transparan.',
    purposeEn:
      'Hyperlocal service marketplace powered by Next.js 16, Prisma 7, and PostgreSQL connecting consumers with nearby local workers.',
    imageUrl: '/images/projects/kerjain-live.webp',
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript 5',
      'Prisma 7',
      'PostgreSQL',
      'Tailwind CSS 4',
      'Zustand',
      'Geoapify API',
    ],
    contributions: [
      'Merancang aplikasi monorepo full-stack Next.js 16 (App Router & REST API /api/v1/) dengan skema Prisma 7 di PostgreSQL',
      'Membangun alur posting pekerjaan 5 langkah dengan kompresi foto otomatis di browser (HTML5 Canvas JPEG) dan perhitungan jarak GPS via Geoapify',
      'Mengimplementasikan sistem escrow (rekber), galeri progres foto lapangan, slider Swipe-to-Confirm, serta dompet digital mitra dengan grafik QRIS vs Tunai',
      'Menghadirkan obrolan real-time in-app dengan lightbox foto, lonceng notifikasi, dan pemulihan sandi OTP 6-digit via Resend Email API',
    ],
    technicalChallenge:
      'Menjaga pengalaman interaksi mobile tetap mulus 60fps saat menampilkan peta jarak, galeri progres foto, grafik pendapatan, dan notifikasi real-time pada perangkat ponsel.',
    status: 'Sistem Aktif',
    publishedAt: '2026',
    readingTime: '5 menit baca',
    links: [{ type: 'live', url: 'https://kerjain.simgun.my.id/', label: 'Kunjungi kerjain.simgun.my.id' }],
    caseStudy: {
      overview:
        'Kerjain adalah platform ekonomi sirkular dan pasar jasa on-demand hyperlocal yang saya rancang untuk membantu masyarakat menyelesaikan berbagai kebutuhan harian, mulai dari pertukangan, kebersihan, angkat barang, kurir mikro, hingga reparasi, melalui tenaga mitra kerja lokal yang dekat dan transparan.\n\nAplikasi ini dibangun dengan arsitektur full-stack modern berbasis Next.js 16 (Turbopack & App Router), React 19, TypeScript 5, Prisma 7 ORM, dan PostgreSQL, dengan desain mobile-first bergaya Liquid Glassmorphism serta navigasi Floating Dock 5 kolom.',
      problem:
        'Mencari bantuan jasa harian yang cepat, aman, dan berharga jelas sering kali hanya mengandalkan informasi dari mulut ke mulut atau grup chat tanpa jaminan penyelesaian. Di sisi lain, pekerja lepas lokal kesulitan menjangkau calon pelanggan di radius sekitar mereka.',
      role: 'Full-Stack Developer & Product Architect',
      architecture:
        'Next.js 16 App Router (UI + /api/v1/ REST: auth, jobs, messages, notifications, payments, reviews, users, wallet) -> Prisma 7 ORM -> PostgreSQL | Geoapify (GPS & Geocoding) | Resend Email API (OTP 6-digit).',
      implementation:
        'Seluruh siklus transaksi didukung penuh: registrasi multi-peran (Konsumen/Mitra), posting pekerjaan bertahap dengan kompresi foto otomatis sebelum upload, radar pencarian pekerjaan terdekat, chat in-app dengan lightbox foto layar penuh, serta pencairan saldo ke dompet mitra.',
      technicalConsiderations:
        'Memoization daftar pekerjaan, obrolan, dan riwayat transaksi agar ringan di memori ponsel; lazy loading lampiran gambar; serta pemotongan foto profil melingkar di sisi klien.',
      securityConsiderations:
        'Proteksi rute berbasis peran, mekanisme escrow (dana ditahan hingga pekerjaan dikonfirmasi selesai), dan reset kata sandi OTP 6-digit via email.',
      challenges:
        'Menyatukan alur dua peran berbeda (Konsumen dan Mitra) beserta state notifikasi, dompet, dan progres kerja dalam satu antarmuka yang tetap sederhana.',
      lessonsLearned:
        'Kompresi gambar di sisi klien (HTML5 Canvas) dan memoization komponen secara signifikan memangkas pemakaian data dan beban CPU pada perangkat mobile.',
      result:
        'Platform Kerjain aktif beroperasi secara publik di kerjain.simgun.my.id dengan seluruh fitur marketplace end-to-end.',
    },
    articleSections: [
      {
        id: 'konsumen-mitra',
        tag: 'DUAL-ROLE WORKFLOW',
        title: 'Pengalaman Konsumen & Mitra dalam Satu Aplikasi',
        summary:
          'Dari sisi Konsumen, pengguna dapat memposting pekerjaan dalam formulir bertahap 5 langkah yang dilengkapi kompresi foto otomatis menggunakan HTML5 Canvas JPEG agar hemat kuota sebelum dikirim ke server. Lokasi dihitung secara presisi melalui Geoapify API untuk menampilkan jarak aktual antara pemosting dan mitra.\n\nDari sisi Mitra Kerja, tersedia tombol Radar Zap Energy untuk mengaktifkan status siap menerima order, daftar pekerjaan publik terdekat dengan estimasi imbalan, pembaruan progres berbasis foto langsung dari lapangan, serta mekanisme Swipe-to-Confirm saat pekerjaan dinyatakan selesai.',
        imageUrl: '/images/projects/kerjain-live.webp',
        imageAlt: 'Antarmuka Live Marketplace Kerjain',
        highlights: [
          'Formulir posting pekerjaan 5 langkah dengan kompresi foto otomatis di sisi klien.',
          'Deteksi lokasi GPS dan perhitungan jarak presisi via Geoapify API.',
          'Pembayaran escrow (rekber): dana aman dan baru cair setelah pekerjaan dikonfirmasi selesai.',
          'Dompet digital mitra lengkap dengan grafik perbandingan pendapatan QRIS vs Tunai.',
        ],
      },
      {
        id: 'arsitektur-kerjain',
        tag: 'API & REALTIME UX',
        title: 'Arsitektur API /api/v1/, Chat In-App & OTP Email',
        summary:
          'Seluruh komunikasi frontend–backend dibangun melalui REST API terstruktur di bawah /api/v1/ yang mencakup modul auth, jobs (accept, start, finish, progress), messages, notifications, payments, reviews, users, dan wallet. Global state autentikasi dikelola dengan Zustand sementara caching asinkron menjaga respons navigasi tetap cepat.\n\nUntuk komunikasi langsung, tersedia fitur in-app chat dengan indikator status terbaca dan lightbox pratinjau foto layar penuh (zoom & unduh tanpa membuka tab baru). Pemulihan kata sandi ditangani dengan kode OTP 6-digit yang dikirim instan melalui integrasi Resend Email API.',
        highlights: [
          '8 grup endpoint REST API terstruktur di atas Prisma 7 & PostgreSQL.',
          'Optimasi memoization pada daftar pekerjaan, pesan, dan riwayat transaksi untuk performa mobile.',
          'Floating Liquid Glass Dock 5 kolom dengan indikator spring physics (Framer Motion).',
        ],
      },
    ],
  },
  {
    slug: 'rs-jiwa-klinik-system',
    category: 'fullstack',
    iconUrl: `${ICONS}/supabase.svg`,
    name: 'RS Jiwa Digital Clinic & Patient Portal',
    nameEn: 'RS Jiwa Digital Clinic & Patient Portal',
    purpose:
      'Sistem informasi klinik rawat jalan terpusat: manajemen dokter & pasien, asesmen medis, lembar kemajuan terapi, peresepan klinis atomik (ACID), serta cetak dokumen medis A4.',
    purposeEn:
      'Outpatient clinic information system integrating patient records, doctor assessments, therapy progress notes, atomic prescriptions, and A4 document printing.',
    imageUrl: '/images/projects/rs-jiwa.webp',
    galleryImages: [
      {
        url: '/images/projects/rsj-dashboard.webp',
        alt: 'Dashboard Admin Klinik RS Jiwa',
        tag: 'Dashboard Admin',
        sectionId: 'rbac-klinis',
      },
      {
        url: '/images/projects/rsj-pasien.webp',
        alt: 'Manajemen Pasien & Rekam Medis RS Jiwa',
        tag: 'Manajemen Pasien',
        sectionId: 'fitur-klinis',
      },
      {
        url: '/images/projects/rsj-pemeriksaan.webp',
        alt: 'Pemeriksaan Dokter & Peresepan Atomik',
        tag: 'Asesmen & Resep Dokter',
        sectionId: 'pemeriksaan-terapi',
      },
      {
        url: '/images/projects/rsj-terapi.webp',
        alt: 'Sesi & Progress Note Terapi',
        tag: 'Sesi & Terapi',
        sectionId: 'pemeriksaan-terapi',
      },
      {
        url: '/images/projects/rsj-laporan.webp',
        alt: 'Laporan Klinis & Ekspor CSV RS Jiwa',
        tag: 'Laporan & Ekspor CSV',
        sectionId: 'fitur-klinis',
      },
      {
        url: '/images/projects/rsj-erd.webp',
        alt: 'Diagram ERD PostgreSQL 17 Klinik RS Jiwa',
        tag: 'Diagram ERD Database',
        sectionId: 'erd-database',
      },
    ],
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript Strict',
      'Supabase PostgreSQL 17',
      'Tailwind CSS 4',
      'RBAC & RLS',
    ],
    contributions: [
      'Membangun 17 rute Next.js App Router dengan keamanan 3 lapis (Middleware JWT getClaims, Server Action guards, dan PostgreSQL Row-Level Security)',
      'Merancang skema database klinis terstruktur: dr, psn, pmrks, s_trp, rsp, dan profiles (35 kolom, 14 indeks) + bucket Storage avatars',
      'Mengimplementasikan transaksi atomik ACID via RPC PostgreSQL create_pemeriksaan_with_resep untuk pemeriksaan dan multi-item resep',
      'Menyediakan Database Studio (diagram ERD SVG interaktif & Table Explorer), ekspor CSV UTF-8 BOM ramah Excel, serta 3 rute cetak dokumen medis A4',
    ],
    technicalChallenge:
      'Memisahkan hak akses secara ketat antara Staf Admin, Dokter, dan Terapis sehingga data resep dan diagnosa sensitif tetap terlindungi sampai level baris database.',
    status: 'Sistem Aktif',
    publishedAt: '2026',
    readingTime: '5 menit baca',
    links: [{ type: 'live', url: 'https://rs-jiwa.oscartambunan.my.id', label: 'Kunjungi RS Jiwa' }],
    caseStudy: {
      overview:
        'Sistem Informasi Klinik Rawat Jalan (RS Jiwa) adalah aplikasi web terpusat yang mendigitalkan alur pelayanan medis mulai dari registrasi pasien, pengelolaan data master dokter dan nomor STR, asesmen pemeriksaan oleh dokter, pencatatan sesi dan lembar kemajuan (progress note) terapi, penerbitan resep obat, hingga pelaporan dan cetak dokumen medis A4.\n\nSeluruh tampilan dirancang mengikuti standar antarmuka klinis bersih tanpa gradien/neon yang melelahkan mata, mendukung tema Terang/Gelap/Sistem anti-FOUC, serta responsif ganda: kartu ringkas dengan floating glass bottom dock di mobile dan tabel terstruktur di desktop.',
      problem:
        'Pencatatan rekam medis manual rentan menimbulkan inkonsistensi antar kunjungan, jadwal serta evaluasi terapi sulit dipantau secara terpusat, dan riwayat diagnosa dokter belum terhubung langsung dengan catatan peresepan obat pasien.',
      role: 'Full-Stack Developer & Database Designer',
      architecture:
        '3-Layer Security: Middleware JWT (getClaims) -> Server Component/Action Guards (requireUser) -> PostgreSQL 17 Row-Level Security (private.get_my_role) | 17 Rute App Router & RPC Transaksi ACID.',
      implementation:
        'Menerapkan 3 peran staf internal (admin, dokter, terapis) dengan matriks akses ketat, RPC create_pemeriksaan_with_resep agar data pemeriksaan dan obat tersimpan atomik, serta kompresi avatar WebP 320×320 via HTML5 Canvas.',
      technicalConsiderations:
        'Ekspor CSV menggunakan standar RFC 4180 + UTF-8 BOM agar langsung rapi saat dibuka di Microsoft Excel, dan cetak A4 khusus untuk resume medis, salinan resep, serta lembar kemajuan terapi.',
      securityConsiderations:
        'Setiap tabel klinis (dr, psn, pmrks, s_trp, rsp, profiles) dilindungi 4 policy RLS (SELECT, INSERT, UPDATE, DELETE). Terapis tidak memiliki akses ke tabel resep (rsp) maupun master dokter (dr).',
      challenges:
        'Memastikan konsistensi relasi antar 6 tabel klinis sekaligus mempertahankan UX input pemeriksaan + resep yang cepat untuk dokter.',
      lessonsLearned:
        'Menempatkan aturan RBAC di tingkat PostgreSQL RLS sekaligus di layer aplikasi memberikan pertahanan berlapis (defense-in-depth) yang jauh lebih aman.',
      result:
        'Sistem aktif digunakan di rs-jiwa.oscartambunan.my.id dengan isolasi data dan alur pelaporan klinis lengkap.',
    },
    articleSections: [
      {
        id: 'rbac-klinis',
        tag: '3-LAYER SECURITY & RBAC',
        title: 'Keamanan 3 Lapis & Pemisahan 3 Peran Staf Internal',
        summary:
          'Sistem hanya melayani tiga peran internal: Admin (registrasi pasien, master dokter, manajemen akun, Database Studio), Dokter (asesmen medis, diagnosa, resep obat, cetak resume & resep), dan Terapis (jadwal, tindakan, dan progress note terapi berdasarkan rujukan diagnosa read-only).\n\nSetiap permintaan diverifikasi melalui tiga lapisan: Proxy/Middleware JWT (supabase.auth.getClaims()), guard Server Component/Action (requireUser), hingga PostgreSQL Row-Level Security (RLS) dengan 4 policy per tabel berbasis fungsi private.get_my_role().',
        imageUrl: '/images/projects/rsj-dashboard.webp',
        imageAlt: 'Dashboard Admin Klinik Rawat Jalan RS Jiwa',
        highlights: [
          'Enam tabel PostgreSQL terrelasi (dr, psn, pmrks, s_trp, rsp, profiles) dengan 35 kolom dan 14 indeks.',
          'Terapis hanya melihat rujukan diagnosa read-only dan tidak dapat mengakses tabel resep maupun master dokter.',
          'Transaksi atomik ACID via RPC create_pemeriksaan_with_resep mencegah data resep tersimpan sebagian.',
        ],
      },
      {
        id: 'pemeriksaan-terapi',
        tag: 'CLINICAL ASSESSMENT & THERAPY',
        title: 'Pemeriksaan Dokter, Resep Atomik & Sesi Terapi',
        summary:
          'Dokter mengisi asesmen klinis dan multi-item resep obat dalam satu formulir terpadu yang disimpan melalui RPC atomik PostgreSQL, sehingga tidak pernah terjadi catatan pemeriksaan tanpa resep atau sebaliknya.\n\nTim terapis kemudian mengakses rujukan diagnosa secara read-only untuk menyusun jadwal, mencatat tindakan, serta memperbarui progress note (cat_prog) perkembangan pasien di setiap sesi kunjungan.',
        imageUrl: '/images/projects/rsj-pemeriksaan.webp',
        imageAlt: 'Asesmen Pemeriksaan Dokter & Resep Atomik',
        highlights: [
          'Form pemeriksaan + multi-item resep terpadu dalam satu transaksi ACID.',
          'Riwayat sesi dan progress note terapi terhubung langsung ke profil pasien.',
          'Panel rujukan diagnosa dokter bersifat read-only bagi peran terapis.',
        ],
      },
      {
        id: 'fitur-klinis',
        tag: 'CLINICAL WORKFLOW & PRINT',
        title: '17 Rute App Router, Laporan CSV & Cetak A4',
        summary:
          'Selain modul pelayanan harian (/dashboard/pasien, /pemeriksaan/baru, /terapi, /dokter), sistem juga menyediakan halaman rekapitulasi laporan dokter dan log resep dengan ekspor CSV RFC 4180 (UTF-8 BOM) agar kolom langsung terbaca rapi di Excel.\n\nUntuk kebutuhan fisik maupun farmasi, tersedia tiga rute cetak A4 khusus: Resume Rekam Medis, Salinan Resep Digital, dan Lembar Kemajuan Terapi.',
        imageUrl: '/images/projects/rsj-laporan.webp',
        imageAlt: 'Laporan Klinis & Ekspor CSV RS Jiwa',
        highlights: [
          'Kompresi otomatis foto profil staf ke WebP 320×320 di browser via HTML5 Canvas.',
          'Dual-View responsif: kartu ringkas + floating dock di ponsel (< 768px) dan tabel + sidebar di desktop.',
          'Tema Terang / Gelap / Sistem dengan script anti-FOUC.',
        ],
      },
      {
        id: 'erd-database',
        tag: 'POSTGRESQL 17 ERD',
        title: 'Arsitektur Relasional & Database Studio Interaktif',
        summary:
          'Bagi admin sistem, tersedia Database Studio di /dashboard/admin/database yang menampilkan diagram Entity-Relationship (ERD) interaktif berbasis SVG serta Table Explorer CRUD untuk inspeksi data lintas tabel secara aman.\n\nSeluruh relasi klinis (dr -> pmrks -> rsp, psn -> pmrks, psn -> s_trp, serta profiles -> dr) dinormalisasi dan diindeks untuk menjaga performa query saat volume kunjungan pasien bertumbuh.',
        imageUrl: '/images/projects/rsj-erd.webp',
        imageAlt: 'Diagram ERD PostgreSQL 17 Klinik RS Jiwa',
        highlights: [
          '6 tabel inti terrelasi dengan foreign key ketat dan 14 indeks pencarian.',
          'Visualisasi ERD interaktif langsung di dalam aplikasi admin.',
          'Integritas riwayat pemeriksaan dan resep terjaga di level PostgreSQL.',
        ],
      },
    ],
  },
  {
    slug: 'ugfields-campus-platform',
    category: 'fullstack',
    iconUrl: `${ICONS}/postgresql.svg`,
    name: 'UGFields SportArena (Campus Booking Platform)',
    nameEn: 'UGFields SportArena (Campus Booking Platform)',
    purpose:
      'Sistem reservasi lapangan & peminjaman alat olahraga kampus berbasis Next.js, Drizzle ORM, dan PostgreSQL 18 (29 tabel): anti-double booking, verifikasi KTM/KRS aman, QR scanner kamera, dan bukti sewa PDF.',
    purposeEn:
      'Campus sports venue booking & equipment lending platform powered by Next.js, Drizzle ORM, and PostgreSQL 18 with anti-double-booking constraints, live QR scanning, and PDF receipts.',
    imageUrl: '/images/projects/ugfields.webp',
    technologies: [
      'Next.js',
      'TypeScript Strict',
      'PostgreSQL 18',
      'Drizzle ORM',
      'Auth.js v5',
      'Vitest',
      'S3 / sharp',
    ],
    contributions: [
      'Merancang skema database produksi 29 tabel dengan UUID PK, composite FK, btree_gist, dan constraint anti-double-booking (EXCLUDE USING gist)',
      'Membangun availability engine O(N log N) (interval sweep-line dalam 1 query terindeks, zero N+1) dan state machine reservasi 14 status',
      'Mengembangkan pipeline unggah KTM/KRS aman (validasi magic bytes, strip metadata EXIF via sharp, hash SHA-256) dengan Separation of Duties 7 peran RBAC',
      'Mengintegrasikan QR code dinamis HMAC-SHA256 rotasi 60 detik, live camera QR scanner (BarcodeDetector + fallback jsQR), bukti sewa PDF (pdf-lib), serta test suite Vitest',
    ],
    technicalChallenge:
      'Mencegah double-booking di kondisi trafik paralel tinggi (race condition) sekaligus menjaga privasi dokumen mahasiswa KTM/KRS.',
    status: 'Sistem Aktif',
    publishedAt: '2026',
    readingTime: '5 menit baca',
    links: [{ type: 'live', url: 'https://ugfields.oscartambunan.my.id', label: 'Kunjungi UGFields' }],
    caseStudy: {
      overview:
        'UGFields (SportArena) adalah sistem reservasi lapangan dan peminjaman alat olahraga kampus Universitas Gunadarma yang dibangun secara end-to-end dengan standar keamanan dan konsistensi data tingkat produksi.\n\nProyek ini mengandalkan 29 tabel PostgreSQL 18 dengan Drizzle ORM, Auth.js v5 (bcryptjs), object storage privat kompatibel S3 (dengan fallback direktori lokal di luar /public), pemindaian QR langsung dari kamera HP, hingga pembuatan bukti sewa PDF otomatis.',
      problem:
        'Pemesanan fasilitas olahraga kampus secara manual kerap menyebabkan jadwal bentrok (double-booking), minim transparansi status persetujuan, serta menyulitkan petugas lapangan saat melakukan verifikasi kehadiran maupun serah-terima alat.',
      role: 'Full-Stack Developer & Systems Architect',
      architecture:
        'Cloudflare Tunnel -> Next.js Standalone (127.0.0.1:3005) -> Drizzle ORM -> PostgreSQL 18 (btree_gist EXCLUDE constraint) | S3 Private Storage | pdf-lib & HMAC QR Engine.',
      implementation:
        'Setiap reservasi melewati state machine 14 status dengan server-side transition guard dan header Idempotency-Key. Pengujian Vitest memverifikasi skenario 20 request reservasi paralel di slot yang sama: tepat 1 request berhasil (HTTP 201) dan 19 lainnya ditolak aman (HTTP 409 Conflict).',
      technicalConsiderations:
        'Pencarian slot kosong menggunakan algoritma interval sweep-line O(N log N) dari 1 query terindeks (zero N+1). Komponen QR scanner dimuat dinamis (ssr: false) agar bundle awal tetap ringan.',
      securityConsiderations:
        'Separation of Duties ketat (7 peran RBAC: GOR_ADMIN dan SUPER_ADMIN dilarang mengakses dokumen KTM/KRS). Pipeline upload memvalidasi magic bytes, membatasi 5 MB, menghapus metadata EXIF/XMP/IPTC via sharp, dan mencatat audit log setiap akses dokumen.',
      challenges:
        'Menggabungkan keamanan dokumen mahasiswa (UU PDP), transaksi paralel bebas bentrok, dan pemindaian QR real-time di kamera ponsel dalam satu aplikasi web yang ringan.',
      lessonsLearned:
        'Mengandalkan constraint langsung di PostgreSQL (EXCLUDE USING gist) dan pengujian concurrency otomatis jauh lebih andal dibanding pengecekan jadwal hanya di layer JavaScript.',
      result:
        'Aktif beroperasi di ugfields.oscartambunan.my.id dengan lulus suite pengujian otomatis Vitest (auth, concurrency, RBAC/IDOR, upload magic bytes, dan PDF receipt).',
    },
    articleSections: [
      {
        id: 'booking-engine',
        tag: 'ANTI-DOUBLE BOOKING ENGINE',
        title: 'Algoritma Sweep-Line O(N log N) & PostgreSQL GiST',
        summary:
          'Untuk menghitung ketersediaan lapangan secara cepat tanpa query berulang (zero N+1), UGFields menjalankan algoritma interval sweep-line berkinerja O(N log N) di atas satu query terindeks. Seluruh alur persetujuan dikendalikan state machine 14 status yang divalidasi di sisi server.\n\nDi tingkat database PostgreSQL 18, ekstensi btree_gist memasang constraint EXCLUDE USING gist (no_overlapping_active_reservations) sehingga bahkan saat 20 permintaan masuk di milidetik yang sama, hanya 1 reservasi yang diterima (HTTP 201) dan 19 lainnya langsung dikembalikan sebagai HTTP 409 Conflict.',
        imageUrl: '/images/projects/ugfields.webp',
        imageAlt: 'UGFields SportArena Booking Platform',
        highlights: [
          'Skema Drizzle ORM 29 tabel dengan UUID PK, composite FK, dan CHECK constraints.',
          'Mendukung Idempotency-Key dan SELECT ... FOR UPDATE saat pembuatan reservasi.',
          'Terverifikasi otomatis dengan Vitest concurrency suite (20 parallel requests).',
        ],
      },
      {
        id: 'security-qr',
        tag: 'DOCUMENT SECURITY & LIVE QR',
        title: 'Pipeline Upload KTM/KRS, Live QR Scanner & Bukti PDF',
        summary:
          'Dokumen KTM/KRS diproses melalui adapter object storage privat (S3-compatible + fallback direktori lokal di luar /public) dengan validasi magic bytes, batas 5 MB, pembersihan metadata EXIF/XMP/IPTC memakai sharp, dan hashing SHA-256. Akses dokumen dibatasi URL bertanda waktu 5 menit dan hanya dapat dibuka peran DOCUMENT_VERIFIER.\n\nSaat hari pemakaian, petugas lapangan cukup membuka /scanner di HP untuk memindai QR code dinamis (HMAC-SHA256 rotasi 60 detik) menggunakan BarcodeDetector native atau fallback jsQR, lengkap dengan pembuatan bukti sewa PDF resmi menggunakan pdf-lib.',
        highlights: [
          '7 peran RBAC dengan prinsip Deny by Default, Anti-IDOR, dan Separation of Duties.',
          'Live camera QR scanner dengan toggle torch, ganti kamera, debounce 2 detik, dan input kode manual.',
          'Security headers ketat (HSTS, X-Frame-Options: DENY, Permissions-Policy: camera=(self), CSP).',
        ],
      },
    ],
  },
  {
    slug: 'labamen-accounting-portal',
    category: 'fullstack',
    iconUrl: '/images/logos/labamen.avif',
    name: 'Lab. Akuntansi Menengah (Portal, Admin & API Gateway)',
    nameEn: 'Intermediate Accounting Lab (Portal, Admin & API Gateway)',
    purpose:
      'Satu ekosistem web terpadu Laboratorium Akuntansi Menengah Universitas Gunadarma: portal publik mahasiswa (ak-menengah.com), dashboard admin internal PHP/MySQL, serta layanan API Media Gateway tersendiri.',
    purposeEn:
      'Unified Intermediate Accounting Lab ecosystem at Universitas Gunadarma: public student portal, internal PHP/MySQL admin dashboard, and dedicated API Media Gateway.',
    imageUrl: '/images/projects/labamen-portal.webp',
    galleryImages: [
      {
        url: '/images/projects/labamen-portal.webp',
        alt: 'Portal Praktikum Lab. Akuntansi Menengah',
        tag: 'Portal Mahasiswa',
        sectionId: 'portal-mahasiswa',
      },
      {
        url: '/images/projects/labamen-admin.webp',
        alt: 'Dashboard Admin Internal Labamen',
        tag: 'Dashboard Admin Internal',
        sectionId: 'dashboard-admin',
      },
    ],
    technologies: [
      'PHP',
      'MySQL',
      'API Gateway',
      'SHA-256 Checksum',
      'UI/UX Redesign',
      'Relational Database',
    ],
    contributions: [
      'Merancang ulang (Redesign) portal publik ak-menengah.com (index, modul, excel, software, galeri, tata tertib, ketentuan, dan oprec asisten)',
      'Membangun dashboard admin internal berbasis PHP dan MySQL (akmeneng_db.sql) untuk pengelolaan jadwal asisten, praktikan, dan modul ujian',
      'Mengembangkan microservice API Media Gateway (api-gate-akmenengah2026) dengan autentikasi API Key (tbl_api_keys), pencatatan metadata & SHA-256 (tbl_media), serta audit log (tbl_api_logs)',
      'Memisahkan penyimpanan berkas per kategori (documents, images, oprec, software, videos) dengan kontrol sesi dan sanitasi input anti-SQL injection',
    ],
    technicalChallenge:
      'Menyatukan portal mahasiswa, panel administrasi harian asisten, dan penyimpanan berkas berukuran besar (modul, Excel, software, video) agar tetap cepat, teratur, dan aman.',
    status: 'Sistem Aktif',
    publishedAt: '2026',
    readingTime: '5 menit baca',
    links: [{ type: 'live', url: 'https://www.ak-menengah.com/', label: 'Kunjungi ak-menengah.com' }],
    caseStudy: {
      overview:
        'Ekosistem web Laboratorium Akuntansi Menengah (ak-menengah.com) Universitas Gunadarma terdiri dari tiga bagian yang saling mendukung dalam satu kesatuan sistem: portal publik praktikum mahasiswa, dashboard operasional internal untuk tim asisten, dan layanan khusus API Media Gateway untuk manajemen file terpusat.\n\nProyek ini dibangun untuk menggantikan alur lama yang tersebar menjadi satu sistem yang jauh lebih modern, terdokumentasi, dan mudah dikelola lintas semester.',
      problem:
        'Sebelumnya, distribusi modul praktikum, template Excel, panduan tata tertib, dan file software akuntansi berada di alur yang kurang rapi bagi mahasiswa. Di sisi internal, pengelolaan jadwal asisten, rekrutmen (oprec), dan penyimpanan aset media memerlukan sistem terpusat agar tidak terjadi duplikasi maupun tautan rusak.',
      role: 'IT Programmer & Lead Redesign Architect',
      architecture:
        'Portal Publik Mahasiswa (ak-menengah.com: PHP modular) + Dashboard Admin Internal (admin/, asisten/, koneksi/) <-> MySQL (akmeneng_db) | API Media Gateway (upload/list/delete/status) <-> tbl_api_keys, tbl_media, tbl_api_logs.',
      implementation:
        'Menata ulang halaman publik (modul.php, excel.php, software.php, galeri.php, tatatertib.php, ketentuan/, oprec/) agar mudah dijangkau dalam 1 klik, serta membangun endpoint API media tersendiri dengan validasi API Key, checksum SHA-256, dan log setiap aktivitas request.',
      technicalConsiderations:
        'Aksesibilitas mobile-first bagi ribuan mahasiswa, pemisahan kategori folder media, optimasi indeks SQL, serta mode maintenance terstruktur.',
      securityConsiderations:
        'Autentikasi API Key dengan hak akses granular (all/read/write/delete), pencatatan IP & status code pada tbl_api_logs, sesi login internal, dan sanitasi query SQL.',
      challenges:
        'Menjaga kompatibilitas penuh saat migrasi basis data hosting sekaligus merapikan seluruh struktur berkas produksi tanpa mengganggu jalannya jadwal praktikum aktif.',
      lessonsLearned:
        'Memisahkan layanan media ke API Gateway tersendiri dengan checksum SHA-256 membuat distribusi modul dan software jauh lebih bersih dan mudah diaudit.',
      result:
        'Seluruh ekosistem ak-menengah.com aktif digunakan untuk melayani ribuan mahasiswa praktikan dan tim asisten Laboratorium Akuntansi Menengah Universitas Gunadarma.',
    },
    articleSections: [
      {
        id: 'portal-mahasiswa',
        tag: 'PORTAL MAHASISWA',
        title: 'Redesign Portal Praktikum (ak-menengah.com)',
        summary:
          'Antarmuka web publik dirancang ulang agar ribuan mahasiswa praktikan dapat mengakses seluruh kebutuhan kuliah dari satu tempat. Halaman terstruktur rapi ke dalam modul.php (katalog modul), excel.php (materi spreadsheet), software.php (aplikasi akuntansi berlisensi kampus), galeri.php, tatatertib.php, ketentuan, hingga jalur pendaftaran asisten baru (oprec).\n\nFokus utama perancangan ulang ini adalah keterbacaan tipografi, navigasi mobile-first, dan alur unduhan 1-klik yang memangkas kebingungan mahasiswa saat praktikum berlangsung.',
        imageUrl: '/images/projects/labamen-portal.webp',
        imageAlt: 'Portal Praktikum Lab. Akuntansi Menengah',
        highlights: [
          'Redesign menyeluruh halaman publik sesuai identitas resmi Labamen Universitas Gunadarma.',
          'Alur navigasi terpadu untuk modul, materi Excel, software praktikum, tata tertib, dan oprec asisten.',
          'Halaman maintenance dan error handling kustom (400/401/403/404/413/500/502/503).',
        ],
        downloads: [
          {
            label: 'Kunjungi ak-menengah.com',
            description: 'Portal publik resmi praktikum Laboratorium Akuntansi Menengah.',
            url: 'https://www.ak-menengah.com/',
          },
        ],
      },
      {
        id: 'dashboard-admin',
        tag: 'DASHBOARD INTERNAL',
        title: 'Admin Dashboard & Operasional Asisten (PHP + MySQL)',
        summary:
          'Di balik portal publik, terdapat panel operasional internal di direktori admin/ dan asisten/ yang terhubung ke basis data relasional MySQL (akmeneng_db.sql). Panel ini dipakai sehari-hari oleh tim asisten untuk memperbarui modul, mengatur informasi jadwal, memproses berkas oprec, serta menjaga keteraturan konten tanpa menyentuh kode secara manual.\n\nDengan skema database terpusat dan kontrol sesi, alur administrasi menjadi jauh lebih cepat dan minim risiko redudansi data antar semester.',
        imageUrl: '/images/projects/labamen-admin.webp',
        imageAlt: 'Dashboard Admin Internal Labamen',
        highlights: [
          'Panel CRUD operasional harian untuk konten portal, jadwal asisten, dan berkas praktikum.',
          'Normalisasi database MySQL disertai skrip migrasi aman untuk sinkronisasi hosting.',
          'Autentikasi sesi internal dan sanitasi input mencegah SQL injection.',
        ],
      },
      {
        id: 'api-media-gateway',
        tag: 'API MEDIA GATEWAY',
        title: 'Microservice Penyimpanan Media & Audit Log',
        summary:
          'Untuk menangani berkas berukuran besar secara terpisah dari web utama, saya juga membangun layanan API Media Gateway khusus (api-gate-akmenengah2026) berbasis PHP dan MySQL. Layanan ini menyediakan empat endpoint inti: upload.php, list.php, delete.php, dan status.php dengan pengelompokan direktori storage teratur (documents, images, oprec, software, videos).\n\nSkema basis datanya terdiri dari tiga tabel: tbl_api_keys (manajemen API key klien dengan izin granular read/write/delete/all), tbl_media (metadata file, MIME type, ukuran, dan sha256_checksum untuk verifikasi integritas), serta tbl_api_logs untuk mencatat setiap aktivitas endpoint, metode HTTP, IP klien, dan kode status.',
        highlights: [
          'Integritas file terverifikasi dengan sha256_checksum pada setiap unggahan di tbl_media.',
          'Autentikasi API Key dengan pembatasan izin granular (read, write, delete, all).',
          'Audit trail lengkap di tbl_api_logs untuk pemantauan keamanan real-time.',
        ],
      },
    ],
  },
  {
    slug: 'pesonatari-cultural-ticketing',
    category: 'fullstack',
    iconUrl: `${ICONS}/wordpress.svg`,
    name: 'Pesona Tari (Cultural Ticketing Platform)',
    nameEn: 'Pesona Tari (Cultural Ticketing Platform)',
    purpose:
      'Platform tiket digital pertunjukan seni tari Nusantara: reservasi online dengan kode pesanan unik, checkout pembayaran QRIS instan, dan manajemen kuota tiket berbasis PHP & MySQL.',
    purposeEn:
      'Digital ticketing platform for Indonesian cultural dance performances with QRIS payments and seat quota management.',
    imageUrl: '/images/projects/pesonatari.webp',
    technologies: ['PHP', 'MySQL', 'CSS3', 'QRIS Payment Gateway', 'Ticketing Workflow'],
    contributions: [
      'Merancang dan membangun platform pemesanan tiket pertunjukan seni tari Nusantara berbasis PHP dan basis data MySQL',
      'Mengintegrasikan alur pembayaran QRIS instan dengan verifikasi kode pesanan unik (order ID) dan invoice otomatis',
      'Mengembangkan antarmuka checkout satu layar yang responsif serta manajemen kuota tiket per event kebudayaan',
    ],
    technicalChallenge:
      'Menjaga sinkronisasi ketersediaan kuota tiket secara akurat dan mencegah duplikasi kode pesanan unik saat banyak reservasi masuk bersamaan.',
    status: 'Sistem Aktif',
    publishedAt: '2026',
    readingTime: '3 menit baca',
    links: [{ type: 'live', url: 'https://pesonatari.site', label: 'Kunjungi Pesonatari.site' }],
    caseStudy: {
      overview:
        'Pesona Tari (pesonatari.site) adalah platform web pemesanan dan tiket digital untuk pertunjukan seni tari tradisional kebudayaan Indonesia (Langit Biru Nusantara). Aplikasi ini membantu penyelenggara menampilkan jadwal pentas, mengelola kuota kursi, dan menerima pembayaran non-tunai secara rapi.\n\nDengan menggabungkan PHP modular, database relasional MySQL, dan antarmuka CSS modern, pengunjung dapat menyelesaikan reservasi tiket mulai dari pemilihan event hingga penerbitan kode pesanan langsung dari perangkat mobile.',
      problem:
        'Pemesanan tiket pentas seni tradisional sebelumnya sering mengandalkan pencatatan manual lewat pesan chat atau loket fisik. Cara tersebut menimbulkan antrean panjang, rawan kesalahan penomoran tiket, dan menyulitkan peserta yang ingin membayar secara non-tunai.',
      role: 'Full-Stack Web Developer',
      architecture:
        'Katalog Pertunjukan Tari -> Detail Event & Jadwal -> Form Reservasi Pemesan -> Generate Invoice & QRIS -> Validasi Transaksi & Tiket Digital.',
      implementation:
        'Membangun alur transaksi PHP native + MySQL dengan ringkasan checkout satu layar (one-screen summary), kalkulasi biaya layanan dan kode unik transaksi, serta tampilan responsif di layar ponsel.',
      technicalConsiderations:
        'Kecepatan akses halaman pemesanan saat trafik promosi event meningkat serta kejelasan rincian biaya sebelum pengguna memindai QRIS.',
      securityConsiderations:
        'Sanitasi input formulir reservasi untuk pencegahan SQL injection dan validasi status transaksi invoice di sisi server.',
      challenges:
        'Memastikan penerbitan nomor order unik tidak pernah bentrok dan kuota tiket tetap sinkron dengan database.',
      lessonsLearned:
        'Menyederhanakan checkout ke dalam satu layar ringkas bersama QRIS instan terbukti mengurangi langkah pengguna dan mempercepat penyelesaian transaksi.',
      result:
        'Platform aktif beroperasi secara live di pesonatari.site memfasilitasi reservasi dan tiket pertunjukan seni budaya Nusantara secara digital.',
    },
  },
  {
    slug: 'martha-eco-infrastructure',
    category: 'fullstack',
    iconUrl: '/images/logos/martha.avif',
    name: 'Mertha / Too Good To Be Waste (Food Waste Platform)',
    nameEn: 'Mertha (Food Waste Mitigation Platform)',
    purpose:
      'Platform mobile-first pengurangan limbah makanan berbasis Next.js 16 dan Supabase yang menghubungkan merchant surplus makanan dengan pembeli lokal melalui peta lokasi, manajemen pesanan 7 status, dan deteksi refund berbasis AI.',
    purposeEn:
      'Mobile-first food waste mitigation platform connecting local merchants with buyers via Next.js 16, Supabase RLS, order tracking, and AI refund review.',
    imageUrl: '/images/projects/martha-merchant.jpg',
    technologies: [
      'Next.js 16',
      'React 19',
      'Tailwind CSS 4',
      'Supabase SSR',
      'PostgreSQL RLS',
      'Embla Carousel',
    ],
    contributions: [
      'Mengembangkan aplikasi buyer mobile-first dengan Next.js 16 App Router, React 19, Tailwind CSS v4, dan Embla Carousel',
      'Merancang skema database Supabase 15 tabel (profiles, addresses, merchants, categories, products, orders, payments, refunds, ai_food_reviews, notifications, audit_logs)',
      'Menerapkan Row-Level Security (RLS) pada seluruh tabel untuk memisahkan data pengguna, katalog publik, dan hak akses admin',
      'Mendukung siklus pesanan lengkap (pending, paid, preparing, ready, completed, cancelled, refunded) beserta modul bukti refund dan analisis AI',
    ],
    technicalChallenge:
      'Menjaga sinkronisasi status pesanan, keamanan RLS multi-tabel, dan kelancaran navigasi katalog makanan pada jaringan seluler.',
    status: 'Sistem Aktif',
    publishedAt: '2026',
    readingTime: '4 menit baca',
    links: [{ type: 'live', url: '/martha', label: 'Lihat Halaman Detail Mertha' }],
    caseStudy: {
      overview:
        'Mertha (dikembangkan dari konsep Too Good To Be Waste) adalah aplikasi web mobile-first yang dirancang untuk menekan limbah makanan harian dengan mempertemukan merchant kuliner yang memiliki stok surplus menjelang jam tutup dengan pembeli lokal dengan harga lebih terjangkau.\n\nAplikasi dibangun menggunakan Next.js 16 App Router, React 19, Tailwind CSS v4, Embla Carousel, serta Supabase SSR (Auth + PostgreSQL dengan Row-Level Security) untuk menjamin keamanan akses data pengguna dan merchant.',
      problem:
        'Banyak toko roti, kafe, dan restoran masih memiliki makanan layak konsumsi yang tidak terjual di akhir hari. Tanpa saluran distribusi yang cepat dan praktis, surplus tersebut terbuang dan menimbulkan kerugian finansial sekaligus dampak lingkungan.',
      role: 'Full-Stack Developer & Technical Lead',
      architecture:
        'Next.js 16 App Router (Buyer UI & Admin Routes) -> Supabase SSR Auth & PostgreSQL (15 Tabel dengan RLS) -> Modul Orders, Payments, Refunds & AI Food Review.',
      implementation:
        'Membangun skema migrasi SQL terstruktur mencakup 15 tabel inti: profiles, addresses, merchants (koordinat lat/lng & rating), categories, products, product_images, favorites, orders, order_items, payments, refunds, refund_evidence, ai_food_reviews, notifications, dan audit_logs.',
      technicalConsiderations:
        'Desain mobile-first dengan navigasi carousel ringan (Embla Carousel), pemisahan hak akses role admin melalui kolom profiles.role, serta optimasi aset visual untuk jaringan seluler.',
      securityConsiderations:
        'Seluruh tabel dilindungi Supabase Row-Level Security: profil dan pesanan hanya dapat dibaca/diubah pemiliknya (auth.uid() = user_id), katalog merchant terbuka publik, dan rute admin divalidasi berbasis peran.',
      challenges:
        'Menangani alur pesanan 7 status sekaligus mekanisme klaim refund lengkap dengan unggahan bukti foto dan catatan analisis AI.',
      lessonsLearned:
        'Pemodelan migrasi database yang rapi sejak awal (initial schema + role migration) mempermudah ekspansi fitur audit log dan deteksi kecurangan refund.',
      result:
        'Berhasil menghadirkan platform katalog dan alur penyelamatan makanan surplus dengan fondasi database, autentikasi, dan keamanan RLS siap produksi.',
    },
  },
];
