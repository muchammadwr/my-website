import {
  AwardIcon,
  BriefcaseIcon,
  GraduationCapIcon,
} from '@/components/Icons';
import { EXPERIENCE_ITEMS } from '@/data/chronicleData';

interface CareerChronicleProps {
  isDark: boolean;
}

export function CareerChronicle({ isDark }: CareerChronicleProps) {
  return (
    <section aria-labelledby="career-chronicle-heading">
      <div
        className={`mb-4 flex items-center justify-between border-b pb-2 ${
          isDark ? 'border-[#1E293B]' : 'border-[#CBD5E1]'
        }`}
      >
        <div className="flex items-center gap-2">
          <BriefcaseIcon
            className={`h-4 w-4 ${
              isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
            }`}
          />
          <h2
            id="career-chronicle-heading"
            className={`font-mono-meta text-xs font-bold tracking-widest uppercase ${
              isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
            }`}
          >
            Kronik Karier &amp; Pendidikan
          </h2>
        </div>
        <span
          className={`font-mono-meta text-[10px] ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          ARSIP
        </span>
      </div>

      {/* Experience List */}
      <div className="space-y-4">
        {EXPERIENCE_ITEMS.map((item) => (
          <div
            key={item.id}
            className={`border-b pb-4 ${
              isDark ? 'border-[#1E293B]' : 'border-[#CBD5E1]'
            }`}
          >
            <div
              className={`font-mono-meta text-[10.5px] font-semibold tracking-wider uppercase ${
                isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
              }`}
            >
              {item.period}
            </div>
            <h3 className="mt-0.5 font-masthead text-lg leading-snug font-bold">
              {item.role}
            </h3>
            <div
              className={`font-mono-meta text-xs ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {item.organization}
            </div>
            {item.highlightBadge && (
              <div
                className={`mt-1.5 inline-block border px-2 py-0.5 font-mono-meta text-[10px] font-semibold ${
                  isDark
                    ? 'border-[#60A5FA]/40 bg-[#0E172A] text-[#60A5FA]'
                    : 'border-[#0F2557]/30 bg-[#F2F0E9] text-[#0F2557]'
                }`}
              >
                {item.highlightBadge}
              </div>
            )}
            <p
              className={`mt-2 font-editorial text-sm leading-relaxed ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* Education & Certification Ledger */}
      <div
        className={`mt-5 border-l-2 p-4 ${
          isDark
            ? 'border-[#60A5FA] bg-[#0E172A]'
            : 'border-[#0F2557] bg-[#F2F0E9]'
        }`}
      >
        <div className="mb-3 flex items-center gap-2">
          <GraduationCapIcon
            className={`h-4 w-4 ${
              isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
            }`}
          />
          <span
            className={`font-mono-meta text-[11px] font-bold tracking-widest uppercase ${
              isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
            }`}
          >
            Pendidikan &amp; Sertifikasi
          </span>
        </div>

        <ul className="space-y-3 text-sm">
          <li
            className={`border-b pb-2.5 ${
              isDark ? 'border-[#1E293B]' : 'border-[#CBD5E1]'
            }`}
          >
            <div className="font-masthead font-bold">
              Sarjana Manajemen (S.M.)
            </div>
            <div
              className={`font-mono-meta text-[11px] ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Universitas Terbuka • IPK 3.22
            </div>
          </li>

          <li
            className={`border-b pb-2.5 ${
              isDark ? 'border-[#1E293B]' : 'border-[#CBD5E1]'
            }`}
          >
            <div className="font-masthead font-bold">
              S1 Informatika (Mahasiswa Aktif)
            </div>
            <div
              className={`font-mono-meta text-[11px] ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Universitas Siber Muhammadiyah (SiberMu)
            </div>
          </li>

          <li className="flex items-start gap-2">
            <AwardIcon
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
              }`}
            />
            <div>
              <div className="font-masthead font-bold leading-snug">
                Dev Certification for Machine Learning with TensorFlow (DCML)
              </div>
              <div
                className={`font-mono-meta text-[10.5px] ${
                  isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
                }`}
              >
                SERTIFIKASI KOMPETENSI ML
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
