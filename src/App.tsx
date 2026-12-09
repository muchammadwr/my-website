import { useCallback, useState } from 'react';
import { CareerChronicle } from '@/components/CareerChronicle';
import { ClassifiedsFooter } from '@/components/ClassifiedsFooter';
import { ContactModal } from '@/components/ContactModal';
import { EditorialPortrait } from '@/components/EditorialPortrait';
import { HeroSection } from '@/components/HeroSection';
import { MastheadHeader } from '@/components/MastheadHeader';
import { ProjectArchive } from '@/components/ProjectArchive';
import { ProjectClippingModal } from '@/components/ProjectClippingModal';
import { SkillTicker } from '@/components/SkillTicker';
import {
  CHRONICLE_CONTENT,
  EXPERIENCE_BY_LANG,
  PROJECTS_BY_LANG,
} from '@/data/chronicleData';
import { useChronicleLanguage } from '@/hooks/useChronicleLanguage';
import { useChronicleTheme } from '@/hooks/useChronicleTheme';
import { useModalEffect } from '@/hooks/useModalEffect';

export default function App() {
  const { theme, isDark, toggleTheme } = useChronicleTheme();
  const { language, setLanguage } = useChronicleLanguage();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );
  const [isContactOpen, setIsContactOpen] = useState(false);

  const content = CHRONICLE_CONTENT[language];
  const projects = PROJECTS_BY_LANG[language];
  const experienceItems = EXPERIENCE_BY_LANG[language];
  const selectedProject =
    projects.find((item) => item.id === selectedProjectId) ?? null;

  const closeAllModals = useCallback(() => {
    setSelectedProjectId(null);
    setIsContactOpen(false);
  }, []);

  useModalEffect(Boolean(selectedProject || isContactOpen), closeAllModals);

  return (
    <div
      data-theme={theme}
      className={`chronicle-root min-h-screen transition-colors duration-300 ${
        isDark
          ? 'bg-[#080E1C] text-[#F1F5F9]'
          : 'bg-[#FAF9F6] text-[#0B1221]'
      }`}
    >
      {/* Subtle Newsprint Grain Texture */}
      <div
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(${
            isDark ? '#F1F5F9' : '#0B1221'
          } 0.65px, transparent 0.65px)`,
          backgroundSize: '16px 16px',
        }}
      />

      {/* Main Broadsheet Container */}
      <div
        className={`print-sheet relative mx-auto max-w-6xl border-x px-4 py-6 sm:px-8 sm:py-8 md:px-12 ${
          isDark
            ? 'border-[#1E293B] bg-[#080E1C] shadow-[0_12px_40px_rgba(2,6,23,0.75)]'
            : 'border-[#CBD5E1] bg-[#FAF9F6] shadow-[0_6px_30px_rgba(15,37,87,0.06)]'
        }`}
      >
        <MastheadHeader
          isDark={isDark}
          onToggleTheme={toggleTheme}
          language={language}
          onChangeLanguage={setLanguage}
          content={content.masthead}
        />

        {/* 12-Column Broadsheet Body */}
        <main className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0">
          {/* Left & Center Column (8 cols) */}
          <div
            className={`space-y-9 lg:col-span-8 lg:border-r lg:pr-8 ${
              isDark ? 'lg:border-[#1E293B]' : 'lg:border-[#CBD5E1]'
            }`}
          >
            <HeroSection
              isDark={isDark}
              language={language}
              content={content.hero}
              diagramContent={content.diagram}
            />

            <ProjectArchive
              projects={projects}
              isDark={isDark}
              content={content.projects}
              onSelectProject={(project) => setSelectedProjectId(project.id)}
            />
          </div>

          {/* Right Sidebar (4 cols) */}
          <aside className="space-y-8 lg:col-span-4 lg:pl-8">
            <EditorialPortrait isDark={isDark} content={content.portrait} />
            <SkillTicker isDark={isDark} content={content.skills} />
            <CareerChronicle
              isDark={isDark}
              items={experienceItems}
              content={content.career}
            />
          </aside>
        </main>

        <ClassifiedsFooter
          isDark={isDark}
          content={content.footer}
          onOpenContact={() => setIsContactOpen(true)}
        />
      </div>

      {/* Modals */}
      {selectedProject && (
        <ProjectClippingModal
          project={selectedProject}
          isDark={isDark}
          content={content.projects}
          onClose={() => setSelectedProjectId(null)}
        />
      )}

      {isContactOpen && (
        <ContactModal
          isDark={isDark}
          content={content.contact}
          onClose={() => setIsContactOpen(false)}
        />
      )}
    </div>
  );
}
