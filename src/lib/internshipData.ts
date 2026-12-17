import type { Loc } from "./data";

export type CourseCategory =
  | "Development"
  | "AI & Data Science"
  | "Design"
  | "Business"
  | "Engineering"
  | "Emerging Tech";

export const COURSE_CATEGORIES: ("All Programs" | CourseCategory)[] = [
  "All Programs",
  "Development",
  "AI & Data Science",
  "Design",
  "Business",
  "Engineering",
  "Emerging Tech",
];

export type InternshipTrack = {
  slug: string;
  category: CourseCategory;
  title: Loc;
  durationWeeks: number;
  seatsTotal: number;
  seatsRemaining: number;
  accent: string;
  summary: Loc;
  syllabus: string[];
  deliverables: Loc[];
  outcomes: Loc[];
  techStack: string[];
};

export const INTERNSHIP_TRACKS: InternshipTrack[] = [
  {
    slug: "frontend-development",
    category: "Development",
    title: { en: "Frontend Development", bn: "ফ্রন্টএন্ড ডেভেলপমেন্ট" },
    durationWeeks: 4,
    seatsTotal: 30,
    seatsRemaining: 8,
    accent: "#6d4aec",
    summary: {
      en: "Build responsive, accessible production interfaces using React, Next.js, TypeScript, and Tailwind CSS.",
      bn: "React, Next.js, TypeScript এবং Tailwind CSS দিয়ে রেসপন্সিভ প্রোডাকশন UI তৈরি করুন।",
    },
    syllabus: [
      "Week 1: Semantic HTML5, Modern CSS Grid/Flexbox & Responsive Systems",
      "Week 2: React Hooks, Component Architecture & State Management",
      "Week 3: Next.js App Router, Forms, Validation & API Integration",
      "Week 4: Performance Optimization, Deployment & LinkedIn Demo Video",
    ],
    deliverables: [
      { en: "Ship a multi-page responsive web app with clean UI components", bn: "মাল্টি-পেজ রেসপন্সিভ ওয়েব অ্যাপ ডিপ্লয় করা" },
      { en: "Publish a 2-min LinkedIn project demo video", bn: "২ মিনিটের LinkedIn প্রজেক্ট ডেমো ভিডিও পোস্ট করা" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate (UDYAM-WB-02-0058922)", bn: "MSME-রেজিস্টার্ড কমপ্লিশন সার্টিফিকেট" },
      { en: "Signed Letter of Recommendation (LOR)", bn: "স্বাক্ষরিত লেটার অফ রিকমেন্ডেশন (LOR)" },
    ],
    techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "backend-development",
    category: "Development",
    title: { en: "Backend Development", bn: "ব্যাকএন্ড ডেভেলপমেন্ট" },
    durationWeeks: 4,
    seatsTotal: 25,
    seatsRemaining: 6,
    accent: "#2f8a5b",
    summary: {
      en: "Design REST APIs, authentication, role-based access control, and PostgreSQL schemas for scalable apps.",
      bn: "REST API, অথেনটিকেশন, RBAC এবং PostgreSQL ডেটাবেস আর্কিটেকচার তৈরি করুন।",
    },
    syllabus: [
      "Week 1: Node.js / TypeScript Server Architecture & Routing",
      "Week 2: PostgreSQL Schema Design, Joins & Indexing",
      "Week 3: JWT / Session Auth, Row-Level Security & Input Validation",
      "Week 4: API Documentation, Testing & Demo Presentation",
    ],
    deliverables: [
      { en: "Build a secure CRUD API with PostgreSQL & role-based auth", bn: "PostgreSQL ও RBAC-সহ সিকিউর CRUD API তৈরি করা" },
      { en: "Publish API walkthrough demo video on LinkedIn", bn: "LinkedIn-এ API ডেমো ভিডিও পাবলিশ করা" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["Node.js", "PostgreSQL", "REST APIs", "Auth"],
  },
  {
    slug: "full-stack-development",
    category: "Development",
    title: { en: "Full Stack Development", bn: "ফুল-স্ট্যাক ডেভেলপমেন্ট" },
    durationWeeks: 4,
    seatsTotal: 35,
    seatsRemaining: 5,
    accent: "#6d4aec",
    summary: {
      en: "End-to-end web engineering with Next.js, Supabase/PostgreSQL, server actions, and live cloud deployment.",
      bn: "Next.js, Supabase/PostgreSQL এবং সার্ভার অ্যাকশনসহ সম্পূর্ণ ফুল-স্ট্যাক ওয়েব প্রজেক্ট।",
    },
    syllabus: [
      "Week 1: Database Modeling & Auth Setup",
      "Week 2: Server Actions, API Endpoints & CRUD Workflows",
      "Week 3: Interactive Dashboard UI & Role-Based Views",
      "Week 4: Production Build, Security Audit & LinkedIn Demo",
    ],
    deliverables: [
      { en: "Deploy an end-to-end full-stack portal with live DB", bn: "লাইভ ডেটাবেসসহ ফুল-স্ট্যাক পোর্টাল ডিপ্লয় করা" },
      { en: "Share LinkedIn selection & demo video posts", bn: "LinkedIn সিলেকশন ও ডেমো ভিডিও পোস্ট করা" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase"],
  },
  {
    slug: "app-development",
    category: "Development",
    title: { en: "App Development", bn: "অ্যাপ ডেভেলপমেন্ট" },
    durationWeeks: 4,
    seatsTotal: 25,
    seatsRemaining: 0, // Seats Full example so user can test alternate program opt-in!
    accent: "#b5811f",
    summary: {
      en: "Cross-platform Android & iOS mobile app development with offline storage, notifications, and API sync.",
      bn: "অফলাইন স্টোরেজ, নোটিফিকেশন ও API সিঙ্কসহ Android ও iOS অ্যাপ ডেভেলপমেন্ট।",
    },
    syllabus: [
      "Week 1: Mobile UI Navigation & Layouts",
      "Week 2: Local Storage, Forms & State",
      "Week 3: REST API Integration & Push Alerts",
      "Week 4: APK Build & Demo Video Showcase",
    ],
    deliverables: [
      { en: "Build a working mobile app with API integration", bn: "API ইন্টিগ্রেশনসহ মোবাইল অ্যাপ তৈরি" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["React Native", "Flutter", "REST API", "Mobile UI"],
  },
  {
    slug: "python-programming",
    category: "Development",
    title: { en: "Python Programming", bn: "পাইথন প্রোগ্রামিং" },
    durationWeeks: 4,
    seatsTotal: 40,
    seatsRemaining: 12,
    accent: "#2f8a5b",
    summary: {
      en: "Master Python OOP, file automation, API scripting, and CLI/backend utilities with real-world problem solving.",
      bn: "Python OOP, অটোমেশন স্ক্রিপ্ট ও ব্যাকএন্ড ইউটিলিটি তৈরি শিখুন।",
    },
    syllabus: [
      "Week 1: Core Python, Data Structures & Functions",
      "Week 2: OOP, Modules & Error Handling",
      "Week 3: File Processing, JSON/CSV & API Requests",
      "Week 4: Capstone Automation Tool & Demo Video",
    ],
    deliverables: [
      { en: "Build a Python automation or API utility project", bn: "Python অটোমেশন প্রজেক্ট তৈরি" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["Python 3", "OOP", "Automation", "APIs"],
  },
  {
    slug: "java-programming",
    category: "Development",
    title: { en: "Java Programming", bn: "জাভা প্রোগ্রামিং" },
    durationWeeks: 4,
    seatsTotal: 30,
    seatsRemaining: 9,
    accent: "#c0524a",
    summary: {
      en: "Object-oriented Java engineering, Collections Framework, JDBC/database connectivity, and clean design patterns.",
      bn: "Java OOP, Collections Framework এবং ডেটাবেস কানেক্টিভিটি।",
    },
    syllabus: [
      "Week 1: Java Syntax, OOP & Exception Handling",
      "Week 2: Collections Framework & Generics",
      "Week 3: File I/O, JDBC & Mini Billing System",
      "Week 4: Testing, Documentation & LinkedIn Demo",
    ],
    deliverables: [
      { en: "Build a Java OOP console or JDBC management app", bn: "Java OOP ম্যানেজমেন্ট অ্যাপ তৈরি" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["Java", "OOP", "Collections", "JDBC"],
  },
  {
    slug: "devops",
    category: "Development",
    title: { en: "DevOps & Cloud Deployment", bn: "DevOps ও ক্লাউড ডিপ্লয়মেন্ট" },
    durationWeeks: 4,
    seatsTotal: 20,
    seatsRemaining: 4,
    accent: "#6d4aec",
    summary: {
      en: "Dockerize applications, build CI/CD GitHub Actions pipelines, and automate production health checks.",
      bn: "Docker, CI/CD GitHub Actions পাইপলাইন এবং প্রোডাকশন মনিটরিং শিখুন।",
    },
    syllabus: [
      "Week 1: Linux Essentials, Nginx & Reverse Proxies",
      "Week 2: Docker & Multi-Stage Container Builds",
      "Week 3: CI/CD Pipelines with GitHub Actions",
      "Week 4: Cloud Deployment & Architecture Demo",
    ],
    deliverables: [
      { en: "Containerize a web app with automated CI/CD workflow", bn: "CI/CD ও Docker-সহ অ্যাপ ডিপ্লয়" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["Docker", "CI/CD", "Linux", "Cloud"],
  },
  {
    slug: "ai-engineering",
    category: "AI & Data Science",
    title: { en: "AI Engineering", bn: "AI ইঞ্জিনিয়ারিং" },
    durationWeeks: 4,
    seatsTotal: 30,
    seatsRemaining: 7,
    accent: "#6d4aec",
    summary: {
      en: "Build LLM-powered workflows, prompt pipelines, RAG document assistants, and structured AI tool integrations.",
      bn: "LLM ওয়ার্কফ্লো, RAG ডকুমেন্ট অ্যাসিস্ট্যান্ট এবং AI টুল ইন্টিগ্রেশন তৈরি করুন।",
    },
    syllabus: [
      "Week 1: LLM APIs, Structured Outputs & Prompt Engineering",
      "Week 2: Embeddings, Vector Search & RAG Architecture",
      "Week 3: Building an AI Assistant Web App",
      "Week 4: Evaluation, Guardrails & LinkedIn Demo",
    ],
    deliverables: [
      { en: "Ship a working AI assistant / RAG web application", bn: "ওয়ার্কিং AI অ্যাসিস্ট্যান্ট অ্যাপ তৈরি" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["LLMs", "RAG", "Python/TS", "Embeddings"],
  },
  {
    slug: "data-science-ai",
    category: "AI & Data Science",
    title: { en: "Data Science & AI", bn: "ডেটা সায়েন্স ও AI" },
    durationWeeks: 4,
    seatsTotal: 30,
    seatsRemaining: 10,
    accent: "#2f8a5b",
    summary: {
      en: "Exploratory data analysis, feature engineering, predictive modeling, and visual storytelling on real datasets.",
      bn: "ডেটা অ্যানালিসিস, ফিচার ইঞ্জিনিয়ারিং এবং প্রেডিক্টিভ মডেলিং।",
    },
    syllabus: [
      "Week 1: Pandas, NumPy & Data Cleaning",
      "Week 2: EDA, Visualization & Statistical Testing",
      "Week 3: Scikit-learn Regression & Classification",
      "Week 4: Model Insights Report & Demo Video",
    ],
    deliverables: [
      { en: "Complete end-to-end EDA + ML notebook & insights deck", bn: "এন্ড-টু-এন্ড EDA ও ML মডেল রিপোর্ট" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["Python", "Pandas", "Scikit-learn", "SQL"],
  },
  {
    slug: "business-analytics",
    category: "AI & Data Science",
    title: { en: "Business Analytics", bn: "বিজনেস অ্যানালিটিক্স" },
    durationWeeks: 4,
    seatsTotal: 25,
    seatsRemaining: 6,
    accent: "#b5811f",
    summary: {
      en: "Turn retail, billing & customer datasets into actionable KPIs, cohort retention metrics, and margin reports.",
      bn: "রিটেইল ও বিলিং ডেটা থেকে KPI, রিটেনশন এবং প্রফিট মার্জিন রিপোর্ট তৈরি করুন।",
    },
    syllabus: [
      "Week 1: Business Metrics, KPIs & SQL Foundations",
      "Week 2: Cohort Analysis & Sales Funnel Tracking",
      "Week 3: Excel / BI Dashboard Modeling",
      "Week 4: Executive Presentation & Demo Video",
    ],
    deliverables: [
      { en: "Deliver an executive KPI & revenue analytics dashboard", bn: "এক্সিকিউটিভ KPI ও রেভিনিউ ড্যাশবোর্ড" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["SQL", "Excel", "KPIs", "Forecasting"],
  },
  {
    slug: "power-bi",
    category: "AI & Data Science",
    title: { en: "Power BI", bn: "Power BI" },
    durationWeeks: 4,
    seatsTotal: 25,
    seatsRemaining: 0, // Seats Full example
    accent: "#b5811f",
    summary: {
      en: "Data modeling with Power Query, DAX measures, and interactive executive dashboards for business owners.",
      bn: "Power Query, DAX এবং ইন্টার‍্যাক্টিভ বিজনেস ড্যাশবোর্ড ডিজাইন।",
    },
    syllabus: [
      "Week 1: Power Query ETL & Star Schema Modeling",
      "Week 2: DAX Measures & Time Intelligence",
      "Week 3: Interactive Drill-Through Dashboards",
      "Week 4: Publishing & Demo Walkthrough",
    ],
    deliverables: [
      { en: "Build an interactive multi-page Power BI report", bn: "ইন্টার‍্যাক্টিভ Power BI রিপোর্ট তৈরি" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["Power BI", "DAX", "Power Query", "SQL"],
  },
  {
    slug: "ui-ux-design",
    category: "Design",
    title: { en: "UI/UX Design", bn: "UI/UX ডিজাইন" },
    durationWeeks: 4,
    seatsTotal: 25,
    seatsRemaining: 8,
    accent: "#c0524a",
    summary: {
      en: "User research, wireframing, Figma design systems, and interactive SaaS & mobile app prototypes.",
      bn: "ইউজার রিসার্চ, ওয়্যারফ্রেম, Figma ডিজাইন সিস্টেম ও প্রোটোটাইপিং।",
    },
    syllabus: [
      "Week 1: UX Research, User Flows & Information Architecture",
      "Week 2: Wireframing & Typography/Color Systems",
      "Week 3: High-Fidelity SaaS UI in Figma",
      "Week 4: Interactive Prototype & Case Study Video",
    ],
    deliverables: [
      { en: "Design a complete SaaS or Mobile App UI kit in Figma", bn: "Figma-তে সম্পূর্ণ SaaS বা অ্যাপ UI ডিজাইন" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["Figma", "Design Systems", "Prototyping", "UX"],
  },
  {
    slug: "graphic-design",
    category: "Design",
    title: { en: "Graphic Design", bn: "গ্রাফিক ডিজাইন" },
    durationWeeks: 4,
    seatsTotal: 25,
    seatsRemaining: 11,
    accent: "#c0524a",
    summary: {
      en: "Brand identity, social media creatives, product pitch decks, and print-ready marketing collateral.",
      bn: "ব্র্যান্ড আইডেন্টিটি, সোশ্যাল মিডিয়া ক্রিয়েটিভ ও মার্কেটিং ডিজাইন।",
    },
    syllabus: [
      "Week 1: Layout, Color Theory & Visual Hierarchy",
      "Week 2: Logo & Brand Identity Guidelines",
      "Week 3: Social Media & Ad Campaign Creatives",
      "Week 4: Portfolio Showcase & LinkedIn Demo",
    ],
    deliverables: [
      { en: "Deliver a complete brand kit + 6 campaign creatives", bn: "ব্র্যান্ড কিট ও ক্যাম্পেইন ক্রিয়েটিভ তৈরি" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["Canva/Figma", "Branding", "Typography", "Print"],
  },
  {
    slug: "digital-marketing",
    category: "Business",
    title: { en: "Digital Marketing", bn: "ডিজিটাল মার্কেটিং" },
    durationWeeks: 4,
    seatsTotal: 30,
    seatsRemaining: 9,
    accent: "#6d4aec",
    summary: {
      en: "SEO, Google/Meta ad funnels, LinkedIn B2B lead generation, and conversion analytics for software products.",
      bn: "SEO, অ্যাড ফানেল, LinkedIn B2B লিড জেনারেশন এবং কনভার্শন অ্যানালিটিক্স।",
    },
    syllabus: [
      "Week 1: Technical & On-Page SEO Strategy",
      "Week 2: B2B LinkedIn & Content Funnels",
      "Week 3: Meta / Google Ads Campaign Structure",
      "Week 4: Analytics Audit & Campaign Demo Video",
    ],
    deliverables: [
      { en: "Create a full B2B growth & SEO audit playbook", bn: "B2B গ্রোথ ও SEO অডিট প্লেবুক তৈরি" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["SEO", "Analytics", "B2B Growth", "Funnels"],
  },
  {
    slug: "finance-investment",
    category: "Business",
    title: { en: "Finance & Business Ops", bn: "ফাইন্যান্স ও বিজনেস অপস" },
    durationWeeks: 4,
    seatsTotal: 20,
    seatsRemaining: 5,
    accent: "#2f8a5b",
    summary: {
      en: "GST compliance basics, unit economics, SaaS pricing models, and financial forecasting for startups.",
      bn: "GST কমপ্লায়েন্স, ইউনিট ইকোনমিক্স, SaaS প্রাইসিং এবং ফাইন্যান্সিয়াল ফোরকাস্টিং।",
    },
    syllabus: [
      "Week 1: Startup Unit Economics & P&L",
      "Week 2: GST Invoicing & Cashflow Management",
      "Week 3: Pricing & Margin Modeling",
      "Week 4: Financial Model Walkthrough Video",
    ],
    deliverables: [
      { en: "Build a 12-month SaaS/Retail financial forecast model", bn: "১২ মাসের ফাইন্যান্সিয়াল ফোরকাস্ট মডেল" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["Excel", "Unit Economics", "GST", "Forecasting"],
  },
  {
    slug: "cybersecurity",
    category: "Engineering",
    title: { en: "Cybersecurity", bn: "সাইবার সিকিউরিটি" },
    durationWeeks: 4,
    seatsTotal: 25,
    seatsRemaining: 7,
    accent: "#c0524a",
    summary: {
      en: "OWASP Top 10, web app vulnerability auditing, auth hardening, and secure API practices.",
      bn: "OWASP Top 10, ওয়েব অ্যাপ ভালনারেবিলিটি অডিট এবং সিকিউর API।",
    },
    syllabus: [
      "Week 1: Web Security Fundamentals & OWASP Top 10",
      "Week 2: Auth, Session & SQLi / XSS Prevention",
      "Week 3: Security Headers, RLS & API Hardening",
      "Week 4: Vulnerability Audit Report & Demo Video",
    ],
    deliverables: [
      { en: "Produce a structured OWASP security audit report", bn: "OWASP সিকিউরিটি অডিট রিপোর্ট তৈরি" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["OWASP", "AppSec", "Auth", "Auditing"],
  },
  {
    slug: "cloud-computing",
    category: "Emerging Tech",
    title: { en: "Cloud Computing", bn: "ক্লাউড কম্পিউটিং" },
    durationWeeks: 4,
    seatsTotal: 25,
    seatsRemaining: 6,
    accent: "#6d4aec",
    summary: {
      en: "Cloud architecture, serverless functions, object storage, CDN edge caching, and cost-efficient scaling.",
      bn: "ক্লাউড আর্কিটেকচার, সার্ভারলেস ফাংশন, স্টোরেজ ও স্কেলিং।",
    },
    syllabus: [
      "Week 1: Cloud Regions, IAM & Networking",
      "Week 2: Serverless Functions & Managed Databases",
      "Week 3: Storage Buckets, CDN & Monitoring",
      "Week 4: Cloud Architecture Demo Video",
    ],
    deliverables: [
      { en: "Deploy a serverless cloud workflow with monitoring", bn: "সার্ভারলেস ক্লাউড ওয়ার্কফ্লো ডিপ্লয়" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["Cloud", "Serverless", "IAM", "Storage"],
  },
  {
    slug: "iot-robotics",
    category: "Emerging Tech",
    title: { en: "IoT & Edge Systems", bn: "IoT ও এজ সিস্টেমস" },
    durationWeeks: 4,
    seatsTotal: 20,
    seatsRemaining: 8,
    accent: "#2f8a5b",
    summary: {
      en: "Sensor telemetry pipelines, MQTT/HTTP device ingestion, and real-time cloud dashboards for hardware.",
      bn: "সেন্সর টেলিমেট্রি, MQTT/HTTP এবং রিয়েল-টাইম ক্লাউড ড্যাশবোর্ড।",
    },
    syllabus: [
      "Week 1: IoT Protocols (MQTT / HTTP) & Telemetry",
      "Week 2: Device Data Ingestion & Time-Series Storage",
      "Week 3: Live Alert Rules & Web Dashboard",
      "Week 4: Hardware/Simulator Demo Video",
    ],
    deliverables: [
      { en: "Build a live telemetry simulator + cloud dashboard", bn: "লাইভ টেলিমেট্রি ও ক্লাউড ড্যাশবোর্ড" },
    ],
    outcomes: [
      { en: "MSME-Registered Completion Certificate", bn: "MSME-রেজিস্টার্ড সার্টিফিকেট" },
      { en: "Official Letter of Recommendation (LOR)", bn: "অফিশিয়াল LOR" },
    ],
    techStack: ["MQTT", "Telemetry", "Node.js", "Dashboards"],
  },
];

export function trackBySlug(slug: string): InternshipTrack | undefined {
  return INTERNSHIP_TRACKS.find((t) => t.slug === slug);
}
