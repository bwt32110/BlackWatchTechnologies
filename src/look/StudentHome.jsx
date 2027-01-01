"use client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useApp } from "./Providers";
import { ProjectBrief, StepLine, studentStep } from "./StudentSteps";
import { submitInternshipProof } from "@/app/actions/student";
import { webLink } from "@/lib/safe";
import { explain } from "./answers";
import { Field, Pills, Sheet, shortDate } from "./forms";
import { CATEGORIES, CATEGORY_BN, COURSES, findCourse, weekTitle } from "./courses";
import { Icon, WhatsAppIcon } from "./icons";
import { waLink } from "./site";
import { CertificateSheet, LetterSheet, verifyUrl } from "./Certificate";
import Link from "next/link";
import { ApplyForm } from "./ApplyForm";
import { PortalHeader } from "./portal";

const isWebLink = (v) => webLink(v) !== null;

export function CourseWork({ e: t }) {
  let { tr, lang, say } = useApp(),
    r = useRouter(),
    [i, setI] = useState({
      linkedin_experience_added: t.linkedin_experience_added,
      selection_post_url: t.selection_post_url ?? "",
      demo_video_post_url: t.demo_video_post_url ?? "",
      project_repo_url: t.project_repo_url ?? "",
    }),
    [s, a] = useTransition(),
    l = t.status === "submitted",
    u = [
      {
        k: "selection_post_url",
        name: tr("Your post about joining", "যোগ দেওয়ার পোস্ট"),
        hint: tr("The link of your LinkedIn post.", "LinkedIn পোস্টের লিংক।"),
        must: true,
      },
      {
        k: "demo_video_post_url",
        name: tr("Your demo video", "ডেমো ভিডিও"),
        hint: tr("A post or video that shows the project working.", "প্রজেক্ট চলছে, এমন পোস্ট বা ভিডিও।"),
        must: true,
      },
      {
        k: "project_repo_url",
        name: tr("Your project files", "প্রজেক্টের ফাইল"),
        hint: tr("GitHub or Drive, if you have one.", "GitHub বা Drive, থাকলে।"),
        must: false,
      },
    ],
    c = [i.linkedin_experience_added, isWebLink(i.selection_post_url), isWebLink(i.demo_video_post_url)],
    p = c.every(Boolean),
    h = (v) => (v.trim() && !isWebLink(v) ? tr("A link starts with https://", "লিংক https:// দিয়ে শুরু হয়") : undefined),
    d = (v) =>
      a(async () => {
        let m = await submitInternshipProof(t.id, i, v).catch(() => ({
          ok: false,
        }));
        (say(
          m.ok
            ? v
              ? tr("Sent. We look at it and write to you here.", "পাঠানো হয়েছে। দেখে এখানেই জানাব।")
              : tr("Saved.", "রাখা হয়েছে।")
            : explain(m.error, lang),
          !m.ok,
        ),
          m.ok && r.refresh());
      });
  return (
    <section className="rounded-sheet bg-card p-6 [box-shadow:0_0_0_1px_var(--line)] sm:p-9">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="t-2">{tr("Before the certificate", "সার্টিফিকেটের আগে")}</h2>
        <p className="font-semibold">{tr(`${c.filter(Boolean).length} of 3 done`, `৩টের মধ্যে ${c.filter(Boolean).length}টা হয়েছে`)}</p>
      </div>
      {l && (
        <p className="mt-5 rounded-field bg-goldbg px-4 py-3 font-semibold">
          {tr("With us now. You will see our answer here.", "এখন আমাদের কাছে। উত্তর এখানেই দেখবে।")}
        </p>
      )}
      {!l && t.admin_feedback && (
        <div className="mt-5 rounded-field bg-badbg px-4 py-3 text-bad">
          <p className="font-semibold">{tr("Please change this first", "আগে এটা বদলাও")}</p>
          <p className="whitespace-pre-line">{t.admin_feedback}</p>
        </div>
      )}
      <form
        noValidate={true}
        className="mt-6 grid gap-6"
        onSubmit={(v) => {
          (v.preventDefault(), d(true));
        }}
      >
        <label className="flex cursor-pointer items-start gap-3.5">
          <input
            type="checkbox"
            className="mt-0.5 h-6 w-6 shrink-0 accent-[#e0a800]"
            checked={i.linkedin_experience_added}
            disabled={l}
            onChange={(v) =>
              setI({
                ...i,
                linkedin_experience_added: v.target.checked,
              })
            }
          />
          <span>
            <b className="block font-semibold">{tr("I added this internship to my LinkedIn", "LinkedIn-এ এই ইন্টার্নশিপ যোগ করেছি")}</b>
            <span className="text-soft">
              {tr("Under Experience, with BlackWatch Technologies as the company.", "Experience-এর নিচে, কোম্পানি BlackWatch Technologies।")}
            </span>
          </span>
        </label>
        {u.map((v) => (
          <Field key={v.k} label={v.name + (v.must ? "" : tr(" (if you like)", " (ইচ্ছে হলে)"))} hint={v.hint} error={h(i[v.k])}>
            {(m) => (
              <input
                {...m}
                className="field"
                type="url"
                inputMode="url"
                placeholder="https://"
                maxLength={400}
                disabled={l}
                value={i[v.k]}
                onChange={(N) =>
                  setI({
                    ...i,
                    [v.k]: N.target.value,
                  })
                }
              />
            )}
          </Field>
        ))}
        {!l && (
          <div className="flex flex-wrap items-center gap-3">
            <button className="btn btn-gold" disabled={s || !p}>
              {tr("Send for review", "দেখতে পাঠাও")}
            </button>
            <button type="button" className="btn btn-line" disabled={s} onClick={() => d(false)}>
              {tr("Save for later", "রেখে দাও")}
            </button>
            {!p && <p className="t-small text-soft">{tr("You can send it when all three are done.", "তিনটেই হলে পাঠাতে পারবে।")}</p>}
          </div>
        )}
      </form>
    </section>
  );
}

