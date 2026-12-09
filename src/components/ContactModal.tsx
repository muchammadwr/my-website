import { useState, type FormEvent } from 'react';
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  SendIcon,
} from '@/components/Icons';
import { CONTACT_EMAIL } from '@/data/chronicleData';

interface ContactModalProps {
  isDark: boolean;
  onClose: () => void;
}

export function ContactModal({ isDark, onClose }: ContactModalProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderSubject, setSenderSubject] = useState(
    'Peluang Karier Data / Marketing Analyst',
  );
  const [senderMessage, setSenderMessage] = useState('');
  const [formSubmittedMessage, setFormSubmittedMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = CONTACT_EMAIL;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  const handleInquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedMsg = senderMessage.trim();
    if (!trimmedName || !trimmedMsg) return;

    setFormSubmittedMessage(
      `Draf korespondensi dari ${trimmedName} mengenai "${senderSubject}" telah disiapkan untuk dikirim ke ${CONTACT_EMAIL}.`,
    );

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `[THE WILDAN CHRONICLE] ${senderSubject} — ${trimmedName}`,
    )}&body=${encodeURIComponent(
      `Halo Muchammad Wildan Alkautsar,\n\n${trimmedMsg}\n\nSalam,\n${trimmedName}`,
    )}`;

    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="correspondence-modal-title"
      onClick={onClose}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-lg border-2 p-6 sm:p-8 ${
          isDark
            ? 'border-[#60A5FA] bg-[#080E1C] text-[#F1F5F9] shadow-2xl'
            : 'border-[#0F2557] bg-[#FAF9F6] text-[#0B1221] shadow-2xl'
        }`}
      >
        {/* Header */}
        <div
          className={`mb-4 flex items-center justify-between border-b pb-3 font-mono-meta text-xs ${
            isDark ? 'border-[#1E293B]' : 'border-[#CBD5E1]'
          }`}
        >
          <span
            className={`font-bold tracking-widest uppercase ${
              isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
            }`}
          >
            MEJA KORESPONDENSI
          </span>
          <button
            type="button"
            onClick={onClose}
            className={`inline-flex cursor-pointer items-center gap-1 border px-2.5 py-1 text-[11px] ${
              isDark
                ? 'border-[#1E293B] bg-[#0E172A] text-slate-200'
                : 'border-[#CBD5E1] bg-[#F2F0E9] text-[#0B1221]'
            }`}
          >
            <span>TUTUP</span>
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        <h2
          id="correspondence-modal-title"
          className={`font-masthead text-2xl font-extrabold ${
            isDark ? 'text-[#F1F5F9]' : 'text-[#0F2557]'
          }`}
        >
          Hubungi Muchammad Wildan Alkautsar
        </h2>
        <p
          className={`mt-1.5 font-editorial text-sm ${
            isDark ? 'text-slate-300' : 'text-slate-700'
          }`}
        >
          Tersedia untuk peluang peran <strong>Data Analyst</strong>,{' '}
          <strong>Data Scientist</strong>, dan{' '}
          <strong>Marketing Analyst</strong> di Yogyakarta, Malang, maupun
          Remote.
        </p>

        {/* One-Click Email Copy Box */}
        <div
          className={`my-4 flex flex-wrap items-center justify-between gap-2 border p-3 font-mono-meta text-xs ${
            isDark
              ? 'border-[#1E293B] bg-[#0E172A]'
              : 'border-[#CBD5E1] bg-[#F2F0E9]'
          }`}
        >
          <span className="truncate font-medium">{CONTACT_EMAIL}</span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              isDark
                ? 'border-[#60A5FA] text-[#60A5FA] hover:bg-[#60A5FA] hover:text-[#080E1C]'
                : 'border-[#0F2557] text-[#0F2557] hover:bg-[#0F2557] hover:text-[#FAF9F6]'
            }`}
          >
            {copiedEmail ? (
              <>
                <CheckIcon className="h-3.5 w-3.5" />
                <span>TERSALIN</span>
              </>
            ) : (
              <>
                <CopyIcon className="h-3.5 w-3.5" />
                <span>SALIN EMAIL</span>
              </>
            )}
          </button>
        </div>

        {/* Quick Inquiry Form */}
        <form onSubmit={handleInquirySubmit} className="space-y-3.5">
          <div>
            <label
              htmlFor="inquiry-name"
              className="mb-1 block font-mono-meta text-[11px] uppercase tracking-wider"
            >
              Nama / Institusi
            </label>
            <input
              id="inquiry-name"
              type="text"
              required
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Contoh: Tim Rekrutmen / HRD"
              className={`w-full border px-3 py-2 font-editorial text-sm focus:outline-none ${
                isDark
                  ? 'border-[#1E293B] bg-[#0E172A] text-[#F1F5F9] focus:border-[#60A5FA]'
                  : 'border-[#CBD5E1] bg-[#F2F0E9] text-[#0B1221] focus:border-[#0F2557]'
              }`}
            />
          </div>

          <div>
            <label
              htmlFor="inquiry-subject"
              className="mb-1 block font-mono-meta text-[11px] uppercase tracking-wider"
            >
              Topik Korespondensi
            </label>
            <select
              id="inquiry-subject"
              value={senderSubject}
              onChange={(e) => setSenderSubject(e.target.value)}
              className={`w-full border px-3 py-2 font-editorial text-sm focus:outline-none ${
                isDark
                  ? 'border-[#1E293B] bg-[#0E172A] text-[#F1F5F9] focus:border-[#60A5FA]'
                  : 'border-[#CBD5E1] bg-[#F2F0E9] text-[#0B1221] focus:border-[#0F2557]'
              }`}
            >
              <option value="Peluang Karier Data / Marketing Analyst">
                Peluang Karier Data / Marketing Analyst
              </option>
              <option value="Kolaborasi Proyek Data Science & BI">
                Kolaborasi Proyek Data Science &amp; BI
              </option>
              <option value="Audit SEO, GEO & Web Analytics">
                Audit SEO, GEO &amp; Web Analytics
              </option>
              <option value="Korespondensi Umum">Korespondensi Umum</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="inquiry-message"
              className="mb-1 block font-mono-meta text-[11px] uppercase tracking-wider"
            >
              Pesan Singkat
            </label>
            <textarea
              id="inquiry-message"
              rows={3}
              required
              value={senderMessage}
              onChange={(e) => setSenderMessage(e.target.value)}
              placeholder="Tuliskan detail peluang atau jadwal diskusi..."
              className={`w-full border px-3 py-2 font-editorial text-sm focus:outline-none ${
                isDark
                  ? 'border-[#1E293B] bg-[#0E172A] text-[#F1F5F9] focus:border-[#60A5FA]'
                  : 'border-[#CBD5E1] bg-[#F2F0E9] text-[#0B1221] focus:border-[#0F2557]'
              }`}
            />
          </div>

          {formSubmittedMessage && (
            <div
              className={`border-l-2 p-2.5 font-mono-meta text-xs ${
                isDark
                  ? 'border-[#60A5FA] bg-[#0E172A] text-slate-200'
                  : 'border-[#0F2557] bg-[#F2F0E9] text-slate-800'
              }`}
            >
              {formSubmittedMessage}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className={`cursor-pointer border px-4 py-2 font-mono-meta text-xs ${
                isDark
                  ? 'border-[#1E293B] text-slate-400 hover:text-white'
                  : 'border-[#CBD5E1] text-slate-600 hover:text-black'
              }`}
            >
              BATAL
            </button>
            <button
              type="submit"
              className={`inline-flex cursor-pointer items-center gap-1.5 px-4 py-2 font-mono-meta text-xs font-bold tracking-wider uppercase transition-colors ${
                isDark
                  ? 'bg-[#60A5FA] text-[#080E1C] hover:bg-[#93C5FD]'
                  : 'bg-[#0F2557] text-[#FAF9F6] hover:bg-[#1E3A8A]'
              }`}
            >
              <SendIcon className="h-3.5 w-3.5" />
              <span>KIRIM PESAN</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
