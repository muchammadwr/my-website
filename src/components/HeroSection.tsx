import { ConvergenceDiagram } from '@/components/ConvergenceDiagram';
import type { ChronicleContent, Language } from '@/types/chronicle';

interface HeroSectionProps {
  isDark: boolean;
  language: Language;
  content: ChronicleContent['hero'];
  diagramContent: ChronicleContent['diagram'];
}

export function HeroSection({
  isDark,
  language,
  content,
  diagramContent,
}: HeroSectionProps) {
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
          {content.kickerBadge}
        </span>
        <span
          className={`font-mono-meta text-[11px] ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          {content.editionLabel}
        </span>
      </div>

      <h2
        id="lead-headline"
        className={`font-masthead text-3xl leading-[1.12] font-extrabold tracking-tight sm:text-4xl md:text-[2.6rem] ${
          isDark ? 'text-[#F1F5F9]' : 'text-[#0F2557]'
        }`}
      >
        {content.headline}
      </h2>

      <p
        className={`mt-3 font-editorial text-lg italic leading-snug sm:text-xl ${
          isDark ? 'text-slate-300' : 'text-slate-700'
        }`}
      >
        {content.deck}
      </p>

      {/* Byline */}
      <div
        className={`my-4 flex flex-wrap items-center justify-between gap-2 border-y py-2 font-mono-meta text-[11px] ${
          isDark
            ? 'border-[#1E293B] text-slate-400'
            : 'border-[#CBD5E1] text-slate-600'
        }`}
      >
        <span>{content.bylineAuthor}</span>
        <span>{content.bylineLocation}</span>
      </div>

      {/* Bespoke Clean Editorial SVG Diagram */}
      <ConvergenceDiagram isDark={isDark} content={diagramContent} />

      {/* Two-Column Editorial Lead Copy with Drop Cap */}
      <div
        className={`editorial-two-col space-y-3 text-justify font-editorial text-[15.5px] leading-[1.72] ${
          isDark ? 'text-slate-200' : 'text-slate-800'
        }`}
      >
        {language === 'en' ? (
          <>
            <p className="editorial-drop-cap">
              <strong className="font-mono-meta text-xs tracking-wider uppercase">
                {content.dateline}
              </strong>{' '}
              Precise business decisions emerge from reading the signals behind
              complex datasets while staying grounded in operational reality.
              Muchammad Wildan Alkautsar builds this capability through a dual
              academic path: holding a{' '}
              <strong>
                Bachelor of Management (S.M., Universitas Terbuka, GPA 3.22)
              </strong>{' '}
              that sharpens commercial acumen and quantitative research, while
              pursuing a{' '}
              <strong>
                B.Sc. in Informatics at Universitas Siber Muhammadiyah
                (SiberMu, GPA 3.88)
              </strong>{' '}
              to deepen software engineering and algorithmic modeling.
            </p>
            <p>
              In daily analytical practice, Wildan relies on an integrated
              technology stack—ranging from data processing and modeling with{' '}
              <strong>Python</strong> and <strong>SQL</strong>, building
              interactive business intelligence dashboards in{' '}
              <strong>Power BI</strong> and{' '}
              <strong>Google Looker Studio</strong>, to statistical hypothesis
              testing using <strong>Excel</strong> and <strong>SPSS</strong>.
            </p>
            <p>
              His track record spans roles as a Data Science Specialist in the
              Asah Program (Dicoding &amp; GoTo), Researcher Analyst at
              Universitas Terbuka, Project Manager at Bangkit Academy, and
              executing SEO, GEO, and Core Web Vitals audits for modern digital
              growth.
            </p>
          </>
        ) : (
          <>
            <p className="editorial-drop-cap">
              <strong className="font-mono-meta text-xs tracking-wider uppercase">
                {content.dateline}
              </strong>{' '}
              Keputusan bisnis yang presisi lahir dari kemampuan membaca sinyal
              di balik tumpukan angka sekaligus memahami realitas operasional di
              lapangan. Muchammad Wildan Alkautsar membangun kapabilitas
              tersebut melalui jalur pendidikan ganda: meraih gelar{' '}
              <strong>
                Sarjana Manajemen (S.M., Universitas Terbuka, IPK 3.22)
              </strong>{' '}
              yang menajamkan naluri bisnis dan riset kuantitatif, sembari
              menempuh studi{' '}
              <strong>
                S1 Informatika di Universitas Siber Muhammadiyah (SiberMu, IPK
                3.88)
              </strong>{' '}
              untuk memperdalam rekayasa perangkat lunak dan pemodelan
              algoritmik.
            </p>
            <p>
              Dalam praktik analitik sehari-hari, Wildan mengandalkan ekosistem
              teknologi yang terintegrasi—mulai dari pemrosesan dan pemodelan
              data menggunakan <strong>Python</strong> dan <strong>SQL</strong>,
              perancangan dasbor intelijen bisnis interaktif dengan{' '}
              <strong>Power BI</strong> dan{' '}
              <strong>Google Looker Studio</strong>, hingga pengujian hipotesis
              statistik melalui <strong>Excel</strong> dan <strong>SPSS</strong>
              .
            </p>
            <p>
              Rekam jejaknya mencakup peran sebagai Data Science Specialist di
              Program Asah (Dicoding &amp; GoTo), Researcher Analyst di
              Universitas Terbuka, Project Manager di Bangkit Academy, serta
              eksekusi audit SEO, GEO, dan Core Web Vitals bagi pertumbuhan
              digital modern.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
