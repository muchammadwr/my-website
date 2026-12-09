import type {
  EducationItem,
  ExperienceItem,
  NavItem,
  SkillCategory,
  SocialLink,
  StatItem,
} from "@/types/portfolio";

export const SITE_META = {
  brandName: "WILDAN HAYA",
  fullName: "Muchammad Wildan Alkautsar",
  role: "Data Scientist | Data Analyst",
  eyebrow: "HELLO, I'M WILDAN",
  headlineStart: "Turning Complex Data Into",
  headlineAccent: "Meaningful Insights.",
  heroDescription:
    "I transform raw and complex datasets into actionable insights through statistical analysis, machine learning, predictive modeling, and data visualization.",
  statusTag: "STATUS // OPEN_TO_OPPORTUNITIES",
  footerTagline:
    "Data Scientist & Data Analyst focused on statistical rigor, clear visual storytelling, and practical business outcomes.",
  logoSrc: "/assets/icons/mh.svg",
  heroPortraitSrc: "/assets/images/cartoon-wildan.png",
  aboutPortraitSrc: "/assets/images/professional-wildan.png",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/muchammadwr",
    icon: "github",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/muchammadwr",
    icon: "linkedin",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:muchammadwr@gmail.com",
    icon: "mail",
    external: false,
  },
];

export const PROFILE_METADATA = [
  { label: "BASE LOCATION", value: "Yogyakarta, Indonesia" },
  { label: "ACADEMIC FOCUS", value: "Management & Computer Science" },
  {
    label: "CORE INTERESTS",
    value:
      "Predictive Modeling, BI Dashboards, Financial & Marketing Analytics",
  },
] as const;

export const PORTFOLIO_STATS: StatItem[] = [
  { value: "05+", label: "Analytics Projects" },
  { value: "03+", label: "ML & Forecasting Models" },
  { value: "15+", label: "Technical Tools" },
  { value: "04+", label: "Certifications & Bootcamps" },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: "Bachelor of Computer Science",
    institution: "Universitas Siber Muhammadiyah (Muhammadiyah Cyber University)",
    period: "2023 – Present",
    description:
      "Focused on data mining, database systems, cryptography, network security, and quantitative problem-solving.",
  },
  {
    degree: "Bachelor of Management",
    institution: "Universitas Terbuka (Indonesia Open University)",
    period: "2022 – 2026",
    description:
      "Work-Life Balance and Its Influence on Academic Achievement: A Case Study of Universitas Terbuka Students with Part-Time Jobs",
    isThesis: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming & Data Processing",
    items: [
      { name: "Python", icon: "code" },
      { name: "SQL", icon: "database" },
      { name: "Pandas", icon: "table" },
      { name: "NumPy", icon: "grid" },
    ],
  },
  {
    title: "Data Visualization & Business Intelligence",
    items: [
      { name: "Power BI", icon: "bar-chart" },
      { name: "Looker Studio", icon: "pie-chart" },
      { name: "Excel", icon: "file-spreadsheet" },
      { name: "Matplotlib", icon: "activity" },
      { name: "Seaborn", icon: "scatter-chart" },
    ],
  },
  {
    title: "Machine Learning & Statistics",
    items: [
      { name: "Scikit-learn", icon: "cpu" },
      { name: "Regression", icon: "trending-up" },
      { name: "Classification", icon: "layers" },
      { name: "Clustering", icon: "orbit" },
      { name: "Forecasting", icon: "line-chart" },
      { name: "Exploratory Data Analysis", icon: "search" },
    ],
  },
  {
    title: "Development & Tools",
    items: [
      { name: "Git", icon: "git-branch" },
      { name: "GitHub", icon: "github" },
      { name: "Streamlit", icon: "monitor" },
      { name: "Google Colab", icon: "cloud" },
      { name: "Jupyter Notebook", icon: "book-open" },
      { name: "DuckDB", icon: "database" },
    ],
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    title: "Data Science Specialist",
    organization: "Asah Program Led by Dicoding",
    period: "Aug 2026 – Present",
    description:
      "Completed 11 structured modules and 4 end-to-end MSME data projects, including cross-outlet inventory validation and multi-store sales consolidation for Bejo Ban across 2 branches with interactive KPI dashboards in Google Looker Studio.",
  },
  {
    title: "Scientific Researcher",
    organization: "Universitas Terbuka Student Research Program",
    period: "Mar 2025 – Jan 2026",
    description:
      "Conducted quantitative research on work-life balance and academic achievement across 150 student respondents, performing statistical validity, reliability, and regression modeling in SPSS for a peer-reviewed academic paper.",
  },
  {
    title: "Machine Learning Specialist",
    organization: "Bangkit Academy Led by Google, GoTo & Traveloka",
    period: "Aug 2024 – Jan 2025",
    description:
      "Earned the Dev Certification for Machine Learning with TensorFlow (DCML) and led a 5-member capstone team, building Decision Tree classification (95.77% accuracy, 96% F1-score) and K-Means segmentation (k = 3) across 2,512 customer records.",
  },
];
