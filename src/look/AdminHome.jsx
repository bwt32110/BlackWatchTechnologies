"use client";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { useApp } from "./Providers";
import { waLink, waNumber } from "./site";
import { Icon, WhatsAppIcon } from "./icons";
import { updateProject } from "@/app/actions/projects";
import { adminCvLink, adminReviewEnrollment, adminTurnDown } from "@/app/actions/student";
import { explain } from "./answers";
import { Field, Pills, Sheet, shortDate } from "./forms";
import { STATUSES, STEPS, serviceName, stepAt } from "./services";
import { AdminBrief, StepLine, isWaiting, studentStep } from "./StudentSteps";
import { PortalHeader, StatusPill, Tabs } from "./portal";

export const hoursSince = (t) => Math.max(0, Math.floor((Date.now() - new Date(t).getTime()) / 36e5));

export function ContactButtons({ phone, name, about }) {
  let { tr } = useApp(),
    i = waNumber(phone);
  return phone ? (
    <span className="flex shrink-0 gap-2">
      <a
        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
        aria-label={tr(`Call ${name ?? phone}`, `${name ?? phone}-কে ফোন`)}
        title={phone}
        className="grid h-11 w-11 place-items-center rounded-full bg-mist hover:bg-line"
      >
        <Icon name="phone" size={19} />
      </a>
      {i && (
        <a
          href={waLink(
            tr(
              `Hello ${name ?? ""}, this is BlackWatch Technologies. ${about}`,
              `নমস্কার ${name ?? ""}, BlackWatch Technologies থেকে বলছি। ${about}`,
            ),
            i,
          )}
          target="_blank"
          rel="noreferrer"
          aria-label={`WhatsApp ${name ?? phone}`}
          className="grid h-11 w-11 place-items-center rounded-full bg-mist hover:bg-line"
        >
          <WhatsAppIcon size={19} />
        </a>
      )}
    </span>
  ) : (
    <span className="text-faint">{tr("No phone number", "ফোন নম্বর নেই")}</span>
  );
}

