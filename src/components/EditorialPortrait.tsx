import { useState } from 'react';
import { PROFILE_PHOTO_SRC } from '@/data/chronicleData';
import type { ChronicleContent } from '@/types/chronicle';

interface EditorialPortraitProps {
  isDark: boolean;
  content: ChronicleContent['portrait'];
}

export function EditorialPortrait({ isDark, content }: EditorialPortraitProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <figure
      aria-label={content.ariaLabel}
      className={`border p-3.5 sm:p-4 ${
        isDark
          ? 'border-[#1E293B] bg-[#0E172A]'
          : 'border-[#CBD5E1] bg-[#F2F0E9]'
      }`}
    >
      {/* Top Plate Label */}
      <div
        className={`mb-2.5 flex items-center justify-between border-b pb-2 font-mono-meta text-[10px] tracking-widest uppercase ${
          isDark
            ? 'border-[#1E293B] text-slate-400'
            : 'border-[#CBD5E1] text-slate-600'
        }`}
      >
        <span
          className={`font-bold ${
            isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
          }`}
        >
          {content.plateLabel}
        </span>
        <span>FIG. 00 • 1:1</span>
      </div>

      {/* Square 1:1 Portrait Mat Frame */}
      <div
        className={`relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden border lg:max-w-none ${
          isDark
            ? 'border-[#334155] bg-[#080E1C]'
            : 'border-[#94A3B8] bg-[#FAF9F6]'
        }`}
      >
        {/* Subtle Corner Registration Marks */}
        <span
          className={`pointer-events-none absolute top-2 left-2 z-10 h-3 w-3 border-t border-l ${
            isDark ? 'border-[#60A5FA]/70' : 'border-[#0F2557]/60'
          }`}
        />
        <span
          className={`pointer-events-none absolute top-2 right-2 z-10 h-3 w-3 border-t border-r ${
            isDark ? 'border-[#60A5FA]/70' : 'border-[#0F2557]/60'
          }`}
        />
        <span
          className={`pointer-events-none absolute bottom-2 left-2 z-10 h-3 w-3 border-b border-l ${
            isDark ? 'border-[#60A5FA]/70' : 'border-[#0F2557]/60'
          }`}
        />
        <span
          className={`pointer-events-none absolute right-2 bottom-2 z-10 h-3 w-3 border-r border-b ${
            isDark ? 'border-[#60A5FA]/70' : 'border-[#0F2557]/60'
          }`}
        />

        {!imgError ? (
          <img
            src={PROFILE_PHOTO_SRC}
            alt="Muchammad Wildan Alkautsar"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
            style={{
              backgroundImage: `radial-gradient(${
                isDark ? 'rgba(96,165,250,0.14)' : 'rgba(15,37,87,0.1)'
              } 1px, transparent 1px)`,
              backgroundSize: '14px 14px',
            }}
          >
            <div
              className={`mb-3 flex h-20 w-20 items-center justify-center border font-masthead text-2xl font-extrabold tracking-tight ${
                isDark
                  ? 'border-[#60A5FA]/50 bg-[#0E172A] text-[#60A5FA]'
                  : 'border-[#0F2557]/40 bg-[#F2F0E9] text-[#0F2557]'
              }`}
            >
              MW
            </div>
            <p
              className={`font-editorial text-sm italic ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              {content.placeholderLabel}
            </p>
            <p
              className={`mt-1.5 font-mono-meta text-[10px] ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              public/assets/images/profile-wildan.jpg
            </p>
          </div>
        )}
      </div>

      {/* Editorial Caption Plate */}
      <figcaption
        className={`mt-3 border-t pt-2.5 ${
          isDark ? 'border-[#1E293B]' : 'border-[#CBD5E1]'
        }`}
      >
        <div
          className={`font-masthead text-base font-bold leading-snug ${
            isDark ? 'text-[#F1F5F9]' : 'text-[#0F2557]'
          }`}
        >
          Muchammad Wildan Alkautsar
        </div>
        <div
          className={`mt-0.5 font-mono-meta text-[10.5px] tracking-wider uppercase ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          {content.roleCaption}
        </div>
      </figcaption>
    </figure>
  );
}
