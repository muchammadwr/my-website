import { useState } from "react";
import type { ProjectVisualType } from "@/types/portfolio";

interface ProjectVisualProps {
  image?: string;
  title: string;
  visualType: ProjectVisualType;
  className?: string;
}

function ProjectSvgFallback({
  type,
  title,
}: {
  type: ProjectVisualType;
  title: string;
}) {
  switch (type) {
    case "bars":
      return (
        <svg
          viewBox="0 0 640 400"
          className="size-full object-cover"
          role="img"
          aria-label={`${title} financial scenario chart preview`}
        >
          <rect width="640" height="400" fill="var(--secondary)" />
          <g stroke="var(--border)" strokeWidth="1">
            <line x1="60" y1="90" x2="580" y2="90" />
            <line x1="60" y1="170" x2="580" y2="170" />
            <line x1="60" y1="250" x2="580" y2="250" />
            <line x1="60" y1="320" x2="580" y2="320" />
          </g>
          <rect x="95" y="140" width="44" height="180" rx="4" fill="var(--primary)" />
          <rect x="147" y="185" width="44" height="135" rx="4" fill="var(--brand-cyan)" />
          <rect x="245" y="110" width="44" height="210" rx="4" fill="var(--primary)" />
          <rect x="297" y="160" width="44" height="160" rx="4" fill="var(--brand-cyan)" />
          <rect x="395" y="95" width="44" height="225" rx="4" fill="var(--primary)" />
          <rect x="447" y="145" width="44" height="175" rx="4" fill="var(--brand-cyan)" />
          <text
            x="60"
            y="42"
            fill="var(--muted-foreground)"
            fontFamily="monospace"
            fontSize="12"
          >
            DUCKDB // REVENUE VS. OPERATING MARGIN SCENARIOS
          </text>
        </svg>
      );

    case "dashboard":
      return (
        <svg
          viewBox="0 0 640 400"
          className="size-full object-cover"
          role="img"
          aria-label={`${title} BI dashboard preview`}
        >
          <rect width="640" height="400" fill="var(--secondary)" />
          <rect x="48" y="64" width="165" height="76" rx="8" fill="var(--card)" stroke="var(--border)" />
          <rect x="237" y="64" width="165" height="76" rx="8" fill="var(--card)" stroke="var(--border)" />
          <rect x="426" y="64" width="165" height="76" rx="8" fill="var(--card)" stroke="var(--border)" />
          <rect x="66" y="84" width="60" height="10" rx="3" fill="var(--primary)" />
          <rect x="66" y="104" width="105" height="16" rx="3" fill="var(--brand-navy)" opacity="0.8" />
          <rect x="255" y="84" width="60" height="10" rx="3" fill="var(--brand-cyan)" />
          <rect x="255" y="104" width="95" height="16" rx="3" fill="var(--brand-navy)" opacity="0.8" />
          <rect x="444" y="84" width="60" height="10" rx="3" fill="var(--primary)" />
          <rect x="444" y="104" width="110" height="16" rx="3" fill="var(--brand-navy)" opacity="0.8" />
          <rect x="48" y="160" width="335" height="190" rx="8" fill="var(--card)" stroke="var(--border)" />
          <rect x="403" y="160" width="188" height="190" rx="8" fill="var(--card)" stroke="var(--border)" />
          <circle
            cx="497"
            cy="255"
            r="54"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="18"
            strokeDasharray="210 340"
          />
          <circle
            cx="497"
            cy="255"
            r="54"
            fill="none"
            stroke="var(--brand-cyan)"
            strokeWidth="18"
            strokeDasharray="110 340"
            strokeDashoffset="-215"
          />
          <polyline
            fill="none"
            stroke="var(--primary)"
            strokeWidth="3"
            points="74,305 130,275 186,285 242,230 298,242 354,195"
          />
          <text
            x="48"
            y="42"
            fill="var(--muted-foreground)"
            fontFamily="monospace"
            fontSize="12"
          >
            LOOKER STUDIO // RETAIL KPI &amp; CATEGORY MIX
          </text>
        </svg>
      );

    case "timeseries":
      return (
        <svg
          viewBox="0 0 640 400"
          className="size-full object-cover"
          role="img"
          aria-label={`${title} hourly demand pattern preview`}
        >
          <rect width="640" height="400" fill="var(--secondary)" />
          <g stroke="var(--border)" strokeWidth="1">
            <line x1="60" y1="90" x2="580" y2="90" />
            <line x1="60" y1="170" x2="580" y2="170" />
            <line x1="60" y1="250" x2="580" y2="250" />
            <line x1="60" y1="320" x2="580" y2="320" />
          </g>
          <path
            d="M60 300 Q 120 295, 165 135 T 270 220 T 410 115 T 580 280"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="3.5"
          />
          <path
            d="M60 305 Q 150 285, 240 215 T 360 175 T 580 295"
            fill="none"
            stroke="var(--brand-cyan)"
            strokeWidth="2.5"
          />
          <text
            x="60"
            y="42"
            fill="var(--muted-foreground)"
            fontFamily="monospace"
            fontSize="12"
          >
            STREAMLIT // BIMODAL COMMUTER &amp; WEATHER DEMAND
          </text>
        </svg>
      );

    case "clusters":
      return (
        <svg
          viewBox="0 0 640 400"
          className="size-full object-cover"
          role="img"
          aria-label={`${title} K-Means clustering preview`}
        >
          <rect width="640" height="400" fill="var(--secondary)" />
          <line x1="70" y1="330" x2="580" y2="330" stroke="var(--border)" strokeWidth="1.5" />
          <line x1="70" y1="65" x2="70" y2="330" stroke="var(--border)" strokeWidth="1.5" />
          <g fill="var(--primary)" opacity="0.8">
            <circle cx="165" cy="255" r="7" />
            <circle cx="185" cy="272" r="6" />
            <circle cx="148" cy="275" r="8" />
            <circle cx="195" cy="245" r="6" />
            <circle cx="172" cy="235" r="7" />
          </g>
          <g fill="var(--brand-cyan)" opacity="0.85">
            <circle cx="320" cy="185" r="7" />
            <circle cx="342" cy="198" r="8" />
            <circle cx="305" cy="208" r="6" />
            <circle cx="350" cy="172" r="7" />
            <circle cx="326" cy="162" r="6" />
          </g>
          <g fill="var(--chart-3)" opacity="0.9">
            <circle cx="475" cy="115" r="8" />
            <circle cx="498" cy="128" r="7" />
            <circle cx="460" cy="135" r="7" />
            <circle cx="510" cy="105" r="6" />
            <circle cx="485" cy="95" r="8" />
          </g>
          <text
            x="70"
            y="42"
            fill="var(--muted-foreground)"
            fontFamily="monospace"
            fontSize="12"
          >
            SCIKIT-LEARN // K-MEANS RFM CUSTOMER CLUSTERS
          </text>
        </svg>
      );

    case "trend":
    default:
      return (
        <svg
          viewBox="0 0 640 400"
          className="size-full object-cover"
          role="img"
          aria-label={`${title} analytical chart preview`}
        >
          <rect width="640" height="400" fill="var(--secondary)" />
          <g stroke="var(--border)" strokeWidth="1">
            <line x1="60" y1="70" x2="580" y2="70" />
            <line x1="60" y1="145" x2="580" y2="145" />
            <line x1="60" y1="220" x2="580" y2="220" />
            <line x1="60" y1="295" x2="580" y2="295" />
          </g>
          <path
            d="M60 270 L145 235 L230 248 L315 170 L400 185 L485 112 L580 92 L580 320 L60 320 Z"
            fill="var(--primary)"
            opacity="0.12"
          />
          <polyline
            fill="none"
            stroke="var(--primary)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="60,270 145,235 230,248 315,170 400,185 485,112 580,92"
          />
          <polyline
            fill="none"
            stroke="var(--brand-cyan)"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            points="60,290 145,275 230,260 315,240 400,215 485,190 580,165"
          />
          <g fill="var(--card)" stroke="var(--primary)" strokeWidth="3">
            <circle cx="145" cy="235" r="5" />
            <circle cx="315" cy="170" r="5" />
            <circle cx="485" cy="112" r="5" />
            <circle cx="580" cy="92" r="5" />
          </g>
          <text
            x="60"
            y="42"
            fill="var(--muted-foreground)"
            fontFamily="monospace"
            fontSize="12"
          >
            CFPB // COMPLAINT VOLUME &amp; RESOLUTION TREND
          </text>
        </svg>
      );
  }
}

export function ProjectVisual({
  image,
  title,
  visualType,
  className = "",
}: ProjectVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <img
        src={image}
        alt={`${title} preview`}
        loading="lazy"
        onError={() => setImgError(true)}
        className={`size-full object-cover ${className}`}
      />
    );
  }

  return <ProjectSvgFallback type={visualType} title={title} />;
}
