import { ProjectCard } from '@/components/ProjectCard';
import type { ChronicleContent, Project } from '@/types/chronicle';

interface ProjectArchiveProps {
  projects: Project[];
  isDark: boolean;
  content: ChronicleContent['projects'];
  onSelectProject: (project: Project) => void;
}

export function ProjectArchive({
  projects,
  isDark,
  content,
  onSelectProject,
}: ProjectArchiveProps) {
  return (
    <section
      aria-labelledby="archive-heading"
      className="broadsheet-double-top pt-6"
    >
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
            id="archive-heading"
            className={`font-masthead text-2xl font-bold tracking-tight sm:text-3xl ${
              isDark ? 'text-[#F1F5F9]' : 'text-[#0F2557]'
            }`}
          >
            {content.heading}
          </h2>
        </div>
        <span
          className={`font-mono-meta text-[11px] ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          {content.totalLabel(projects.length)}
        </span>
      </div>

      {/* 2-Column Broadsheet Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            isDark={isDark}
            readFullLabel={content.readFullClipping}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