export function CourseCard({ e: t }) {
  let { tr, l: n } = useApp(),
    i = findCourse(t.track_slug),
    o = t.duration_weeks || 4,
    started = studentStep(t) >= 2,
    from = (started && t.brief_sent_at) || t.created_at,
    s = started ? Math.max(0, Math.floor((Date.now() - new Date(from).getTime()) / 864e5)) : 0,
    a = Math.min(o, Math.floor(s / 7) + 1),
    l = s >= o * 7,
    u = new Date(new Date(from).getTime() + o * 7 * 864e5).toISOString();
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
      <section className="self-start overflow-hidden rounded-sheet bg-gold text-black lg:sticky lg:top-24">
        <div className="p-6 sm:p-9">
          <h2 className="t-1">{i ? n(i.title) : t.track_title}</h2>
          <p className="mt-6 text-[1.2rem] font-semibold">
            {!started
              ? tr(`${o} weeks, from the day you get your project`, `${o} সপ্তাহ, প্রজেক্ট পাওয়ার দিন থেকে`)
              : l
                ? tr("The weeks are over. Send your work.", "সময় শেষ। কাজটা পাঠাও।")
                : tr(`Week ${a} of ${o}`, `${o} সপ্তাহের ${a} নম্বর সপ্তাহ`)}
          </p>
          <div
            className="mt-3 grid gap-1.5"
            style={{
              gridTemplateColumns: `repeat(${o},1fr)`,
            }}
            aria-hidden={true}
          >
            {Array.from(
              {
                length: o,
              },
              (c, p) => (
                <span key={p} className="h-2.5 overflow-hidden rounded-full bg-black/15">
                  <span
                    className="block h-full bg-black"
                    style={{
                      width: `${Math.min(100, Math.max(0, ((s - p * 7) / 7) * 100))}%`,
                    }}
                  />
                </span>
              ),
            )}
          </div>
          <p className="mt-3">
            {started
              ? tr(
                  `Started ${shortDate(from, "en")}. ${o} weeks end on ${shortDate(u, "en")}.`,
                  `শুরু ${shortDate(from, "bn")}। ${o} সপ্তাহ শেষ ${shortDate(u, "bn")}।`,
                )
              : tr(`You applied on ${shortDate(t.created_at, "en")}.`, `আবেদন করেছ ${shortDate(t.created_at, "bn")}।`)}
          </p>
        </div>
        {i && (
          <ol className="bg-black/[.06] px-6 py-3 sm:px-9" lang="en">
            {i.syllabus.map((c, p) => (
              <li
                key={c}
                aria-current={started && p + 1 === a && !l ? "step" : undefined}
                className={`grid grid-cols-[34px_1fr] gap-2 py-3.5 ${p ? "border-t border-black/15" : ""} ${started && p + 1 === a && !l ? "font-semibold" : ""}`}
              >
                <span>{p + 1 < a || l ? <Icon name="check" size={20} /> : p + 1}</span>
                <span>{weekTitle(c)}</span>
              </li>
            ))}
          </ol>
        )}
      </section>
      <div className="grid min-w-0 gap-6">
        <section className="rounded-sheet bg-mist p-6 sm:p-9">
          <StepLine e={t} />
        </section>
        <ProjectBrief e={t} />
        {studentStep(t) >= 2 && <CourseWork key={t.updated_at} e={t} />}
        <p className="px-2 text-soft">
          {tr("Stuck on something? ", "কোথাও আটকে গেছ? ")}
          <a
            className="link inline-flex items-center gap-1.5 text-ink"
            target="_blank"
            rel="noreferrer"
            href={waLink(
              tr(
                `Hello BlackWatch, I am doing the ${t.track_title} course and I have a question.`,
                `নমস্কার BlackWatch, আমি ${t.track_title} কোর্স করছি, একটা প্রশ্ন ছিল।`,
              ),
            )}
          >
            <WhatsAppIcon size={18} />
            {tr("Ask on WhatsApp", "WhatsApp-এ জিজ্ঞেস করো")}
          </a>
        </p>
      </div>
    </div>
  );
}

