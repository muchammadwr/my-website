import type { ChronicleContent } from '@/types/chronicle';

interface ConvergenceDiagramProps {
  isDark: boolean;
  content: ChronicleContent['diagram'];
}

export function ConvergenceDiagram({
  isDark,
  content,
}: ConvergenceDiagramProps) {
  return (
    <figure
      className={`mb-5 border p-3 sm:p-4 ${
        isDark
          ? 'border-[#1E293B] bg-[#0E172A]'
          : 'border-[#CBD5E1] bg-[#F2F0E9]'
      }`}
    >
      <div
        className={`overflow-hidden border ${
          isDark
            ? 'border-[#1E293B] bg-[#080E1C]'
            : 'border-[#CBD5E1] bg-[#FAF9F6]'
        }`}
      >
        <svg
          viewBox="0 0 800 280"
          className="block h-auto w-full"
          role="img"
          aria-label={content.ariaLabel}
        >
          <defs>
            <pattern
              id="broadsheetHatch"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="8"
                stroke={isDark ? '#60A5FA' : '#0F2557'}
                strokeWidth="0.6"
                opacity="0.22"
              />
            </pattern>
          </defs>

          {/* Architectural Framing Lines */}
          <g stroke={isDark ? '#1E293B' : '#CBD5E1'} strokeWidth="1">
            <line x1="28" y1="26" x2="772" y2="26" />
            <line x1="28" y1="254" x2="772" y2="254" />
            <line x1="274" y1="40" x2="274" y2="240" strokeDasharray="4 4" />
            <line x1="526" y1="40" x2="526" y2="240" strokeDasharray="4 4" />
          </g>

          {/* Domain 1: Business Management */}
          <g>
            <rect
              x="46"
              y="56"
              width="206"
              height="168"
              fill="url(#broadsheetHatch)"
              stroke={isDark ? '#334155' : '#94A3B8'}
              strokeWidth="1"
            />
            <rect
              x="60"
              y="72"
              width="178"
              height="26"
              fill={isDark ? '#0E172A' : '#FAF9F6'}
              stroke={isDark ? '#60A5FA' : '#0F2557'}
              strokeWidth="1"
            />
            <text
              x="149"
              y="89"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              fontWeight="700"
              fill={isDark ? '#60A5FA' : '#0F2557'}
            >
              {content.domain1Title}
            </text>
            <text
              x="149"
              y="126"
              textAnchor="middle"
              fontFamily="Newsreader, serif"
              fontSize="13.5"
              fill={isDark ? '#F1F5F9' : '#0B1221'}
            >
              {content.domain1Degree}
            </text>
            <text
              x="149"
              y="146"
              textAnchor="middle"
              fontFamily="Newsreader, serif"
              fontSize="13"
              fill={isDark ? '#CBD5E1' : '#334155'}
            >
              {content.domain1Line1}
            </text>
            <text
              x="149"
              y="165"
              textAnchor="middle"
              fontFamily="Newsreader, serif"
              fontSize="13"
              fill={isDark ? '#CBD5E1' : '#334155'}
            >
              {content.domain1Line2}
            </text>
            <text
              x="149"
              y="204"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
              fill={isDark ? '#94A3B8' : '#475569'}
            >
              {content.domain1Footer}
            </text>
          </g>

          {/* Domain 2: Data Science & BI (Center Hub) */}
          <g>
            <circle
              cx="400"
              cy="140"
              r="86"
              fill={isDark ? '#0E172A' : '#F2F0E9'}
              stroke={isDark ? '#60A5FA' : '#0F2557'}
              strokeWidth="1.5"
            />
            <circle
              cx="400"
              cy="140"
              r="75"
              fill="url(#broadsheetHatch)"
              stroke={isDark ? '#334155' : '#94A3B8'}
              strokeWidth="0.9"
              strokeDasharray="3 3"
            />
            <rect
              x="306"
              y="108"
              width="188"
              height="64"
              fill={isDark ? '#080E1C' : '#FAF9F6'}
              stroke={isDark ? '#60A5FA' : '#0F2557'}
              strokeWidth="1.2"
            />
            <text
              x="400"
              y="129"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10.5"
              fontWeight="700"
              fill={isDark ? '#60A5FA' : '#0F2557'}
            >
              {content.domain2Title}
            </text>
            <text
              x="400"
              y="147"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
              fill={isDark ? '#F1F5F9' : '#0B1221'}
            >
              Python • SQL • Power BI
            </text>
            <text
              x="400"
              y="162"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
              fill={isDark ? '#94A3B8' : '#475569'}
            >
              Looker Studio • SPSS • TF
            </text>
          </g>

          {/* Domain 3: Digital Growth & Informatics */}
          <g>
            <rect
              x="548"
              y="56"
              width="206"
              height="168"
              fill="url(#broadsheetHatch)"
              stroke={isDark ? '#334155' : '#94A3B8'}
              strokeWidth="1"
            />
            <rect
              x="562"
              y="72"
              width="178"
              height="26"
              fill={isDark ? '#0E172A' : '#FAF9F6'}
              stroke={isDark ? '#60A5FA' : '#0F2557'}
              strokeWidth="1"
            />
            <text
              x="651"
              y="89"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              fontWeight="700"
              fill={isDark ? '#60A5FA' : '#0F2557'}
            >
              {content.domain3Title}
            </text>
            <text
              x="651"
              y="126"
              textAnchor="middle"
              fontFamily="Newsreader, serif"
              fontSize="13.5"
              fill={isDark ? '#F1F5F9' : '#0B1221'}
            >
              {content.domain3Degree}
            </text>
            <text
              x="651"
              y="146"
              textAnchor="middle"
              fontFamily="Newsreader, serif"
              fontSize="13"
              fill={isDark ? '#CBD5E1' : '#334155'}
            >
              {content.domain3Line1}
            </text>
            <text
              x="651"
              y="165"
              textAnchor="middle"
              fontFamily="Newsreader, serif"
              fontSize="13"
              fill={isDark ? '#CBD5E1' : '#334155'}
            >
              {content.domain3Line2}
            </text>
            <text
              x="651"
              y="204"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
              fill={isDark ? '#94A3B8' : '#475569'}
            >
              REACT • GA4 • SEMRUSH
            </text>
          </g>
        </svg>
      </div>
      <figcaption
        className={`mt-2 flex flex-wrap justify-between gap-2 font-mono-meta text-[10.5px] ${
          isDark ? 'text-slate-400' : 'text-slate-600'
        }`}
      >
        <span>{content.caption}</span>
        <span>{content.certBadge}</span>
      </figcaption>
    </figure>
  );
}
