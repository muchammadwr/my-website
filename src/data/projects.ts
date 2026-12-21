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
          label: 'Open Article PDF',
          url: '/documents/myArticle.pdf',
        },
      ],
    },
    {
      id: 'indonesian-supermarket-business-analysis',
      reportNumber: 'REPORT #05',
      category: 'Data & BI',
      date: '2026',
      title: 'Analyzing the Indonesian Supermarket Business (2014–2017)',
      subtitle:
        'End-to-end retail transaction cleaning, interactive Looker Studio dashboarding, and profit predictive modeling across Indonesian regions.',
      summary:
        'Comprehensive analysis of 2014–2017 Indonesian supermarket transactions combining Google Sheets data cleaning, Looker Studio BI visualization, and Gradient Boosting profit prediction (R² = 0.764).',
      methodology: [
        'Data cleaning and transformation in Google Sheets: deduplicating records, imputing missing shipping dates and postal codes, standardizing city names into clean_ columns, and querying aggregates via QUERY().',
        'Interactive sales and regional performance dashboarding in Looker Studio across yearly trends, regions, cities, product categories, and shipping methods.',
        'Profit predictive modeling in Orange Data Mining benchmarking Linear Regression (R² = 0.304), Random Forest (R² = 0.678, MAE 331,784.53), and Gradient Boosting (R² = 0.764, RMSE 1,764,919.63).',
      ],
      keyMetrics: [
        { label: 'Sales Growth', value: 'IDR 7.3B → 11B' },
        { label: 'Best Model', value: 'Gradient Boosting (R² 0.764)' },
        { label: 'Top Category', value: 'Technology (36.3%)' },
      ],
      narrative: [
        'Analyzing four years of Indonesian supermarket transactions (2014–2017) revealed overall revenue growth from roughly IDR 7.3 billion in 2014 to IDR 11 billion in 2017, peaking in November 2017 at ~IDR 1.8 billion. Central led regional volume (14.8K units / 38.8%), Technology drove the largest sales share (36.3% / ~IDR 12.60 billion), Balikpapan ranked as the top-grossing city (~IDR 4.1 billion), and Standard Class dominated fulfillment (~6,000 orders).',
        'To uncover profit drivers and forecast earnings, three regression algorithms were evaluated in Orange Data Mining. Gradient Boosting delivered the strongest overall accuracy (lowest RMSE at 1,764,919.63 and highest R² at 0.764), estimating IDR 819.20 million against actual profit of IDR 888.81 million (~7.83% underprediction), while Random Forest achieved the lowest MAE (331,784.53).',
        'Actionable recommendations include preparing inventory and promotions 2–3 months ahead of the November peak, prioritizing stock and marketing in the Central region and Balikpapan, bundling lower-performing categories with Technology, optimizing Standard Class logistics, and monitoring predicted vs. actual profit continuously.',
      ],
      tags: [
        'Google Sheets',
        'Looker Studio',
        'Orange Data Mining',
        'Gradient Boosting',
        'Retail Analytics',
      ],
      links: [
        {
          label: 'Live Project Page',
          url: 'https://muchammadwr.github.io/analyzing-the-Indonesian-supermarket-business/',
        },
        {
          label: 'Interactive Dashboard',
          url: 'https://datastudio.google.com/s/mYGcIInQpuA',
        },
        {
          label: 'Presentation Slides',
          url: 'https://docs.google.com/presentation/d/1ZdFLOXARz3iX8MGLO6Z_EeDkSZvVzQeK-7Gkdu6z7ak/edit?usp=sharing',
        },
      ],
    },
    {
      id: 'jaya-jaya-maju-hr-attrition',
      reportNumber: 'REPORT #06',
      category: 'Research & ML',
      date: 'JUN 2025',
      title:
        'Employee Attrition Analysis & Prediction: Jaya Jaya Maju HR Case Study',
      subtitle:
        'End-to-end HR analytics dashboard in Looker Studio and Logistic Regression early-warning pipeline to tackle 16.92% attrition.',
      summary:
        'Diagnosed drivers behind Jaya Jaya Maju’s 16.92% employee attrition rate across 1,058 labeled records (1,470 total), delivering an interactive Looker Studio dashboard and a Logistic Regression classifier (85.85% accuracy).',
      methodology: [
        'Exploratory data analysis and cleaning of 1,470 employee records (1,058 labeled, 412 missing Attrition values) across demographic, compensation, job role, and satisfaction features.',
        'Interactive HR business dashboard in Looker Studio monitoring attrition rates by age, department, job level, travel frequency, and work-life satisfaction.',
        'Trained and serialized a Logistic Regression classification pipeline (attrition_model.pkl) with a standalone prediction.py prototype for individual employee churn scoring.',
      ],
      keyMetrics: [
        { label: 'Attrition Rate', value: '16.92% (Target <10%)' },
        { label: 'Model Accuracy', value: '85.85% (LogReg)' },
        { label: 'Leave Precision', value: '0.80 • Recall 0.31' },
      ],
      narrative: [
        'Jaya Jaya Maju, a multinational company with over 1,000 employees, faced an attrition rate of 16.92%—well above the 10% healthy industry benchmark—driving higher recruitment costs and institutional knowledge loss. Analyzing 1,058 labeled records from the 1,470-row HR dataset revealed elevated exits among ages 25–34 (85 exits), the highest exit ratio in ages 18–24 (~41%, 29 of 70), staff-level roles (108 exits), single employees (94 exits), and the Sales department (~20% attrition).',
        'Non-financial and psychosocial indicators—including work-life balance, job satisfaction, work environment satisfaction, and employee relationship quality—proved strongly linked to retention. Employees reporting Low environment satisfaction and frequent business travel carried notably higher exit risk compared with more satisfied peers.',
        'To support proactive HR intervention, a Logistic Regression pipeline achieved 85.85% accuracy on the 212-record test set (Stay: F1 0.92; Leave: precision 0.80, recall 0.31, F1 0.44), packaged in prediction.py alongside an interactive Looker Studio dashboard. Recommendations focus on strengthening workplace relationships, career pathways for ages 25–34, digitalized exit interviews, and addressing class imbalance to sharpen recall as an early-warning system.',
      ],
      tags: [
        'Python',
        'Scikit-Learn',
        'Logistic Regression',
        'Looker Studio',
        'HR Analytics',
      ],
      links: [
        {
          label: 'GitHub Repository',
          url: 'https://github.com/muchammadwr/jaya-jaya-maju-company',
        },
        {
          label: 'Looker Studio Dashboard',
          url: 'https://lookerstudio.google.com/s/rRTDkRgbE40',
        },
      ],
    },
    {
      id: 'bejoban-lightgbm-demand-forecast',
      reportNumber: 'REPORT #07',
      category: 'Research & ML',
      date: 'DEC 2026',
      title:
        'Tire Demand Forecasting & Restock Recommendation: Bejoban Capstone (LightGBM Pooled)',
      subtitle:
        'Global quantile regression pipeline (P10/P50/P90) forecasting 12-week tire sales and restock quantities across 666 SKU×branch combinations.',
      summary:
        'Built an API-contract-ready LightGBM pooled quantile forecasting pipeline across 333 tire SKUs and 2 branches (BTU & KRG, 34,632 weekly rows), reducing WAPE to 46.4% vs. 49.9% MA-4 baseline with 87.4% interval coverage.',
      methodology: [
        'Feature engineering on 34,632 weekly rows (47.6% zero-sales intermittent demand): shifted lag/rolling stats (lag_1, lag_2, roll_mean_4, roll_mean_8), regex-parsed tire dimensions (lebar/profil/ring), and top-8 brand grouping.',
        'Time-based split (25,974 train / 7,992 test across a 12-week horizon) training 3 pooled LightGBM quantile models (P10, P50, P90) without produk_kode to enable cold-start generalization.',
        'Built API-contract v1 JSON outputs (POST /v1/prediksi, GET /v1/model), zero-sales fallback by category/ring, and automated Indonesian restock recommendations across 666 SKU×branch pairs.',
      ],
      keyMetrics: [
        { label: 'WAPE (vs Baseline)', value: '46.4% (vs 49.9%)' },
        { label: '80% Interval Cov.', value: '87.4% (P10–P90)' },
        { label: 'Scale & Horizon', value: '666 Pairs • 12 Wks' },
      ],
      narrative: [
        'As part of the Bejoban capstone system, this project addresses multi-branch tire inventory planning across two outlets (BTU and KRG) spanning 333 SKUs (666 product×branch pairs). Because 47.6% of weekly records show zero sales (intermittent demand), WAPE was selected over MAPE as the primary metric to prevent division-by-zero distortion.',
        'Three pooled LightGBM quantile models (P10/P50/P90) achieved a WAPE of 46.38% (vs. 49.87% 4-week moving average baseline, a +3.49 percentage-point improvement), MAE of 0.884, RMSE of 1.694, and 87.4% empirical coverage for the 80% prediction interval. Feature importance confirmed rolling means (roll_mean_8, roll_mean_4) and parsed tire width (lebar) as the top predictive signals.',
        'The pipeline generates 7,992 weekly forecast rows and 666 restock recommendations aligned with KONTRAK-API-AI.md v1, complete with fallback handling for zero-history and never-sold SKUs. Note: metrics validate pipeline readiness on simulated weekly data disaggregated from a monthly recap and should be retrained once actual weekly POS logs are available.',
      ],
      tags: [
        'Python',
        'LightGBM',
        'Quantile Regression',
        'Time Series Forecasting',
        'API Contract',
      ],
      links: [
        {
          label: 'GitHub Repository',
          url: 'https://github.com/muchammadwr/capstone-project-bejoban',
        },
        {
          label: 'Model Documentation',
          url: 'https://github.com/muchammadwr/capstone-project-bejoban/tree/main/notebook',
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
          label: 'Buka File PDF Artikel',
          url: '/documents/myArticle.pdf',
        },
      ],
    },
    {
      id: 'indonesian-supermarket-business-analysis',
      reportNumber: 'LAPORAN #05',
      category: 'Data & BI',
      date: '2026',
      title: 'Analisis Bisnis Supermarket Indonesia & Prediksi Profit (2014–2017)',
      subtitle:
        'Pembersihan data transaksi ritel, dasbor interaktif Looker Studio, dan pemodelan prediksi profit lintas wilayah Indonesia.',
      summary:
        'Analisis menyeluruh transaksi supermarket Indonesia periode 2014–2017 yang memadukan pembersihan data di Google Sheets, visualisasi BI di Looker Studio, serta prediksi profit dengan Gradient Boosting (R² = 0.764).',
      methodology: [
        'Pembersihan dan transformasi data di Google Sheets: menghapus duplikat, melengkapi tanggal pengiriman & kode pos yang kosong, menstandarkan nama kota pada kolom clean_, serta agregasi menggunakan QUERY().',
        'Perancangan dasbor penjualan interaktif di Looker Studio untuk memantau tren 2014–2017, proporsi wilayah, kontribusi kategori, kota teratas, dan metode pengiriman.',
        'Pemodelan prediksi profit di Orange Data Mining dengan membandingkan Linear Regression (R² = 0.304), Random Forest (R² = 0.678, MAE terendah 331.784,53), dan Gradient Boosting (R² = 0.764, RMSE terendah 1.764.919,63).',
      ],
      keyMetrics: [
        { label: 'Tren Penjualan', value: 'Rp7,3M → Rp11M' },
        { label: 'Model Terbaik', value: 'Gradient Boosting (R² 0.764)' },
        { label: 'Kategori Utama', value: 'Technology (36,3%)' },
      ],
      narrative: [
        'Analisis transaksi supermarket Indonesia selama empat tahun (2014–2017) menunjukkan pertumbuhan penjualan dari sekitar Rp7,3 miliar (2014) menjadi Rp11 miliar (2017), dengan puncak bulanan pada November 2017 (~Rp1,8 miliar). Wilayah Central mencatat volume tertinggi (14,8 ribu unit / 38,8%), kategori Technology menyumbang proporsi terbesar (36,3% / ~Rp12,60 miliar), Balikpapan menjadi kota dengan penjualan tertinggi (~Rp4,1 miliar), dan Standard Class mendominasi pengiriman (~6.000 pesanan).',
        'Untuk memetakan pendorong laba dan memprediksi profit, tiga model regresi dievaluasi di Orange Data Mining. Gradient Boosting mencatat performa keseluruhan terbaik (RMSE terendah 1.764.919,63 dan R² tertinggi 0.764) dengan estimasi profit Rp819,20 juta terhadap aktual Rp888,81 juta (selisih ~7,83%), sementara Random Forest mencatat MAE terendah sebesar 331.784,53.',
        'Rekomendasi bisnis meliputi persiapan stok dan kampanye 2–3 bulan sebelum puncak November, prioritas distribusi & promosi di wilayah Central serta Balikpapan, strategi bundling kategori lain dengan Technology, optimasi logistik Standard Class, serta pemantauan rutin profit aktual vs prediksi.',
      ],
      tags: [
        'Google Sheets',
        'Looker Studio',
        'Orange Data Mining',
        'Gradient Boosting',
        'Retail Analytics',
      ],
      links: [
        {
          label: 'Halaman Proyek (GitHub Pages)',
          url: 'https://muchammadwr.github.io/analyzing-the-Indonesian-supermarket-business/',
        },
        {
          label: 'Dasbor Interaktif',
          url: 'https://datastudio.google.com/s/mYGcIInQpuA',
        },
        {
          label: 'Slide Presentasi',
          url: 'https://docs.google.com/presentation/d/1ZdFLOXARz3iX8MGLO6Z_EeDkSZvVzQeK-7Gkdu6z7ak/edit?usp=sharing',
        },
      ],
    },
    {
      id: 'jaya-jaya-maju-hr-attrition',
      reportNumber: 'LAPORAN #06',
      category: 'Riset & ML',
      date: 'JUN 2025',
      title:
        'Analisis & Prediksi Attrition Karyawan: Studi Kasus HR Jaya Jaya Maju',
      subtitle:
        'Dasbor analitika HR interaktif di Looker Studio dan pipeline prediksi Logistic Regression untuk menekan attrition 16,92%.',
      summary:
        'Identifikasi faktor pemicu attrition rate 16,92% di Jaya Jaya Maju dari 1.058 data berlabel (total 1.470 karyawan), menghasilkan dasbor interaktif Looker Studio dan model klasifikasi Logistic Regression (akurasi 85,85%).',
      methodology: [
        'Eksplorasi dan pembersihan dataset 1.470 karyawan (1.058 berlabel, 412 missing pada kolom Attrition) mencakup faktor demografis, kompensasi, peran kerja, dan kepuasan.',
        'Perancangan dasbor bisnis HR di Looker Studio untuk memantau tingkat attrition berdasarkan usia, departemen, level jabatan, perjalanan dinas, dan work-life balance.',
        'Pelatihan serta serialisasi pipeline klasifikasi Logistic Regression (attrition_model.pkl) dilengkapi skrip prototipe prediction.py untuk skor risiko individu.',
      ],
      keyMetrics: [
        { label: 'Attrition Rate', value: '16,92% (Target <10%)' },
        { label: 'Akurasi Model', value: '85,85% (LogReg)' },
        { label: 'Presisi Leave', value: '0,80 • Recall 0,31' },
      ],
      narrative: [
        'Jaya Jaya Maju, perusahaan multinasional dengan lebih dari 1.000 karyawan, menghadapi tingkat attrition 16,92%—melampaui ambang sehat industri (<10%)—yang memicu tingginya biaya rekrutmen dan hilangnya institutional knowledge. Analisis terhadap 1.058 data berlabel dari total 1.470 karyawan mengungkap keluarnya paling banyak pada usia 25–34 tahun (85 orang), rasio tertinggi pada usia 18–24 tahun (~41%, 29 dari 70 orang), level Staff (108 orang), status Single (94 orang), dan departemen Sales (~20%).',
        'Faktor non-finansial dan psikososial seperti work-life balance, kepuasan kerja, kenyamanan lingkungan kerja, serta kualitas hubungan antarpegawai terbukti krusial dalam retensi. Karyawan dengan Environment Satisfaction rendah maupun frekuensi perjalanan dinas tinggi menunjukkan risiko pengunduran diri yang lebih besar.',
        'Untuk mendukung intervensi HR proaktif, model Logistic Regression meraih akurasi 85,85% pada 212 data uji (Stay: F1 0,92; Leave: presisi 0,80, recall 0,31, F1 0,44), dikemas dalam prediction.py bersama dasbor interaktif Looker Studio. Rekomendasi difokuskan pada penguatan budaya kerja, jalur karier & mentoring usia 25–34 tahun, digitalisasi exit interview, serta penanganan ketidakseimbangan kelas agar recall meningkat sebagai sistem peringatan dini.',
      ],
      tags: [
        'Python',
        'Scikit-Learn',
        'Logistic Regression',
        'Looker Studio',
        'HR Analytics',
      ],
      links: [
        {
          label: 'Repositori GitHub',
          url: 'https://github.com/muchammadwr/jaya-jaya-maju-company',
        },
        {
          label: 'Dasbor Looker Studio',
          url: 'https://lookerstudio.google.com/s/rRTDkRgbE40',
        },
      ],
    },
    {
      id: 'bejoban-lightgbm-demand-forecast',
      reportNumber: 'LAPORAN #07',
      category: 'Riset & ML',
      date: 'DES 2026',
      title:
        'Forecasting Permintaan & Rekomendasi Restock Ban: Capstone Bejoban (LightGBM Pooled)',
      subtitle:
        'Pipeline regresi kuantil global (P10/P50/P90) untuk memprediksi penjualan ban 12 minggu ke depan dan saran restock pada 666 kombinasi SKU×cabang.',
      summary:
        'Membangun pipeline forecasting LightGBM pooled kuantil yang selaras kontrak API untuk 333 SKU ban × 2 cabang (BTU & KRG, 34.632 baris mingguan), menekan WAPE ke 46,4% vs baseline MA-4 49,9% dengan cakupan interval 87,4%.',
      methodology: [
        'Feature engineering pada 34.632 baris mingguan (47,6% demand nol/intermittent): lag dan rolling mean ter-shift (lag_1, lag_2, roll_mean_4, roll_mean_8), parsing dimensi ban via regex (lebar/profil/ring), dan pengelompokan top-8 merek.',
        'Split berbasis waktu (25.974 latih / 7.992 uji pada horizon 12 minggu) untuk melatih 3 model LightGBM kuantil pooled (P10, P50, P90) tanpa fitur produk_kode agar mendukung cold-start.',
        'Menghasilkan artefak JSON sesuai kontrak API v1 (POST /v1/prediksi, GET /v1/model), mekanisme fallback produk tanpa histori/penjualan, serta rekomendasi restock otomatis untuk 666 pasangan SKU×cabang.',
      ],
      keyMetrics: [
        { label: 'WAPE (vs Baseline)', value: '46,4% (vs 49,9%)' },
        { label: 'Cakupan Interval 80%', value: '87,4% (P10–P90)' },
        { label: 'Skala & Horizon', value: '666 Pasang • 12 Mgg' },
      ],
      narrative: [
        'Sebagai bagian dari proyek capstone sistem prediksi stok toko ban Bejoban, pipeline ini mengelola perencanaan inventaris lintas dua cabang (BTU & KRG) dengan 333 SKU (666 kombinasi produk×cabang). Karena 47,6% data mingguan bernilai penjualan nol (intermittent demand), WAPE dipilih sebagai metrik utama agar evaluasi tetap stabil dibanding MAPE.',
        'Tiga model LightGBM kuantil pooled (P10/P50/P90) mencatat WAPE 46,38% (mengungguli baseline Moving Average 4 minggu sebesar 49,87%, perbaikan +3,49 poin persen), MAE 0,884, RMSE 1,694, dan cakupan empiris 87,4% untuk interval prediksi 80%. Analisis feature importance menempatkan rata-rata bergerak (roll_mean_8, roll_mean_4) dan lebar ban (lebar) sebagai fitur paling berpengaruh.',
        'Pipeline memproduksi 7.992 baris prediksi mingguan serta 666 rekomendasi restock yang kompatibel dengan KONTRAK-API-AI.md v1, termasuk penanganan fallback untuk SKU baru maupun SKU yang belum pernah terjual. Catatan: seluruh metrik diuji pada data mingguan simulasi (turunan rekap bulanan) untuk validasi pipeline dan perlu dilatih ulang saat data transaksi mingguan asli tersedia.',
      ],
      tags: [
        'Python',
        'LightGBM',
        'Quantile Regression',
        'Time Series Forecasting',
        'API Contract',
      ],
      links: [
        {
          label: 'Repositori GitHub',
          url: 'https://github.com/muchammadwr/capstone-project-bejoban',
        },
        {
          label: 'Dokumentasi Model',
          url: 'https://github.com/muchammadwr/capstone-project-bejoban/tree/main/notebook',
        },
      ],
    },
  ],
};
