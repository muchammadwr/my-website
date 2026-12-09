import { BarChartIcon } from '@/components/Icons';
import { SKILL_GROUPS } from '@/data/chronicleData';
import type { ChronicleContent } from '@/types/chronicle';

interface SkillTickerProps {
  isDark: boolean;
  content: ChronicleContent['skills'];
}

export function SkillTicker({ isDark, content }: SkillTickerProps) {
  return (
    <section
      aria-labelledby="skill-ticker-heading"
      className={`border p-4 sm:p-5 ${
        isDark
          ? 'border-[#1E293B] bg-[#0E172A]'
          : 'border-[#CBD5E1] bg-[#F2F0E9]'
      }`}
    >
      <div
        className={`mb-3.5 flex items-center justify-between border-b pb-2 ${
          isDark ? 'border-[#1E293B]' : 'border-[#CBD5E1]'
        }`}
      >
        <div className="flex items-center gap-2">
          <BarChartIcon
            className={`h-4 w-4 ${
              isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
            }`}
          />
          <h2
            id="skill-ticker-heading"
            className={`font-mono-meta text-xs font-bold tracking-widest uppercase ${
              isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
            }`}
          >
            {content.heading}
          </h2>
        </div>
        <span
          className={`font-mono-meta text-[10px] ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          {content.tickerLabel}
        </span>
      </div>

      <div className="space-y-4">
        {SKILL_GROUPS.map((group, idx) => (
          <div
            key={group.category}
            className={
              idx !== SKILL_GROUPS.length - 1
                ? `border-b pb-3.5 ${
                    isDark ? 'border-[#1E293B]' : 'border-[#CBD5E1]'
                  }`
                : ''
            }
          >
            <div className="mb-2 flex items-center justify-between font-mono-meta text-[11px]">
              <span className="font-bold uppercase tracking-wider">
                {group.category}
              </span>
              <span className={isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'}>
                {group.code}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className={`border px-2 py-0.5 font-mono-meta text-[11px] ${
                    isDark
                      ? 'border-[#1E293B] bg-[#080E1C] text-slate-200'
                      : 'border-[#CBD5E1] bg-[#FAF9F6] text-slate-800'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
