import { ConvergenceDiagram } from '@/components/ConvergenceDiagram';

interface HeroSectionProps {
  isDark: boolean;
}

export function HeroSection({ isDark }: HeroSectionProps) {
  return (
    <section aria-labelledby="lead-headline">
      <div className="mb-2.5 flex flex-wrap items-center gap-2">
        <span
          className={`px-2 py-0.5 font-mono-meta text-[10px] font-bold tracking-widest uppercase ${
            isDark
              ? 'bg-[#60A5FA] text-[#080E1C]'
              : 'bg-[#0F2557] text-[#FAF9F6]'
          }`}
        >
          TAJUK UTAMA &amp; PROFIL EKSEKUTIF
        </span>
        <span
          className={`font-mono-meta text-[11px] ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          EDISI PROFIL INTERDISIPLINER
        </span>
      </div>

      <h2
        id="lead-headline"
        className={`font-masthead text-3xl leading-[1.12] font-extrabold tracking-tight sm:text-4xl md:text-[2.6rem] ${
          isDark ? 'text-[#F1F5F9]' : 'text-[#0F2557]'
        }`}
      >
        Menjembatani Intuisi Bisnis dan Presisi Algoritma di Era Keputusan
        Berbasis Data
      </h2>

      <p
        className={`mt-3 font-editorial text-lg italic leading-snug sm:text-xl ${
          isDark ? 'text-slate-300' : 'text-slate-700'
        }`}
      >
        Perpaduan ketajaman manajerial dan rekayasa komputasi oleh Muchammad
        Wildan Alkautsar untuk mengubah data mentah menjadi pertumbuhan terukur.
      </p>

      {/* Byline */}
      <div
        className={`my-4 flex flex-wrap items-center justify-between gap-2 border-y py-2 font-mono-meta text-[11px] ${
          isDark
            ? 'border-[#1E293B] text-slate-400'
            : 'border-[#CBD5E1] text-slate-600'
        }`}
      >
        <span>OLEH: MUCHAMMAD WILDAN ALKAUTSAR</span>
        <span>MALANG • SIAP RELOKASI KE YOGYAKARTA / REMOTE</span>
      </div>

      {/* Bespoke Clean Editorial SVG Diagram */}
      <ConvergenceDiagram isDark={isDark} />

      {/* Two-Column Editorial Lead Copy with Drop Cap */}
      <div
        className={`editorial-two-col space-y-3 text-justify font-editorial text-[15.5px] leading-[1.72] ${
          isDark ? 'text-slate-200' : 'text-slate-800'
        }`}
      >
        <p className="editorial-drop-cap">
          <strong className="font-mono-meta text-xs tracking-wider uppercase">
            MALANG / YOGYAKARTA —
          </strong>{' '}
          Keputusan bisnis yang presisi lahir dari kemampuan membaca sinyal di
          balik tumpukan angka sekaligus memahami realitas operasional di
          lapangan. Muchammad Wildan Alkautsar membangun kapabilitas tersebut
          melalui jalur pendidikan ganda: meraih gelar{' '}
          <strong>Sarjana Manajemen (S.M., Universitas Terbuka, IPK 3.22)</strong>{' '}
          yang menajamkan naluri bisnis dan riset kuantitatif, sembari menempuh
          studi{' '}
          <strong>
            S1 Informatika di Universitas Siber Muhammadiyah (SiberMu)
          </strong>{' '}
          untuk memperdalam rekayasa perangkat lunak dan pemodelan algoritmik.
        </p>
        <p>
          Dalam praktik analitik sehari-hari, Wildan mengandalkan ekosistem
          teknologi yang terintegrasi—mulai dari pemrosesan dan pemodelan data
          menggunakan <strong>Python</strong> dan <strong>SQL</strong>,
          perancangan dasbor intelijen bisnis interaktif dengan{' '}
          <strong>Power BI</strong> dan <strong>Google Looker Studio</strong>,
          hingga pengujian hipotesis statistik melalui <strong>Excel</strong>{' '}
          dan <strong>SPSS</strong>.
        </p>
        <p>
          Rekam jejaknya mencakup peran sebagai Data Science Specialist di
          Program Asah (Dicoding &amp; GoTo), Researcher Analyst di Universitas
          Terbuka, Project Manager di Bangkit Academy, serta eksekusi audit SEO,
          GEO, dan Core Web Vitals bagi pertumbuhan digital modern.
        </p>
      </div>
    </section>
  );
}
