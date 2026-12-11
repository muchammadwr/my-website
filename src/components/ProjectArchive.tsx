import { useEffect, useRef, useState } from 'react';
import { ProjectCard } from '@/components/ProjectCard';
import type { ChronicleContent, Project } from '@/types/chronicle';

const PROJECTS_PER_PAGE = 4; // 2x2 broadsheet grid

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
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [fullPageMinHeight, setFullPageMinHeight] = useState<number | null>(
    null,
  );

  const totalPages = Math.max(1, Math.ceil(projects.length / PROJECTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PROJECTS_PER_PAGE;
  const visibleProjects = projects.slice(
    startIndex,
    startIndex + PROJECTS_PER_PAGE,
  );
  const isFullPage = visibleProjects.length === PROJECTS_PER_PAGE;
  const rangeStart = projects.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + PROJECTS_PER_PAGE, projects.length);

  useEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl || !isFullPage) return;

    const updateHeight = () => {
      const height = Math.ceil(gridEl.getBoundingClientRect().height);
      if (height > 0) {
        setFullPageMinHeight(height);
      }
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(gridEl);
    return () => observer.disconnect();
  }, [isFullPage, projects]);

  const handlePageChange = (page: number) => {
    const nextPage = Math.max(1, Math.min(page, totalPages));
    if (nextPage === safePage) return;
    setCurrentPage(nextPage);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="archive-heading"
      className="broadsheet-double-top scroll-mt-6 pt-6"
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

      {/* 2x2 Broadsheet Cards (4 per page) */}
      <div
        ref={gridRef}
        style={
          !isFullPage && fullPageMinHeight
            ? { minHeight: `${fullPageMinHeight}px` }
            : undefined
        }
        className="grid grid-cols-1 content-start gap-6 md:grid-cols-2"
      >
        {visibleProjects.map((project, index) => (
          <ProjectCard
            key={`${project.id}-${startIndex + index}`}
            project={project}
            isDark={isDark}
            readFullLabel={content.readFullClipping}
            onSelect={onSelectProject}
          />
        ))}
      </div>

      {/* Broadsheet Pagination Controls */}
      {totalPages > 1 && (
        <nav
          aria-label={content.paginationAria}
          className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4 print:hidden ${
            isDark ? 'border-[#1E293B]' : 'border-[#CBD5E1]'
          }`}
        >
          <span
            className={`font-mono-meta text-[11px] tracking-wider uppercase ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {content.pageRangeLabel(rangeStart, rangeEnd, projects.length)}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handlePageChange(safePage - 1)}
              disabled={safePage === 1}
              className={`border px-2.5 py-1.5 font-mono-meta text-[11px] font-semibold tracking-wider uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                isDark
                  ? 'border-[#334155] text-slate-200 hover:border-[#60A5FA] hover:text-[#60A5FA] disabled:hover:border-[#334155] disabled:hover:text-slate-200'
                  : 'border-[#94A3B8] text-[#0F2557] hover:bg-[#0F2557] hover:text-[#FAF9F6] disabled:hover:bg-transparent disabled:hover:text-[#0F2557]'
              }`}
            >
              ← {content.previousPage}
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => {
                  const isActive = page === safePage;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`min-w-[32px] border px-2 py-1.5 font-mono-meta text-[11px] font-bold transition-colors ${
                        isActive
                          ? isDark
                            ? 'border-[#60A5FA] bg-[#60A5FA] text-[#080E1C]'
                            : 'border-[#0F2557] bg-[#0F2557] text-[#FAF9F6]'
                          : isDark
                            ? 'border-[#334155] text-slate-300 hover:border-[#60A5FA] hover:text-[#60A5FA]'
                            : 'border-[#CBD5E1] text-slate-700 hover:border-[#0F2557] hover:text-[#0F2557]'
                      }`}
                    >
                      {String(page).padStart(2, '0')}
                    </button>
                  );
                },
              )}
            </div>

            <button
              type="button"
              onClick={() => handlePageChange(safePage + 1)}
              disabled={safePage === totalPages}
              className={`border px-2.5 py-1.5 font-mono-meta text-[11px] font-semibold tracking-wider uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                isDark
                  ? 'border-[#334155] text-slate-200 hover:border-[#60A5FA] hover:text-[#60A5FA] disabled:hover:border-[#334155] disabled:hover:text-slate-200'
                  : 'border-[#94A3B8] text-[#0F2557] hover:bg-[#0F2557] hover:text-[#FAF9F6] disabled:hover:bg-transparent disabled:hover:text-[#0F2557]'
              }`}
            >
              {content.nextPage} →
            </button>
          </div>
        </nav>
      )}
    </section>
  );
}
