import type { ChronicleContent } from '@/types/chronicle';

const now = new Date()
const currentMonthYear = now
  .toLocaleDateString('en-UK', { month: 'long', year: 'numeric' })
  .toUpperCase();


export const CHRONICLE_CONTENT_EN: ChronicleContent = {
  masthead: {
    editionMeta: `VOL. XXVI • NO. 12 • YOGYAKARTA • ${currentMonthYear}`,
    availability: 'AVAILABLE',
    printTitle: 'Print Portfolio Sheet / Save as PDF CV',
    printLabel: 'Print / CV',
    themeToggleAria: 'Toggle Dark or Light Mode',
    languageToggleAria: 'Select Display Language',
    archiveTag: 'OFFICIAL PORTFOLIO ARCHIVE',
    subtitleQuote:
      '“Muchammad Wildan Alkautsar — Data Analyst, Data Scientist & Business Intelligence”',
    credentialsTag: 'B.MGMT. & B.SC. CS',
    tagline:
      'JOURNAL OF DATA ANALYTICS, QUANTITATIVE RESEARCH & DIGITAL GROWTH STRATEGY',
  },
  hero: {
    kickerBadge: 'LEAD EDITORIAL & EXECUTIVE PROFILE',
    editionLabel: 'INTERDISCIPLINARY PROFILE EDITION',
    headline:
      'Bridging Business Intuition and Algorithmic Precision in the Era of Data-Driven Decisions',
    deck: 'Combining managerial acuity with computational engineering by Muchammad Wildan Alkautsar to turn raw data into measurable growth.',
    bylineAuthor: 'BY: MUCHAMMAD WILDAN ALKAUTSAR',
    bylineLocation: 'YOGYAKARTA',
    dateline: 'YOGYAKARTA',
  },
  diagram: {
    ariaLabel:
      'Convergence Diagram of Business Management, Data Science/BI, and Digital Growth',
    domain1Title: 'I. BUSINESS MANAGEMENT',
    domain1Degree: 'Bachelor of Management (S.M.)',
    domain1Line1: 'Quantitative Research, Operations',
    domain1Line2: '& Strategic Decision-Making',
    domain1Footer: 'UNIV. TERBUKA • GPA 3.22',
    domain2Title: 'II. DATA SCIENCE & BI',
    domain3Title: 'III. DIGITAL GROWTH',
    domain3Degree: 'B.Sc. Informatics (SiberMu)',
    domain3Line1: 'Technical SEO, GEO/AEO',
    domain3Line2: '& Web Analytics Stack',
    caption:
      'FIG. 01 — Competency Convergence Model: Business Management, Data Science & Digital Growth.',
    certBadge: 'DCML TENSORFLOW CERTIFIED',
  },
  portrait: {
    ariaLabel: 'Portrait of Muchammad Wildan Alkautsar',
    plateLabel: 'EDITORIAL PORTRAIT',
    placeholderLabel: 'Square Portrait Frame (1:1)',
    roleCaption: 'Data Analyst • Data Scientist • BI',
  },
  skills: {
    heading: 'Technical Skills Exchange',
    tickerLabel: 'TICKER',
  },
  career: {
    heading: 'Career & Education Chronicle',
    archiveLabel: 'ARCHIVE',
    educationHeading: 'Education & Certification',
    degree1Title: 'Bachelor of Management (S.M.)',
    degree1Meta: 'Universitas Terbuka • GPA 3.22',
    degree2Title: 'B.Sc. in Informatics (Active Student)',
    degree2Meta: 'Universitas Siber Muhammadiyah (SiberMu)',
    certBadge: 'ML COMPETENCY CERTIFICATION',
  },
  projects: {
    kicker: 'CASE STUDY ARCHIVE',
    heading: 'Project Investigations & Applied Analytics Reports',
    totalLabel: (count) => `TOTAL ${count} REPORTS`,
    readFullClipping: 'Read Full Clipping',
    closeLabel: 'CLOSE',
    methodologyHeading: 'Methodology & Execution Steps',
    backToSheet: 'Back to Broadsheet',
    paginationAria: 'Project archive pagination',
    previousPage: 'PREV',
    nextPage: 'NEXT',
    pageRangeLabel: (start, end, total) =>
      `SHOWING ${start}–${end} OF ${total}`,
  },
  contact: {
    deskLabel: 'CORRESPONDENCE DESK',
    closeLabel: 'CLOSE',
    heading: 'Contact Muchammad Wildan Alkautsar',
    introPrefix: 'Available for ',
    introAnd: 'and ',
    introSuffix: ' across Marketing, Finance & business domains in Yogyakarta, Indonesia.',
    copiedLabel: 'COPIED',
    copyEmailLabel: 'COPY EMAIL',
    nameLabel: 'Name / Organization',
    namePlaceholder: 'e.g. Recruiting Team / HRD',
    subjectLabel: 'Correspondence Topic',
    subjects: [
      'Data Role Career Opportunity (DA / DS / BI)',
      'Data Science, Marketing & Financial Analytics Project',
      'SEO, GEO & Web Analytics Audit',
      'General Correspondence',
    ],
    messageLabel: 'Brief Message',
    messagePlaceholder:
      'Share role details, project scope, or preferred discussion time...',
    cancelLabel: 'CANCEL',
    sendLabel: 'SEND MESSAGE',
    draftPrepared: (name, subject, email) =>
      `A correspondence draft from ${name} regarding "${subject}" has been prepared for ${email}.`,
    mailtoGreeting: 'Hello Muchammad Wildan Alkautsar,',
    mailtoSignoff: 'Best regards,',
  },
  footer: {
    kicker: 'CLASSIFIEDS & EDITORIAL DESK',
    heading: 'Correspondence Column & Official Links',
    location: 'YOGYAKARTA',
    webLabel: '01. WEB PORTAL',
    webDesc:
      'Project publications, analytical writings, and full portfolio archive.',
    githubLabel: '02. CODE & NOTEBOOKS',
    githubDesc:
      'Python repositories, SQL queries, and data visualization web apps.',
    linkedinLabel: '03. CAREER NETWORK',
    linkedinTitle: 'LinkedIn Profile',
    linkedinDesc:
      'Muchammad Wildan Alkautsar — Recruiting & professional connections.',
    letterLabel: '04. LETTER TO THE DESK',
    letterTitle: 'Send Direct Message',
    letterDesc:
      'Copy email or submit an inquiry form for roles & collaboration →',
    colophon: 'PUBLISHED IN DIGITAL BROADSHEET FORMAT • REACT + TYPESCRIPT',
  },
};
