export type ProjectVisualType =
  | "trend"
  | "bars"
  | "dashboard"
  | "timeseries"
  | "clusters";

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  visualType: ProjectVisualType;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail";
  external?: boolean;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description: string;
  isThesis?: boolean;
}

export interface SkillItem {
  name: string;
  icon: string;
}

export interface SkillCategory {
  title: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  description: string;
}
