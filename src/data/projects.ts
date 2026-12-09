import type { Project } from "@/types/portfolio";

export const PROJECTS_DATA: Project[] = [
  {
    id: "cfpb-complaints",
    number: "01",
    title:
      "Consumer Financial Protection Bureau (CFPB): Financial Consumer Complaints Analytics",
    category: "Data Analytics",
    summary:
      "An end-to-end data analytics project using Microsoft Excel to analyze Bank of America's consumer complaints from 2017 to 2023. The project aims to identify complaint trends, understand recurring financial product issues, evaluate company response patterns, and provide actionable recommendations to improve customer experience and operational performance.",
    technologies: [
      "Excel",
      "Data Analytics",
      "Pivot Tables",
      "Statistical Profiling",
    ],
    githubUrl:
      "https://github.com/muchammadwr/consumer-financial-protection-bureau",
    liveUrl:
      "https://muchammadwr.github.io/consumer-financial-protection-bureau/",
    image:
      "https://raw.githubusercontent.com/muchammadwr/consumer-financial-protection-bureau/main/images/dashboard.png",
    visualType: "trend",
  },
  {
    id: "nrg-financial-analytics",
    number: "02",
    title: "Nordic Retail Group: Finance Analytics",
    category: "Financial Analytics",
    summary:
      "This project analyzes the financial performance of Nordic Retail Group to identify why strong revenue does not translate into profitability. By examining cost structures, operational efficiency, and scenario risks, the analysis uncovers structural inefficiencies and provides actionable recommendations to improve cost management and achieve sustainable profitability.",
    technologies: ["Python", "DuckDB", "SQL", "Financial Analytics"],
    githubUrl:
      "https://github.com/muchammadwr/nordic-retail-group-finance-analytics",
    liveUrl:
      "https://muchammadwr.github.io/nordic-retail-group-finance-analytics/",
    image:
      "https://raw.githubusercontent.com/muchammadwr/nordic-retail-group-finance-analytics/main/images/p%26l.png",
    visualType: "bars",
  },
  {
    id: "indonesian-supermarket-bi",
    number: "03",
    title: "Indonesian Supermarket Business Analytics",
    category: "Business Intelligence",
    summary:
      "End-to-end retail sales performance and product assortment dashboard designed in Google Sheets and Looker Studio for regional store decision-making.",
    technologies: [
      "Google Sheets",
      "Looker Studio",
      "Business Intelligence",
      "KPI Design",
    ],
    githubUrl:
      "https://github.com/muchammadwr/indonesian-supermarket-business-sales-analysis",
    liveUrl:
      "https://muchammadwr.github.io/indonesian-supermarket-business-sales-analysis/",
    image:
      "https://raw.githubusercontent.com/muchammadwr/indonesian-supermarket-business-sales-analysis/main/images/dashboard.png",
    visualType: "dashboard",
  },
  {
    id: "bike-sharing-demand",
    number: "04",
    title: "Financial Performance Analysis – PT Nusantara Retail Indonesia",
    category: "Forecasting",
    summary:
      "Temporal demand exploration and interactive Streamlit web application analyzing hourly, seasonal, and weather-driven urban bike rental patterns.",
    technologies: ["Python", "Pandas", "Streamlit", "EDA", "Forecasting"],
    githubUrl: "https://github.com/muchammadwr",
    image: "/assets/images/projects/bike-sharing-demand.png",
    visualType: "timeseries",
  },
  {
    id: "customer-segmentation",
    number: "05",
    title: "Customer Segmentation",
    category: "Machine Learning",
    summary:
      "Unsupervised K-Means clustering pipeline transforming customer behavioral and RFM metrics into distinct, actionable marketing personas.",
    technologies: ["Python", "Scikit-learn", "K-Means", "Clustering", "Pandas"],
    githubUrl: "https://github.com/muchammadwr",
    image: "/assets/images/projects/customer-segmentation.png",
    visualType: "clusters",
  },
];
