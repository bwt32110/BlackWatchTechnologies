"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Reg, Sparkles } from "@/components/Brand";
import { Clouds } from "@/components/Clouds";
import { useApp } from "@/components/Providers";
import { SiteNav } from "@/components/SiteNav";
import { ScrollZoomShowcase } from "@/components/ScrollZoomShowcase";
import { BookDemoModal } from "@/components/BookDemoModal";

export function Landing({ signedIn }: { signedIn: boolean }) {
  const { t, lang } = useApp();
  const router = useRouter();
  const [demoModal, setDemoModal] = useState<{ open: boolean; serviceKey: string }>({
    open: false,
    serviceKey: "saas",
  });

  const handleBookDemo = (serviceKey = "saas") => {
    if (signedIn) {
      router.push(`/dashboard?service=${serviceKey}`);
      return;
    }
    setDemoModal({ open: true, serviceKey });
  };

  const steps = [
    { n: "01", h: t("landing.step1"), d: t("landing.step1d") },
    { n: "02", h: t("landing.step2"), d: t("landing.step2d") },
    { n: "03", h: t("landing.step3"), d: t("landing.step3d") },
    { n: "04", h: t("landing.step4"), d: t("landing.step4d") },
  ];

  const shippedWorks = [
    {
      badge: "POS + KOT · Shipped",
      title: lang === "bn" ? "রেস্টুরেন্ট ERP ও বিলিং" : "Restaurant ERP & POS Billing",
      desc: lang === "bn"
        ? "টেবিল ম্যানেজমেন্ট, দ্রুত KOT প্রিন্ট, স্প্লিট বিল, GST ইনভয়েস এবং ডেইলি কিচেন রিপোর্ট।"
        : "Table-wise KOT, split billing, GST receipts & live kitchen summary built for high-volume dining.",
    },
    {
      badge: "Retail + Udhar · Shipped",
      title: lang === "bn" ? "SB হার্ডওয়্যার শপ ERP" : "SB Hardware Shop Billing & Stock",
      desc: lang === "bn"
        ? "মাল্টি-ইউনিট SKU ইনভেন্টরি, বারকোড স্ক্যানিং, হোলসেল/রিটেইল রেট ও কাস্টমার বাকি খাতা।"
        : "Multi-unit SKU billing, barcode lookup, wholesale/retail pricing & party credit/udhar ledger.",
    },
    {
      badge: "Distribution · Shipped",
      title: lang === "bn" ? "অয়েল ও লুব্রিক্যান্ট ERP" : "Oil & Lubricant Distribution ERP",
      desc: lang === "bn"
        ? "লিটার/ড্রাম ব্যাচ ট্র্যাকিং, ডিলার প্রাইস স্ল্যাব, রুট লেজার এবং E-Way রেডি GST ইনভয়েস।"
        : "Litre & drum batch tracking, dealer slab rates, route ledger & E-Way bill ready GST invoicing.",
    },
    {
      badge: "Medical + Batch · Shipped",
      title: lang === "bn" ? "ফার্মেসি ও মেডিকেল ERP" : "Pharmacy & Medical Store ERP",
      desc: lang === "bn"
        ? "ব্যাচ ও এক্সপায়ারি অ্যালার্ট, দ্রুত মেডিসিন বিলিং, Schedule-H ট্র্যাকিং ও ডিস্ট্রিবিউটর লেজার।"
        : "Batch & expiry alerts, fast medicine counter billing, Schedule-H tracking & supplier ledger.",
    },
    {
      badge: "School Suite · AI Preview",
      title: lang === "bn" ? "স্কুল ম্যানেজমেন্ট ERP" : "School Management ERP Suite",
      desc: lang === "bn"
        ? "অ্যাডমিশন, ডেইলি অ্যাটেনডেন্স, ফি কালেকশন রিসিট, টাইমটেবিল ও ডিজিটাল রিপোর্ট কার্ড।"
        : "Complete admissions, 94%+ attendance tracking, fee collection receipts & automated report cards.",
    },
    {
      badge: "Web + Portal · Shipped",
      title: lang === "bn" ? "BlackWatch ক্লায়েন্ট ও স্টুডেন্ট পোর্টাল" : "BlackWatch Client & Student Portal",
      desc: lang === "bn"
        ? "OTP ডেমো বুকিং, ১২ ঘণ্টার SLA ট্র্যাকার, এবং MSME ইন্টার্নশিপ সার্টিফিকেট ভেরিফিকেশন।"
        : "OTP-verified demo booking, 12h SLA live project tracker & MSME credential verification engine.",
    },
  ];

  return (
    <>
      <SiteNav signedIn={signedIn} active="home" />

      {/* ── Clean Editorial Hero (No Purple Sphere) ── */}
      <section className="relative overflow-hidden pb-20 pt-14 text-center sm:pt-20">
        <Sparkles />
        <div className="mx-auto max-w-[960px] px-5">
          <span className="chip">{t("landing.eyebrow")}</span>
          <h1 className="h-display mx-auto mt-5 max-w-[18ch] text-[2.45rem] leading-[1.06] sm:text-[3.5rem]">
            {t("landing.h1a")}{" "}
            <span className="text-primary">{t("landing.h1b")}</span>{" "}
            {t("landing.h1c")}
          </h1>
          <p className="mx-auto mt-5 max-w-[60ch] text-[1.02rem] text-muted">
            {lang === "bn"
              ? "কোনো লগইন ছাড়াই আমাদের সব সার্ভিস, রিয়েল ERP প্রজেক্ট ও ক্লাউড-ডেটা পাইপলাইন ঘুরে দেখুন। শুধুমাত্র ডেমো বুক করার সময় OTP ভেরিফিকেশন করে ১২ ঘণ্টার লাইভ ট্র্যাকার অ্যাক্সেস পাবেন।"
              : "Explore our ERP & Billing systems, School Management, Cloud/Data pipelines, and shipped Web/App work freely. Verify via OTP only when you click Book a Demo — unlocking your 12-hour callback SLA & live tracker."}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#services" className="btn btn-primary !px-7 !py-3.5 !text-base">
              {lang === "bn" ? "সার্ভিস ও কাজ দেখুন ↓" : "Explore Services & Work ↓"}
            </a>
            <button
              type="button"
              onClick={() => handleBookDemo("saas")}
              className="btn btn-ink !px-7 !py-3.5 !text-base"
            >
              {lang === "bn" ? "ফ্রি ডেমো বুক করুন →" : "Book a Free Demo →"}
            </button>
            <Link href="/student" className="btn btn-ghost !px-6 !py-3.5 !text-base">
              {lang === "bn" ? "স্টুডেন্ট ইন্টার্নশিপ" : "Student Internships"}
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Reg />
            <span className="text-sm text-muted">
              {lang === "bn" ? "১২ ঘণ্টায় কলব্যাক SLA · OTP ভেরিফায়েড" : "12h Callback SLA · Zero Fake Leads"}
            </span>
          </div>
        </div>
        <Clouds fill="var(--bg-2)" />
      </section>

      {/* ── 4 Scroll-Expanding Service Cards ── */}
      <ScrollZoomShowcase onBookDemo={handleBookDemo} />

      {/* ── Actual Shipped Works Portfolio ── */}
      <section id="work" className="relative py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="chip">{lang === "bn" ? "আমাদের শিপ করা কাজ" : "Actual Shipped Work"}</span>
              <h2 className="h-display mt-2 text-[1.9rem] sm:text-[2.4rem]">
                {lang === "bn"
                  ? "বাস্তব ব্যবসার জন্য তৈরি প্রোডাকশন সফটওয়্যার"
                  : "Real systems shipped for real businesses"}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleBookDemo("saas")}
              className="btn btn-primary !px-5 !py-2.5 !text-sm"
            >
              {lang === "bn" ? "বুক আ ডেমো →" : "Book a Demo →"}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shippedWorks.map((w) => (
              <div
                key={w.title}
                className="card flex flex-col justify-between border border-line bg-surface p-6 transition hover:-translate-y-1"
                style={{ boxShadow: "var(--shadow-sm)" }}
              >
                <div>
                  <span className="inline-block rounded-full bg-primary-soft px-2.5 py-0.5 text-[0.7rem] font-bold text-primary">
                    {w.badge}
                  </span>
                  <h3 className="h-display mt-3 text-lg text-fg">{w.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{w.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleBookDemo("saas")}
                  className="mt-5 text-left text-xs font-bold text-primary hover:underline"
                >
                  {lang === "bn" ? "লাইভ ডেমো বুক করুন →" : "Book Live Demo →"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Hiring / Student Internships ── */}
      <section id="hiring" className="bg-bg2 py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <div
            className="card grid grid-cols-1 items-center gap-8 border border-line2 bg-surface p-8 lg:grid-cols-12"
            style={{ boxShadow: "var(--shadow)" }}
          >
            <div className="lg:col-span-8">
              <span className="chip">
                {lang === "bn"
                  ? "হায়ারিং ও স্টুডেন্ট পোর্টাল"
                  : "Hiring · MSME Internship Program"}
              </span>
              <h2 className="h-display mt-3 text-[1.8rem] sm:text-[2.2rem]">
                {lang === "bn"
                  ? "প্রজেক্ট-বেসড লার্নিং করে পান MSME সার্টিফিকেট ও LOR"
                  : "Gain hands-on experience & earn an MSME Certificate + LOR."}
              </h2>
              <p className="mt-3 max-w-[60ch] text-sm text-muted">
                {lang === "bn"
                  ? "ডেভেলপমেন্ট, AI ও ডেটা সায়েন্স, ডিজাইন, বিজনেস এবং ইঞ্জিনিয়ারিং ডোমেইনে সার্চ ও ফিল্টার করে আপনার পছন্দের ইন্টার্নশিপে আবেদন করুন।"
                  : "Search and filter across Development, AI & Data Science, Design, Business, and Engineering domains. Submit your complete profile & resume to enroll."}
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4">
              <Link href="/student" className="btn btn-primary w-full !py-3.5 !text-sm">
                {lang === "bn" ? "সব ইন্টার্নশিপ দেখুন →" : "Browse All Internships →"}
              </Link>
              <Link href="/student/login" className="btn btn-ghost w-full !py-3 !text-sm">
                {lang === "bn" ? "স্টুডেন্ট পোর্টাল লগইন" : "Student Portal Login"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="mb-10 text-center">
            <span className="chip">{lang === "bn" ? "আমাদের সম্পর্কে" : "About BlackWatch"}</span>
            <h2 className="h-display mt-2 text-[1.9rem] sm:text-[2.4rem]">
              {t("landing.howTitle")}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="card p-5">
                <span className="text-[0.78rem] font-extrabold text-primary">{s.n}</span>
                <h3 className="h-display mt-3 text-[1.05rem]">{s.h}</h3>
                <p className="mt-2 text-sm text-muted">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="border-t border-line bg-bg2 py-16">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:text-left">
          <div>
            <span className="chip">{lang === "bn" ? "যোগাযোগ" : "Contact Us"}</span>
            <h2 className="h-display mt-2 text-[1.6rem] sm:text-[2rem]">
              {lang === "bn"
                ? "আপনার প্রজেক্ট বা ফ্রি ডেমোর জন্য প্রস্তুত?"
                : "Ready for a 12-hour callback & live demo?"}
            </h2>
            <p className="mt-1 text-sm text-muted">
              technologiesblackwatch@gmail.com · West Bengal, India
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleBookDemo("saas")}
              className="btn btn-primary !px-6 !py-3 !text-sm"
            >
              {lang === "bn" ? "বুক আ ডেমো →" : "Book a Free Demo →"}
            </button>
            <Link href="/student" className="btn btn-ink !px-6 !py-3 !text-sm">
              {lang === "bn" ? "স্টুডেন্ট পেজ" : "Student Page"}
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-line py-9">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-2 px-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-sm text-faint">
            {t("footer.line1", { year: new Date().getFullYear() })}
          </p>
          <p className="text-[0.78rem] text-faint">{t("footer.line2")}</p>
        </div>
      </footer>

      <BookDemoModal
        open={demoModal.open}
        initialServiceKey={demoModal.serviceKey}
        onClose={() => setDemoModal((m) => ({ ...m, open: false }))}
      />
    </>
  );
}
