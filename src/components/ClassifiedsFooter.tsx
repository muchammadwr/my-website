import {
  GithubIcon,
  GlobeIcon,
  LinkedinIcon,
  MailIcon,
} from '@/components/Icons';
import type { ChronicleContent } from '@/types/chronicle';

interface ClassifiedsFooterProps {
  isDark: boolean;
  content: ChronicleContent['footer'];
  onOpenContact: () => void;
}

export function ClassifiedsFooter({
  isDark,
  content,
  onOpenContact,
}: ClassifiedsFooterProps) {
  return (
    <footer className="broadsheet-double-top mt-10 pt-6">
      <div
        className={`mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b pb-3 ${
          isDark ? 'border-[#1E293B]' : 'border-[#CBD5E1]'
        }`}
      >
        <div>
          <span
            className={`block font-mono-meta text-[10px] font-semibold tracking-widest uppercase ${
              isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
            }`}
          >
            {content.kicker}
          </span>
          <h2
            className={`font-masthead text-2xl font-bold tracking-tight ${
              isDark ? 'text-[#F1F5F9]' : 'text-[#0F2557]'
            }`}
          >
            {content.heading}
          </h2>
        </div>
        <span
          className={`font-mono-meta text-xs ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          {content.location}
        </span>
      </div>

      {/* 4-Column Classifieds Directory */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Personal Website */}
        <a
          href="https://wildanhaya.my.id"
          target="_blank"
          rel="noopener noreferrer"
          className={`group border p-4 transition-colors ${
            isDark
              ? 'border-[#1E293B] bg-[#0E172A] hover:border-[#60A5FA]'
              : 'border-[#CBD5E1] bg-[#F2F0E9] hover:border-[#0F2557]'
          }`}
        >
          <div
            className={`mb-1.5 flex items-center justify-between font-mono-meta text-[10px] font-bold tracking-widest uppercase ${
              isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
            }`}
          >
            <span>{content.webLabel}</span>
            <GlobeIcon className="h-3.5 w-3.5" />
          </div>
          <div className="font-masthead text-lg font-bold group-hover:underline">
            wildanhaya.my.id
          </div>
          <p
            className={`mt-1 font-editorial text-xs ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {content.webDesc}
          </p>
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/wildanhaya"
          target="_blank"
          rel="noopener noreferrer"
          className={`group border p-4 transition-colors ${
            isDark
              ? 'border-[#1E293B] bg-[#0E172A] hover:border-[#60A5FA]'
              : 'border-[#CBD5E1] bg-[#F2F0E9] hover:border-[#0F2557]'
          }`}
        >
          <div
            className={`mb-1.5 flex items-center justify-between font-mono-meta text-[10px] font-bold tracking-widest uppercase ${
              isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
            }`}
          >
            <span>{content.githubLabel}</span>
            <GithubIcon className="h-3.5 w-3.5" />
          </div>
          <div className="font-masthead text-lg font-bold group-hover:underline">
            GitHub / @wildanhaya
          </div>
          <p
            className={`mt-1 font-editorial text-xs ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {content.githubDesc}
          </p>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/muchammad-wildan-alkautsar"
          target="_blank"
          rel="noopener noreferrer"
          className={`group border p-4 transition-colors ${
            isDark
              ? 'border-[#1E293B] bg-[#0E172A] hover:border-[#60A5FA]'
              : 'border-[#CBD5E1] bg-[#F2F0E9] hover:border-[#0F2557]'
          }`}
        >
          <div
            className={`mb-1.5 flex items-center justify-between font-mono-meta text-[10px] font-bold tracking-widest uppercase ${
              isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
            }`}
          >
            <span>{content.linkedinLabel}</span>
            <LinkedinIcon className="h-3.5 w-3.5" />
          </div>
          <div className="font-masthead text-lg font-bold group-hover:underline">
            {content.linkedinTitle}
          </div>
          <p
            className={`mt-1 font-editorial text-xs ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {content.linkedinDesc}
          </p>
        </a>

        {/* Interactive Correspondence Trigger */}
        <button
          type="button"
          onClick={onOpenContact}
          className={`no-print cursor-pointer border p-4 text-left transition-colors ${
            isDark
              ? 'border-[#60A5FA] bg-[#0E172A] hover:bg-[#15223B]'
              : 'border-[#0F2557] bg-[#F2F0E9] hover:bg-[#E7E3D8]'
          }`}
        >
          <div
            className={`mb-1.5 flex items-center justify-between font-mono-meta text-[10px] font-bold tracking-widest uppercase ${
              isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
            }`}
          >
            <span>{content.letterLabel}</span>
            <MailIcon className="h-3.5 w-3.5" />
          </div>
          <div className="font-masthead text-lg font-bold">
            {content.letterTitle}
          </div>
          <p
            className={`mt-1 font-editorial text-xs ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            {content.letterDesc}
          </p>
        </button>
      </div>

      {/* Colophon Bottom Bar */}
      <div
        className={`mt-8 flex flex-col items-center justify-between gap-3 border-t pt-4 text-xs sm:flex-row ${
          isDark
            ? 'border-[#1E293B] text-slate-400'
            : 'border-[#CBD5E1] text-slate-600'
        }`}
      >
        <div className="text-center sm:text-left">
          <span
            className={`font-masthead text-base font-extrabold tracking-tight ${
              isDark ? 'text-[#F1F5F9]' : 'text-[#0F2557]'
            }`}
          >
            THE WILDAN CHRONICLE
          </span>
          <span className="ml-2 font-mono-meta text-[11px]">
            © 2026 Muchammad Wildan Alkautsar
          </span>
        </div>
        <div className="font-mono-meta text-[11px]">
          {content.colophon}
        </div>
      </div>
    </footer>
  );
}
