import { MoonIcon, PrinterIcon, SunIcon } from '@/components/Icons';
import type { ChronicleContent, Language } from '@/types/chronicle';

interface MastheadHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  language: Language;
  onChangeLanguage: (language: Language) => void;
  content: ChronicleContent['masthead'];
}

export function MastheadHeader({
  isDark,
  onToggleTheme,
  language,
  onChangeLanguage,
  content,
}: MastheadHeaderProps) {
  return (
    <header>
      {/* Top Edition Utility Strip */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b pb-3 font-mono-meta text-[11px] ${
          isDark
            ? 'border-[#1E293B] text-slate-400'
            : 'border-[#CBD5E1] text-slate-600'
        }`}
      >
        {/* Edition Metadata */}
        <div className="font-semibold tracking-wider uppercase">
          {content.editionMeta}
        </div>

        {/* Live Availability Indicator */}
        <div
          className={`hidden items-center gap-2 border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider lg:flex ${
            isDark
              ? 'border-[#1E293B] bg-[#0E172A] text-emerald-400'
              : 'border-[#CBD5E1] bg-[#F2F0E9] text-emerald-800'
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>{content.availability}</span>
        </div>

        {/* Language, Print / CV & Dark/Light Mode Controls */}
        <div className="no-print flex flex-wrap items-center gap-2">
          {/* EN / ID Language Switcher */}
          <div
            role="group"
            aria-label={content.languageToggleAria}
            className={`inline-flex border ${
              isDark
                ? 'border-[#1E293B] bg-[#0E172A]'
                : 'border-[#CBD5E1] bg-[#F2F0E9]'
            }`}
          >
            {(['en', 'id'] as const).map((lang) => {
              const isActive = language === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onChangeLanguage(lang)}
                  aria-pressed={isActive}
                  className={`cursor-pointer px-2 py-1 text-[11px] font-semibold uppercase transition-colors ${
                    isActive
                      ? isDark
                        ? 'bg-[#60A5FA] text-[#080E1C]'
                        : 'bg-[#0F2557] text-[#FAF9F6]'
                      : isDark
                        ? 'text-slate-300 hover:text-[#60A5FA]'
                        : 'text-slate-700 hover:text-[#0F2557]'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            title={content.printTitle}
            className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              isDark
                ? 'border-[#1E293B] bg-[#0E172A] text-slate-200 hover:border-[#60A5FA] hover:text-[#60A5FA]'
                : 'border-[#CBD5E1] bg-[#F2F0E9] text-[#0B1221] hover:border-[#0F2557] hover:text-[#0F2557]'
            }`}
          >
            <PrinterIcon className="h-3.5 w-3.5" />
            <span>{content.printLabel}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={content.themeToggleAria}
            className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1 text-[11px] font-semibold transition-colors ${
              isDark
                ? 'border-[#60A5FA]/60 bg-[#0E172A] text-[#60A5FA] hover:bg-[#60A5FA] hover:text-[#080E1C]'
                : 'border-[#0F2557] bg-[#0F2557] text-[#FAF9F6] hover:bg-[#1E3A8A]'
            }`}
          >
            {isDark ? (
              <>
                <SunIcon className="h-3.5 w-3.5" />
                <span>Newsprint Light</span>
              </>
            ) : (
              <>
                <MoonIcon className="h-3.5 w-3.5" />
                <span>Deep Navy Dark</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Availability Strip */}
      <div
        className={`flex items-center justify-center gap-2 border-b py-1.5 font-mono-meta text-[10px] font-semibold tracking-wider lg:hidden ${
          isDark
            ? 'border-[#1E293B] text-emerald-400'
            : 'border-[#CBD5E1] text-emerald-800'
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span>{content.availability}</span>
      </div>

      {/* Central Broadsheet Masthead */}
      <div className="broadsheet-double-bottom py-6 text-center sm:py-8">
        <div
          className={`mb-2 flex items-center justify-between px-1 font-mono-meta text-[10px] tracking-widest uppercase ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          <span className="hidden md:inline">{content.archiveTag}</span>
          <span className="mx-auto font-editorial text-xs italic tracking-normal normal-case md:mx-0">
            {content.subtitleQuote}
          </span>
          <span className="hidden md:inline">{content.credentialsTag}</span>
        </div>

        <h1
          className={`font-masthead text-4xl font-black tracking-tight uppercase sm:text-6xl md:text-7xl ${
            isDark ? 'text-[#F1F5F9]' : 'text-[#0F2557]'
          }`}
        >
          THE WILDAN CHRONICLE
        </h1>

        <p
          className={`mt-2.5 font-mono-meta text-[11px] tracking-[0.18em] uppercase sm:text-xs ${
            isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
          }`}
        >
          {content.tagline}
        </p>
      </div>
    </header>
  );
}