export function ProjectSheet({ p: t, onClose }) {
  let { tr, l: r, lang, say } = useApp(),
    s = useRouter(),
    [a, setA] = useState({
      status: t.status,
      quoted_price: t.quoted_price ?? "",
      admin_notes: t.admin_notes ?? "",
    }),
    [u, c] = useTransition(),
    p = (h) => {
      if ((h.preventDefault(), a.status === "quoted" && !a.quoted_price.trim())) {
        say(tr("Write the price before you mark the quote as sent.", "কোটেশন পাঠানো বলার আগে দামটা লিখুন।"), true);
        return;
      }
      let d = new FormData();
      (d.set("id", t.id),
        Object.entries(a).forEach(([v, m]) => d.set(v, m)),
        c(async () => {
          let v = await updateProject(d).catch(() => ({
            ok: false,
          }));
          (say(
            v.ok
              ? tr("Saved. The client can see it now.", "রাখা হয়েছে। ক্লায়েন্ট এখন দেখতে পাবেন।")
              : tr("That did not save. Try again.", "জমা হয়নি। আবার চেষ্টা করুন।"),
            !v.ok,
          ),
            v.ok && (s.refresh(), onClose()));
        }));
    };
  return (
    <Sheet title={t.title} onClose={onClose}>
      <div className="flex items-center justify-between gap-4 rounded-pic bg-mist p-4">
        <div className="min-w-0">
          <p className="truncate font-semibold">{t.contact_name || tr("No name", "নাম নেই")}</p>
          <p className="break-all text-soft">{[t.company, t.contact_phone, t.contact_email].filter(Boolean).join(", ")}</p>
        </div>
        <span className={"[&_a]:bg-paper"}>
          <ContactButtons
            phone={t.contact_phone}
            name={t.contact_name}
            about={tr(`It is about "${t.title}".`, `"${t.title}" নিয়ে কথা ছিল।`)}
          />
        </span>
      </div>
      <p className="mt-5 text-soft">
        {serviceName(t.service, lang)}
        {", "}
        {shortDate(t.created_at, lang)}
      </p>
      <p className="mt-2 whitespace-pre-line">{t.description}</p>
      {!!t.client_rating && (
        <p className="mt-4 rounded-field bg-goldbg px-4 py-3">
          {tr(`Rated ${t.client_rating} of 5.`, `রেটিং ৫-এর মধ্যে ${t.client_rating}।`)} {t.client_feedback}
        </p>
      )}
      <form onSubmit={p} className="mt-7 grid gap-5 border-t border-line pt-6">
        <Field label={tr("Stage", "ধাপ")} hint={r(STEPS[stepAt(a.status)].next)}>
          {(h) => (
            <select
              {...h}
              className="field"
              value={a.status}
              onChange={(d) =>
                setA({
                  ...a,
                  status: d.target.value,
                })
              }
            >
              {STATUSES.map((d) => (
                <option key={d.key} value={d.key}>
                  {r(d.label)}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field
          label={tr("Price", "দাম")}
          hint={tr("The client reads this exactly as you write it.", "যেমন লিখবেন ক্লায়েন্ট ঠিক তেমনই দেখবেন।")}
        >
          {(h) => (
            <input
              {...h}
              className="field"
              maxLength={60}
              placeholder="₹24,999"
              value={a.quoted_price}
              onChange={(d) =>
                setA({
                  ...a,
                  quoted_price: d.target.value,
                })
              }
            />
          )}
        </Field>
        <Field label={tr("Note to the client", "ক্লায়েন্টকে কিছু বলার")}>
          {(h) => (
            <textarea
              {...h}
              className="field"
              rows={5}
              maxLength={2e3}
              value={a.admin_notes}
              onChange={(d) =>
                setA({
                  ...a,
                  admin_notes: d.target.value,
                })
              }
            />
          )}
        </Field>
        <button className="btn btn-gold" disabled={u}>
          {u ? tr("Saving", "রাখা হচ্ছে") : tr("Save and show the client", "রাখুন, ক্লায়েন্ট দেখবেন")}
        </button>
      </form>
    </Sheet>
  );
}

export function StudentSheet({ e: t, onClose }) {
  let { tr, lang, say } = useApp(),
    o = useRouter(),
    [s, setS] = useState(""),
    [l, setL] = useState(false),
    [c, p] = useTransition(),
    h = (v) =>
      p(async () => {
        if (v === "request_changes" && !s.trim()) {
          say(tr("Write what the student has to change.", "ছাত্রকে কী বদলাতে হবে লিখুন।"), true);
          return;
        }
        let m = await adminReviewEnrollment(t.id, v, s).catch(() => ({
          ok: false,
        }));
        (say(
          m.ok
            ? v === "approve"
              ? tr("Certificate and letter given.", "সার্টিফিকেট ও চিঠি দেওয়া হয়েছে।")
              : tr("Sent back to the student.", "ছাত্রের কাছে ফেরত গেছে।")
            : explain(m.error, lang),
          !m.ok,
        ),
          m.ok && (o.refresh(), onClose()));
      }),
    openCv = () =>
      p(async () => {
        let { url } = await adminCvLink(t.id).catch(() => ({}));
        url ? window.location.assign(url) : say(tr("The CV did not open. Try again.", "CV খুলল না। আবার চেষ্টা করুন।"), true);
      }),
    turnDown = () =>
      p(async () => {
        let m = await adminTurnDown(t.id, s).catch(() => ({ ok: false }));
        say(m.ok ? tr("The student can read your reason now.", "ছাত্র এখন কারণটা দেখতে পাবে।") : explain(m.error, lang), !m.ok);
        m.ok && (o.refresh(), onClose());
      }),
    d = [
      [tr("Post about joining", "যোগ দেওয়ার পোস্ট"), t.selection_post_url],
      [tr("Demo video", "ডেমো ভিডিও"), t.demo_video_post_url],
      [tr("Project files", "প্রজেক্টের ফাইল"), t.project_repo_url],
    ];
  return (
    <Sheet title={t.student_name || tr("Student", "ছাত্র")} onClose={onClose}>
      <div className="flex items-center justify-between gap-4 rounded-pic bg-mist p-4">
        <div className="min-w-0">
          <p className="font-semibold">{t.track_title}</p>
          <p className="break-all text-soft">{[t.college, t.degree, t.graduation_year, t.student_email].filter(Boolean).join(", ")}</p>
        </div>
        <span className={"[&_a]:bg-paper"}>
          <ContactButtons
            phone={t.whatsapp_number || t.student_phone}
            name={t.student_name}
            about={tr(`It is about your ${t.track_title} internship.`, `তোমার ${t.track_title} ইন্টার্নশিপ নিয়ে।`)}
          />
        </span>
      </div>
      {t.resume_path && (
        <button type="button" className="btn btn-line mt-4" disabled={c} onClick={openCv}>
          {tr("Download the CV", "CV নামান")}
        </button>
      )}
      <div className="mt-6">{t.status === "cancelled" ? null : <StepLine e={t} />}</div>
      {studentStep(t) >= 2 && (
        <ul className="mt-6 [border-bottom:1px_solid_var(--line)]">
          <li className="rule flex justify-between gap-4 py-3.5">
            <span>{tr("Added to LinkedIn", "LinkedIn-এ যোগ")}</span>
            <b className="font-semibold">{t.linkedin_experience_added ? tr("Yes", "হ্যাঁ") : tr("Not yet", "এখনও না")}</b>
          </li>
          {d.map(([v, m]) => (
            <li key={v} className="rule flex justify-between gap-4 py-3.5">
              <span>{v}</span>
              {m && /^https?:\/\//.test(m) ? (
                <a className="link min-w-0 truncate" href={m} target="_blank" rel="noreferrer nofollow">
                  {m.replace(/^https?:\/\/(www\.)?/, "").slice(0, 34)}
                </a>
              ) : (
                <span className="text-faint">{tr("Not sent", "পাঠায়নি")}</span>
              )}
            </li>
          ))}
        </ul>
      )}
      {t.certificate_code ? (
        <p className="mt-6 rounded-field bg-okbg px-4 py-3 text-ok">
          <b className="font-semibold">{tr("Certificate given", "সার্টিফিকেট দেওয়া হয়েছে")}</b>
          <br />
          {t.certificate_code}
          {t.issued_at && `, ${shortDate(t.issued_at, lang)}`}
        </p>
      ) : t.status === "cancelled" ? (
        <div className="mt-6 rounded-field bg-mist px-4 py-3">
          <b className="font-semibold">{tr("Turned down", "নেওয়া হয়নি")}</b>
          <p className="whitespace-pre-line">{t.admin_feedback}</p>
        </div>
      ) : t.status !== "submitted" ? (
        <>
          <AdminBrief
            e={t}
            done={() => {
              (o.refresh(), onClose());
            }}
          />
          {isWaiting(t) && (
            <div className="mt-9 grid gap-4 border-t border-line pt-6">
              <Field
                label={tr("Or turn down, with a reason", "অথবা না বলুন, কারণ লিখে")}
                hint={tr("The student reads this.", "ছাত্র এটা পড়বে।")}
              >
                {(v) => <textarea {...v} className="field" rows={3} maxLength={1500} value={s} onChange={(m) => setS(m.target.value)} />}
              </Field>
              <button type="button" className="btn btn-line" disabled={c || !s.trim()} onClick={turnDown}>
                {tr("Turn down", "না বলুন")}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-6 grid gap-5">
          <Field label={tr("Note to the student", "ছাত্রকে কিছু বলার")} hint={tr("Needed when you send it back.", "ফেরত পাঠালে লিখতেই হবে।")}>
            {(v) => <textarea {...v} className="field" rows={4} maxLength={1500} value={s} onChange={(m) => setS(m.target.value)} />}
          </Field>
          {l ? (
            <div className="rounded-pic bg-goldbg p-5">
              <p className="font-semibold">
                {tr(
                  `Give ${t.student_name ?? "this student"} the certificate? It gets a public code and cannot be taken back from here.`,
                  `${t.student_name ?? "এই ছাত্র"}-কে সার্টিফিকেট দেবেন? একটা প্রকাশ্য কোড হবে, এখান থেকে আর ফেরানো যাবে না।`,
                )}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button type="button" className="btn btn-gold" disabled={c} onClick={() => h("approve")}>
                  {tr("Yes, give it", "হ্যাঁ, দিন")}
                </button>
                <button type="button" className="btn btn-line" onClick={() => setL(false)}>
                  {tr("Not yet", "এখন না")}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn btn-gold" onClick={() => setL(true)}>
                {tr("Give the certificate", "সার্টিফিকেট দিন")}
              </button>
              <button type="button" className="btn btn-line" disabled={c} onClick={() => h("request_changes")}>
                {tr("Send back", "ফেরত পাঠান")}
              </button>
            </div>
          )}
        </div>
      )}
    </Sheet>
  );
}

export const Row = ({ onOpen, children, side }) => (
  <li className="rule flex flex-wrap items-center gap-3 py-3.5">
    {onOpen ? (
      <button
        type="button"
        onClick={onOpen}
        className={
          "group min-w-0 flex-1 basis-[230px] rounded-xl text-left [&_b]:group-hover:underline [&_b]:group-hover:underline-offset-4"
        }
      >
        {children}
      </button>
    ) : (
      <div className="min-w-0 flex-1 basis-[230px]">{children}</div>
    )}
    {side && <div className="flex items-center gap-3">{side}</div>}
  </li>
);

export const SearchBox = ({ value, onChange, label }) => (
  <label className="relative block sm:w-[320px]">
    <span className="sr-only">{label}</span>
    <span className="pointer-events-none absolute left-4 top-[15px] text-faint">
      <Icon name="search" size={21} />
    </span>
    <input type="search" className="field pl-12" placeholder={label} value={value} onChange={(r) => onChange(r.target.value)} />
  </label>
);

export const SectionHead = ({ title, children }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <h1 className="t-1 md:text-[2.9rem]">{title}</h1>
    {children}
  </div>
);

export function AdminHome({ name, projects, enrollments, people }) {
  let { tr, l: s, lang } = useApp(),
    [c, setC] = useState("today"),
    [h, setH] = useState(""),
    [v, setV] = useState("open"),
    [N, setN] = useState("all"),
    [f, setF] = useState(""),
    [_, set_] = useState(""),
    x = (...C) => C.join(" ").toLowerCase().includes(h.trim().toLowerCase()),
    k = (C) => C.status !== "delivered" && C.status !== "closed",
    A = projects.filter((C) => C.status === "new" || C.status === "in_review"),
    P = enrollments.filter((C) => C.status === "submitted" || isWaiting(C)),
    j = projects.filter((C) => C.status === "quoted"),
    H = projects.filter((C) => ["confirmed", "in_progress"].includes(C.status)),
    $ = useMemo(() => people.filter((C) => C.role !== "student"), [people]),
    G = (C) => {
      let U = hoursSince(C);
      return U < 1
        ? tr("just now", "এইমাত্র")
        : U < 24
          ? tr(`${U} h ago`, `${U} ঘণ্টা আগে`)
          : U < 168
            ? tr(Math.floor(U / 24) === 1 ? "yesterday" : `${Math.floor(U / 24)} days ago`, `${Math.floor(U / 24)} দিন আগে`)
            : shortDate(C, lang);
    },
    ce = (C) => {
      (setC(C),
        setH(""),
        window.scrollTo({
          top: 0,
        }));
    },
    E = (C) => (
      <Row
        key={C.id}
        onOpen={() => setF(C.id)}
        side={
          <>
            <span className="hidden sm:block">{C.quoted_price && <span className="mr-2 font-semibold">{C.quoted_price}</span>}</span>
            <StatusPill status={C.status} />
          </>
        }
      >
        <b className="block truncate font-semibold">{C.title}</b>
        <span className="block truncate text-soft">
          {[C.contact_name, serviceName(C.service, lang), G(C.created_at)].filter(Boolean).join(", ")}
        </span>
      </Row>
    ),
    Ae = {
      enrolled: tr("Started", "শুরু হয়েছে"),
      in_progress: tr("Working", "কাজ চলছে"),
      submitted: tr("Needs review", "দেখতে হবে"),
      approved: tr("Finished", "শেষ"),
      completed: tr("Finished", "শেষ"),
      cancelled: tr("Stopped", "বন্ধ"),
    },
    Mt = (C) => (
      <Row
        key={C.id}
        onOpen={() => set_(C.id)}
        side={
          <span
            className={`tag ${C.status === "submitted" || isWaiting(C) ? "bg-gold text-black" : C.certificate_code ? "bg-okbg text-ok" : "bg-mist text-soft"}`}
          >
            {isWaiting(C) ? tr("New application", "নতুন আবেদন") : (Ae[C.status] ?? C.status)}
          </span>
        }
      >
        <b className="block truncate font-semibold">{C.student_name || C.student_email || tr("No name", "নাম নেই")}</b>
        <span className="block truncate text-soft">{[C.track_title, C.college, G(C.created_at)].filter(Boolean).join(", ")}</span>
      </Row>
    ),
    it = "[border-bottom:1px_solid_var(--line)]",
    Ve = (C, U, he, re, Ye) => (
      <section>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="t-2">
            {C}
            {U > 0 && <span className="ml-2.5 text-faint">{U}</span>}
          </h2>
          {U > 4 && (
            <button type="button" className="link" onClick={() => ce(he)}>
              {tr("See all", "সব দেখুন")}
            </button>
          )}
        </div>
        {re.length ? <ul className={`mt-3 ${it}`}>{re}</ul> : <p className="mt-3 text-soft">{Ye}</p>}
      </section>
    ),
    R = projects.filter(
      (C) =>
        (v === "all" || (v === "open" ? k(C) : C.status === v)) &&
        x(C.title, C.contact_name, C.contact_phone, C.contact_email, C.company, serviceName(C.service, "en")),
    ),
    O = enrollments.filter(
      (C) =>
        (N === "all" ||
          (N === "done"
            ? !!C.certificate_code
            : N === "submitted"
              ? C.status === N || isWaiting(C)
              : C.status === N || (N === "in_progress" && C.status === "enrolled" && !isWaiting(C)))) &&
        x(C.student_name, C.student_email, C.track_title, C.college, C.certificate_code),
    ),
    M = $.filter((C) => x(C.full_name, C.email, C.phone, C.company)),
    B = projects.find((C) => C.id === f),
    q = enrollments.find((C) => C.id === _),
    ee = (
      <p className="rounded-sheet bg-mist px-6 py-12 text-center text-soft">
        {tr("Nothing matches. Try fewer letters or another filter.", "কিছু মিলছে না। কম অক্ষর লিখে বা অন্য ফিল্টারে দেখুন।")}
      </p>
    );
  return (
    <>
      <PortalHeader name={name} admin={true} to="admin" />
      <div className="wrap grid gap-8 pb-24 pt-8 lg:grid-cols-[230px_1fr] lg:gap-14 lg:pt-12">
        <Tabs
          label={tr("Admin", "অ্যাডমিন")}
          value={c}
          onPick={ce}
          all={[
            {
              key: "today",
              name: tr("Today", "আজ"),
              icon: "sun",
            },
            {
              key: "projects",
              name: tr("Projects", "প্রজেক্ট"),
              icon: "hardware",
              count: A.length,
            },
            {
              key: "students",
              name: tr("Students", "ছাত্রছাত্রী"),
              icon: "school",
              count: P.length,
            },
            {
              key: "clients",
              name: tr("Clients", "ক্লায়েন্ট"),
              icon: "mlm",
            },
          ]}
        />
        <main className="min-w-0">
          {c === "today" && (
            <>
              <h1 className="t-1 max-w-[18ch]">
                {A.length + P.length
                  ? tr(`${A.length + P.length} things need you`, `${A.length + P.length}টা কাজ আপনার অপেক্ষায়`)
                  : tr("Nothing is waiting for you", "কিছুই বাকি নেই")}
              </h1>
              <dl
                className={
                  "mt-7 grid grid-cols-3 gap-px overflow-hidden rounded-pic bg-line [box-shadow:0_0_0_1px_var(--line)] [&>div]:bg-card"
                }
              >
                {[
                  [tr("Waiting for a yes", "রাজি হওয়ার অপেক্ষায়"), j.length],
                  [tr("Being built", "তৈরি হচ্ছে"), H.length],
                  [
                    tr("Students learning", "ছাত্র শিখছে"),
                    enrollments.filter((C) => ["enrolled", "in_progress"].includes(C.status) && !isWaiting(C)).length,
                  ],
                ].map(([C, U]) => (
                  <div key={C} className="flex flex-col-reverse justify-end p-4 sm:p-6">
                    <dt className="leading-tight text-soft">{C}</dt>
                    <dd className="mb-1.5 text-[2.2rem] font-[660] leading-none tabular-nums">{U}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-12 grid gap-12">
                {Ve(
                  tr("Read and answer", "পড়ে উত্তর দিন"),
                  A.length,
                  "projects",
                  A.slice(0, 4).map(E),
                  tr("No new projects.", "নতুন প্রজেক্ট নেই।"),
                )}
                {Ve(
                  tr("Look at student work", "ছাত্রের কাজ দেখুন"),
                  P.length,
                  "students",
                  P.slice(0, 4).map(Mt),
                  tr("No work to review.", "দেখার মতো কাজ জমা নেই।"),
                )}
              </div>
            </>
          )}
          {c === "projects" && (
            <>
              <SectionHead title={tr("Projects", "প্রজেক্ট")}>
                <SearchBox value={h} onChange={setH} label={tr("Project, client or phone", "প্রজেক্ট, ক্লায়েন্ট বা ফোন")} />
              </SectionHead>
              <div className="mb-5">
                <Pills
                  label={tr("Stage", "ধাপ")}
                  value={v}
                  onPick={setV}
                  all={[
                    {
                      key: "open",
                      name: tr("Open", "চলছে"),
                      count: projects.filter(k).length,
                    },
                    ...STATUSES.map((C) => ({
                      key: C.key,
                      name: s(C.label),
                      count: projects.filter((U) => U.status === C.key).length,
                    })).filter((C) => C.count),
                    {
                      key: "all",
                      name: tr("All", "সব"),
                      count: projects.length,
                    },
                  ]}
                />
              </div>
              {R.length ? <ul className={it}>{R.map(E)}</ul> : ee}
            </>
          )}
          {c === "students" && (
            <>
              <SectionHead title={tr("Students", "ছাত্রছাত্রী")}>
                <SearchBox value={h} onChange={setH} label={tr("Name, course or code", "নাম, কোর্স বা কোড")} />
              </SectionHead>
              <div className="mb-5">
                <Pills
                  label={tr("Stage", "ধাপ")}
                  value={N}
                  onPick={setN}
                  all={[
                    {
                      key: "all",
                      name: tr("All", "সব"),
                      count: enrollments.length,
                    },
                    {
                      key: "submitted",
                      name: tr("Needs review", "দেখতে হবে"),
                      count: P.length,
                    },
                    {
                      key: "in_progress",
                      name: tr("Working", "কাজ চলছে"),
                      count: enrollments.filter((C) => ["enrolled", "in_progress"].includes(C.status) && !isWaiting(C)).length,
                    },
                    {
                      key: "done",
                      name: tr("Finished", "শেষ"),
                      count: enrollments.filter((C) => C.certificate_code).length,
                    },
                  ]}
                />
              </div>
              {O.length ? <ul className={it}>{O.map(Mt)}</ul> : ee}
            </>
          )}
          {c === "clients" && (
            <>
              <SectionHead title={tr("Clients", "ক্লায়েন্ট")}>
                <SearchBox value={h} onChange={setH} label={tr("Name, phone or email", "নাম, ফোন বা ইমেল")} />
              </SectionHead>
              {M.length ? (
                <ul className={it}>
                  {M.map((C) => {
                    let U = projects.filter((he) => he.user_id === C.id);
                    return (
                      <Row
                        key={C.id}
                        onOpen={
                          U.length
                            ? () => {
                                (setC("projects"), setV("all"), setH(C.full_name || C.email || ""));
                              }
                            : undefined
                        }
                        side={<ContactButtons phone={C.phone} name={C.full_name} about="" />}
                      >
                        <b className="block truncate font-semibold">{C.full_name || C.email}</b>
                        <span className="block truncate text-soft">
                          {[C.company, C.email, tr(`${U.length} projects`, `${U.length}টা প্রজেক্ট`)].filter(Boolean).join(", ")}
                        </span>
                      </Row>
                    );
                  })}
                </ul>
              ) : (
                ee
              )}
            </>
          )}
        </main>
      </div>
      {B && <ProjectSheet key={B.id} p={B} onClose={() => setF("")} />}
      {q && <StudentSheet key={q.id} e={q} onClose={() => set_("")} />}
    </>
  );
}
