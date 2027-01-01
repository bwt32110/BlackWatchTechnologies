import { SHOPS } from "./shops";

export const pick = (t, e) => t[e] ?? t.en;

export const text2 = (t, e) => ({
  en: t,
  bn: e,
});

export const PRICE_AFTER_DEMO = text2("Price after a free demo", "ফ্রি ডেমোর পরে দাম");

export const OTHER_SERVICES = [
  {
    key: "erp",
    name: text2("Billing and ERP software", "বিলিং ও ERP সফটওয়্যার"),
    price: text2("from ₹14,999", "₹14,999 থেকে"),
    blurb: text2(
      "Oil mill, hardware shop, restaurant or pharmacy. GST bills, stock and khata.",
      "তেল মিল, হার্ডওয়্যার, রেস্টুরেন্ট বা ওষুধের দোকান। GST বিল, স্টক আর খাতা।",
    ),
  },
  {
    key: "school",
    name: text2("School software", "স্কুলের সফটওয়্যার"),
    price: text2("from ₹19,999", "₹19,999 থেকে"),
    blurb: text2(
      "Attendance, fees, exams and report cards, with apps for teachers, parents and students.",
      "হাজিরা, ফি, পরীক্ষা ও রিপোর্ট কার্ড। শিক্ষক, অভিভাবক ও ছাত্রের অ্যাপসহ।",
    ),
  },
  {
    key: "hospital",
    name: text2("Hospital software", "হাসপাতালের সফটওয়্যার"),
    price: PRICE_AFTER_DEMO,
    blurb: text2(
      "Reception, doctor, beds, pharmacy, laboratory and accounts on the hospital's own network.",
      "রিসেপশন, ডাক্তার, বেড, ফার্মেসি, ল্যাব ও হিসেব, হাসপাতালের নিজের নেটওয়ার্কে।",
    ),
  },
  {
    key: "mlm",
    name: text2("Direct selling (MLM) software", "ডাইরেক্ট সেলিং (MLM) সফটওয়্যার"),
    price: PRICE_AFTER_DEMO,
    blurb: text2("Products, orders, commission by level and withdrawals with TDS.", "মাল, অর্ডার, ধাপে ধাপে কমিশন আর TDS কেটে টাকা তোলা।"),
  },
  {
    key: "web",
    name: text2("Website or web app", "ওয়েবসাইট বা ওয়েব অ্যাপ"),
    price: text2("from ₹7,999", "₹7,999 থেকে"),
    blurb: text2("A fast site for your business, or an app that runs in the browser.", "আপনার ব্যবসার দ্রুত ওয়েবসাইট, বা ব্রাউজারে চলা অ্যাপ।"),
  },
  {
    key: "app",
    name: text2("Phone app", "ফোনের অ্যাপ"),
    price: text2("from ₹24,999", "₹24,999 থেকে"),
    blurb: text2(
      "Android and iPhone, up to the Play Store and App Store listing.",
      "Android ও iPhone, Play Store আর App Store-এ তোলা পর্যন্ত।",
    ),
  },
  {
    key: "saas",
    name: text2("Full online platform (SaaS)", "পুরো অনলাইন প্ল্যাটফর্ম (SaaS)"),
    price: text2("from ₹49,999", "₹49,999 থেকে"),
    blurb: text2(
      "Your own product with logins, subscriptions and many customers.",
      "লগইন, সাবস্ক্রিপশন আর অনেক গ্রাহকসহ আপনার নিজের প্রোডাক্ট।",
    ),
  },
  {
    key: "seo",
    name: text2("Google search (SEO)", "Google সার্চ (SEO)"),
    price: text2("from ₹4,999 a month", "মাসে ₹4,999 থেকে"),
    blurb: text2(
      "Site speed, content and local search, so nearby customers find you.",
      "সাইটের গতি, লেখা আর লোকাল সার্চ, যাতে কাছের খদ্দের আপনাকে পান।",
    ),
  },
  {
    key: "data",
    name: text2("Sales and stock reports", "বিক্রি ও স্টকের রিপোর্ট"),
    price: text2("from ₹14,999", "₹14,999 থেকে"),
    blurb: text2(
      "Your Excel sheets, bills and bank data joined into one clear report.",
      "আপনার Excel, বিল আর ব্যাংকের তথ্য জুড়ে একটা পরিষ্কার রিপোর্ট।",
    ),
  },
  {
    key: "devops",
    name: text2("Hosting and backups", "হোস্টিং ও ব্যাকআপ"),
    price: text2("from ₹9,999 a month", "মাসে ₹9,999 থেকে"),
    blurb: text2("We host your software, watch it and keep the backups.", "আপনার সফটওয়্যার আমরা হোস্ট করি, নজর রাখি, ব্যাকআপ রাখি।"),
  },
  {
    key: "advice",
    name: text2("Not sure yet", "এখনও ঠিক করিনি"),
    price: PRICE_AFTER_DEMO,
    blurb: text2("Tell us the problem. We will say what is worth building.", "সমস্যাটা বলুন। কোনটা বানানো দরকার আমরা বলে দেব।"),
  },
];

