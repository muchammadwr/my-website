import type { Language, Project } from '@/types/chronicle';

export const PROJECTS_BY_LANG: Record<Language, Project[]> = {
  en: [
    {
      id: 'cmlabs-seo-geo-audit',
      reportNumber: 'REPORT #01',
      category: 'SEO & Growth',
      date: 'NOV 2026',
      title: 'SEO, GEO & Core Web Vitals Audit: cmlabs.co Optimization Case Study',
      subtitle:
        'Technical evaluation of traditional search engine architecture and Generative Engine Optimization (GEO) citation readiness.',
      summary:
        'Comprehensive audit of Technical SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) architecture on cmlabs.co, paired with Core Web Vitals diagnostics to strengthen organic authority.',
      methodology: [
        'Crawling & indexation analysis of URL architecture, canonicalization, and JSON-LD schema validation.',
        'Readiness audit for Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO) AI citations.',
        'Core Web Vitals performance diagnostics (LCP, INP, CLS) across mobile and desktop devices.',
      ],
      keyMetrics: [
        { label: 'Audit Focus', value: 'SEO + GEO/AEO' },
        { label: 'Core Vitals', value: 'LCP • INP • CLS' },
        { label: 'Deliverable', value: 'Priority Matrix' },
      ],
      narrative: [
        'The shift in search behavior from conventional blue links toward AI-synthesized answers demands a re-evaluation of content structure and website authority signals. This cmlabs.co case study maps technical domain readiness for the modern search ecosystem.',
        'Through deep inspection of semantic heading hierarchy, structured data (Schema.org), and page rendering performance, an actionable remediation roadmap was formulated—prioritizing findings by organic visibility impact and engineering effort.',
        'Recommendations focus on improving entity readability for Large Language Models (LLMs) while maintaining strict Core Web Vitals technical health.',
      ],
      tags: ['Technical SEO', 'GEO / AEO', 'Core Web Vitals', 'SEMrush', 'Moz'],
      links: [
        { label: 'Archive on wildanhaya.my.id', url: 'https://wildanhaya.my.id' },
        { label: 'GitHub (@wildanhaya)', url: 'https://github.com/wildanhaya' },
      ],
    },
    {
      id: 'bofa-7-year-storytelling',
      reportNumber: 'REPORT #02',
      category: 'Data & BI',
      date: 'NOV 2026',
      title:
        '7-Year Data Storytelling of Bank of America Consumer Complaints (2017–2023)',
      subtitle:
        'Longitudinal exploration of the public CFPB dataset presented as an interactive web-based visual narrative.',
      summary:
        'Analysis of seven years of banking consumer complaint records from the Consumer Financial Protection Bureau (CFPB) to map product trends, dispute escalations, and institutional response timeliness, deployed on GitHub Pages.',
      methodology: [
        'Longitudinal data cleaning (2017–2023) and financial product taxonomy standardization using Python.',
        'Time-series analysis, state-level geographic distribution, and timely response ratio evaluation.',
        'Design of an interactive editorial visual narrative published independently via GitHub Pages.',
      ],
      keyMetrics: [
        { label: 'Time Span', value: '2017 – 2023 (7 Yrs)' },
        { label: 'Data Source', value: 'CFPB Public DB' },
        { label: 'Deployment', value: 'GitHub Pages' },
      ],
      narrative: [
        'The Consumer Financial Protection Bureau (CFPB) dataset preserves millions of real-world interactions between consumers and financial institutions. This project dissects specific complaint patterns involving Bank of America over a seven-year window.',
        'A data storytelling approach was chosen so stakeholders go beyond raw aggregates—understanding the context behind complaint surges across credit cards, checking/savings accounts, and mortgages.',
        'The final output is published as an interactive web experience on GitHub Pages, allowing readers to explore each chapter of findings independently.',
      ],
      tags: ['Python', 'CFPB Dataset', 'Data Storytelling', 'GitHub Pages'],
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/wildanhaya' },
        { label: 'Portal wildanhaya.my.id', url: 'https://wildanhaya.my.id' },
      ],
    },
    {
      id: 'bejo-ban-bi-dashboard',
      reportNumber: 'REPORT #03',
      category: 'Data & BI',
      date: '2026',
      title:
        'Multi-Outlet Sales Dashboard & Inventory Reconciliation for Bejo Ban',
      subtitle:
        'Cross-branch revenue monitoring and automotive retail stock-variance audit powered by SQL and Google Looker Studio.',
      summary:
        'Development of an integrated Business Intelligence dashboard to track multi-outlet sales performance and systematically flag inventory discrepancies under the Asah Program (Dicoding & GoTo).',
      methodology: [
        'Integration and cleaning of multi-outlet sales, purchasing, and inter-branch stock mutation logs via SQL.',
        'Automated reconciliation rules designed to flag physical vs. system inventory anomalies.',
        'Interactive executive KPI visualization in Google Looker Studio with branch and period filters.',
      ],
      keyMetrics: [
        { label: 'Program', value: 'Asah (Dicoding & GoTo)' },
        { label: 'BI Engine', value: 'Looker Studio + SQL' },
        { label: 'Scope', value: 'Multi-Outlet Retail' },
      ],
      narrative: [
        'In multi-branch automotive retail businesses like Bejo Ban, delayed reconciliation between daily sales and warehouse stock mutations risks both fast-moving stockouts and tied-up working capital.',
        'Built as an applied capstone project within the Asah Program (Dicoding & GoTo), this solution unifies multi-outlet transaction logs into a structured SQL query layer before visualizing them in Google Looker Studio.',
        'Management can now monitor branch-level revenue contribution, inventory turnover ratios, and early stock-variance alerts in a single centralized interface.',
      ],
      tags: ['Google Looker Studio', 'SQL', 'Inventory Audit', 'Asah Dicoding & GoTo'],
      links: [
        { label: 'GitHub Documentation', url: 'https://github.com/wildanhaya' },
        { label: 'Portfolio wildanhaya.my.id', url: 'https://wildanhaya.my.id' },
      ],
    },
    {
      id: 'ut-quantitative-wlb-research',
      reportNumber: 'REPORT #04',
      category: 'Research & ML',
      date: 'JAN 2026',
      title:
        'Quantitative Study on Work-Life Balance & Academic Achievement (N=150)',
      subtitle:
        'Empirical statistical modeling of 150 working university students in the Universitas Terbuka Student Research Program.',
      summary:
        'Quantitative investigation using IBM SPSS on 150 working-student respondents to evaluate the impact of work-life balance and time management on academic performance.',
      methodology: [
        'Design of a Likert-scale questionnaire instrument and primary data collection from N=150 respondents.',
        'Construct validity testing, internal reliability (Cronbach’s Alpha), and classical assumption tests in IBM SPSS.',
        'Bivariate correlation and linear regression analysis to test research hypothesis significance.',
      ],
      keyMetrics: [
        { label: 'Sample Size', value: 'N = 150 Respondents' },
        { label: 'Analysis Tool', value: 'IBM SPSS' },
        { label: 'Institution', value: 'Universitas Terbuka' },
      ],
      narrative: [
        'Students pursuing higher education while working full-time face complex time and energy allocation challenges. Conducted under the Universitas Terbuka Student Research Program, this study measures those empirical effects.',
        'Primary survey data from 150 working students was analyzed in IBM SPSS to validate the measurement instrument and test the statistical relationship between work-life balance dimensions and academic GPA.',
        'The findings deliver evidence-based recommendations for distance-learning institutions in designing more adaptive student support systems.',
      ],
      tags: ['SPSS', 'Quantitative Research', 'N=150', 'Universitas Terbuka'],
      links: [
        { label: 'Publication on wildanhaya.my.id', url: 'https://wildanhaya.my.id' },
        {
          label: 'LinkedIn Profile',
          url: 'https://www.linkedin.com/in/muchammad-wildan-alkautsar',
        },
      ],
    },
    {
      id: 'ut-quantitative-wlb-research',
      reportNumber: 'REPORT #04',
      category: 'Research & ML',
      date: 'JAN 2026',
      title:
        'Quantitative Study on Work-Life Balance & Academic Achievement (N=150)',
      subtitle:
        'Empirical statistical modeling of 150 working university students in the Universitas Terbuka Student Research Program.',
      summary:
        'Quantitative investigation using IBM SPSS on 150 working-student respondents to evaluate the impact of work-life balance and time management on academic performance.',
      methodology: [
        'Design of a Likert-scale questionnaire instrument and primary data collection from N=150 respondents.',
        'Construct validity testing, internal reliability (Cronbach’s Alpha), and classical assumption tests in IBM SPSS.',
        'Bivariate correlation and linear regression analysis to test research hypothesis significance.',
      ],
      keyMetrics: [
        { label: 'Sample Size', value: 'N = 150 Respondents' },
        { label: 'Analysis Tool', value: 'IBM SPSS' },
        { label: 'Institution', value: 'Universitas Terbuka' },
      ],
      narrative: [
        'Students pursuing higher education while working full-time face complex time and energy allocation challenges. Conducted under the Universitas Terbuka Student Research Program, this study measures those empirical effects.',
        'Primary survey data from 150 working students was analyzed in IBM SPSS to validate the measurement instrument and test the statistical relationship between work-life balance dimensions and academic GPA.',
        'The findings deliver evidence-based recommendations for distance-learning institutions in designing more adaptive student support systems.',
      ],
      tags: ['SPSS', 'Quantitative Research', 'N=150', 'Universitas Terbuka'],
      links: [
        { label: 'Publication on wildanhaya.my.id', url: 'https://wildanhaya.my.id' },
        {
          label: 'LinkedIn Profile',
          url: 'https://www.linkedin.com/in/muchammad-wildan-alkautsar',
        },
      ],
    },
  ],
  id: [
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
  ],
};
