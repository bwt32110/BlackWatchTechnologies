import type { Lang } from "./i18n";

export type Loc = { en: string; bn: string };
export const loc = (l: Loc, lang: Lang) => l[lang] ?? l.en;

// ── Services & starting price ranges (India · INR) ─────────────────
export type Service = { key: string; name: Loc; price: Loc; blurb: Loc };

export const SERVICES: Service[] = [
  {
    key: "erp",
    name: { en: "ERP & GST Billing Software", bn: "ERP ও GST বিলিং সফটওয়্যার" },
    price: { en: "from ₹14,999+", bn: "শুরু ₹14,999+" },
    blurb: { en: "Restaurant POS, Hardware, Oil & Pharmacy billing.", bn: "রেস্টুরেন্ট POS, হার্ডওয়্যার, অয়েল ও ফার্মেসি বিলিং।" },
  },
  {
    key: "school",
    name: { en: "School Management Software", bn: "স্কুল ম্যানেজমেন্ট সফটওয়্যার" },
    price: { en: "from ₹19,999+", bn: "শুরু ₹19,999+" },
    blurb: { en: "Admissions, attendance, fees & report cards.", bn: "অ্যাডমিশন, অ্যাটেনডেন্স, ফি ও রিপোর্ট কার্ড।" },
  },
  {
    key: "web",
    name: { en: "Website / Web App", bn: "ওয়েবসাইট / ওয়েব অ্যাপ" },
    price: { en: "from ₹7,999+", bn: "শুরু ₹7,999+" },
    blurb: { en: "Fast, responsive sites and web applications.", bn: "দ্রুত, রেসপন্সিভ সাইট ও ওয়েব অ্যাপ্লিকেশন।" },
  },
  {
    key: "app",
    name: { en: "Mobile App", bn: "মোবাইল অ্যাপ" },
    price: { en: "from ₹24,999+", bn: "শুরু ₹24,999+" },
    blurb: { en: "Android & iOS apps, MVP to store launch.", bn: "Android ও iOS অ্যাপ, MVP থেকে স্টোর লঞ্চ পর্যন্ত।" },
  },
  {
    key: "saas",
    name: { en: "Complete SaaS Platform", bn: "সম্পূর্ণ SaaS প্ল্যাটফর্ম" },
    price: { en: "from ₹49,999+", bn: "শুরু ₹49,999+" },
    blurb: { en: "Auth, billing, multi-tenant — a full product.", bn: "অথেন্টিকেশন, বিলিং, মাল্টি-টেন্যান্ট — পূর্ণাঙ্গ প্রোডাক্ট।" },
  },
  {
    key: "seo",
    name: { en: "SEO & Growth", bn: "SEO ও গ্রোথ" },
    price: { en: "from ₹4,999/mo+", bn: "শুরু ₹4,999/মাস+" },
    blurb: { en: "Technical SEO, performance and content.", bn: "টেকনিক্যাল SEO, পারফরম্যান্স ও কনটেন্ট।" },
  },
  {
    key: "data",
    name: { en: "Data Analytics", bn: "ডেটা অ্যানালিটিক্স" },
    price: { en: "from ₹14,999+", bn: "শুরু ₹14,999+" },
    blurb: { en: "Pipelines, dashboards and reporting.", bn: "পাইপলাইন, ড্যাশবোর্ড ও রিপোর্টিং।" },
  },
  {
    key: "devops",
    name: { en: "DevOps & Cloud", bn: "DevOps ও ক্লাউড" },
    price: { en: "from ₹9,999/mo+", bn: "শুরু ₹9,999/মাস+" },
    blurb: { en: "CI/CD, containers, monitoring, infra.", bn: "CI/CD, কনটেইনার, মনিটরিং, ইনফ্রা।" },
  },
  {
    key: "advice",
    name: { en: "Not sure yet — need advice", bn: "এখনও নিশ্চিত নই — পরামর্শ দরকার" },
    price: { en: "Custom quote after a free demo", bn: "ফ্রি ডেমোর পরে কাস্টম কোটেশন" },
    blurb: { en: "Tell us the goal; we'll shape the scope.", bn: "লক্ষ্যটা বলুন; আমরা স্কোপ ঠিক করে দেব।" },
  },
];

export function serviceByKey(key: string): Service | undefined {
  return SERVICES.find((s) => s.key === key);
}

/** Display label for a stored service value (key, or legacy English name). */
export function serviceLabel(stored: string, lang: Lang): string {
  const byKey = serviceByKey(stored);
  if (byKey) return loc(byKey.name, lang);
  const byName = SERVICES.find((s) => s.name.en === stored);
  return byName ? loc(byName.name, lang) : stored;
}

// ── Project lifecycle statuses ─────────────────────────────────────
export type StatusKey =
  | "new" | "in_review" | "demo_scheduled" | "quoted"
  | "confirmed" | "in_progress" | "delivered" | "closed";

export type Tone = "new" | "progress" | "good" | "muted";

export const STATUSES: { key: StatusKey; label: Loc; tone: Tone }[] = [
  { key: "new", label: { en: "New request", bn: "নতুন রিকোয়েস্ট" }, tone: "new" },
  { key: "in_review", label: { en: "In review", bn: "পর্যালোচনায়" }, tone: "progress" },
  { key: "demo_scheduled", label: { en: "Free demo scheduled", bn: "ফ্রি ডেমো নির্ধারিত" }, tone: "progress" },
  { key: "quoted", label: { en: "Quote sent", bn: "কোটেশন পাঠানো হয়েছে" }, tone: "progress" },
  { key: "confirmed", label: { en: "Confirmed", bn: "কনফার্মড" }, tone: "good" },
  { key: "in_progress", label: { en: "In progress", bn: "চলমান" }, tone: "good" },
  { key: "delivered", label: { en: "Delivered", bn: "ডেলিভার্ড" }, tone: "good" },
  { key: "closed", label: { en: "Closed", bn: "বন্ধ" }, tone: "muted" },
];

export function statusMeta(key: string) {
  return STATUSES.find((s) => s.key === key) ?? STATUSES[0];
}

// ── Admin gate (UI-level; DB enforces the real gate via RLS) ───────
export function adminEmails(): string[] {
  return (process.env.NEXT_PUBLIC_ADMIN_EMAILS ?? "")
    .split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}

export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return adminEmails().includes(email.toLowerCase());
}
