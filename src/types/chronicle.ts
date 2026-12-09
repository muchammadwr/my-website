export type ThemeMode = 'dark' | 'light';

export type ProjectCategory = 'Data & BI' | 'Riset & ML' | 'SEO & Growth';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  reportNumber: string;
  category: ProjectCategory;
  date: string;
  title: string;
  subtitle: string;
  summary: string;
  methodology: string[];
  keyMetrics: ProjectMetric[];
  narrative: string[];
  tags: string[];
  links: ProjectLink[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  highlightBadge?: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  code: string;
  skills: string[];
}
