import {
  GithubIcon,
  GlobeIcon,
  LinkedinIcon,
  MailIcon,
} from '@/components/Icons';

interface ClassifiedsFooterProps {
  isDark: boolean;
  onOpenContact: () => void;
}

export function ClassifiedsFooter({
  isDark,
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
            IKLAN BARIS &amp; MEJA REDAKSI
          </span>
          <h2
            className={`font-masthead text-2xl font-bold tracking-tight ${
              isDark ? 'text-[#F1F5F9]' : 'text-[#0F2557]'
            }`}
          >
            Kolom Korespondensi &amp; Tautan Resmi
          </h2>
        </div>
        <span
          className={`font-mono-meta text-xs ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          MALANG • YOGYAKARTA • REMOTE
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
            <span>01. PORTAL WEB</span>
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
            Publikasi proyek, tulisan analitik, dan arsip portofolio lengkap.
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
            <span>02. KODE &amp; NOTEBOOK</span>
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
            Repositori Python, kueri SQL, dan aplikasi visualisasi data.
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
            <span>03. JARINGAN KARIER</span>
            <LinkedinIcon className="h-3.5 w-3.5" />
          </div>
          <div className="font-masthead text-lg font-bold group-hover:underline">
            LinkedIn Profile
          </div>
          <p
            className={`mt-1 font-editorial text-xs ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Muchammad Wildan Alkautsar — Rekrutmen &amp; koneksi profesional.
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
            <span>04. SURAT REDAKSI</span>
            <MailIcon className="h-3.5 w-3.5" />
          </div>
          <div className="font-masthead text-lg font-bold">
            Kirim Pesan Langsung
          </div>
          <p
            className={`mt-1 font-editorial text-xs ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            Salin email atau kirim formulir diskusi kerja &amp; kolaborasi →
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
          DITERBITKAN DALAM FORMAT BROADSHEET DIGITAL • REACT + TYPESCRIPT
        </div>
      </div>
    </footer>
  );
}
