import type { Loc } from "./data";

export type DemoItem = {
  id: string;
  title: Loc;
  tag: Loc;
  summary: Loc;
  metrics: string[];
  kind:
    | "restaurant"
    | "hardware"
    | "oil"
    | "school"
    | "pipeline"
    | "analytics"
    | "shipped-portal"
    | "shipped-app";
  imageSrc?: string;
};

export type ShowcaseCategory = {
  id: string;
  priority: string;
  serviceKey: string;
  title: Loc;
  shortTitle: Loc;
  subtitle: Loc;
  accent: string;
  capabilities: Loc[];
  businessImpact: Loc[];
  pipelineSteps?: { step: string; title: Loc; detail: Loc }[];
  demos: DemoItem[];
};

export const SHOWCASE_CATEGORIES: ShowcaseCategory[] = [
  {
    id: "erp-billing",
    priority: "01",
    serviceKey: "erp",
    title: {
      en: "ERP & GST Billing Software",
      bn: "ERP ও GST বিলিং সফটওয়্যার",
    },
    shortTitle: { en: "ERP & Billing", bn: "ERP ও বিলিং" },
    subtitle: {
      en: "Production-tested Restaurant POS, Hardware Store Billing, and Oil Distribution ERP built for real Indian businesses.",
      bn: "রেস্টুরেন্ট POS, হার্ডওয়্যার স্টোর বিলিং এবং অয়েল ডিস্ট্রিবিউশন ERP—বাস্তব ব্যবসার জন্য তৈরি।",
    },
    accent: "#6d4aec",
    capabilities: [
      { en: "GST-compliant fast billing & thermal/A4 invoice printing", bn: "GST-সম্মত দ্রুত বিলিং ও থার্মাল/A4 ইনভয়েস প্রিন্টিং" },
      { en: "Real-time inventory, batch/litre tracking & supplier ledger", bn: "রিয়েল-টাইম ইনভেন্টরি, ব্যাচ/লিটার ট্র্যাকিং ও সাপ্লায়ার লেজার" },
      { en: "Customer credit / udhar khata & daily closing profit reports", bn: "কাস্টমার বাকি/উধার খাতা ও ডেইলি ক্লোজিং প্রফিট রিপোর্ট" },
    ],
    businessImpact: [
      { en: "Cuts manual billing & reconciliation time by 70%", bn: "ম্যানুয়াল বিলিং ও হিসাব মেলানোর সময় ৭০% পর্যন্ত কমায়" },
      { en: "Zero stock leakage with automated multi-unit tracking", bn: "মাল্টি-ইউনিট ট্র্যাকিংয়ের ফলে স্টকের কোনো ঘাটতি থাকে না" },
    ],
    demos: [
      {
        id: "restaurant-billing",
        kind: "restaurant",
        imageSrc: "/demos/restaurant-billing.webp",
        title: { en: "Restaurant POS & Billing", bn: "রেস্টুরেন্ট POS ও বিলিং" },
        tag: { en: "Real software, sample data", bn: "আসল সফটওয়্যার, নমুনা তথ্য" },
        summary: {
          en: "Table-wise KOT, split bills, GST receipts & daily kitchen summary.",
          bn: "টেবিল-ভিত্তিক KOT, স্প্লিট বিল, GST রিসিট ও ডেইলি কিচেন রিপোর্ট।",
        },
        metrics: ["KOT + POS", "GST Ready", "Table Map"],
      },
      {
        id: "hardware-billing",
        kind: "hardware",
        imageSrc: "/demos/hardware-billing.webp",
        title: { en: "Hardware Shop Billing & Stock", bn: "হার্ডওয়্যার দোকানের বিলিং ও স্টক" },
        tag: { en: "Real software, sample data", bn: "আসল সফটওয়্যার, নমুনা তথ্য" },
        summary: {
          en: "Multi-unit SKU billing, credit/udhar ledger, barcode & wholesale pricing.",
          bn: "মাল্টি-ইউনিট SKU বিলিং, বাকি/উধার লেজার ও হোলসেল-রিটেইল রেট।",
        },
        metrics: ["Udhar Ledger", "Multi-Unit", "Barcode"],
      },
      {
        id: "oil-billing",
        kind: "oil",
        imageSrc: "/demos/oil-billing.webp",
        title: { en: "Oil & Lubricant Distribution ERP", bn: "অয়েল ও লুব্রিক্যান্ট ডিস্ট্রিবিউশন ERP" },
        tag: { en: "Real software, sample data", bn: "আসল সফটওয়্যার, নমুনা তথ্য" },
        summary: {
          en: "Litre/drum batch tracking, dealer rate slabs & e-way ready invoices.",
          bn: "লিটার/ড্রাম ব্যাচ ট্র্যাকিং, ডিলার রেট স্ল্যাব ও E-Way ইনভয়েস।",
        },
        metrics: ["Batch/Litre", "Dealer Slabs", "E-Way Bill"],
      },
      {
        id: "pharmacy-erp",
        kind: "oil",
        imageSrc: "/demos/pharmacy-erp.webp",
        title: { en: "Pharmacy & Medical Store ERP", bn: "ফার্মেসি ও মেডিকেল স্টোর ERP" },
        tag: { en: "Real software, sample data", bn: "আসল সফটওয়্যার, নমুনা তথ্য" },
        summary: {
          en: "Batch & expiry alerts, schedule-H tracking, GST medicine billing & distributor ledger.",
          bn: "ব্যাচ ও এক্সপায়ারি অ্যালার্ট, GST মেডিসিন বিলিং ও ডিস্ট্রিবিউটর লেজার।",
        },
        metrics: ["Expiry Alert", "Batch Wise", "GST Ready"],
      },
    ],
  },
  {
    id: "school-erp",
    priority: "02",
    serviceKey: "school",
    title: {
      en: "School Management Software",
      bn: "স্কুল ম্যানেজমেন্ট সফটওয়্যার",
    },
    shortTitle: { en: "School ERP", bn: "স্কুল ERP" },
    subtitle: {
      en: "Complete school administration: admissions, fee receipts, attendance alerts, timetable & automated report cards.",
      bn: "অ্যাডমিশন, ফি কালেকশন, অ্যাটেনডেন্স অ্যালার্ট, টাইমটেবিল ও অটোমেটেড রিপোর্ট কার্ড।",
    },
    accent: "#2f8a5b",
    capabilities: [
      { en: "Online admissions, student profiles & class-wise roll management", bn: "অনলাইন অ্যাডমিশন, স্টুডেন্ট প্রোফাইল ও ক্লাস ম্যানেজমেন্ট" },
      { en: "Automated fee collection, due reminders & instant PDF receipts", bn: "অটোমেটেড ফি কালেকশন, ডিউ রিমাইন্ডার ও ইনস্ট্যান্ট PDF রিসিট" },
      { en: "Daily attendance tracking, exam marks & parent report card portal", bn: "ডেইলি অ্যাটেনডেন্স, পরীক্ষার নম্বর ও প্যারেন্ট রিপোর্ট কার্ড পোর্টাল" },
    ],
    businessImpact: [
      { en: "Eliminates paper registers & manual fee reconciliation", bn: "কাগজের খাতা ও ম্যানুয়াল ফি হিসাবের ঝামেলা দূর করে" },
      { en: "Instant parent transparency for fees, attendance & results", bn: "অভিভাবকদের জন্য ফি, অ্যাটেনডেন্স ও রেজাল্টের লাইভ ট্রান্সপারেন্সি" },
    ],
    demos: [
      {
        id: "school-erp-preview",
        kind: "school",
        imageSrc: "/demos/school-erp.jpg",
        title: { en: "BlackWatch School ERP Suite", bn: "BlackWatch স্কুল ERP স্যুইট" },
        tag: { en: "AI UI Preview · Launching Soon", bn: "UI প্রিভিউ · শীঘ্রই আসছে" },
        summary: {
          en: "Unified admin dashboard for 1,200+ students, daily attendance, fee collection & report cards.",
          bn: "১২০০+ স্টুডেন্ট, ডেইলি অ্যাটেনডেন্স, ফি কালেকশন ও রিপোর্ট কার্ডের পূর্ণাঙ্গ ড্যাশবোর্ড।",
        },
        metrics: ["Fees + Receipts", "Attendance", "Report Cards"],
      },
    ],
  },
  {
    id: "cloud-analytics",
    priority: "03",
    serviceKey: "data",
    title: {
      en: "Cloud, SaaS & Data Analytics",
      bn: "ক্লাউড, SaaS ও ডেটা অ্যানালিটিক্স",
    },
    shortTitle: { en: "Cloud & Analytics", bn: "ক্লাউড ও অ্যানালিটিক্স" },
    subtitle: {
      en: "End-to-end cloud SaaS architecture and automated data pipelines that turn raw business operations into live KPI decisions.",
      bn: "এন্ড-টু-এন্ড ক্লাউড SaaS এবং অটোমেটেড ডেটা পাইপলাইন যা ব্যবসার কাঁচা ডেটাকে লাইভ KPI-তে রূপান্তর করে।",
    },
    accent: "#b5811f",
    capabilities: [
      { en: "Multi-tenant SaaS platforms with auth, RBAC & subscription billing", bn: "অথেনটিকেশন, RBAC ও সাবস্ক্রিপশন বিলিংসহ মাল্টি-টেন্যান্ট SaaS" },
      { en: "Automated ETL pipelines from POS, ERP & web apps to SQL warehouse", bn: "POS, ERP ও ওয়েব অ্যাপ থেকে SQL ডেটা ওয়্যারহাউসে অটোমেটেড ETL" },
      { en: "Executive Power BI / custom KPI dashboards & CI/CD DevOps", bn: "এক্সিকিউটিভ Power BI / কাস্টম KPI ড্যাশবোর্ড ও CI/CD DevOps" },
    ],
    businessImpact: [
      { en: "99.9% uptime with zero-downtime Docker & cloud deployments", bn: "জিরো-ডাউনটাইম Docker ও ক্লাউড ডিপ্লয়মেন্টের সাথে ৯৯.৯% আপটাইম" },
      { en: "Real-time visibility into branch margins, churn & demand", bn: "ব্রাঞ্চ মার্জিন, চার্ন ও চাহিদার রিয়েল-টাইম ভিজিবিলিটি" },
    ],
    pipelineSteps: [
      {
        step: "01",
        title: { en: "Source Ingestion", bn: "ডেটা ইনজেশন" },
        detail: { en: "POS, Billing, Webhooks & App Events", bn: "POS, বিলিং, ওয়েবহুক ও অ্যাপ ইভেন্ট" },
      },
      {
        step: "02",
        title: { en: "ETL & Cleaning", bn: "ETL ও ক্লিনিং" },
        detail: { en: "Validation, Deduplication & Schema Sync", bn: "ভ্যালিডেশন, ডিডুপ্লিকেশন ও স্কিমা সিঙ্ক" },
      },
      {
        step: "03",
        title: { en: "Cloud Warehouse", bn: "ক্লাউড ওয়্যারহাউস" },
        detail: { en: "PostgreSQL / Multi-Tenant SaaS Store", bn: "PostgreSQL / মাল্টি-টেন্যান্ট স্টোর" },
      },
      {
        step: "04",
        title: { en: "Live BI & Alerts", bn: "লাইভ BI ও অ্যালার্ট" },
        detail: { en: "KPI Dashboards, Forecasting & Reports", bn: "KPI ড্যাশবোর্ড, ফোরকাস্টিং ও রিপোর্ট" },
      },
    ],
    demos: [
      {
        id: "data-pipeline-demo",
        kind: "pipeline",
        title: { en: "Automated Data & Cloud Pipeline", bn: "অটোমেটেড ডেটা ও ক্লাউড পাইপলাইন" },
        tag: { en: "Architecture", bn: "আর্কিটেকচার" },
        summary: {
          en: "Live ingestion to executive BI dashboard flow with automated cloud backups.",
          bn: "লাইভ ইনজেশন থেকে এক্সিকিউটিভ BI ড্যাশবোর্ড ও অটোমেটেড ব্যাকআপ ফ্লো।",
        },
        metrics: ["ETL Pipeline", "99.9% Uptime", "Live BI"],
      },
    ],
  },
  {
    id: "web-app",
    priority: "04",
    serviceKey: "web",
    title: {
      en: "Web & Mobile App Development",
      bn: "ওয়েব ও মোবাইল অ্যাপ ডেভেলপমেন্ট",
    },
    shortTitle: { en: "Web & App Dev", bn: "ওয়েব ও অ্যাপ" },
    subtitle: {
      en: "Shipped production web portals, Android/iOS mobile apps, and high-converting business websites engineered for speed.",
      bn: "প্রোডাকশনে শিপ করা ওয়েব পোর্টাল, Android/iOS মোবাইল অ্যাপ এবং হাই-কনভার্টিং বিজনেস ওয়েবসাইট।",
    },
    accent: "#c0524a",
    capabilities: [
      { en: "Custom Next.js / React web platforms with OTP & client portals", bn: "OTP ও ক্লায়েন্ট পোর্টালসহ কাস্টম Next.js / React ওয়েব প্ল্যাটফর্ম" },
      { en: "Android & iOS mobile apps with offline sync & UPI integration", bn: "অফলাইন সিঙ্ক ও UPI ইন্টিগ্রেশনসহ Android ও iOS মোবাইল অ্যাপ" },
      { en: "Technical SEO, Core Web Vitals optimization & analytics tracking", bn: "টেকনিক্যাল SEO, স্পিড অপ্টিমাইজেশন ও অ্যানালিটিক্স ট্র্যাকিং" },
    ],
    businessImpact: [
      { en: "Sub-second loads that convert visitors into verified demo leads", bn: "দ্রুত লোডিং যা ভিজিটরকে ভেরিফায়েড ডেমো লিডে পরিণত করে" },
      { en: "Built end-to-end with clean maintainable TypeScript architecture", bn: "ক্লিন TypeScript আর্কিটেকচারে এন্ড-টু-এন্ড নির্মিত" },
    ],
    demos: [
      {
        id: "shipped-portal",
        kind: "shipped-portal",
        title: { en: "BlackWatch Client & Student Portal", bn: "BlackWatch ক্লায়েন্ট ও স্টুডেন্ট পোর্টাল" },
        tag: { en: "Shipped · Production", bn: "শিপড · প্রোডাকশন" },
        summary: {
          en: "Dual-portal SaaS with demo booking, 12h callback tracker & MSME credential verification.",
          bn: "ডেমো বুকিং, ১২ ঘণ্টার SLA ট্র্যাকার ও MSME সার্টিফিকেট ভেরিফিকেশন পোর্টাল।",
        },
        metrics: ["Next.js", "Supabase", "Private files"],
      },
      {
        id: "shipped-pos-app",
        kind: "shipped-app",
        title: { en: "Retail & Restaurant Companion App", bn: "রিটেইল ও রেস্টুরেন্ট কম্প্যানিয়ন অ্যাপ" },
        tag: { en: "Shipped · Production", bn: "শিপড · প্রোডাকশন" },
        summary: {
          en: "Owner mobile dashboard for live daily sales, udhar reminders & stock alerts.",
          bn: "লাইভ ডেইলি সেলস, বাকি রিমাইন্ডার ও স্টক অ্যালার্টের জন্য ওনার মোবাইল অ্যাপ।",
        },
        metrics: ["Android/Web", "Live Sync", "Alerts"],
      },
    ],
  },
];
