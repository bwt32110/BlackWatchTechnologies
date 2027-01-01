"use client";

import { AgreeBox, LegalLinks } from "@/components/LegalPage";
import { LEGAL_VERSION } from "@/lib/legal";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SiteNav } from "@/components/SiteNav";
import { Reg } from "@/components/Brand";
import { useApp } from "@/components/Providers";
import {
  COURSE_CATEGORIES,
  INTERNSHIP_TRACKS,
  trackBySlug,
  type CourseCategory,
  type InternshipTrack,
} from "@/lib/internshipData";
import { loc } from "@/lib/data";
import { createClient } from "@/lib/supabase/client";
import { enrollInInternship } from "@/app/actions/student";

export function StudentLanding({ signedIn }: { signedIn: boolean }) {
  const { lang } = useApp();
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All Programs" | CourseCategory>("All Programs");
  const [selectedTrack, setSelectedTrack] = useState<InternshipTrack | null>(null);

  // Application form state
  const [courseSlug, setCourseSlug] = useState<string>("");
  const [altSlug, setAltSlug] = useState<string>("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [college, setCollege] = useState("");
  const [degree, setDegree] = useState("");
  const [gradYear, setGradYear] = useState("2026");
  const [cv, setCv] = useState<File | null>(null);
  const [agree, setAgree] = useState(false);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [okMsg, setOkMsg] = useState<string | null>(null);

  const filteredTracks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INTERNSHIP_TRACKS.filter((tr) => {
      const catMatch = category === "All Programs" || tr.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        tr.title.en.toLowerCase().includes(q) ||
        tr.title.bn.toLowerCase().includes(q) ||
        tr.category.toLowerCase().includes(q) ||
        tr.techStack.some((t) => t.toLowerCase().includes(q)) ||
        tr.summary.en.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const activeCourseObj = trackBySlug(courseSlug) ?? selectedTrack;
  const availableAlternatives = INTERNSHIP_TRACKS.filter((t) => t.seatsRemaining > 0);
  const isSelectedFull = activeCourseObj ? activeCourseObj.seatsRemaining <= 0 : false;

  const openCourseModal = (tr: InternshipTrack) => {
    setSelectedTrack(tr);
    setCourseSlug(tr.slug);
    setAltSlug(availableAlternatives[0]?.slug ?? "");
    setErr(null);
    setOkMsg(null);
  };

  async function handleApplicationSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setOkMsg(null);

    if (!activeCourseObj) return;
    if (isSelectedFull && !altSlug) {
      setErr("Seats for this course are full. Please select an alternative available program.");
      return;
    }

    setBusy(true);

    if (!signedIn) {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            phone: phone.trim(),
            company: college.trim(),
            role: "student",
            legal_version: LEGAL_VERSION,
          },
        },
      });
      if (error) {
        setBusy(false);
        setErr(error.message);
        return;
      }
      if (!data.session) {
        setBusy(false);
        setOkMsg(
          `Confirmation link sent to ${email.trim()}. Confirm your email, then sign in to complete enrollment.`
        );
        return;
      }
    }

    const form = new FormData();
    form.set("track", activeCourseObj.slug);
    form.set("whatsapp", whatsapp);
    form.set("college", college);
    form.set("degree", degree);
    form.set("graduationYear", gradYear);
    if (isSelectedFull) form.set("alternate", altSlug);
    if (cv) form.set("cv", cv);
    const res = await enrollInInternship(form).catch(() => ({ ok: false, error: "That did not send. Try again." }));

    setBusy(false);
    if (!res.ok) {
      setErr(res.error || "Could not complete application.");
      return;
    }

    setSelectedTrack(null);
    router.push("/student/dashboard");
    router.refresh();
  }

  return (
    <>
      <SiteNav signedIn={signedIn} active="student" />

      <main className="mx-auto max-w-[1160px] px-5 pb-20 pt-10">
        {/* ── Header ── */}
        <div className="text-center">
          <span className="chip">
            {lang === "bn"
              ? "BlackWatch একাডেমি · MSME সার্টিফায়েড ইন্টার্নশিপ"
              : "BlackWatch Academy · MSME Certified Internships"}
          </span>
          <h1 className="h-display mx-auto mt-4 text-[2.2rem] leading-[1.1] sm:text-[3rem]">
            {lang === "bn" ? "উপলব্ধ ইন্টার্নশিপসমূহ" : "Available "}
            <span className="text-primary">{lang === "bn" ? "" : "Internships"}</span>
          </h1>
          <p className="mx-auto mt-3 max-w-[58ch] text-sm text-muted sm:text-base">
            {lang === "bn"
              ? "টেকনিক্যাল ও নন-টেকনিক্যাল ডোমেইন থেকে বেছে নিন। হাতে-কলমে প্রজেক্ট করুন এবং ভেরিফায়েড MSME সার্টিফিকেট ও LOR পান।"
              : "Choose from a wide range of technical and business domains. Gain hands-on project experience and earn an MSME-registered Certificate + LOR."}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Reg />
            <span className="rounded-full border border-warn/40 bg-warn-soft px-3.5 py-1 text-xs font-bold text-warn">
              {lang === "bn"
                ? "এক সময়ে কেবল ১টি অ্যাক্টিভ ইন্টার্নশিপ করা যাবে"
                : "Rule: Only 1 active internship allowed at a time"}
            </span>
            <Link href="/student/login" className="btn btn-ghost !px-4 !py-1.5 !text-xs">
              {lang === "bn" ? "স্টুডেন্ট পোর্টাল লগইন →" : "Student Portal Login →"}
            </Link>
          </div>
        </div>

        {/* ── Functional Search Bar ── */}
        <div className="mx-auto mt-8 max-w-[680px]">
          <div
            className="flex items-center gap-3 rounded-2xl border border-line2 bg-surface px-4 py-3"
            style={{ boxShadow: "var(--shadow-sm)" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0 text-muted">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "ডোমেইন বা স্কিল সার্চ করুন (যেমন React, Python, Power BI)..."
                  : "Search domains, skills or tools (e.g. Full Stack, Python, Power BI)..."
              }
              className="w-full bg-transparent text-sm text-fg outline-none placeholder:text-faint"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-xs font-bold text-muted hover:text-fg"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* ── Functional Category Filter Pills ── */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {COURSE_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                  active
                    ? "border-fg bg-ink text-ink-fg shadow-sm"
                    : "border-line bg-surface text-muted hover:border-line2 hover:text-fg"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* ── Course Cards Grid ── */}
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTracks.length === 0 ? (
            <div className="card col-span-full p-8 text-center text-sm text-muted">
              No internships matched &quot;{query}&quot;. Try another search or select &quot;All Programs&quot;.
            </div>
          ) : (
            filteredTracks.map((tr) => {
              const full = tr.seatsRemaining <= 0;
              return (
                <div
                  key={tr.slug}
                  className="card flex flex-col justify-between overflow-hidden border border-line bg-surface transition hover:-translate-y-1"
                  style={{ boxShadow: "var(--shadow-sm)" }}
                >
                  {/* Top visual header band */}
                  <div className="border-b border-line bg-surface2/80 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-surface px-3 py-1 text-[0.7rem] font-bold text-primary shadow-sm">
                        {tr.category}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[0.68rem] font-extrabold ${
                          full ? "bg-crit-soft text-crit" : "bg-ok-soft text-ok"
                        }`}
                      >
                        {full ? "Seats Full" : `${tr.seatsRemaining} / ${tr.seatsTotal} seats left`}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {tr.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-surface px-2 py-0.5 text-[0.68rem] font-semibold text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h2 className="h-display text-[1.18rem] text-fg">{loc(tr.title, lang)}</h2>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                        {loc(tr.summary, lang)}
                      </p>
                      <div className="mt-3 flex items-center gap-4 text-xs font-semibold text-faint">
                        <span>⏱ {tr.durationWeeks} Weeks</span>
                        <span>🎓 MSME Cert + LOR</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openCourseModal(tr)}
                      className="btn btn-ink mt-5 w-full !py-2.5 !text-xs"
                    >
                      {full
                        ? lang === "bn"
                          ? "সিট পূর্ণ · বিকল্প প্রোগ্রাম দেখুন →"
                          : "Seats Full · View & Opt Alternative →"
                        : lang === "bn"
                          ? "বিস্তারিত দেখুন ও আবেদন করুন →"
                          : "Apply Now →"}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>

      <footer className="border-t border-line px-5 py-8"><LegalLinks /></footer>

      {/* ── Course Explanation + Complete Student Application Modal ── */}
      {selectedTrack && activeCourseObj && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div
            className="max-h-[92vh] w-full max-w-[960px] overflow-y-auto rounded-3xl border border-line2 bg-surface p-6 text-fg shadow-2xl sm:p-8"
            style={{ boxShadow: "var(--shadow)" }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
              <div>
                <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">
                  {activeCourseObj.category} · {activeCourseObj.durationWeeks} Weeks
                </span>
                <h2 className="h-display mt-2 text-2xl text-fg">
                  {loc(activeCourseObj.title, lang)}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTrack(null)}
                className="rounded-full border border-line px-3.5 py-1.5 text-xs font-bold text-muted hover:text-fg"
              >
                Close ✕
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left: Full Course Explanation */}
              <div className="space-y-5 lg:col-span-5">
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-primary">
                    Program Overview
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{loc(activeCourseObj.summary, lang)}</p>
                </div>

                <div className="rounded-2xl border border-line bg-surface2 p-4">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-fg">
                    Weekly Syllabus &amp; Roadmap
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs text-muted">
                    {activeCourseObj.syllabus.map((w) => (
                      <li key={w} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-line bg-surface2 p-4">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-ok">
                    Deliverables, Certificate &amp; LOR
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs text-fg">
                    {activeCourseObj.deliverables.map((d, i) => (
                      <li key={i}>• {loc(d, lang)}</li>
                    ))}
                    {activeCourseObj.outcomes.map((o, i) => (
                      <li key={`o-${i}`} className="font-semibold text-ok">
                        ✓ {loc(o, lang)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: Complete Student Application Form */}
              <form onSubmit={handleApplicationSubmit} className="space-y-3.5 lg:col-span-7">
                <h3 className="text-sm font-extrabold text-fg">
                  Student Application &amp; Enrollment Form
                </h3>

                {/* Course Selection Dropdown */}
                <div>
                  <label className="field-label" htmlFor="app_course">
                    Select Course / Program *
                  </label>
                  <select
                    id="app_course"
                    className="field-input"
                    value={courseSlug}
                    onChange={(e) => setCourseSlug(e.target.value)}
                  >
                    {INTERNSHIP_TRACKS.map((tr) => (
                      <option key={tr.slug} value={tr.slug}>
                        {tr.title.en} ({tr.seatsRemaining > 0 ? `${tr.seatsRemaining} seats left` : "Seats Full"})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Seat Full -> Alternative Program Opt-In */}
                {isSelectedFull && (
                  <div className="rounded-2xl border border-warn/40 bg-warn-soft p-3.5 text-xs">
                    <div className="font-bold text-warn">
                      Seats for {activeCourseObj.title.en} are currently full!
                    </div>
                    <p className="mt-1 text-muted">
                      Please opt for another available program below so your application can be processed immediately:
                    </p>
                    <select
                      className="field-input mt-2 !py-2 !text-xs"
                      value={altSlug}
                      onChange={(e) => setAltSlug(e.target.value)}
                      required
                    >
                      {availableAlternatives.map((alt) => (
                        <option key={alt.slug} value={alt.slug}>
                          Opt for: {alt.title.en} ({alt.seatsRemaining} seats left)
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="app_name">
                      Full Name (for Certificate) *
                    </label>
                    <input
                      id="app_name"
                      required
                      className="field-input"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ananya Chatterjee"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="app_email">
                      Gmail / Email *
                    </label>
                    <input
                      id="app_email"
                      type="email"
                      required
                      className="field-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ananya@gmail.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="app_phone">
                      Phone Number *
                    </label>
                    <input
                      id="app_phone"
                      required
                      className="field-input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98300 XXXXX"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="app_wp">
                      WhatsApp Number *
                    </label>
                    <input
                      id="app_wp"
                      required
                      className="field-input"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+91 98300 XXXXX"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-1">
                    <label className="field-label" htmlFor="app_degree">
                      Degree *
                    </label>
                    <input
                      id="app_degree"
                      required
                      className="field-input"
                      value={degree}
                      onChange={(e) => setDegree(e.target.value)}
                      placeholder="B.Tech / BCA / MBA"
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <label className="field-label" htmlFor="app_college">
                      College / University *
                    </label>
                    <input
                      id="app_college"
                      required
                      className="field-input"
                      value={college}
                      onChange={(e) => setCollege(e.target.value)}
                      placeholder="MAKAUT / CU"
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <label className="field-label" htmlFor="app_year">
                      Passing Year *
                    </label>
                    <input
                      id="app_year"
                      required
                      className="field-input"
                      value={gradYear}
                      onChange={(e) => setGradYear(e.target.value)}
                      placeholder="2026"
                    />
                  </div>
                </div>

                <div>
                  <label className="field-label" htmlFor="app_resume">
                    Your CV (PDF, up to 4 MB) *
                  </label>
                  <input
                    id="app_resume"
                    type="file"
                    accept="application/pdf,.pdf"
                    required
                    onChange={(e) => setCv(e.target.files?.[0] ?? null)}
                    className="field-input !py-2 text-xs file:mr-3 file:rounded-full file:border-0 file:bg-primary-soft file:px-3 file:py-1 file:text-xs file:font-bold file:text-primary"
                  />
                </div>

                {!signedIn && (
                  <div>
                    <label className="field-label" htmlFor="app_pass">
                      Create Student Portal Password (at least 10 characters) *
                    </label>
                    <input
                      id="app_pass"
                      type="password"
                      required
                      minLength={10}
                      className="field-input"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                    />
                  </div>
                )}

                {!signedIn && <AgreeBox checked={agree} onChange={setAgree} />}

                {err && (
                  <div className="rounded-xl border border-crit/40 bg-crit-soft p-3 text-xs font-semibold text-crit">
                    {err}
                  </div>
                )}
                {okMsg && (
                  <div className="rounded-xl border border-ok/40 bg-ok-soft p-3 text-xs font-semibold text-ok">
                    {okMsg}
                  </div>
                )}

                <button type="submit" disabled={busy} className="btn btn-primary w-full !py-3 !text-sm">
                  {busy
                    ? "Submitting Application…"
                    : isSelectedFull
                      ? "Enroll in Alternative Program →"
                      : "Submit Application & Enroll →"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
