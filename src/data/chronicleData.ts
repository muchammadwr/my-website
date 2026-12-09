import type {
  ExperienceItem,
  Project,
  SkillGroup,
} from '@/types/chronicle';

export const CONTACT_EMAIL = 'muchammadwildanalkautsar@gmail.com';
export const PROFILE_PHOTO_SRC = '/assets/images/profile-wildan.jpg';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'cmlabs-seo-geo-audit',
    reportNumber: 'LAPORAN #01',
    category: 'SEO & Growth',
    date: 'NOV 2026',
    title: 'Audit SEO, GEO & Core Web Vitals: Studi Kasus Optimasi cmlabs.co',
    subtitle:
      'Evaluasi arsitektur teknis mesin pencari tradisional serta kesiapan sitasi Generative Engine Optimization (GEO).',
    summary:
      'Audit menyeluruh terhadap arsitektur Technical SEO, Answer Engine Optimization (AEO), dan Generative Engine Optimization (GEO) pada cmlabs.co, disertai diagnostik Core Web Vitals untuk memperkuat otoritas organik.',
    methodology: [
      'Crawling & indeksasi arsitektur URL, canonicalization, serta validasi skema JSON-LD.',
      'Audit kesiapan Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO) untuk kutipan AI.',
      'Diagnostik metrik performa Core Web Vitals (LCP, INP, CLS) pada perangkat seluler dan desktop.',
    ],
    keyMetrics: [
      { label: 'Fokus Audit', value: 'SEO + GEO/AEO' },
      { label: 'Core Vitals', value: 'LCP • INP • CLS' },
      { label: 'Output', value: 'Matriks Prioritas' },
    ],
    narrative: [
      'Transformasi perilaku pencarian dari tautan konvensional menuju jawaban sintesis AI menuntut evaluasi ulang terhadap struktur konten dan sinyal otoritas situs web. Studi kasus pada cmlabs.co ini memetakan kesiapan teknis domain menghadapi ekosistem mesin pencari modern.',
      'Melalui inspeksi mendalam terhadap hierarki heading semantik, struktur data terstruktur (Schema.org), serta kecepatan render halaman, dirumuskan peta jalan perbaikan yang memisahkan temuan berdasarkan dampak visibilitas organik dan upaya rekayasa.',
      'Rekomendasi difokuskan pada peningkatan keterbacaan entitas oleh model bahasa besar (LLM) sekaligus menjaga standar kesehatan teknis Core Web Vitals.',
    ],
    tags: ['Technical SEO', 'GEO / AEO', 'Core Web Vitals', 'SEMrush', 'Moz'],
    links: [
      { label: 'Arsip di wildanhaya.my.id', url: 'https://wildanhaya.my.id' },
      { label: 'GitHub (@wildanhaya)', url: 'https://github.com/wildanhaya' },
    ],
  },
  {
    id: 'bofa-7-year-storytelling',
    reportNumber: 'LAPORAN #02',
    category: 'Data & BI',
    date: 'NOV 2026',
    title:
      'Data Storytelling 7 Tahun Keluhan Konsumen Bank of America (2017–2023)',
    subtitle:
      'Eksplorasi longitudinal dataset publik CFPB yang disajikan dalam format narasi visual interaktif berbasis web.',
    summary:
      'Analisis tujuh tahun catatan keluhan konsumen perbankan dari Consumer Financial Protection Bureau (CFPB) untuk memetakan tren produk, eskalasi sengketa, dan kecepatan respons institusi, di-deploy pada GitHub Pages.',
    methodology: [
      'Pembersihan data longitudinal (2017–2023) dan standardisasi taksonomi produk finansial menggunakan Python.',
      'Analisis deret waktu (time-series), distribusi geografis negara bagian, dan rasio ketepatan respons.',
      'Perancangan narasi visual editorial interaktif dan publikasi mandiri via GitHub Pages.',
    ],
    keyMetrics: [
      { label: 'Rentang Data', value: '2017 – 2023 (7 Thn)' },
      { label: 'Sumber Data', value: 'CFPB Public DB' },
      { label: 'Deployment', value: 'GitHub Pages' },
    ],
    narrative: [
      'Dataset Consumer Financial Protection Bureau (CFPB) menyimpan jutaan catatan interaksi nyata antara nasabah dan institusi keuangan. Proyek ini membedah pola keluhan spesifik terhadap Bank of America selama periode tujuh tahun.',
      'Pendekatan data storytelling dipilih agar pemangku kepentingan tidak hanya melihat agregasi angka, melainkan memahami konteks lonjakan keluhan pada produk kartu kredit, rekening tabungan, dan kredit pemilikan rumah (KPR).',
      'Hasil akhir dipublikasikan sebagai aplikasi web interaktif di GitHub Pages sehingga pembaca dapat menelusuri setiap babak temuan secara mandiri.',
    ],
    tags: ['Python', 'CFPB Dataset', 'Data Storytelling', 'GitHub Pages'],
    links: [
      { label: 'Repositori GitHub', url: 'https://github.com/wildanhaya' },
      { label: 'Portal wildanhaya.my.id', url: 'https://wildanhaya.my.id' },
    ],
  },
  {
    id: 'bejo-ban-bi-dashboard',
    reportNumber: 'LAPORAN #03',
    category: 'Data & BI',
    date: '2026',
    title:
      'Dashboard Penjualan Multi-Outlet & Rekonsiliasi Inventaris Bejo Ban',
    subtitle:
      'Sistem pemantauan omzet lintas cabang dan audit selisih stok ritel otomotif berbasis SQL dan Google Looker Studio.',
    summary:
      'Pengembangan dasbor Business Intelligence terpadu untuk memantau performa penjualan multi-outlet serta mendeteksi selisih pencatatan inventaris secara sistematis dalam Program Asah (Dicoding & GoTo).',
    methodology: [
      'Integrasi dan pembersihan log transaksi penjualan, pembelian, dan mutasi stok antar-outlet via SQL.',
      'Perancangan aturan rekonsiliasi otomatis untuk menandai anomali selisih stok fisik vs sistem.',
      'Visualisasi KPI eksekutif interaktif pada Google Looker Studio dengan filter cabang dan periode.',
    ],
    keyMetrics: [
      { label: 'Program', value: 'Asah (Dicoding & GoTo)' },
      { label: 'BI Engine', value: 'Looker Studio + SQL' },
      { label: 'Cakupan', value: 'Multi-Outlet Ritel' },
    ],
    narrative: [
      'Pada bisnis ritel otomotif dengan banyak cabang seperti Bejo Ban, keterlambatan rekonsiliasi antara penjualan harian dan mutasi gudang berisiko memicu kekosongan stok barang cepat laku (fast-moving) maupun penumpukan modal.',
      'Dikembangkan sebagai proyek terapan dalam Program Asah (Dicoding & GoTo), solusi ini menyatukan data transaksi multi-outlet ke dalam model kueri terstruktur sebelum disajikan melalui Google Looker Studio.',
      'Manajemen kini dapat memantau kontribusi pendapatan tiap cabang, rasio perputaran inventaris, serta peringatan dini selisih stok dalam satu antarmuka terpusat.',
    ],
    tags: ['Google Looker Studio', 'SQL', 'Inventory Audit', 'Asah Dicoding & GoTo'],
    links: [
      { label: 'Dokumentasi GitHub', url: 'https://github.com/wildanhaya' },
      { label: 'Portofolio wildanhaya.my.id', url: 'https://wildanhaya.my.id' },
    ],
  },
  {
    id: 'ut-quantitative-wlb-research',
    reportNumber: 'LAPORAN #04',
    category: 'Riset & ML',
    date: 'JAN 2026',
    title:
      'Riset Kuantitatif Keseimbangan Kerja-Hidup & Prestasi Akademik (N=150)',
    subtitle:
      'Pemodelan statistik empiris terhadap 150 mahasiswa pekerja dalam Program Riset Mahasiswa Universitas Terbuka.',
    summary:
      'Investigasi kuantitatif menggunakan SPSS terhadap 150 responden mahasiswa pekerja untuk menguji pengaruh work-life balance dan manajemen waktu terhadap capaian prestasi akademik.',
    methodology: [
      'Penyusunan instrumen kuesioner berskala Likert dan pengumpulan data primer dari N=150 responden.',
      'Uji validitas konstruk, reliabilitas internal (Cronbach’s Alpha), dan uji asumsi klasik di IBM SPSS.',
      'Analisis korelasi bivariat dan regresi linier untuk menguji signifikansi hipotesis penelitian.',
    ],
    keyMetrics: [
      { label: 'Ukuran Sampel', value: 'N = 150 Responden' },
      { label: 'Perangkat Analisis', value: 'IBM SPSS' },
      { label: 'Institusi', value: 'Universitas Terbuka' },
    ],
    narrative: [
      'Mahasiswa yang menempuh pendidikan tinggi sembari bekerja penuh waktu menghadapi tantangan alokasi energi dan waktu yang kompleks. Riset ini dilaksanakan dalam kerangka Program Riset Mahasiswa Universitas Terbuka untuk mengukur dampak empirisnya.',
      'Sebanyak 150 sampel mahasiswa pekerja dianalisis menggunakan IBM SPSS guna memvalidasi instrumen pengukuran serta menguji hubungan statistik antara dimensi keseimbangan kerja-hidup dan indeks prestasi akademik.',
      'Hasil penelitian menyajikan rekomendasi praktis berbasis bukti bagi institusi pendidikan jarak jauh dalam merancang sistem dukungan belajar yang adaptif.',
    ],
    tags: ['SPSS', 'Riset Kuantitatif', 'N=150', 'Universitas Terbuka'],
    links: [
      { label: 'Publikasi di wildanhaya.my.id', url: 'https://wildanhaya.my.id' },
      {
        label: 'Profil LinkedIn',
        url: 'https://www.linkedin.com/in/muchammad-wildan-alkautsar',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Data & Analytics',
    code: 'IDX-01',
    skills: [
      'Python',
      'SQL (MySQL / PostgreSQL / BigQuery)',
      'Power BI',
      'Looker Studio',
      'Excel',
      'SPSS',
    ],
  },
  {
    category: 'Web & Growth',
    code: 'IDX-02',
    skills: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Google Analytics',
      'SEMrush',
      'Moz',
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'asah-ds',
    period: 'AGU 2026 – JAN 2027',
    role: 'Data Science Specialist',
    organization: 'Program Asah (Dicoding & GoTo)',
    description:
      'Merancang solusi analitik data terapan, pemodelan prediktif, serta sistem dasbor Business Intelligence multi-outlet berbasis SQL dan Looker Studio.',
  },
  {
    id: 'ut-researcher',
    period: 'MAR 2025 – JAN 2026',
    role: 'Researcher Analyst',
    organization: 'Universitas Terbuka',
    description:
      'Memimpin desain riset kuantitatif (N=150), validasi instrumen survei, dan pemodelan statistik inferensial menggunakan IBM SPSS.',
  },
  {
    id: 'bangkit-pm',
    period: 'AGU 2024 – JAN 2025',
    role: 'Project Manager',
    organization: 'Bangkit Academy (Google, GoTo, Traveloka)',
    description:
      'Mengorkestrasi jadwal sprint, kolaborasi lintas jalur (Machine Learning, Cloud Computing, Mobile), dan mitigasi risiko proyek Capstone hingga rilis tepat waktu.',
  },
  {
    id: 'goto-ops',
    period: 'JUL 2019 – SEKARANG',
    role: 'Operations & Driver Partner',
    organization: 'GoTo Group (Gojek)',
    highlightBadge: '4.95/5.0 RATING • ~270 TRIPS/BLN',
    description:
      'Mempertahankan keunggulan layanan lapangan dengan rating 4.95/5.0 pada volume ~270 perjalanan per bulan melalui optimasi rute berbasis pemahaman dinamika mobilitas kota.',
  },
];
