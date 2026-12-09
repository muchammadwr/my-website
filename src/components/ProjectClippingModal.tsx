import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CloseIcon,
} from '@/components/Icons';
import type { ChronicleContent, Project } from '@/types/chronicle';

interface ProjectClippingModalProps {
  project: Project;
  isDark: boolean;
  content: ChronicleContent['projects'];
  onClose: () => void;
}

export function ProjectClippingModal({
  project,
  isDark,
  content,
  onClose,
}: ProjectClippingModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="clipping-modal-title"
      onClick={onClose}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border-2 p-6 sm:p-8 ${
          isDark
            ? 'border-[#60A5FA] bg-[#080E1C] text-[#F1F5F9] shadow-2xl'
            : 'border-[#0F2557] bg-[#FAF9F6] text-[#0B1221] shadow-2xl'
        }`}
      >
        {/* Modal Header */}
        <div
          className={`mb-4 flex items-center justify-between border-b pb-3 font-mono-meta text-xs ${
            isDark ? 'border-[#1E293B]' : 'border-[#CBD5E1]'
          }`}
        >
          <div className="flex items-center gap-2">
            <BookOpenIcon
              className={`h-4 w-4 ${
                isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
              }`}
            />
            <span
              className={`font-bold tracking-widest uppercase ${
                isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
              }`}
            >
              {project.reportNumber} • {project.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`inline-flex cursor-pointer items-center gap-1 border px-2.5 py-1 text-[11px] transition-colors ${
              isDark
                ? 'border-[#1E293B] bg-[#0E172A] text-slate-200 hover:border-[#60A5FA]'
                : 'border-[#CBD5E1] bg-[#F2F0E9] text-[#0B1221] hover:border-[#0F2557]'
            }`}
          >
            <span>{content.closeLabel}</span>
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Title & Subtitle */}
        <h2
          id="clipping-modal-title"
          className={`font-masthead text-2xl leading-tight font-extrabold sm:text-3xl ${
            isDark ? 'text-[#F1F5F9]' : 'text-[#0F2557]'
          }`}
        >
          {project.title}
        </h2>
        <p
          className={`mt-2 font-editorial text-base italic ${
            isDark ? 'text-slate-300' : 'text-slate-700'
          }`}
        >
          {project.subtitle}
        </p>

        {/* Key Metrics Grid */}
        <div
          className={`my-5 grid grid-cols-1 gap-3 border p-3.5 sm:grid-cols-3 ${
            isDark
              ? 'border-[#1E293B] bg-[#0E172A]'
              : 'border-[#CBD5E1] bg-[#F2F0E9]'
          }`}
        >
          {project.keyMetrics.map((metric) => (
            <div key={metric.label}>
              <div
                className={`font-mono-meta text-[10px] uppercase ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {metric.label}
              </div>
              <div
                className={`font-mono-meta text-xs font-bold ${
                  isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
                }`}
              >
                {metric.value}
              </div>
            </div>
          ))}
        </div>

        {/* Methodology Box */}
        <div className="mb-5">
          <h3
            className={`mb-2 font-mono-meta text-[11px] font-bold tracking-widest uppercase ${
              isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
            }`}
          >
            {content.methodologyHeading}
          </h3>
          <ul
            className={`space-y-1.5 font-editorial text-sm ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            {project.methodology.map((step) => (
              <li key={step} className="flex items-start gap-2">
                <span
                  className={`font-mono-meta font-bold ${
                    isDark ? 'text-[#60A5FA]' : 'text-[#0F2557]'
                  }`}
                >
                  ▪
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Editorial Narrative */}
        <div
          className={`space-y-3.5 text-justify font-editorial text-[15.5px] leading-[1.75] ${
            isDark ? 'text-slate-200' : 'text-slate-800'
          }`}
        >
          {project.narrative.map((paragraph, idx) => (
            <p
              key={idx}
              className={idx === 0 ? 'editorial-drop-cap' : undefined}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Tech Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5 font-mono-meta text-[10.5px]">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`border px-2.5 py-0.5 ${
                isDark
                  ? 'border-[#1E293B] bg-[#0E172A] text-slate-300'
                  : 'border-[#CBD5E1] bg-[#F2F0E9] text-slate-700'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Direct Links & Close Footer */}
        <div
          className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4 font-mono-meta text-xs ${
            isDark ? 'border-[#1E293B]' : 'border-[#CBD5E1]'
          }`}
        >
          <div className="flex flex-wrap gap-2">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-semibold transition-colors ${
                  isDark
                    ? 'border-[#60A5FA] bg-[#0E172A] text-[#60A5FA] hover:bg-[#60A5FA] hover:text-[#080E1C]'
                    : 'border-[#0F2557] bg-[#0F2557] text-[#FAF9F6] hover:bg-[#1E3A8A]'
                }`}
              >
                <span>{link.label}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className={`cursor-pointer underline ${
              isDark
                ? 'text-slate-400 hover:text-white'
                : 'text-slate-600 hover:text-black'
            }`}
          >
            {content.backToSheet}
          </button>
        </div>
      </div>
    </div>
  );
}