export function Papers({ e: t, name }) {
  let { tr, l: r, lang } = useApp(),
    [o, setO] = useState(""),
    a = findCourse(t.track_slug),
    l = {
      name: name,
      track: t.track_title,
      weeks: t.duration_weeks,
      from: t.created_at,
      issued: t.issued_at ?? t.updated_at,
      certificate: t.certificate_code ?? "",
      letter: t.lor_code ?? "",
    },
    u = new Date(l.issued),
    c = `https://www.linkedin.com/profile/add?${new URLSearchParams({
      startTask: "CERTIFICATION_NAME",
      name: `${t.track_title} Internship`,
      organizationName: "BlackWatch Technologies",
      issueYear: String(u.getFullYear()),
      issueMonth: String(u.getMonth() + 1),
      certId: l.certificate,
      certUrl: verifyUrl(l.certificate),
    })}`;
  return (
    <section className="grid gap-8 rounded-sheet bg-mist p-5 sm:p-9 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14">
      <button
        type="button"
        onClick={() => setO("certificate")}
        className="block overflow-hidden rounded-xl text-left [box-shadow:0_30px_50px_-32px_rgba(8,16,60,.6)]"
        aria-label={tr("Open the certificate", "সার্টিফিকেট খোলো")}
      >
        <CertificateSheet f={l} />
      </button>
      <div>
        <h2 className="t-1">{a ? r(a.title) : t.track_title}</h2>
        <p className="mt-3 text-soft">{tr(`Finished on ${shortDate(l.issued, "en")}`, `শেষ হয়েছে ${shortDate(l.issued, "bn")}`)}</p>
        {t.admin_feedback && <p className="mt-3 whitespace-pre-line">{t.admin_feedback}</p>}
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn btn-gold" onClick={() => setO("certificate")}>
            {tr("Certificate", "সার্টিফিকেট")}
          </button>
          <button type="button" className="btn btn-line bg-card" onClick={() => setO("letter")}>
            {tr("Letter", "চিঠি")}
          </button>
        </div>
        <p className="mt-6 flex flex-col items-start gap-2">
          <a className="link" target="_blank" rel="noreferrer" href={c}>
            {tr("Add it to LinkedIn", "LinkedIn-এ যোগ করো")}
          </a>
          <Link className="link" href={`/verify/${l.certificate}`}>
            {tr("See what others see when they check it", "যাচাই করলে কী দেখা যায়")}
          </Link>
        </p>
        <p className="t-small mt-4 text-faint" lang={lang}>
          {l.certificate}
        </p>
      </div>
      {o && (
        <Sheet wide={true} title={o === "certificate" ? tr("Certificate", "সার্টিফিকেট") : tr("Letter", "চিঠি")} onClose={() => setO("")}>
          <button type="button" className="btn btn-gold mb-5 w-full" onClick={() => window.print()}>
            <Icon name="print" /> {tr("Print or save as PDF", "প্রিন্ট বা PDF")}
          </button>
          <div className="overflow-hidden rounded-xl [box-shadow:0_0_0_1px_var(--line)]">
            {o === "certificate" ? <CertificateSheet f={l} /> : <LetterSheet f={l} />}
          </div>
        </Sheet>
      )}
      {o && (
        <div className="paper-print hidden print:block">{o === "certificate" ? <CertificateSheet f={l} /> : <LetterSheet f={l} />}</div>
      )}
    </section>
  );
}

