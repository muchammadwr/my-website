import type { ChronicleContent } from '@/types/chronicle';

const now = new Date()
const currentMonthYear = now
  .toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
  .toUpperCase();

export const CHRONICLE_CONTENT_ID: ChronicleContent = {
  masthead: {
    editionMeta: `VOL. XXVI • NO. 12 • YOGYAKARTA • ${currentMonthYear}`,
    availability: 'TERSEDIA',
    printTitle: 'Cetak Halaman Portofolio / Simpan sebagai PDF CV',
    printLabel: 'Cetak / CV',
    themeToggleAria: 'Ubah Mode Gelap atau Terang',
    languageToggleAria: 'Pilih Bahasa Tampilan',
    archiveTag: 'ARSIP PORTOFOLIO RESMI',
    subtitleQuote:
      '“Muchammad Wildan Alkautsar — Data Analyst, Data Scientist & Business Intelligence”',
    credentialsTag: 'S.M., S.KOM.',
    tagline:
      'JURNAL ANALITIKA DATA, RISET KUANTITATIF & STRATEGI PERTUMBUHAN DIGITAL',
  },
  hero: {
    kickerBadge: 'TAJUK UTAMA & PROFIL EKSEKUTIF',
    editionLabel: 'EDISI PROFIL INTERDISIPLINER',
    headline:
      'Menjembatani Intuisi Bisnis dan Presisi Algoritma di Era Keputusan Berbasis Data',
    deck: 'Perpaduan ketajaman manajerial dan rekayasa komputasi oleh Muchammad Wildan Alkautsar untuk mengubah data mentah menjadi pertumbuhan terukur.',
    bylineAuthor: 'OLEH: MUCHAMMAD WILDAN ALKAUTSAR',
    bylineLocation: 'YOGYAKARTA',
    dateline: 'YOGYAKARTA —',
  },
  diagram: {
    ariaLabel:
      'Diagram Interseksi Manajemen Bisnis, Data Science/BI, dan Digital Growth',
    domain1Title: 'I. BUSINESS MANAGEMENT',
    domain1Degree: 'Sarjana Manajemen (S.M.)',
    domain1Line1: 'Riset Kuantitatif, Operasi',
    domain1Line2: '& Keputusan Strategis',
    domain1Footer: 'UNIV. TERBUKA • IPK 3.22',
    domain2Title: 'II. DATA SCIENCE & BI',
    domain3Title: 'III. DIGITAL GROWTH',
    domain3Degree: 'S1 Informatika (SiberMu)',
    domain3Line1: 'Technical SEO, GEO/AEO',
    domain3Line2: '& Web Analytics Stack',
    caption:
      'FIG. 01 — Model Konvergensi Kompetensi: Manajemen Bisnis, Sains Data & Pertumbuhan Digital.',
    certBadge: 'DCML TENSORFLOW CERTIFIED',
  },
  portrait: {
    ariaLabel: 'Potret Muchammad Wildan Alkautsar',
    plateLabel: 'POTRET REDAKSI',
    placeholderLabel: 'Ruang Potret Persegi (1:1)',
    roleCaption: 'Data Analyst • Data Scientist • BI',
  },
  skills: {
    heading: 'Bursa Keahlian Teknis',
    tickerLabel: 'TICKER',
  },
  career: {
    heading: 'Kronik Karier & Pendidikan',
    archiveLabel: 'ARSIP',
    educationHeading: 'Pendidikan & Sertifikasi',
    degree1Title: 'Sarjana Manajemen (S.M.)',
    degree1Meta: 'Universitas Terbuka • IPK 3.22',
    degree2Title: 'S1 Informatika (Mahasiswa Aktif)',
    degree2Meta: 'Universitas Siber Muhammadiyah (SiberMu)',
    certBadge: 'SERTIFIKASI KOMPETENSI ML',
  },
  projects: {
    kicker: 'ARSIP STUDI KASUS',
    heading: 'Laporan Investigasi Proyek & Analisis Terapan',
    totalLabel: (count) => `TOTAL ${count} LAPORAN`,
    readFullClipping: 'Baca Kliping Lengkap',
    closeLabel: 'TUTUP',
    methodologyHeading: 'Metodologi & Tahapan Eksekusi',
    backToSheet: 'Kembali ke Lembaran',
    paginationAria: 'Navigasi halaman arsip proyek',
    previousPage: 'SEBELUMNYA',
    nextPage: 'BERIKUTNYA',
    pageRangeLabel: (start, end, total) =>
      `MENAMPILKAN ${start}–${end} DARI ${total}`,
  },
  contact: {
    deskLabel: 'MEJA KORESPONDENSI',
    closeLabel: 'TUTUP',
    heading: 'Hubungi Muchammad Wildan Alkautsar',
    introPrefix: 'Tersedia untuk peluang peran ',
    introAnd: 'serta ',
    introSuffix: ' lintas domain Marketing, Keuangan, & Bisnis di Yogyakarta, Indonesia.',
    copiedLabel: 'TERSALIN',
    copyEmailLabel: 'SALIN EMAIL',
    nameLabel: 'Nama / Institusi',
    namePlaceholder: 'Contoh: Tim Rekrutmen / HRD',
    subjectLabel: 'Topik Korespondensi',
    subjects: [
      'Peluang Karier Bidang Data (DA / DS / BI)',
      'Kolaborasi Proyek Data Science, Marketing & Keuangan',
      'Audit SEO, GEO & Web Analytics',
      'Korespondensi Umum',
    ],
    messageLabel: 'Pesan Singkat',
    messagePlaceholder: 'Tuliskan detail peluang atau jadwal diskusi...',
    cancelLabel: 'BATAL',
    sendLabel: 'KIRIM PESAN',
    draftPrepared: (name, subject, email) =>
      `Draf korespondensi dari ${name} mengenai "${subject}" telah disiapkan untuk dikirim ke ${email}.`,
    mailtoGreeting: 'Halo Muchammad Wildan Alkautsar,',
    mailtoSignoff: 'Salam,',
  },
  footer: {
    kicker: 'IKLAN BARIS & MEJA REDAKSI',
    heading: 'Kolom Korespondensi & Tautan Resmi',
    location: 'YOGYAKARTA',
    webLabel: '01. PORTAL WEB',
    webDesc:
      'Publikasi proyek, tulisan analitik, dan arsip portofolio lengkap.',
    githubLabel: '02. KODE & NOTEBOOK',
    githubDesc:
      'Repositori Python, kueri SQL, dan aplikasi visualisasi data.',
    linkedinLabel: '03. JARINGAN KARIER',
    linkedinTitle: 'LinkedIn Profile',
    linkedinDesc:
      'Muchammad Wildan Alkautsar — Rekrutmen & koneksi profesional.',
    letterLabel: '04. SURAT REDAKSI',
    letterTitle: 'Kirim Pesan Langsung',
    letterDesc:
      'Salin email atau kirim formulir diskusi kerja & kolaborasi →',
    colophon: 'DITERBITKAN DALAM FORMAT BROADSHEET DIGITAL • REACT + TYPESCRIPT',
  },
};
