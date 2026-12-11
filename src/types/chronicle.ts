export type ThemeMode = 'dark' | 'light';

export type Language = 'en' | 'id';

export type ProjectCategory =
  | 'Data & BI'
  | 'Research & ML'
  | 'Riset & ML'
  | 'SEO & Growth';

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

export interface ChronicleContent {
  masthead: {
    editionMeta: string;
    availability: string;
    printTitle: string;
    printLabel: string;
    themeToggleAria: string;
    languageToggleAria: string;
    archiveTag: string;
    subtitleQuote: string;
    credentialsTag: string;
    tagline: string;
  };
  hero: {
    kickerBadge: string;
    editionLabel: string;
    headline: string;
    deck: string;
    bylineAuthor: string;
    bylineLocation: string;
    dateline: string;
  };
  diagram: {
    ariaLabel: string;
    domain1Title: string;
    domain1Degree: string;
    domain1Line1: string;
    domain1Line2: string;
    domain1Footer: string;
    domain2Title: string;
    domain3Title: string;
    domain3Degree: string;
    domain3Line1: string;
    domain3Line2: string;
    caption: string;
    certBadge: string;
  };
  portrait: {
    ariaLabel: string;
    plateLabel: string;
    placeholderLabel: string;
    roleCaption: string;
  };
  skills: {
    heading: string;
    tickerLabel: string;
  };
  career: {
    heading: string;
    archiveLabel: string;
    educationHeading: string;
    degree1Title: string;
    degree1Meta: string;
    degree2Title: string;
    degree2Meta: string;
    certBadge: string;
  };
  projects: {
    kicker: string;
    heading: string;
    totalLabel: (count: number) => string;
    readFullClipping: string;
    closeLabel: string;
    methodologyHeading: string;
    backToSheet: string;
    paginationAria: string;
    previousPage: string;
    nextPage: string;
    pageRangeLabel: (start: number, end: number, total: number) => string;
  };
  contact: {
    deskLabel: string;
    closeLabel: string;
    heading: string;
    introPrefix: string;
    introAnd: string;
    introSuffix: string;
    copiedLabel: string;
    copyEmailLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    subjectLabel: string;
    subjects: string[];
    messageLabel: string;
    messagePlaceholder: string;
    cancelLabel: string;
    sendLabel: string;
    draftPrepared: (name: string, subject: string, email: string) => string;
    mailtoGreeting: string;
    mailtoSignoff: string;
  };
  footer: {
    kicker: string;
    heading: string;
    location: string;
    webLabel: string;
    webDesc: string;
    githubLabel: string;
    githubDesc: string;
    linkedinLabel: string;
    linkedinTitle: string;
    linkedinDesc: string;
    letterLabel: string;
    letterTitle: string;
    letterDesc: string;
    colophon: string;
  };
}