export function PickCourse({ first, again }) {
  let { tr, l: r, lang } = useApp(),
    [o, setO] = useState("all"),
    [a, setA] = useState(first && findCourse(first) ? first : ""),
    u = findCourse(a),
    c = COURSES.filter((p) => o === "all" || p.category === o);
  return (
    <section>
      <h2 className="t-2">{again ? tr("Ready for another one?", "আর একটা হবে?") : tr("Pick your first course", "প্রথম কোর্সটা বাছো")}</h2>
      <p className="mb-6 mt-2 text-soft">
        {tr(
          "Four weeks, one real project, one certificate. Press a course to apply.",
          "চার সপ্তাহ, একটা আসল প্রজেক্ট, একটা সার্টিফিকেট। আবেদন করতে কোর্সে চাপ দাও।",
        )}
      </p>
      <Pills
        label={tr("Kind of course", "কোর্সের ধরন")}
        value={o}
        onPick={setO}
        all={[
          {
            key: "all",
            name: tr("All", "সব"),
            count: COURSES.length,
          },
          ...CATEGORIES.map((p) => ({
            key: p,
            name: lang === "bn" ? CATEGORY_BN[p] : p,
            count: COURSES.filter((h) => h.category === p).length,
          })),
        ]}
      />
      <ul className="mt-5 grid gap-x-14 [border-bottom:1px_solid_var(--line)] md:grid-cols-2">
        {c.map((p) => (
          <li key={p.slug} className="rule">
            <button
              type="button"
              onClick={() => setA(p.slug)}
              className="group flex h-full w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="min-w-0">
                <span className="t-3 block font-semibold group-hover:underline group-hover:underline-offset-4">{r(p.title)}</span>
                <span className="mt-1 block text-soft">{p.techStack.join(", ")}</span>
              </span>
              <Icon name="right" size={20} />
            </button>
          </li>
        ))}
      </ul>
      {u && (
        <Sheet title={tr("Apply for this course", "এই কোর্সে আবেদন")} onClose={() => setA("")}>
          <h3 className="t-2">{r(u.title)}</h3>
          <p className="mt-2 text-soft">{r(u.summary)}</p>
          <ApplyForm slug={u.slug} onDone={() => setA("")} />
          <h4 className="t-3 mt-9 font-semibold">{tr("Week by week", "সপ্তাহ ধরে ধরে")}</h4>
          <ol className="mt-3 [border-bottom:1px_solid_var(--line)]" lang="en">
            {u.syllabus.map((p, h) => (
              <li key={p} className="rule grid grid-cols-[34px_1fr] gap-2 py-3">
                <b className="font-semibold">{h + 1}</b>
                <span className="text-soft">{weekTitle(p)}</span>
              </li>
            ))}
          </ol>
        </Sheet>
      )}
    </section>
  );
}

export function StudentHome({ name, isAdmin, enrollments, course }) {
  let { tr } = useApp(),
    o = enrollments.find((a) => ["enrolled", "in_progress", "submitted"].includes(a.status)),
    s = enrollments.filter((a) => ["completed", "approved"].includes(a.status) && a.certificate_code),
    turnedDown = enrollments[0]?.status === "cancelled" ? enrollments[0] : null;
  return (
    <>
      <PortalHeader name={name} admin={isAdmin} to="student" />
      <main className="wrap pb-24 pt-10 md:pt-14">
        <h1 className="t-1 mb-8">{tr(`Hello, ${name.split(" ")[0]}`, `কেমন আছ, ${name.split(" ")[0]}`)}</h1>
        {o && course && course !== o.track_slug && (
          <p className="mb-6 rounded-field bg-goldbg px-4 py-3">
            {tr(
              "You already have a course running. Finish it, then apply for the next one.",
              "তোমার একটা কোর্স চলছে। শেষ করে পরেরটায় আবেদন করো।",
            )}
          </p>
        )}
        {!o && turnedDown && (
          <div className="mb-8 rounded-field bg-badbg px-5 py-4 text-bad">
            <p className="font-semibold">
              {tr(
                `We could not take you for ${turnedDown.track_title} this time.`,
                `এবার ${turnedDown.track_title}-এ তোমাকে নিতে পারলাম না।`,
              )}
            </p>
            {turnedDown.admin_feedback && <p className="whitespace-pre-line">{turnedDown.admin_feedback}</p>}
          </div>
        )}
        {o ? <CourseCard e={o} /> : <PickCourse first={course} again={s.length > 0} />}
        {s.length > 0 && (
          <div className="mt-14 grid gap-6">
            <h2 className="t-2">{tr("Finished", "শেষ করেছ")}</h2>
            {s.map((a) => (
              <Papers key={a.id} e={a} name={name} />
            ))}
          </div>
        )}
        <p className="mt-12">
          <Link className="link" href="/reset-password">
            {tr("Change my password", "পাসওয়ার্ড বদলাও")}
          </Link>
        </p>
      </main>
    </>
  );
}
