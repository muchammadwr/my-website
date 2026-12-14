import type { ExperienceItem, Language } from '@/types/chronicle';

export const EXPERIENCE_BY_LANG: Record<Language, ExperienceItem[]> = {
  en: [
    {
      id: 'asah-ds',
      period: 'AUG 2026 – JAN 2027',
      role: 'Data Science Specialist',
      organization: 'Asah Program (Dicoding & GoTo)',
      description:
        'Designed applied data analytics solutions, predictive modeling, and multi-outlet Business Intelligence dashboards powered by SQL and Looker Studio.',
    },
    {
      id: 'ut-researcher',
      period: 'MAR 2025 – JAN 2026',
      role: 'Researcher Analyst',
      organization: 'Universitas Terbuka',
      description:
        'Led quantitative research design (N=150), survey instrument validation, and inferential statistical modeling using IBM SPSS.',
    },
    {
      id: 'bangkit-ml',
      period: 'AUG 2024 – JAN 2025',
      role: 'Machine Learning Specialist',
      organization: 'Bangkit Academy (Google, GoTo, Traveloka)',
      description:
        'Orchestrated sprint schedules, cross-track collaboration (Machine Learning, Cloud Computing, Mobile), and Capstone risk mitigation through on-time delivery.',
    },
    {
      id: 'goto-ops',
      period: 'SEP 2021 – PRESENT',
      role: 'Operations & Driver Partner',
      organization: 'GoTo Group (Gojek)',
      highlightBadge: '4.95/5.0 RATING • ~270 TRIPS/MO',
      description:
        'Maintained field service excellence with a 4.95/5.0 rating across ~270 monthly trips through route optimization grounded in urban mobility dynamics.',
    },
    {
      id: 'grab-ops',
      period: 'JUL 2019 – SEP 2021',
      role: 'Operations & Driver Partner',
      organization: 'Grab',
      highlightBadge: '4.95/5.0 RATING • ~270 TRIPS/MO',
      description:
        'Maintained field service excellence with a 4.95/5.0 rating across ~270 monthly trips through route optimization grounded in urban mobility dynamics.',
    },
  ],
  id: [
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
      id: 'bangkit-ml',
      period: 'AGU 2024 – JAN 2025',
      role: 'Machine Learning Specialist',
      organization: 'Bangkit Academy (Google, GoTo, Traveloka)',
      description:
        'Mengorkestrasi jadwal sprint, kolaborasi lintas jalur (Machine Learning, Cloud Computing, Mobile), dan mitigasi risiko proyek Capstone hingga rilis tepat waktu.',
    },
    {
      id: 'goto-ops',
      period: 'SEP 2021 – SEKARANG',
      role: 'Operations & Driver Partner',
      organization: 'GoTo Group (Gojek)',
      highlightBadge: '4.95/5.0 RATING • ~270 TRIPS/BLN',
      description:
        'Mempertahankan keunggulan layanan lapangan dengan rating 4.95/5.0 pada volume ~270 perjalanan per bulan melalui optimasi rute berbasis pemahaman dinamika mobilitas kota.',
    },
    {
      id: 'grab-ops',
      period: 'JUL 2019 – SEP 2021',
      role: 'Operations & Driver Partner',
      organization: 'Grab',
      highlightBadge: '4.95/5.0 RATING • ~270 TRIPS/BLN',
      description:
        'Mempertahankan keunggulan layanan lapangan dengan rating 4.95/5.0 pada volume ~270 perjalanan per bulan melalui optimasi rute berbasis pemahaman dinamika mobilitas kota.',
    },
  ],
};