export const SERVICES = [
  ...SHOPS.filter((t) => t.slug !== "custom").map((t) => ({
    key: t.slug,
    name: t.name,
    price: t.price,
    blurb: t.line,
  })),
  {
    key: "custom",
    name: SHOPS[7].name,
    price: PRICE_AFTER_DEMO,
    blurb: SHOPS[7].line,
  },
  ...OTHER_SERVICES.filter((t) => !["erp", "school", "hospital", "mlm"].includes(t.key)),
];

export const findService = (t) => SERVICES.find((e) => e.key === t) ?? OTHER_SERVICES.find((e) => e.key === t);

export function serviceName(t, e) {
  let n = findService(t) ?? OTHER_SERVICES.find((r) => r.name.en === t);
  return n ? pick(n.name, e) : t;
}

export const STATUSES = [
  {
    key: "new",
    label: {
      en: "New request",
      bn: "নতুন অনুরোধ",
    },
    tone: "new",
  },
  {
    key: "in_review",
    label: {
      en: "Being read",
      bn: "দেখা হচ্ছে",
    },
    tone: "progress",
  },
  {
    key: "demo_scheduled",
    label: {
      en: "Demo booked",
      bn: "ডেমো ঠিক হয়েছে",
    },
    tone: "progress",
  },
  {
    key: "quoted",
    label: {
      en: "Quote sent",
      bn: "কোটেশন পাঠানো হয়েছে",
    },
    tone: "progress",
  },
  {
    key: "confirmed",
    label: {
      en: "Confirmed",
      bn: "পাকা হয়েছে",
    },
    tone: "good",
  },
  {
    key: "in_progress",
    label: {
      en: "Being built",
      bn: "তৈরি হচ্ছে",
    },
    tone: "good",
  },
  {
    key: "delivered",
    label: {
      en: "Delivered",
      bn: "দেওয়া হয়েছে",
    },
    tone: "good",
  },
  {
    key: "closed",
    label: {
      en: "Closed",
      bn: "বন্ধ",
    },
    tone: "muted",
  },
];

export function statusOf(t) {
  return STATUSES.find((e) => e.key === t) ?? STATUSES[0];
}

export const STEPS = [
  {
    label: text2("Request", "অনুরোধ"),
    next: text2("We read your request and call you to fix a time for the demo.", "আমরা আপনার অনুরোধ পড়ে ফোন করে ডেমোর সময় ঠিক করব।"),
  },
  {
    label: text2("Demo", "ডেমো"),
    next: text2("We show you the software and note what you need changed.", "আমরা সফটওয়্যার দেখাব আর কী কী বদলাতে হবে লিখে নেব।"),
  },
  {
    label: text2("Price", "দাম"),
    next: text2(
      "Read the price below. Tell us on WhatsApp if you agree or want a change.",
      "নিচের দামটা দেখুন। রাজি কি না বা কিছু বদলাতে চান কি না, WhatsApp-এ জানান।",
    ),
  },
  {
    label: text2("Build", "তৈরি"),
    next: text2("We are building it. News from us shows here.", "আমরা বানাচ্ছি। আমাদের খবর এখানে দেখা যাবে।"),
  },
  {
    label: text2("Delivered", "হাতে পেলেন"),
    next: text2("It is yours. If something is wrong, send us a message.", "এখন এটা আপনার। কোনও অসুবিধা হলে মেসেজ করুন।"),
  },
];

export const STEP_OF_STATUS = {
  new: 0,
  in_review: 0,
  demo_scheduled: 1,
  quoted: 2,
  confirmed: 2,
  in_progress: 3,
  delivered: 4,
  closed: 4,
};

export const stepAt = (t) => STEP_OF_STATUS[t] ?? 0;
