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
      date: 'OCT 2025',
      title:
        'Work-Life Balance & Its Impact on Academic Achievement: Case Study of Part-Time Working Students at Universitas Terbuka',
      subtitle:
        'Published quantitative study (Riwayat, Vol. 8 No. 4) examining 150 part-time working distance-learning students via linear regression in SPSS 27.',
      summary:
        'Peer-reviewed quantitative research on 150 part-time working Universitas Terbuka students showing a statistically significant positive effect of Work-Life Balance on academic achievement (B = 0.164, β = 0.307, p < 0.001, R² = 9.4%).',
      methodology: [
        'Quantitative survey of N=150 active Universitas Terbuka part-time working students selected via purposive sampling across four WLB dimensions (WIPL, PLIW, WEPL, PLEW).',
        'Instrument validation and reliability testing in IBM SPSS 27: all 17 WLB items (α = 0.860) and 9 academic achievement items (α = 0.868) exceeded r-table = 0.1603.',
        'Descriptive statistics and simple linear regression with partial t-test (t = 3.927), simultaneous F-test (F = 15.419, p < 0.001), and coefficient of determination (R² = 0.094).',
      ],
      keyMetrics: [
        { label: 'Sample & Tool', value: 'N = 150 • SPSS 27' },
        { label: 'Regression', value: 'B = 0.164 • p < 0.001' },
        { label: 'Reliability', value: 'α = 0.860 / 0.868' },
      ],
      narrative: [
        'Published in Riwayat (Vol. 8, No. 4, pp. 5483–5494, October 2025) as first and corresponding author, this study investigates how part-time working students at Universitas Terbuka balance dual academic and professional roles within a distance-learning system.',
        'Descriptive analysis of 150 respondents reveals that students experience work–personal interference (PLIW mean 20.47; WIPL mean 17.47) more intensely than cross-domain enhancement (PLEW mean 11.93; WEPL mean 11.04). All 26 questionnaire items proved valid (r = 0.208–0.841 > 0.1603) and highly reliable (Cronbach’s Alpha 0.860 and 0.868).',
        'Linear regression confirms that Work-Life Balance positively and significantly influences academic achievement (B = 0.164, Standardized Beta = 0.307, F = 15.419, p < 0.001), explaining 9.4% of variance (R² = 0.094). The findings provide actionable recommendations for students, universities, and employers to strengthen time-management, stress support, and flexible work policies.',
      ],
      tags: [
        'IBM SPSS 27',
        'Linear Regression',
        'Quantitative Research',
        'N=150',
        'Published Journal (DOI)',
      ],
      links: [
        {
          label: 'Read Published Paper (DOI)',
          url: 'https://doi.org/10.24815/jr.v8i4.49205',
        },
        {
          label: 'Journal Portal (Riwayat USK)',
          url: 'https://jurnal.usk.ac.id/riwayat',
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
      date: 'OKT 2025',
      title:
        'Work-Life Balance dan Pengaruhnya terhadap Prestasi Akademik: Studi Kasus Mahasiswa Universitas Terbuka Pekerja Paruh Waktu',
      subtitle:
        'Artikel jurnal ilmiah terpublikasi (Riwayat, Vol. 8 No. 4) berbasis survei kuantitatif N=150 dan regresi linier di IBM SPSS 27.',
      summary:
        'Penelitian kuantitatif pada 150 mahasiswa Universitas Terbuka yang bekerja paruh waktu; membuktikan pengaruh positif dan signifikan Work-Life Balance terhadap prestasi akademik (B = 0.164, β = 0.307, p < 0.001, R² = 9,4%).',
      methodology: [
        'Survei kuantitatif terhadap N=150 mahasiswa aktif Universitas Terbuka pekerja paruh waktu dengan teknik purposive sampling pada 4 dimensi WLB (WIPL, PLIW, WEPL, PLEW).',
        'Uji validitas dan reliabilitas di IBM SPSS 27: seluruh 17 item WLB (α = 0.860) dan 9 item Prestasi Akademik (α = 0.868) valid melampaui r tabel = 0.1603.',
        'Analisis statistik deskriptif dan regresi linier sederhana dengan Uji t parsial (t = 3.927), Uji F simultan (F = 15.419, p < 0.001), serta Koefisien Determinasi (R² = 0.094).',
      ],
      keyMetrics: [
        { label: 'Sampel & Alat', value: 'N = 150 • SPSS 27' },
        { label: 'Hasil Regresi', value: 'B = 0.164 • p < 0.001' },
        { label: 'Reliabilitas', value: 'α = 0.860 / 0.868' },
      ],
      narrative: [
        'Dipublikasikan pada jurnal Riwayat (Vol. 8, No. 4, hlm. 5483–5494, Oktober 2025) sebagai penulis pertama sekaligus korespondensi, studi ini membedah dinamika peran ganda mahasiswa Universitas Terbuka yang berkuliah jarak jauh sambil bekerja paruh waktu.',
        'Statistik deskriptif pada 150 responden menunjukkan bahwa interferensi kerja–kehidupan pribadi (rata-rata PLIW 20.47; WIPL 17.47) lebih dominan dirasakan dibandingkan efek pengayaan (PLEW 11.93; WEPL 11.04). Seluruh 26 butir kuesioner terbukti valid (r hitung 0.208–0.841 > 0.1603) dan reliabel (Cronbach’s Alpha 0.860 dan 0.868).',
        'Hasil regresi linier mengonfirmasi bahwa Work-Life Balance berpengaruh positif dan signifikan secara statistik terhadap prestasi akademik (B = 0.164, Beta = 0.307, F = 15.419, p < 0.001) dengan kontribusi varians sebesar 9,4% (R² = 0.094). Temuan ini merumuskan rekomendasi bagi mahasiswa, perguruan tinggi, dan perusahaan dalam memperkuat manajemen waktu, dukungan stres, serta kebijakan kerja yang fleksibel.',
      ],
      tags: [
        'IBM SPSS 27',
        'Regresi Linier',
        'Riset Kuantitatif',
        'N=150',
        'Jurnal Terpublikasi (DOI)',
      ],
      links: [
        {
          label: 'Baca Artikel Jurnal (DOI)',
          url: 'https://doi.org/10.24815/jr.v8i4.49205',
        },
        {
          label: 'Portal Jurnal Riwayat (USK)',
          url: 'https://jurnal.usk.ac.id/riwayat',
        },
      ],
    },
  ],
};
