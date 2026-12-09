import { ArrowUpRightIcon } from '@/components/Icons';
import type { Project } from '@/types/chronicle';

interface ProjectCardProps {
  project: Project;
  isDark: boolean;
  readFullLabel: string;
  onSelect: (project: Project) => void;
}

export function ProjectCard({
  project,
  isDark,
  readFullLabel,
  onSelect,
}: ProjectCardProps) {
  return (
    <article
      onClick={() => onSelect(project)}
      className={`group flex cursor-pointer flex-col justify-between border p-5 transition-all ${
        isDark
          ? 'border-[#1E293B] bg-[#0E172A] hover:border-[#60A5FA]'
          : 'border-[#CBD5E1] bg-[#F2F0E9] hover:border-[#0F2557]'
      }`}
    >
      <div>
        {/* Card Top Meta */}
        <div
          className={`mb-3 flex items-center justify-between gap-2 border-b pb-2 font-mono-meta text-[10px] tracking-wider uppercase ${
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
            {project.category}
          </span>
          <span>
            {project.reportNumber} • {project.date}
          </span>
        </div>

        {/* Headline */}
        <h3
          className={`mb-2.5 font-masthead text-xl leading-snug font-bold group-hover:underline ${
            isDark ? 'text-[#F1F5F9]' : 'text-[#0F2557]'
          }`}
        >
          {project.title}
        </h3>

        {/* Summary */}
        <p
          className={`mb-4 font-editorial text-sm leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-700'
          }`}
        >
          {project.summary}
        </p>
      </div>

      <div>
        {/* Tags */}
        <div className="mb-4 flex flex-wrap gap-1.5 font-mono-meta text-[10px]">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`border px-2 py-0.5 ${
                isDark
                  ? 'border-[#1E293B] bg-[#080E1C] text-slate-300'
                  : 'border-[#CBD5E1] bg-[#FAF9F6] text-slate-700'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Clipping Trigger Bar */}
        <div
          className={`flex items-center justify-between border-t pt-2.5 font-mono-meta text-[11px] font-semibold uppercase tracking-wider ${
            isDark
              ? 'border-[#1E293B] text-[#60A5FA]'
              : 'border-[#CBD5E1] text-[#0F2557]'
          }`}
        >
          <span>{readFullLabel}</span>
          <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </article>
  );
}
